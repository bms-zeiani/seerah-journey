import { sceneForStep, EVIDENCE_PILLS } from "./scenes.js";

const reduceMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

let atmos = null;

export function stopAtmosphere() {
    if (!atmos) return;
    atmos.stop = true;
    if (atmos.raf) cancelAnimationFrame(atmos.raf);
    atmos = null;
}

function spawn(mood, w, h) {
    const n = mood === "stars" ? 42 : mood === "storm" ? 36 : mood === "mist" ? 28 : 32;
    const parts = [];
    for (let i = 0; i < n; i++) {
        parts.push({
            x: Math.random() * w,
            y: Math.random() * h,
            r: mood === "stars" ? 0.6 + Math.random() * 1.4 : 0.8 + Math.random() * 2.2,
            vx: (Math.random() - 0.5) * (mood === "storm" ? 0.55 : 0.22),
            vy: mood === "mist" ? -0.08 - Math.random() * 0.12 : mood === "stars" ? 0 : -0.12 - Math.random() * 0.28,
            a: 0.15 + Math.random() * 0.45,
            tw: Math.random() * Math.PI * 2,
            gold: Math.random() > 0.35
        });
    }
    return parts;
}

export function startAtmosphere(canvas, mood) {
    stopAtmosphere();
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;
    const state = { stop: false, raf: 0, mood, parts: [] };
    atmos = state;

    const fit = () => {
        const rect = canvas.getBoundingClientRect();
        const dpr = Math.min(2, window.devicePixelRatio || 1);
        canvas.width = Math.max(1, Math.floor(rect.width * dpr));
        canvas.height = Math.max(1, Math.floor(rect.height * dpr));
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        state.parts = spawn(mood, rect.width, rect.height);
        state.w = rect.width;
        state.h = rect.height;
    };
    fit();

    if (reduceMotion()) {
        ctx.clearRect(0, 0, state.w, state.h);
        return;
    }

    let last = performance.now();
    const tick = now => {
        if (state.stop) return;
        const dt = Math.min(32, now - last);
        last = now;
        const { w, h, parts } = state;
        ctx.clearRect(0, 0, w, h);
        for (const p of parts) {
            p.x += p.vx * dt * 0.06;
            p.y += p.vy * dt * 0.06;
            p.tw += dt * 0.003;
            if (p.x < -8) p.x = w + 8;
            if (p.x > w + 8) p.x = -8;
            if (p.y < -8) p.y = h + 8;
            if (p.y > h + 8) p.y = -8;
            const pulse = mood === "stars" ? 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(p.tw * 2.2)) : 0.55 + 0.45 * Math.sin(p.tw);
            ctx.beginPath();
            if (mood === "mist") {
                ctx.fillStyle = `rgba(214,196,168,${0.05 + p.a * 0.12})`;
                ctx.ellipse(p.x, p.y, p.r * 10, p.r * 4, 0, 0, Math.PI * 2);
            } else if (mood === "stars") {
                ctx.fillStyle = `rgba(255,236,196,${0.25 + pulse * 0.7})`;
                ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
            } else if (mood === "storm") {
                ctx.fillStyle = p.gold ? `rgba(232,196,120,${0.12 + pulse * 0.28})` : `rgba(180,150,110,${0.1 + p.a * 0.2})`;
                ctx.arc(p.x, p.y, p.r * 1.3, 0, Math.PI * 2);
            } else {
                ctx.fillStyle = p.gold ? `rgba(232,190,110,${0.16 + pulse * 0.28})` : `rgba(210,180,130,${0.1 + p.a * 0.18})`;
                ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
            }
            ctx.fill();
        }
        if (mood === "dust" || mood === "storm") {
            const g = ctx.createRadialGradient(w * 0.78, h * 0.72, 8, w * 0.78, h * 0.72, 90);
            g.addColorStop(0, `rgba(255,196,96,${0.08 + 0.05 * Math.sin(now / 700)})`);
            g.addColorStop(1, "rgba(255,196,96,0)");
            ctx.fillStyle = g;
            ctx.fillRect(0, 0, w, h);
        }
        state.raf = requestAnimationFrame(tick);
    };
    state.raf = requestAnimationFrame(tick);
    state.fit = fit;
}

export function hotspotButtonsHTML(scene) {
    return (scene.hotspots || []).map(h =>
        `<button type="button" class="st-hot" data-hot="${h.id}" style="left:${h.x}%;top:${h.y}%" aria-label="${h.label}"><i></i><span>${h.label}</span></button>`
    ).join("");
}

export function evidenceStripHTML(stepId) {
    if (stepId !== "s2") return "";
    const pills = EVIDENCE_PILLS.map(p =>
        `<button type="button" class="st-evpill" data-hot="${p.id}">${p.label}</button>`
    ).join("");
    return `<div class="st-evs"><div class="k">Explore the 4 Evidences</div><div class="st-evpills">${pills}</div></div>`;
}

export function markDiscovery(root, hotId) {
    if (!root) return;
    root.querySelectorAll(".st-hot, .st-evpill").forEach(el => {
        el.classList.toggle("is-on", !!hotId && el.dataset.hot === hotId);
    });
}

export function storyHTML(opts) {
    const {
        step, chapter, index, total, scene, peopleHTML, ayahHTML, sourceHTML, extrasHTML, nextLabel, prevDisabled
    } = opts;
    const spots = hotspotButtonsHTML(scene);
    return `<div class="st-root" data-scene="${scene.id}">
      <div class="st-stage" id="storyStage">
        <div class="st-ken" id="storyKen">
          <img class="st-img is-on" id="storyImgA" src="${scene.file}" alt="${scene.alt}" width="1280" height="720" decoding="async">
          <img class="st-img" id="storyImgB" alt="" width="1280" height="720" decoding="async" hidden>
          <div class="st-hots" id="storyHots">${spots}</div>
        </div>
        <canvas class="st-atmos" id="storyAtmos" aria-hidden="true"></canvas>
        <div class="st-vignette" aria-hidden="true"></div>
        <div class="st-disc" id="storyDisc" hidden></div>
      </div>
      <header class="st-hud">
        <button class="st-back" data-act="home" aria-label="Back to your journey">‹</button>
        <div class="st-meta">
          <span class="st-badge">Chapter ${chapter}</span>
          <b>${scene.title}</b>
          <small>${step.date || ""} · Step ${index + 1} of ${total}</small>
          <i class="bar"><i style="width:${((index + 1) / total * 100).toFixed(1)}%"></i></i>
        </div>
        <div class="st-icons">
          <button class="ib" data-act="story-map" aria-label="Map">Map</button>
          <button class="ib" data-act="story-family" aria-label="Family">Family</button>
          <button class="ib" data-act="quizhub" aria-label="Quiz">Quiz</button>
          <button class="ib" data-act="story-classic" aria-label="Classic view">Classic</button>
        </div>
      </header>
      <section class="st-panel" id="storyPanel">
        <div class="st-panel-b" id="storyPanelBody">
          <div class="k">Chapter ${chapter} · Story Mode</div>
          <h1>${step.titleHTML}</h1>
          ${extrasHTML || ""}
          <p class="st-sum">${step.summaryHTML}</p>
          ${peopleHTML}
          <details class="st-src">
            <summary>Sources &amp; Reflection</summary>
            ${step.rememberHTML || ""}
            ${ayahHTML || ""}
            ${sourceHTML || ""}
            <button class="lnk" data-act="more">Read more · where reports differ · sources ›</button>
          </details>
        </div>
        <div class="st-nav">
          <button class="b" data-act="prev" aria-label="Previous step"${prevDisabled ? " disabled" : ""}>‹</button>
          <button class="go" data-act="next">${nextLabel} ›</button>
        </div>
      </section>
    </div>`;
}

export function discoveryHTML(hot, ayahHTML, peopleHTML) {
    return `<article class="st-card" role="dialog" aria-label="${hot.label}">
      <button class="st-card-x" data-act="hot-close" aria-label="Close discovery">×</button>
      <div class="k">Discovery</div>
      <h2>${hot.label}</h2>
      <p>${hot.note}</p>
      ${ayahHTML || ""}
      ${peopleHTML || ""}
    </article>`;
}

export function mountStory(root, scene) {
    const canvas = root.querySelector("#storyAtmos");
    startAtmosphere(canvas, scene.mood);
    const stage = root.querySelector("#storyStage");
    if (stage && !reduceMotion()) stage.classList.add("ken-on");
}

export function crossfadeScene(root, scene) {
    const a = root.querySelector("#storyImgA");
    const b = root.querySelector("#storyImgB");
    if (!a || !b) return Promise.resolve();
    const incoming = a.classList.contains("is-on") ? b : a;
    const outgoing = incoming === a ? b : a;
    incoming.hidden = false;
    incoming.src = scene.file;
    incoming.alt = scene.alt;
    const done = () => {
        incoming.classList.add("is-on");
        outgoing.classList.remove("is-on");
        setTimeout(() => { if (!outgoing.classList.contains("is-on")) outgoing.hidden = true; }, 420);
        const hots = root.querySelector("#storyHots");
        if (hots) {
            hots.innerHTML = hotspotButtonsHTML(scene);
        }
        const ken = root.querySelector("#storyKen");
        if (ken && !reduceMotion()) {
            ken.style.animation = "none";
            void ken.offsetWidth;
            ken.style.animation = "";
        }
        startAtmosphere(root.querySelector("#storyAtmos"), scene.mood);
        const badge = root.querySelector(".st-meta b");
        if (badge) badge.textContent = scene.title;
        root.querySelector(".st-root")?.setAttribute("data-scene", scene.id);
    };
    if (reduceMotion() || incoming.complete) {
        done();
        return Promise.resolve();
    }
    return new Promise(resolve => {
        incoming.onload = () => { done(); resolve(); };
        incoming.onerror = () => { done(); resolve(); };
    });
}

export { sceneForStep };
