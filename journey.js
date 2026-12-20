import {
    buildModel as Ae,
    norm as Q,
    esc as c
} from "./model.js";
import {
    evidenceHTML as me,
    setEpisodeMeta as He
} from "./card.js";
import {
    kinHTML as ge,
    kinTree as Ne,
    stanceSide as Re,
    parentOf as ye,
    orderKids as We,
    viaOf as ze
} from "./kin.js";
import {
    displayName as famName,
    enrichModel,
    familyHTML
} from "./family.js";
import {
    createFamViews as Pe
} from "./famviews.js";
import {
    createNasab as Qe,
    VIEWS as De,
    clanPills as _e
} from "./nasab.js";
import {
    CHAPTERS as D,
    STAGES as Ve,
    OPP_ROUTES as Ye,
    OWN_ROUTES as $e,
    KIDS as we,
    LINE as ke,
    CLANVIEW as Se,
    ageFromDate as Ke
} from "./jdata.js";
import {
    setMap as Ue,
    mapSVG as ce,
    placeOf as W,
    animateMap
} from "./jmap.js";
import {
    ayahsForStep,
    ayahHTML
} from "./ayahs.js";
import {
    photoForStep,
    photoHTML
} from "./photos.js";
import {
    englishSource
} from "./sources.js";
import {
    createQuizBank as Ge
} from "./jquiz.js";
import {
    sceneForStep,
    isChapter1Step
} from "./scenes.js";
import {
    storyHTML,
    discoveryHTML,
    mountStory,
    crossfadeScene,
    stopAtmosphere,
    evidenceStripHTML,
    hotspotButtonsHTML,
    markDiscovery
} from "./story.js";
import * as v from "./store.js";
const q = e => document.querySelector(e),
    _ = () => matchMedia("(min-width:768px)").matches,
    Xe = e => e.replace(/([\u0600-\u06FF][\u0600-\u06FF\u064B-\u065F\u0670\s]*[\u0600-\u06FF\u064B-\u065F\u0670]|[\u0600-\u06FF])/g, '<span class="arn" lang="ar" dir="rtl">$1</span>'),
    f = e => Xe(c(e)),
    x = {
        menu: '<svg viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
        search: '<svg viewBox="0 0 24 24"><path d="M10.5 4a6.5 6.5 0 1 1 0 13a6.5 6.5 0 0 1 0-13zM15.5 15.5L20 20"/></svg>',
        back: '<svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg>',
        next: '<svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg>',
        close: '<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg>',
        full: '<svg viewBox="0 0 24 24"><path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/></svg>',
        unfull: '<svg viewBox="0 0 24 24"><path d="M9 4v5H4M20 9h-5V4M15 20v-5h5M4 15h5v5"/></svg>',
        bm: '<svg viewBox="0 0 24 24"><path d="M6 4h12v16l-6-4-6 4z"/></svg>',
        home: '<svg viewBox="0 0 24 24"><path d="M4 11l8-7 8 7M6 9.5V20h12V9.5"/></svg>',
        play: '<svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>'
    };
let m, b = [],
    F = new Map,
    k = new Map,
    R = new Map,
    Z = {},
    re, y = 0,
    z = "map",
    V = null,
    Me = null,
    Y = [],
    storyOn = true,
    classicPeek = false,
    fullTrail = false,
    lastStoryScene = null;
async function qe(e) {
    const t = await fetch(e, {
        cache: "no-cache"
    });
    if (!t.ok) throw new Error(e + " " + t.status);
    return t.json()
}
let $ = null;
async function Je() {
    try {
        const e = await qe("data/pack.json"),
            t = await Promise.all(e.parts.map(a => fetch("data/" + a, {
                cache: "no-cache"
            }).then(l => {
                if (!l.ok) throw new Error(a);
                return l.arrayBuffer()
            }))),
            s = new Blob(t),
            n = await new Response(s.stream().pipeThrough(new DecompressionStream("gzip"))).text();
        $ = JSON.parse(n)
    } catch {
        $ = null
    }
}
const K = async (e, t) => {
    if ($ && $[e]) return $[e];
    try {
        return await qe("data/" + e + ".json")
    } catch (s) {
        if (t !== void 0) return t;
        throw s
    }
};
async function Ze() {
    let e, t, s, n, a;
    try {
        typeof DecompressionStream < "u" && await Je(), [e, t, s, n, a] = await Promise.all([K("people"), K("flags", {
            flags: {}
        }), K("timeline"), K("map"), K("episodes", {
            episodes: []
        })])
    } catch (o) {
        q("#loading").innerHTML = '<p class="ld-err">Could not load the app data. Check your connection and reload.<br><small>' + c(o.message) + "</small></p>";
        return
    }
    m = enrichModel(Ae(e, t.flags)), Ue(n), He(a.episodes), je = n.routes || [];
    for (const o of a.episodes || []) Z[o.n] = o;
    b = s.steps, b.forEach((o, h) => {
        F.set(o.id, o), R.set(o.id, h)
    });
    let l = 1;
    const i = new Map(D.map(o => [o.start, o.n]));
    for (const o of b) i.has(o.id) && (l = i.get(o.id)), k.set(o.id, l);
    et(), re = Ge(), be(v.get().theme), v.onChange((o, h) => {
        be(o.theme), bt(h), q("#home").hidden || Ee()
    }), qt();
    const d = location.hash.match(/^#sync-([A-Za-z0-9]+)$/);
    if (d) {
        try {
            history.replaceState(null, "", location.pathname)
        } catch {}
        v.useCode(d[1]).then(() => A("This device is now synced")).catch(o => A(o.message))
    } else v.pull();
    const u = location.hash.slice(1);
    u && F.has(u) ? C(R.get(u)) : se(), addEventListener("hashchange", () => {
        const o = location.hash.slice(1);
        o && F.has(o) && b[y]?.id !== o && C(R.get(o))
    }), !v.inClaude() && "serviceWorker" in navigator && location.protocol === "https:" && navigator.serviceWorker.register("sw.js").catch(() => {}), q("#loading").classList.add("done"), setTimeout(() => q("#loading")?.remove(), 400), window.__j = {
        goStep: C,
        openPerson: he,
        openMenu: Ce,
        openQuiz: le,
        openQuizHub,
        showHome: se,
        openReference: oe,
        state: () => ({
            cur: y,
            step: b[y]?.id,
            view: z,
            story: storyOn && !classicPeek && isChapter1Step(b[y]),
            fullTrail
        })
    }
}

function et() {
    const e = b.map(t => Ke(t.date));
    for (let t = 0; t < e.length; t++)
        if (e[t] === null) {
            let s = t;
            for (; s < e.length && e[s] === null;) s++;
            const n = t > 0 ? e[t - 1] : -1,
                a = s < e.length ? e[s] : 63;
            for (let l = t; l < s; l++) e[l] = n + (a - n) * (l - t + 1) / (s - t + 1)
        } for (let t = 1; t < e.length; t++) e[t] < e[t - 1] && e[t] !== -1 && (e[t] = e[t - 1]);
    b.forEach((t, s) => t._age = Math.max(-1, Math.min(63, e[s])))
}
const S = e => m.byId.get(e),
    E = e => {
        const t = S(e);
        return t ? t.id === m.prophet?.id ? "Muhammad \uFDFA" : t.grp ? t.en : famName(m, e) : e
    },
    Te = e => String(e?.ar || "").replace(/\s*رَسُول اللَّه\s*ﷺ?/, "").split(/\s+ب[\u064B-\u0652]*ن[\u064B-\u0652]*(?:ت[\u064B-\u0652]*)?\s+/)[0],
    I = e => {
        if (!e) return "";
        if (e.grp) return "Clan";
        const t = String(e.rel || e.sx || "").split(/[;:(]|,\s(?=[a-z])/)[0].trim();
        return t.length > 34 ? t.slice(0, 33) + "\u2026" : t
    },
    U = e => D[e - 1],
    O = e => b.filter(t => k.get(t.id) === e),
    tt = e => Ve.find(t => t.ids.includes(e)),
    ee = e => {
        const t = S(e);
        return t && !t.grp && !t.lin
    };

function te(e) {
    return (m.lnOf.get(e) || []).filter(t => /\b(wife|husband)\b/i.test(t.label || "") || !t.label && /\b(wife|husband)\b/i.test(t.rev || "")).map(t => ({
        id: t.id,
        label: t.label || (/husband/i.test(t.rev) ? "Wife" : "Husband")
    }))
}

function currentEpisode() {
    if (document.body.dataset.scr !== "stepScr") return null;
    const eps = (b[y]?.eps || []).filter(n => n >= 1);
    return eps.length ? Math.max(...eps) : null
}

function familyVisible() {
    const ep = currentEpisode();
    return ep == null ? null : m.computeVisible(ep)
}

function xe(e) {
    const t = (m.lnOf.get(e) || []).find(s => /^mother$/i.test(s.label || "") || !s.label && /^(son|daughter)$/i.test(s.rev || "") && m.gender(S(s.id)) === "f");
    return t ? S(t.id) : null
}

function G(e) {
    if (e.sides && e.sides.length >= 2) return e.sides.slice(0, 2).map(t => ({
        en: t.en,
        ar: t.ar,
        ids: t.ids.filter(s => S(s))
    }));
    if ((e.pl || []).includes("badr")) {
        const t = (e.people || []).filter(ee),
            s = t.filter(a => S(a).badr === "M"),
            n = t.filter(a => S(a).badr === "Q");
        if (s.length && n.length) return [{
            en: "With the Muslims",
            ids: s
        }, {
            en: "With Quraysh",
            ids: n
        }]
    }
    return null
}

function st(e) {
    const t = e.src || [],
        s = t.some(i => i.k === "quran"),
        n = t.some(i => i.k === "hadith" && /Bukhari|Muslim/.test(i.l || "")),
        a = t.some(i => i.k === "hadith"),
        l = s && n ? "Qur'an + Sahih" : s ? "Qur'an" : n ? "Sahih hadith" : a ? "Hadith" : "Seerah report";
    return '<span class="chip ' + (s || n ? "c-t" : "") + '" title="The kinds of source this step cites">' + l + "</span>"
}
const de = e => (e.eps || []).length ? "Ep " + (e.eps.length > 1 ? Math.min(...e.eps) + "\u2013" + Math.max(...e.eps) : e.eps[0]) : "";

function A(e) {
    const t = q("#toast");
    t.textContent = e, t.hidden = !1, clearTimeout(A.t), A.t = setTimeout(() => t.hidden = !0, 2600)
}

function pe(e) {
    for (const t of ["#home", "#stepScr", "#qScr"]) q(t).hidden = t !== e;
    document.body.dataset.scr = e.slice(1);
    if (e !== "#stepScr") {
        stopAtmosphere();
        document.body.classList.remove("story-on");
    }
}

function se() {
    N(), stopAtmosphere(), document.body.classList.remove("story-on"), pe("#home"), Ee();
    try {
        history.replaceState(null, "", location.pathname + location.search)
    } catch {}
}

function Ee() {
    const e = v.get(),
        t = e.seen || {},
        s = e.pos && F.has(e.pos) ? e.pos : null,
        n = D.map(d => {
            const u = O(d.n),
                o = u.filter(M => t[M.id]).length,
                h = e.quiz?.[d.n],
                p = o === u.length ? "done" : o ? "now" : "next",
                r = h && h.best ? '<span class="tag t-t">Quiz ' + h.best + "/" + (h.total || 5) + "</span>" : o === u.length ? '<span class="tag t-o">Quiz waiting</span>' : "";
            return '<button class="chrow c-' + p + (s && k.get(s) === d.n ? " c-here" : "") + '" data-ch="' + d.n + '"><span class="chn">' + d.n + '</span><span class="cht"><b>' + c(d.en) + "</b><small>" + f(d.sub) + "</small>" + (o ? '<i class="bar"><i style="width:' + Math.round(100 * o / u.length) + '%"></i></i>' : "") + "</span>" + r + "</button>"
        }).join(""),
        a = s ? F.get(s) : null,
        storyBtn = '<button class="btn story-cta" data-act="storymode">Story Mode</button>',
        l = a ? '<div class="cont"><div class="k">Continue \xB7 Chapter ' + k.get(a.id) + " \xB7 Step " + (O(k.get(a.id)).indexOf(a) + 1) + " of " + O(k.get(a.id)).length + '</div><div class="ct">' + f(a.t) + '</div><div class="cont-acts"><button class="btn inv" data-go-step="' + a.id + '">Carry on</button>' + storyBtn + "</div></div>" : `<div class="cont"><div class="k">Bismillah</div><div class="ct">The life of the Prophet \uFDFA, step by step</div><p>Eight chapters, from the Ka'bah's founding to his passing \uFDFA. Chapter 1 opens in cinematic Story Mode, with Map, Family and Quiz one tap away.</p><div class="cont-acts"><button class="btn inv" data-ch="1">Begin</button>${storyBtn}</div></div>`,
        i = Object.values(e.wrong || {}).filter(d => d && d.n > 0).length;
    q("#home").innerHTML = '<div class="hm"><header class="hm-h"><div><div class="k">The Seerah <span lang="ar">\u0627\u0644\u0633\u064A\u0631\u0629 \u0627\u0644\u0646\u0628\u0648\u064A\u0629</span></div><h1>Your journey</h1></div><div class="ibs"><button class="ib story-ib" data-act="storymode" aria-label="Story Mode">Story</button><button class="ib" data-act="search" aria-label="Search">' + x.search + '</button><button class="ib" data-act="menu" aria-label="Menu">' + x.menu + "</button></div></header>" + l + '<div class="hm-q">' + (i ? '<button class="pill" data-act="review">Review \xB7 ' + i + " to look at again</button>" : '<button class="pill" data-act="review">Review</button>') + '<button class="pill story-pill" data-act="storymode">Story Mode</button><button class="pill" data-act="quizhub">Quiz</button><button class="pill" data-act="lessons">Lessons</button><button class="pill" data-act="bookmarks">Saved</button></div><div class="lbl">Eight chapters</div><div class="chs">' + n + `</div><p class="foot">Follows Yasir Qadhi's Seerah series. Every step names its sources; where reports differ, the app says so.</p></div>`
}

function C(e, t = {}) {
    e = Math.max(0, Math.min(b.length - 1, e));
    const s = b[y] ? k.get(b[y].id) : null;
    y = e;
    const n = b[e];
    v.set(a => {
        a.pos = n.id, a.posTs = Date.now(), a.seen[n.id] = 1
    }), N(), pe("#stepScr"), z = "map";
    if (t.story) {
        storyOn = true;
        classicPeek = false;
    }
    if (wantStory()) renderStory();
    else nt();
    try {
        history.replaceState(null, "", "#" + n.id)
    } catch {}
    if (!t.keepScroll) {
        const a = q("#sheetBody");
        a && (a.scrollTop = 0)
    }
}

function ae(e) {
    return we[e.id] ? "kids" : ke[e.id] ? "line" : Se[e.id] ? "clans" : X(e).length || (e.pl || []).some(t => W(t)) ? "map" : "life"
}

function X(e) {
    const t = [];
    for (const s of at())(s.from === e.id || (s.steps || []).includes(e.id)) && t.push({
        via: s.via,
        side: "a",
        label: s.en
    });
    for (const s of $e) s.ids.includes(e.id) && !t.length && t.push({
        via: s.via,
        side: "a",
        label: s.en
    });
    for (const s of Ye) s.ids.includes(e.id) && t.push({
        via: s.via,
        side: "b",
        label: s.en
    });
    return t
}
let je = [];
const at = () => je;

function wantStory() {
    return storyOn && !classicPeek && isChapter1Step(b[y]);
}

function storyPeopleHTML(e) {
    const M = (e.people || []).filter(ee);
    if (!M.length) return "";
    return `<div class="who"><span class="lbl">Who's here</span>` + M.map(T => '<button class="pp" data-go="' + c(T) + '"><b>' + c(E(T)) + "</b><small>" + c(I(S(T))) + "</small></button>").join("") + "</div>";
}

function renderStory() {
    const e = b[y],
        t = 1,
        s = b.filter(isChapter1Step),
        n = s.indexOf(e),
        scene = sceneForStep(e.id);
    if (!scene) {
        classicPeek = true;
        nt();
        return;
    }
    stopAtmosphere();
    document.body.classList.add("story-on");
    document.body.classList.remove("full");
    const host = q("#story");
    host.hidden = false;
    q("#vis").hidden = true;
    q("#topbar").hidden = true;
    q("#sheet").hidden = true;
    q("#fbar").hidden = true;
    const ay = ayahsForStep(e.id).map(v => ayahHTML(v, c)).join("");
    const src = (e.src || []).length ? '<p class="src-en">' + c(englishSource((e.src[0].l || e.src[0][0] || ""))) + "</p>" : "";
    const live = host.querySelector(".st-root");
    if (live) {
        const panel = host.querySelector("#storyPanelBody");
        if (panel) {
            host.querySelector(".st-meta small").textContent = (e.date || "") + " · Step " + (n + 1) + " of " + s.length;
            host.querySelector(".st-meta .bar>i").style.width = ((n + 1) / s.length * 100).toFixed(1) + "%";
            panel.innerHTML = '<div class="k">Chapter ' + t + ' · Story Mode</div><h1>' + f(e.t) + '</h1>' + evidenceStripHTML(e.id) + '<p class="st-sum">' + f(e.text) + "</p>" + storyPeopleHTML(e) + '<details class="st-src"><summary>Sources &amp; Reflection</summary>' + (e.rem ? '<div class="rem"><b>Remember</b>' + f(e.rem) + "</div>" : "") + ay + src + '<button class="lnk" data-act="more">Read more · where reports differ · sources ›</button></details>';
            const prev = host.querySelector('.st-nav [data-act="prev"]');
            if (prev) prev.disabled = y === 0;
            const go = host.querySelector('.st-nav [data-act="next"]');
            if (go) go.textContent = (n === s.length - 1 ? "Chapter 1 quiz" : "Next step") + " ›";
        }
        const disc = host.querySelector("#storyDisc");
        if (disc) disc.hidden = true;
        markDiscovery(host, null);
        if (lastStoryScene !== scene.id) crossfadeScene(host, scene);
        else {
            const hots = host.querySelector("#storyHots");
            if (hots) hots.innerHTML = hotspotButtonsHTML(scene);
        }
        lastStoryScene = scene.id;
        return;
    }
    host.innerHTML = storyHTML({
        step: {
            date: e.date,
            titleHTML: f(e.t),
            summaryHTML: f(e.text),
            rememberHTML: e.rem ? '<div class="rem"><b>Remember</b>' + f(e.rem) + "</div>" : ""
        },
        chapter: t,
        index: n,
        total: s.length,
        scene,
        peopleHTML: storyPeopleHTML(e),
        ayahHTML: ay,
        sourceHTML: src,
        extrasHTML: evidenceStripHTML(e.id),
        nextLabel: n === s.length - 1 ? "Chapter 1 quiz" : "Next step",
        prevDisabled: y === 0
    });
    if (lastStoryScene && lastStoryScene !== scene.id) {
        const img = host.querySelector("#storyImgA");
        if (img) img.src = scene.file;
    }
    lastStoryScene = scene.id;
    mountStory(host, scene);
    bindStorySwipe(host.querySelector("#storyStage"));
}

function openDiscovery(hotId) {
    const scene = sceneForStep(b[y]?.id);
    const hot = scene?.hotspots.find(h => h.id === hotId);
    const box = q("#storyDisc");
    if (!hot || !box) return;
    const ay = ayahsForStep(b[y].id).map(v => ayahHTML(v, c)).join("");
    box.innerHTML = discoveryHTML(hot, ay, storyPeopleHTML(b[y]));
    box.hidden = false;
    markDiscovery(q("#story"), hotId);
}

function bindStorySwipe(stage) {
    if (!stage || stage.dataset.swipeBound) return;
    stage.dataset.swipeBound = "1";
    let sx = null, sy = null;
    stage.addEventListener("touchstart", n => {
        if (n.target.closest(".st-hot, .st-disc, .st-card, .st-panel")) return;
        sx = n.touches[0].clientX;
        sy = n.touches[0].clientY;
    }, { passive: true });
    stage.addEventListener("touchend", n => {
        if (sx === null) return;
        const dx = n.changedTouches[0].clientX - sx;
        const dy = n.changedTouches[0].clientY - sy;
        sx = null;
        if (Y.length) return;
        if (Math.abs(dx) > 70 && Math.abs(dx) > Math.abs(dy) * 1.8) {
            if (dx < 0) document.querySelector('.st-nav [data-act="next"]')?.click();
            else if (y > 0) C(y - 1);
        }
    }, { passive: true });
}

function showClassic() {
    classicPeek = true;
    stopAtmosphere();
    document.body.classList.remove("story-on");
    const host = q("#story");
    if (host) {
        host.hidden = true;
        host.innerHTML = "";
    }
    lastStoryScene = null;
    q("#vis").hidden = false;
    q("#topbar").hidden = false;
    q("#sheet").hidden = false;
    nt();
}

function enterStoryMode() {
    storyOn = true;
    classicPeek = false;
    const first = O(1)[0];
    const pos = v.get().pos;
    if (pos && k.get(pos) === 1) C(R.get(pos));
    else if (document.body.dataset.scr === "stepScr" && isChapter1Step(b[y])) C(y);
    else if (first) C(R.get(first.id));
}

function nt() {
    document.body.classList.remove("story-on");
    stopAtmosphere();
    const storyHost = q("#story");
    if (storyHost) {
        storyHost.hidden = true;
    }
    q("#vis").hidden = false;
    q("#topbar").hidden = false;
    q("#sheet").hidden = false;
    const e = b[y],
        t = k.get(e.id),
        s = O(t),
        n = s.indexOf(e),
        a = U(t),
        l = tt(e.id),
        i = G(e),
        d = ae(e),
        u = v.get(),
        o = u.bm?.[e.id]?.on;
    q("#topbar").innerHTML = '<button class="tb-t" data-act="chapter" aria-label="Chapter overview"><span class="k">Chapter ' + t + " \xB7 " + c(a.en) + '</span><span class="n">Step ' + (n + 1) + " of " + s.length + '</span><i class="bar"><i style="width:' + ((n + 1) / s.length * 100).toFixed(1) + '%"></i></i></button>' + (isChapter1Step(e) ? '<button class="ib story-ib" data-act="storymode" aria-label="Story Mode">Story</button>' : "") + '<button class="ib" data-act="search" aria-label="Search">' + x.search + '</button><button class="ib" data-act="menu" aria-label="Menu">' + x.menu + "</button>";
    const h = (e.pl || []).map(W).filter(Boolean)[0],
        p = (h ? '<span class="chip c-t">' + c(h.en) + "</span>" : "") + '<span class="chip">' + c(e.date || "") + "</span>" + (e.eps && e.eps.length && Z[Math.min(...e.eps)]?.yt ? '<a class="chip c-l" href="' + c(Z[Math.min(...e.eps)].yt) + '" target="_blank" rel="noopener">' + x.play + de(e) + "</a>" : de(e) ? '<span class="chip">' + de(e) + "</span>" : "") + st(e),
        r = l ? '<div class="stg"><span>' + c(l.en) + " \xB7 part " + (l.ids.indexOf(e.id) + 1) + " of " + l.ids.length + "</span><i>" + l.ids.map(T => '<b class="' + (T === e.id ? "on" : R.get(T) < y ? "past" : "") + '" data-go-step="' + T + '" title="' + c(F.get(T)?.t || "") + '"></b>').join("") + "</i></div>" : "",
        M = (e.people || []).filter(ee);
    let g = "";
    if (i) {
        const T = (L, Oe) => '<div class="side ' + Oe + '"><h4>' + f(L.en) + "</h4>" + (L.ids.length ? L.ids.map(J => '<button data-go="' + c(J) + '">' + (S(J).grp ? c(S(J).en) : c(E(J))) + "</button>").join("") : '<span class="none">No one named</span>') + "</div>",
            H = M.filter(L => !i[0].ids.includes(L) && !i[1].ids.includes(L));
        g = '<div class="sides">' + T(i[0], "a") + T(i[1], "b") + "</div>" + (H.length ? '<div class="who"><span class="lbl">Also here</span>' + H.map(L => '<button class="pp" data-go="' + c(L) + '">' + c(E(L)) + "</button>").join("") + "</div>" : "")
    } else M.length && (g = `<div class="who"><span class="lbl">Who's here</span>` + M.map(T => '<button class="pp" data-go="' + c(T) + '"><b>' + c(E(T)) + "</b><small>" + c(I(S(T))) + "</small></button>").join("") + "</div>");
    const w = n === s.length - 1;
    const pic = photoHTML(photoForStep(e.id), c),
        ay = ayahsForStep(e.id).map(v => ayahHTML(v, c)).join(""),
        srcLine = (pic || ay) && (e.src || []).length ? '<p class="src-en">' + c(englishSource((e.src[0].l || e.src[0][0] || ""))) + "</p>" : "";
    q("#sheet").innerHTML = '<div class="grab" aria-hidden="true"></div><div class="sh-b" id="sheetBody">' + r + '<div class="chips">' + p + '</div><h1 class="st-t">' + f(e.t) + '</h1>' + pic + srcLine + '<p class="st-x">' + f(e.text) + "</p>" + ay + g + (e.rem ? '<div class="rem"><b>Remember</b>' + f(e.rem) + "</div>" : "") + '<div class="acts"><button class="lnk" data-act="more">' + (e.more ? "Read more \xB7 where reports differ \xB7 sources" : "Sources and the episode") + ' \u203A</button><button class="ib sm' + (o ? " on" : "") + '" data-act="bm" aria-pressed="' + !!o + '" aria-label="Save this step">' + x.bm + '</button></div></div><div class="nav"><button class="b" data-act="prev" aria-label="Previous step"' + (y === 0 ? " disabled" : "") + ">" + x.back + '</button><button class="go" data-act="next">' + (w ? "Chapter " + t + " quiz" : "Next step") + x.next + "</button></div>", q("#fbar").innerHTML = '<div class="fb-t"><span class="k">Step ' + (n + 1) + " of " + s.length + "</span><b>" + f(e.t) + '</b></div><button class="ib" data-act="prev" aria-label="Previous">' + x.back + '</button><button class="ib dark" data-act="next" aria-label="Next">' + x.next + "</button>", ne(d)
}

function Le(e) {
    return (e.people || []).filter(ee)
}

function it(e) {
    const t = Le(e);
    if (t.length < 2) return !1;
    const {
        roots: s,
        targets: n
    } = Ne(m, t);
    return s.length === 1 && n.size >= 2
}

function ne(e) {
    const t = b[y],
        s = q("#vis"),
        n = ["map", "life"].includes(e) && it(t),
        a = n ? '<div class="vtog" role="group" aria-label="View"><button data-v="map" class="' + (z === "map" ? "on" : "") + '">' + (e === "map" ? "Map" : "Timeline") + '</button><button data-v="family" class="' + (z === "family" ? "on" : "") + '">Family</button></div>' : "",
        l = '<button class="ib vfull" data-act="full" aria-label="' + (document.body.classList.contains("full") ? "Exit full screen" : "Full screen") + '">' + (document.body.classList.contains("full") ? x.unfull : x.full) + "</button>";
    let i = "";
    const d = n && z === "family" ? "family" : e;
    s.dataset.kind = d, d === "map" ? i = lt(t) : d === "family" ? i = familyStepHTML(t) : d === "kids" ? i = ct(t, we[t.id]) : d === "line" ? i = dt(ke[t.id], t.id === "s9" ? "muhammad" : "fihr") : d === "clans" ? i = pt(Se[t.id]) : i = ue(t);
    const trailTog = d === "map" ? '<button class="trail-tog' + (fullTrail ? " on" : "") + '" data-act="fulltrail" aria-pressed="' + fullTrail + '">Full trail</button>' : "";
    s.innerHTML = '<div class="v-in">' + i + "</div>" + trailTog + a + l, d === "family" && requestAnimationFrame(() => {
        const row = s.querySelector(".famv-sibs"),
            self = row && row.querySelector(".famv-self");
        if (row && self) row.scrollLeft = Math.max(0, self.offsetLeft - row.clientWidth / 2 + self.offsetWidth / 2);
        s.querySelectorAll(".famv-sibs").forEach(h => {
            const me = h.querySelector(".famv-self");
            if (me) h.scrollLeft = Math.max(0, me.offsetLeft - h.clientWidth / 2 + me.offsetWidth / 2);
        })
    }), d === "map" && requestAnimationFrame(() => animateMap(s))
}

function familyStepHTML(step) {
    const ids = Le(step);
    const focus = ids.includes(m.prophet?.id) ? m.prophet.id : ids[0];
    if (!focus) return ue(step);
    return `<div class="vcard fam-cine"><div class="vc-h"><b>Family</b><span>Parents, siblings, household</span></div>` + familyHTML(m, focus, {
        visible: familyVisible()
    }) + (ids.length > 1 ? '<div class="who"><span class="lbl">Also in this step</span>' + ids.filter(id => id !== focus).map(id => '<button class="pp" data-go="' + c(id) + '"><b>' + c(E(id)) + "</b><small>" + c(I(S(id))) + "</small></button>").join("") + "</div>" : "") + "</div>";
}

function ot(e) {
    const t = G(e),
        s = new Map;
    return t && (t[0].ids.forEach(n => s.set(n, "a")), t[1].ids.forEach(n => s.set(n, "b"))), n => s.get(n) || (t ? "n" : Re(S(n)?.st))
}

function lt(e) {
    const t = q("#vis"),
        s = t.clientWidth || 390,
        n = t.clientHeight || 400,
        a = document.body.classList.contains("full"),
        l = (_() ? 96 : 92) + 8,
        i = a ? 90 : _() ? 20 : 34,
        d = [],
        u = (e.pl || []).filter(o => W(o));
    const unlocked = unlockedPlaces(),
        trailAll = journeyTrail(),
        trail = fullTrail ? trailAll : trailAll.slice(-2);
    return ce({
        focus: u,
        routes: d,
        unlocked,
        trail,
        fullTrail,
        animate: true,
        w: s,
        h: n,
        topFrac: l / n,
        botFrac: i / n,
        aria: "Map for " + e.t,
        minSpan: u.some(o => ["jerusalem", "constantinople", "ctesiphon", "abyssinia", "egypt", "busra", "yemen", "najran", "yamamah"].includes(o)) || d.some(o => o.via.some(h => ["jerusalem", "constantinople", "ctesiphon", "abyssinia", "egypt", "busra", "yemen", "mutah", "tabuk"].includes(h))) ? 1600 : 1100
    })
}

function spoilerMaxEp() {
    const ep = currentEpisode();
    if (ep != null) return ep;
    const pos = v.get().pos;
    const step = pos && F.get(pos);
    const eps = (step?.eps || []).filter(n => n >= 1);
    return eps.length ? Math.max(...eps) : 999;
}

function stepUnlocked(step) {
    const max = spoilerMaxEp();
    const eps = (step.eps || []).filter(n => n >= 1);
    return !eps.length || Math.min(...eps) <= max;
}

function unlockedPlaces() {
    const ids = [];
    for (let i = 0; i <= y; i++) {
        const step = b[i];
        if (!stepUnlocked(step) && i < y) continue;
        for (const pl of step.pl || [])
            if (W(pl) && !ids.includes(pl)) ids.push(pl);
    }
    return ids;
}

function journeyTrail() {
    const ids = [];
    for (let i = 0; i <= y; i++) {
        const pl = (b[i].pl || []).find(p => W(p));
        if (pl && ids[ids.length - 1] !== pl) ids.push(pl);
    }
    return ids;
}

function ct(e, t) {
    const s = [...m.byId.values()].filter(o => ye(m, o) === t && !o.lin && !o.grp && !ze(o)).map(o => o.id),
        n = We(m, t, s),
        a = new Map;
    for (const o of n) {
        const h = xe(o),
            p = h ? h.id : "_";
        a.has(p) || a.set(p, []), a.get(p).push(o)
    }
    const l = ["#0F766E", "#2563EB", "#7C3AED", "#B45309", "#BE185D", "#0E7490", "#4D7C0F"];
    let i = 0;
    const d = [...a.entries()].map(([o, h]) => {
            const p = o === "_" ? "var(--muted)" : l[i++ % l.length],
                r = S(o);
            return '<div class="kg" style="--c:' + p + '"><div class="kg-m">' + (r ? '<button data-go="' + c(o) + '"><b>' + c(E(o)) + "</b></button>" + (r.cl && m.clanBy.get(r.cl) && !/other|unknown/i.test(m.clanBy.get(r.cl).en) ? " \xB7 " + c(m.clanBy.get(r.cl).en) : "") : "Mother not named in this data") + '</div><div class="kg-k">' + h.map(M => '<button class="kk' + ((e.people || []).includes(M) && !n.every(g => (e.people || []).includes(g)) ? " hi" : "") + '" data-go="' + c(M) + '">' + c(E(M)) + "</button>").join("") + "</div></div>"
        }).join(""),
        u = rt[e.id] || "";
    return '<div class="vcard"><div class="vc-h"><span class="who-p">' + c(E(t)) + ' <span lang="ar">' + c(Te(S(t))) + "</span></span><span>children, by mother</span></div>" + d + (u ? '<p class="vc-n">' + c(u) + "</p>" : `<p class="vc-n">From the family links in this app's data. Tap a name for the card.</p>`) + "</div>"
}
const rt = {
    s13: "Only the children who are in this app are shown: Ibn Hisham (ch. 25) names ten sons and six daughters, with their mothers. Tap a name for the card and its sources."
};

function dt(e, t) {
    const s = [];
    let n = S(t === "muhammad" ? m.prophet.id : t);
    const a = new Set;
    for (; n && !a.has(n.id) && (a.add(n.id), s.unshift(n), n.id !== e);) n = S(ye(m, n));
    return s[0]?.id !== e ? ue(b[y]) : '<div class="vcard"><div class="vc-h"><b>His line \uFDFA</b><span>' + c(E(s[0].id)) + " to " + c(E(s[s.length - 1].id)) + '</span></div><ol class="line">' + s.map(l => '<li><span class="ln-n">' + (l.lin ? "<b>" + c(E(l.id)) + "</b>" : '<button data-go="' + c(l.id) + '"><b>' + c(E(l.id)) + "</b></button>") + '</span><span class="ln-a" lang="ar">' + c(Te(l)) + "</span></li>").join("") + `</ol><p class="vc-n">The father line in this app's data. The full tree is in Menu \u203A Family trees and clans.</p></div>`
}

function pt(e) {
    const t = De.find(i => i.k === e);
    if (!t) return ue(b[y]);
    const s = _e(m),
        n = i => {
            if (!t.sides) return "c";
            for (const [u, , o] of t.sides)
                if (o && o.includes(i)) return u;
            const d = t.sides.find(u => u[2] === null);
            return d ? d[0] : "n"
        },
        a = t.sides ? '<div class="cl-key">' + t.sides.map(([i, d]) => '<span><i class="k ' + i + '"></i>' + c(d) + "</span>").join("") + (t.rest ? '<span><i class="k n"></i>' + c(t.rest) + "</span>" : "") + "</div>" : "",
        l = (t.src || []).map(i => '<a href="' + c(i.u) + '" target="_blank" rel="noopener">' + c(i.l.replace(/^Ibn Hisham, al-Sirah al-Nabawiyyah \(Arabic\), /, "Ibn Hisham, ")) + "</a>").join(" \xB7 ");
    return '<div class="vcard"><div class="vc-h"><b>' + c(t.title) + '</b></div><div class="cl">' + s.map(i => '<button class="clp s-' + n(i.id) + '" data-clan="' + c(i.clan) + '">' + c(i.name) + "</button>").join("") + "</div>" + a + (l ? '<p class="vc-n">Source: ' + l + "</p>" : "") + "</div>"
}

function ut(e) {
    const t = (e.src || []).filter(n => n.k === "quran");
    if (!t.length) return null;
    const s = [...String(e.text).matchAll(/“([^”]{12,320})”/g)].find(n => /reveal|verse|Qur'an|Surah|Allah (?:said|says|tells)|ayah/i.test(String(e.text).slice(Math.max(0, n.index - 110), n.index)));
    return {
        ref: t[0].l.replace(/^Qur'an\s*/, ""),
        u: t[0].u,
        quote: s ? s[1] : null
    }
}

function ue(e) {
    const t = e._age,
        s = t < 0 ? 0 : t / 63 * 100,
        n = b[y - 1],
        a = b[y + 1],
        l = [
            [0, "Birth"],
            [40, "Revelation"],
            [53, "Hijrah"],
            [63, ""]
        ],
        i = ut(e),
        d = i ? `<div class="vcard verse"><div class="lbl t">In the Qur'an \xB7 ` + c(i.ref) + "</div>" + (i.quote ? '<p class="vq">\u201C' + f(i.quote) + "\u201D</p>" : "") + (i.u ? '<a class="lnk" href="' + c(i.u) + '" target="_blank" rel="noopener">Read it on Quran.com \u203A</a>' : "") + "</div>" : "",
        u = '<div class="vcard' + (i && !_() ? " rib-c" : "") + '"><div class="lbl">Where this sits in his life \uFDFA</div><div class="rib"><i class="rb"></i><i class="rf" style="width:' + s.toFixed(1) + '%"></i>' + l.map(([o]) => '<i class="rt" style="left:' + o / 63 * 100 + '%"></i>').join("") + '<i class="rm" style="left:' + s.toFixed(1) + '%"></i></div><div class="rl"><span style="left:0">' + (t < 0 ? "Before his birth" : "Birth") + '</span><span style="left:' + (40 / 63 * 100).toFixed(1) + '%">Revelation \xB7 40</span><span style="left:' + (53 / 63 * 100).toFixed(1) + '%">Hijrah</span><span class="e">63</span></div>' + (i && !_() ? "" : '<div class="pn">' + (n ? '<button data-go-step="' + n.id + '"><small>Before</small>' + f(n.t) + "</button>" : "<span></span>") + '<div class="now"><small>Now \xB7 ' + c(e.date || "") + "</small>" + f(e.t) + "</div>" + (a ? '<button data-go-step="' + a.id + '"><small>Next</small>' + f(a.t) + "</button>" : "<span></span>") + "</div>") + "</div>";
    return '<div class="vstack">' + d + u + "</div>"
}

let clickLockUntil = 0,
    personHist = [];

function syncOverlays() {
    document.body.classList.toggle("ov-open", Y.length > 0);
    Y.forEach((el, i) => {
        const top = i === Y.length - 1;
        el.classList.toggle("under", !top);
        if (top) el.removeAttribute("inert");
        else el.setAttribute("inert", "");
        const back = el.querySelector(".ov-back");
        if (back) back.hidden = !(top && (Y.length > 1 || personHist.length));
    })
}

function B(e, t = "") {
    const s = document.createElement("div");
    return s.className = "ov " + t, s.innerHTML = '<div class="ov-bg" data-act="close"></div><div class="ov-p" role="dialog" aria-modal="true"><div class="grab" aria-hidden="true"></div><div class="ov-tools"><button class="ib ov-back" data-act="backov" aria-label="Back" hidden>' + x.back + '</button><button class="ib ov-x" data-act="close" aria-label="Close">' + x.close + '</button></div><div class="ov-b">' + e + "</div></div>", document.body.appendChild(s), Y.push(s), syncOverlays(), requestAnimationFrame(() => s.classList.add("in")), s.querySelector(".ov-p").setAttribute("tabindex", "-1"), s.querySelector(".ov-p").focus({
        preventScroll: !0
    }), s.querySelector(".ov-b")
}

function P() {
    const e = Y.pop();
    if (e?.classList.contains("person")) personHist = [];
    clickLockUntil = Date.now() + 380;
    e && (e.classList.remove("in"), setTimeout(() => e.remove(), 220));
    syncOverlays()
}

function N() {
    personHist = [];
    for (; Y.length;) P()
}

function personCardHTML(e) {
    const t = S(e);
    const n = "",
        d = (t.mo || []).map(([r, M]) => {
            const g = b.find(w => (w.people || []).includes(e) && (w.eps || []).includes(M));
            return {
                t: r,
                ep: M,
                st: g
            }
        }),
        u = b.filter(r => (r.people || []).includes(e) && stepUnlocked(r)),
        o = (d.length ? d.filter(r => !r.ep || r.ep <= spoilerMaxEp()).map(r => "<" + (r.st ? 'button data-go-step="' + r.st.id + '"' : "div") + ' class="mo"><span class="tag t-t">' + (r.st ? "Ch " + k.get(r.st.id) : "Ep " + r.ep) + "</span><span>" + f(r.t) + "</span>" + (r.st ? "<i>\u203A</i>" : "") + "</" + (r.st ? "button" : "div") + ">").join("") : "") || u.map(r => '<button data-go-step="' + r.id + '" class="mo"><span class="tag t-t">Ch ' + k.get(r.id) + "</span><span>" + f(r.t) + "</span><i>\u203A</i></button>").join(""),
        h = m.flagText(e) || t.lun || "";
    const era = e === m.prophet?.id ? "The Prophet ﷺ" : t.st === "anc" ? "Ancestor" : /wife|Mother of the Believers/i.test(t.rel || "") ? "Mother of the Believers" : t.badr ? "Companion era" : "Seerah";
    return '<div class="pc-banner"><div class="pc-arabesque" aria-hidden="true"></div><div class="pc-emblem" aria-hidden="true"></div><div class="pc-h"><span class="pc-badge">' + c(era) + (t.rel || t.sx ? " · " + c(I(t)) : "") + '</span><h2>' + c(E(e)) + '</h2><div class="pc-ar" lang="ar" dir="rtl">' + c(t.ar || "") + "</div>" + (m.honor(t) ? '<div class="pc-hon" lang="ar">' + c(m.honor(t)) + "</div>" : "") + '</div></div><p class="pc-r">' + [t.rel || t.sx ? f(t.rel || t.sx) : "", t.aka ? '<span class="t">' + c(t.aka) + "</span>" : ""].filter(Boolean).join(" \xB7 ") + "</p>" + familyHTML(m, e, {
        visible: familyVisible(),
        journey: o || '<p class="famv-empty">No unlocked milestone names this person yet.</p>'
    }) + n + (h ? '<div class="diff"><b>Note</b>' + f(h) + "</div>" : "") + me((t.src || []).map(src => Array.isArray(src) ? [englishSource(src[0]), src[1]] : src), "Sources for " + E(e))
}

function he(e) {
    const t = S(e);
    if (!t) return;
    if (t.grp) {
        oe("clans", t.cl);
        return
    }
    const html = personCardHTML(e),
        top = Y[Y.length - 1];
    if (top?.classList.contains("person")) {
        if (top.dataset.pid && top.dataset.pid !== e) personHist.push(top.dataset.pid);
        top.dataset.pid = e;
        const body = top.querySelector(".ov-b");
        body.innerHTML = html;
        body.scrollTop = 0;
        syncOverlays();
        ht(body);
        return
    }
    personHist = [];
    const p = B(html, "person");
    Y[Y.length - 1].dataset.pid = e;
    ht(p)
}

function backOverlay() {
    const top = Y[Y.length - 1];
    if (top?.classList.contains("person") && personHist.length) {
        const prev = personHist.pop();
        top.dataset.pid = prev;
        const body = top.querySelector(".ov-b");
        body.innerHTML = personCardHTML(prev);
        body.scrollTop = 0;
        syncOverlays();
        ht(body);
        return
    }
    P()
}

function ht(e) {
    requestAnimationFrame(() => {
        e.querySelectorAll(".kin-scroll").forEach(t => {
            t.scrollLeft = (t.scrollWidth - t.clientWidth) / 2
        });
        const row = e.querySelector(".famv-sibs"),
            self = row && row.querySelector(".famv-self");
        if (row && self) row.scrollLeft = Math.max(0, self.offsetLeft - row.clientWidth / 2 + self.offsetWidth / 2)
    })
}

function vt() {
    const e = b[y],
        t = e.more,
        s = v.get(),
        n = r => f(r).replace(/\[(\d+)\]/g, '<sup class="mref">[$1]</sup>'),
        a = t ? (t.secs || []).map(r => "<h3>" + f(r.h) + "</h3><p>" + n(r.p) + "</p>").join("") : "",
        l = t && (t.diff || []).length ? '<div class="diff"><b>Where reports differ</b><ul>' + t.diff.map(r => "<li>" + n(r) + "</li>").join("") + "</ul></div>" : "",
        i = t && (t.src || []).length ? '<div class="sec"><div class="lbl">References for the account above</div><ol class="refs">' + t.src.map(r => "<li>" + (r.u ? '<a href="' + c(r.u) + '" target="_blank" rel="noopener">' + c(englishSource(r.l)) + "</a>" : c(englishSource(r.l))) + "</li>").join("") + "</ol></div>" : "",
        d = (e.eps || []).map(r => Z[r]).filter(Boolean).map(r => '<div class="epl"><b>Episode ' + r.n + "</b><span>" + c(r.title) + '</span><span class="epa">' + (r.yt ? '<a href="' + c(r.yt) + '" target="_blank" rel="noopener">' + x.play + "Watch</a>" : "") + (r.url ? '<a href="' + c(r.url) + '" target="_blank" rel="noopener">Notes</a>' : "") + "</span></div>").join(""),
        u = s.notes?.[e.id]?.t || "",
        o = B('<div class="lbl">Step ' + (O(k.get(e.id)).indexOf(e) + 1) + " \xB7 Chapter " + k.get(e.id) + "</div><h2>" + f(e.t) + "</h2>" + (a ? '<div class="acc">' + a + "</div>" : `<p class="muted">There's no longer account for this step yet. Its sources are below.</p>`) + l + i + (d ? '<div class="sec"><div class="lbl">Listen again</div>' + d + "</div>" : "") + me((e.src || []).map(src => ({ ...src, l: englishSource(src.l) })), "Sources for this step") + '<div class="sec"><div class="lbl">My note</div><textarea id="noteTa" rows="4" placeholder="What struck you here?">' + c(u) + '</textarea><div class="nt-s" id="noteS"></div></div>', "more"),
        h = o.querySelector("#noteTa");
    let p;
    h.addEventListener("input", () => {
        clearTimeout(p), p = setTimeout(() => {
            v.set(r => {
                r.notes[e.id] = {
                    t: h.value,
                    ts: Date.now()
                }
            }), o.querySelector("#noteS").textContent = "Saved"
        }, 500)
    })
}

function ft() {
    const e = b[y];
    let t;
    v.set(n => {
        t = !n.bm[e.id]?.on, n.bm[e.id] = {
            on: t,
            ts: Date.now()
        }
    });
    const s = q('#sheet [data-act="bm"]');
    s.classList.toggle("on", t), s.setAttribute("aria-pressed", t), A(t ? "Saved to your list" : "Removed from saved")
}

function Ce() {
    const e = v.get(),
        t = e.theme || "auto",
        s = Object.values(e.wrong || {}).filter(a => a && a.n > 0).length,
        n = (a, l, i) => '<button class="mrow" data-act="' + a + '"><span>' + l + '</span><span class="mv">' + (i || "") + " \u203A</span></button>";
    B("<h2>Menu</h2>" + (document.body.dataset.scr === "stepScr" ? n("home", "Your journey", "All chapters") : "") + n("search", "Search", "People and steps") + n("review", "Review", s ? s + " to look at again" : "") + n("lessons", "Lessons", "") + n("bookmarks", "Saved and notes", "") + n("reference", "Family trees and clans", "For reference") + '<div class="mrow st"><span>Appearance</span><span class="seg" role="group">' + ["light", "dark", "auto"].map(a => '<button data-thm="' + a + '" class="' + (t === a ? "on" : "") + '">' + a[0].toUpperCase() + a.slice(1) + "</button>").join("") + "</span></div>" + (v.inClaude() ? '<div class="mrow st"><span>Your devices</span><span class="mv" id="syncSt">' + ie(v.syncStatus()) + "</span></div>" : n("sync", "Sync across devices", '<span id="syncSt">' + ie(v.syncStatus()) + "</span>")) + '<div id="instRow"></div>' + n("about", "Sources and about", ""), "menu"), mt()
}

function ie(e) {
    return v.inClaude() ? {
        synced: "In step on your phone, iPad and computer",
        syncing: "Saving to your Claude account\u2026",
        error: "Couldn't reach Claude; saved on this device",
        local: "Saved on this device"
    } [e] || "Saved on this device" : v.code() ? {
        synced: "On \xB7 up to date",
        syncing: "On \xB7 syncing",
        offline: "On \xB7 offline",
        error: "On \xB7 couldn't reach",
        local: "Off"
    } [e] || "On" : "Off"
}

function bt(e) {
    const t = document.querySelector("#syncSt");
    t && (t.textContent = ie(e))
}
async function mt() {
    try {
        const e = await self.claude?.use?.("desktop"),
            t = document.querySelector("#instRow");
        if (!e || !t || !e.install) return;
        const s = await e.install.state();
        s === "available" ? (t.innerHTML = '<button class="mrow" id="instBtn"><span>Install as an app on this computer</span><span class="mv">\u203A</span></button>', t.querySelector("#instBtn").onclick = () => e.install.request().catch(() => {})) : s === "installed" && e.install.open && (t.innerHTML = '<button class="mrow" id="instBtn"><span>Open the installed app</span><span class="mv">\u203A</span></button>', t.querySelector("#instBtn").onclick = () => e.install.open())
    } catch {}
}

function ve() {
    const e = v.code(),
        t = e ? location.origin + location.pathname + "#sync-" + e : "",
        s = B(e ? '<h2>Sync across devices</h2><p>Your place in the journey, quiz scores, saved steps and notes stay the same on every device that uses this code.</p><div class="code">' + c(v.pretty(e)) + '</div><p class="muted" id="syncSt">' + ie(v.syncStatus()) + '</p><div class="btns"><button class="btn" data-sync="copy">Copy link for another device</button><button class="btn ghost" data-sync="now">Sync now</button></div><p class="muted small">Open the link on your other phone, iPad or computer, or type the code there under Menu \u203A Sync. Keep the code private: anyone with it can see and change this progress.</p><input class="cplink" readonly value="' + c(t) + '" aria-label="Link for another device"><button class="lnk warn" data-sync="off">Stop syncing on this device</button>' : '<h2>Sync across devices</h2><p>Turn on sync to keep your place, quiz scores, saved steps and notes the same on your phone, iPad and computer. No account or email: you get a private code.</p><div class="btns"><button class="btn" data-sync="new">Turn on sync</button></div><div class="lbl">Already have a code?</div><div class="inrow"><input id="codeIn" placeholder="ABCD-EFGH-\u2026" autocapitalize="characters" autocomplete="off"><button class="btn ghost" data-sync="use">Use code</button></div><p class="muted small" id="syncErr"></p>', "sync");
    s.addEventListener("click", async n => {
        const a = n.target.closest("[data-sync]")?.dataset.sync;
        if (a) {
            if (a === "new" && (n.target.disabled = !0, await v.newCode(), P(), ve()), a === "use") try {
                await v.useCode(s.querySelector("#codeIn").value), P(), ve(), A("This device is now synced")
            } catch (l) {
                s.querySelector("#syncErr").textContent = l.message
            }
            if (a === "copy") try {
                await navigator.clipboard.writeText(t), A("Link copied")
            } catch {
                s.querySelector(".cplink").select(), A("Select and copy the link below")
            }
            a === "now" && v.pull(), a === "off" && (v.forget(), P(), A("Sync is off on this device. Your progress stays here."))
        }
    })
}

function gt() {
    const e = B('<h2>Search</h2><div class="sbox">' + x.search + '<input id="sq" type="search" placeholder="A person, place or moment \xB7 \u0627\u0628\u062D\u062B" autocomplete="off"></div><div id="sres"></div>', "search"),
        t = e.querySelector("#sq"),
        s = e.querySelector("#sres"),
        n = m.people.filter(i => !i.grp).map(i => ({
            p: i,
            k: [i.en, i.ar, i.aka].map(Q).join(" ")
        })),
        a = b.map(i => ({
            s: i,
            k: Q(i.t + " " + i.text)
        })),
        l = () => {
            const i = Q(t.value);
            if (i.length < 2) {
                s.innerHTML = '<p class="muted">Type at least two letters.</p>';
                return
            }
            const d = n.filter(o => o.k.includes(i)).sort((o, h) => (Q(o.p.en).startsWith(i) ? -1 : 0) - (Q(h.p.en).startsWith(i) ? -1 : 0)).slice(0, 8),
                u = a.filter(o => o.k.includes(i)).slice(0, 12);
            s.innerHTML = (d.length ? '<div class="lbl">People</div>' + d.map(o => '<button class="sr" data-go="' + c(o.p.id) + '"><b>' + c(o.p.en) + "</b><small>" + c(I(o.p)) + "</small></button>").join("") : "") + (u.length ? '<div class="lbl">Steps</div>' + u.map(o => '<button class="sr" data-go-step="' + o.s.id + '"><b>' + f(o.s.t) + "</b><small>Chapter " + k.get(o.s.id) + " \xB7 " + c(o.s.date || "") + "</small></button>").join("") : "") || '<p class="muted">Nothing found for that.</p>'
        };
    t.addEventListener("input", l), setTimeout(() => t.focus(), 250), l()
}

function yt() {
    const e = v.get(),
        t = D.map(s => {
            const n = O(s.n).filter(a => a.rem);
            return '<div class="sec"><div class="lbl">Chapter ' + s.n + " \xB7 " + c(s.en) + "</div>" + n.map(a => '<button class="les' + (e.seen[a.id] ? "" : " unseen") + '" data-go-step="' + a.id + '"><b>' + f(a.rem) + "</b><small>" + f(a.t) + "</small></button>").join("") + "</div>"
        }).join("");
    B('<h2>Lessons</h2><p class="muted">The \u201CRemember\u201D line from every step, chapter by chapter. Tap one to open its step.</p>' + t, "list")
}

function wt() {
    const e = v.get(),
        t = b.filter(s => e.bm[s.id]?.on || (e.notes[s.id]?.t || "").trim()).map(s => s.id);
    B("<h2>Saved and notes</h2>" + (t.length ? t.map(s => {
        const n = F.get(s),
            a = (e.notes[s]?.t || "").trim();
        return '<button class="les" data-go-step="' + s + '"><b>' + f(n.t) + "</b><small>Chapter " + k.get(s) + (e.bm[s]?.on ? " \xB7 saved" : "") + "</small>" + (a ? '<span class="nt">' + c(a) + "</span>" : "") + "</button>"
    }).join("") : '<p class="muted">Nothing saved yet. Tap the bookmark on any step to keep it here, or write a note under \u201CRead more\u201D.</p>'), "list")
}

function kt() {
    B(`<h2>Sources and about</h2><p>A personal study companion that follows Yasir Qadhi's Seerah series, step by step. Every step names what it rests on: the Qur'an, hadith (with grades where given) and the classical Seerah books, mainly Ibn Hisham's Life of the Messenger of Allah, based on Ibn Ishaq. Where reports differ, the app shows each and doesn't choose. Arabic titles are given with a plain English description.</p><p>Chapter 1 can be explored in cinematic Story Mode: environment paintings only, with no depiction of any person. The map is a self-contained historical drawing of the 6th–7th century world around the Hijaz, not to scale; places marked “approx.” have uncertain locations. Family cards show parents, the person with siblings on one row, then spouses, children and that person's journey, without connector lines.</p><p>Anchor steps show bundled landscape and site photographs from Wikimedia Commons, with credit, and verified Qur'an passages with M.A.S. Abdel Haleem's English.</p><p class="muted small">Episode links open the lecture on YouTube and the lecture notes at arqadhi.blogspot.com. Fonts: Inter and Noto Naskh Arabic (SIL Open Font License).</p>`, "list")
}

function oe(e = "tree", t) {
    const s = B('<h2>Family trees and clans</h2><div class="seg wide" id="refSeg"><button data-rt="tree">His line</button><button data-rt="clans">Clans</button><button data-rt="nasab">Nasab</button></div><div id="refBody"><div class="pane" id="vTree"></div><div class="pane" id="vClans" hidden></div><div class="pane" id="pNasab" hidden></div></div>', "ref"),
        n = new Set(m.people.map(l => l.id));
    for (const l of m.lin) n.add(l.id);
    V = Pe({
        getModel: () => m,
        vis: () => n,
        onTap: l => he(l),
        sub: l => I(S(l)),
        spouses: l => te(l),
        onTab: l => a(l)
    }), Me = Qe({
        root: s.querySelector("#pNasab"),
        getModel: () => m,
        onClan: l => {
            a("clans"), V.openClan(l)
        },
        onStep: l => C(R.get(l))
    });
    const a = l => {
        s.querySelectorAll("[data-rt]").forEach(i => i.classList.toggle("on", i.dataset.rt === l)), s.querySelector("#vTree").hidden = l !== "tree", s.querySelector("#vClans").hidden = l !== "clans", s.querySelector("#pNasab").hidden = l !== "nasab", l === "nasab" ? Me.render() : V.setTab(l)
    };
    s.querySelector("#refSeg").addEventListener("click", l => {
        const i = l.target.closest("[data-rt]");
        i && a(i.dataset.rt)
    }), V.render(), a(e === "clans" ? "clans" : e === "nasab" ? "nasab" : "tree"), t && V.openClan(t)
}

function Be(e) {
    const t = U(e),
        s = O(e),
        n = v.get(),
        a = new Map;
    s.forEach(p => (p.people || []).filter(ee).forEach(r => {
        r !== m.prophet.id && a.set(r, (a.get(r) || 0) + 1)
    }));
    const l = [...a.entries()].sort((p, r) => r[1] - p[1]).slice(0, 8).map(([p]) => p),
        i = ["constantinople", "ctesiphon", "busra", "jerusalem", "egypt", "abyssinia", "yemen", "najran", "yamamah", "mutah", "tabuk"],
        d = [...new Set(s.flatMap(p => p.pl || []))].filter(p => W(p) && !i.includes(p)),
        u = (_() ? Math.min(innerWidth * .92, 640) : innerWidth) - 40,
        o = s.filter(p => n.seen[p.id]).length,
        h = s.find(p => !n.seen[p.id]) || s[0];
    B('<div class="lbl t">Chapter ' + e + '</div><h2 class="big">' + c(t.en) + ' <span lang="ar" class="arh">' + c(t.ar) + '</span></h2><p class="muted">' + f(t.sub) + " \xB7 " + s.length + " steps" + (o ? " \xB7 " + o + " read" : "") + "</p>" + (d.length ? '<div class="chmap">' + ce({
        focus: d,
        w: u,
        h: 190,
        pad: .5,
        minSpan: 900,
        aria: "Places in this chapter"
    }) + "</div>" : "") + (l.length ? '<div class="sec"><div class="lbl">People to watch for</div><div class="who">' + l.map(p => '<button class="pp" data-go="' + c(p) + '"><b>' + c(E(p)) + "</b><small>" + c(I(S(p))) + "</small></button>").join("") + "</div></div>" : "") + '<div class="btns"><button class="btn" data-go-step="' + h.id + '">' + (o ? o === s.length ? "Read it again" : "Carry on" : "Begin chapter " + e) + "</button>" + (o === s.length ? '<button class="btn ghost" data-quiz="' + e + '">Take the quiz</button>' : "") + '</div><div class="sec"><div class="lbl">Steps</div><ol class="stl">' + s.map(p => '<li><button data-go-step="' + p.id + '" class="' + (n.seen[p.id] ? "seen" : "") + (b[y]?.id === p.id && document.body.dataset.scr === "stepScr" ? " here" : "") + '">' + f(p.t) + "</button></li>").join("") + "</ol></div>", "chapter")
}
let j = null;

function currentMaxChapter() {
    const ep = spoilerMaxEp();
    const posId = v.get().pos;
    const posIdx = posId && R.has(posId) ? R.get(posId) : (document.body.dataset.scr === "stepScr" ? y : 0);
    let max = 1;
    b.forEach((step, idx) => {
        const eps = (step.eps || []).filter(n => n >= 1);
        const open = eps.length ? Math.min(...eps) <= ep : idx <= posIdx;
        if (open) max = Math.max(max, k.get(step.id) || 1);
    });
    return Math.min(8, max);
}

function missedIds() {
    return Object.entries(v.get().wrong || {}).filter(([, i]) => i && i.n > 0).map(([i]) => i);
}

function openQuizHub() {
    N();
    const max = currentMaxChapter(),
        unlocked = re.count(max),
        missed = missedIds().filter(id => String(id).startsWith("q")).length,
        mastery = v.get().mastery || {},
        badges = D.map(ch => {
            const m = mastery[ch.n] || 0;
            return '<span class="qbadge' + (m ? " on" : "") + '">Ch ' + ch.n + (m ? " · " + m + "%" : "") + "</span>";
        }).join("");
    pe("#qScr");
    q("#qScr").innerHTML = `<div class="qw"><div class="qh"><button class="ib" data-act="qclose" aria-label="Close quiz">${x.close}</button><div class="qp"><div class="k">Quiz</div><b>Study the Seerah</b></div></div><p class="muted">${unlocked} questions are unlocked up to chapter ${max}. Later chapters stay hidden until you reach them.</p><div class="qmodes"><button class="btn" data-act="qmode" data-mode="sprint">Quick 5-question sprint</button><button class="btn ghost" data-act="qmode" data-mode="deep">Chapter deep dive</button><button class="btn ghost" data-act="qmode" data-mode="family">Family &amp; companions</button><button class="btn ghost" data-act="qmode" data-mode="map">Map &amp; places</button><button class="btn ghost" data-act="qmode" data-mode="missed"${missed ? "" : " disabled"}>Review missed${missed ? " · " + missed : ""}</button></div><div class="lbl">Chapter filter</div><div class="qchaps"><button class="pill on" data-qch="0">All unlocked</button>${D.filter(ch => ch.n <= max).map(ch => `<button class="pill" data-qch="${ch.n}">Ch ${ch.n}</button>`).join("")}</div><div class="lbl">Chapter mastery</div><div class="qbadges">${badges}</div></div>`;
    q("#qScr").dataset.chapter = "0";
}

function startMode(mode) {
    const chapter = +(q("#qScr")?.dataset.chapter || 0);
    const max = currentMaxChapter();
    const n = re.modeRound(mode, {
        chapter: chapter || 0,
        maxChapter: chapter || max,
        missed: missedIds()
    });
    if (!n.length) {
        A(mode === "missed" ? "No missed questions yet" : "Not enough unlocked questions for that mode");
        return;
    }
    j = {
        n: chapter || max,
        review: mode === "missed",
        mode,
        qs: n,
        i: 0,
        right: 0,
        missed: [],
        picked: null,
        streak: v.get().streak || 0
    }, pe("#qScr"), fe();
}

function le(e, t = !1) {
    N();
    let n;
    if (t) n = re.modeRound("missed", { missed: missedIds(), maxChapter: 8 });
    else n = re.round(e, 5);
    if (!n.length) {
        A("Not enough to ask about yet");
        return
    }
    j = {
        n: e,
        review: t,
        mode: t ? "missed" : "chapter",
        qs: n,
        i: 0,
        right: 0,
        missed: [],
        picked: null,
        streak: v.get().streak || 0
    }, pe("#qScr"), fe()
}

function fe() {
    const {
        qs: e,
        i: t,
        n: s,
        review: n
    } = j, a = e[t], l = '<div class="qh"><button class="ib" data-act="qclose" aria-label="Close quiz">' + x.close + '</button><div class="qp"><div class="k">' + (j.mode && j.mode !== "chapter" ? ({sprint:"Quick sprint",deep:"Chapter deep dive",family:"Family & companions",map:"Map & places",missed:"Review missed"}[j.mode] || "Quiz") : (n ? "Review" : "End of chapter " + s + " \xB7 " + c(U(s).en))) + '</div><i class="bar"><i style="width:' + (t + (j.picked !== null ? 1 : 0)) / e.length * 100 + '%"></i></i></div><b>' + (t + 1) + " / " + e.length + '</b><span class="qstreak">Streak ' + (j.streak || 0) + "</span></div>", i = a.step ? F.get(a.step) : null, d = i && (i.pl || []).some(p => W(p)) && a.id.startsWith("pl|") === !1 ? '<div class="qmap">' + ce({
        focus: i.pl.filter(p => W(p)),
        routes: X(i).map(p => ({
            ...p,
            label: ""
        })),
        w: Math.min(innerWidth, 560) - 32,
        h: 150,
        pad: .6
    }) + "</div>" : "", u = j.picked, o = a.choices.map((p, r) => {
        const M = p === a.answer;
        let g = "";
        return u !== null && (g = M ? "ok" : r === u ? "no" : "dim"), '<button class="qc ' + g + '" data-pick="' + r + '"' + (u !== null ? " disabled" : "") + "><i></i><span>" + f(p) + "</span></button>"
    }).join(""), h = u !== null ? '<div class="qfb ' + (a.choices[u] === a.answer ? "ok" : "no") + '"><b>' + (a.choices[u] === a.answer ? "Right." : "Not quite.") + "</b> " + (a.choices[u] === a.answer ? "" : "It's " + f(String(a.answer).replace(/[.\s]+$/, "")) + ". ") + f(a.explain || "") + (a.quran ? ' <a class="lnk" href="' + c(a.quran) + '" target="_blank" rel="noopener">Read on Quran.com</a>' : "") + (a.step ? ' <button class="lnk" data-peek="' + a.step + '">See the step</button>' : a.pid ? ' <button class="lnk" data-go="' + c(a.pid) + '">See who</button>' : "") + '</div><button class="btn wide" data-act="qnext">' + (t === e.length - 1 ? "See how you did" : "Next question") + "</button>" : "";
    q("#qScr").innerHTML = '<div class="qw">' + l + '<div class="qcard">' + d + '<div class="qt">' + f(a.prompt) + (a.sub ? "<small>" + f(a.sub) + "</small>" : "") + '</div></div><div class="qcs">' + o + "</div>" + h + "</div>"
}

function St(e) {
    const t = j.qs[j.i];
    j.picked = e;
    const s = t.choices[e] === t.answer;
    s ? j.right++ : j.missed.push(t), j.streak = s ? (j.streak || 0) + 1 : 0, v.set(n => {
        const a = n.wrong[t.id] || {
            n: 0
        };
        n.wrong[t.id] = {
            n: s ? Math.max(0, a.n - 1) : a.n + 1,
            ts: Date.now()
        };
        n.streak = j.streak;
        n.streakTs = Date.now();
    }), fe()
}

function Mt() {
    if (j.i < j.qs.length - 1) {
        j.i++, j.picked = null, fe();
        return
    }
    const {
        n: e,
        review: t,
        right: s,
        qs: n,
        missed: a
    } = j;
    t || v.set(i => {
        const d = i.quiz[e] || {};
        i.quiz[e] = {
            best: Math.max(d.best || 0, s),
            last: s,
            total: n.length,
            ts: Date.now()
        };
        i.mastery = i.mastery || {};
        i.mastery[e] = Math.max(i.mastery[e] || 0, Math.round(100 * s / n.length));
    });
    const l = !t && e < 8 ? U(e + 1) : null;
    q("#qScr").innerHTML = '<div class="qw done"><div class="qdn"><div class="lbl t">' + (t ? "Review done" : "Round complete") + '</div><h2 class="big">' + (t ? "Well done" : (e && U(e) ? c(U(e).en) : "Quiz")) + '</h2><div class="dots">' + n.map((i, d) => '<i class="' + (a.some(m => m.id === i.id) ? "" : "on") + '"></i>').join("") + '</div><div class="sc">' + s + " of " + n.length + " right · streak " + (j.streak || 0) + "</div>" + (a.length ? '<div class="vcard l"><div class="lbl">Worth another look</div>' + a.map(i => '<div class="ms"><b>' + f(i.prompt) + "</b>" + (i.sub ? "<small>" + f(i.sub) + "</small>" : "") + "<span>Answer: " + f(i.answer) + (i.step ? ' \xB7 <button class="lnk" data-go-step="' + i.step + '">open the step</button>' : "") + "</span></div>").join("") + '<p class="muted small">These stay in Review missed until you get them right.</p></div>' : "") + (t ? "" : `<button class="lnk" data-act="lessons">This chapter's lessons \u203A</button>`) + '</div><div class="btns col">' + (a.length ? '<button class="btn" data-act="review">Retry missed</button>' : "") + '<button class="btn" data-act="quizhub">Next round</button>' + (l ? '<button class="btn ghost" data-ch="' + (e + 1) + '">Start chapter ' + (e + 1) + ": " + c(l.en) + "</button>" : "") + (!t && e === 8 ? '<button class="btn ghost" data-act="home">Back to your journey</button>' : "") + (t ? "" : '<button class="btn ghost" data-quiz="' + e + '">Try the quiz again</button>') + '<button class="btn ghost" data-act="home">All chapters</button></div></div>'
}

function inspectPlace(id) {
    const place = W(id);
    if (!place) return;
    const steps = b.filter(s => (s.pl || []).includes(id) && stepUnlocked(s));
    B('<div class="lbl">Place</div><h2>' + c(place.en) + '</h2><p class="muted" lang="ar" dir="rtl">' + c(place.ar || "") + "</p><p>" + (place.approx ? "This pin is approximate. " : "") + "Unlocked milestones at this place:</p>" + (steps.length ? steps.map(s => '<button class="mo" data-go-step="' + s.id + '"><span class="tag t-t">Ch ' + k.get(s.id) + "</span><span>" + f(s.t) + "</span><i>›</i></button>").join("") : '<p class="muted">No unlocked milestone is tied to this pin yet.</p>'), "list");
}

function be(e) {
    const t = e === "auto" || !e ? matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light" : e;
    document.documentElement.dataset.theme !== t && (document.documentElement.dataset.theme = t, document.querySelector("meta[name=theme-color]").content = t === "dark" ? "#0c0a08" : "#1a140e")
}
matchMedia("(prefers-color-scheme: dark)").addEventListener?.("change", () => be(v.get().theme));

function Fe(e) {
    document.body.classList.toggle("full", e), ne(ae(b[y]))
}

function qt() {
    document.addEventListener("click", n => {
        if (Date.now() < clickLockUntil) {
            n.preventDefault();
            n.stopPropagation();
            return
        }
        const top = Y[Y.length - 1];
        if (top && !top.contains(n.target)) return;
        const a = n.target,
            hot = a.closest("[data-hot]");
        if (hot) {
            n.preventDefault(), openDiscovery(hot.dataset.hot);
            return
        }
        const place = a.closest("[data-place]");
        if (place) {
            n.preventDefault(), inspectPlace(place.dataset.place);
            return
        }
        const qch = a.closest("[data-qch]");
        if (qch) {
            q("#qScr").dataset.chapter = qch.dataset.qch;
            q("#qScr").querySelectorAll("[data-qch]").forEach(btn => btn.classList.toggle("on", btn === qch));
            return
        }
        const modeBtn = a.closest("[data-mode]");
        if (modeBtn) {
            startMode(modeBtn.dataset.mode);
            return
        }
        const l = a.closest("[data-go]");
        if (l) {
            n.preventDefault(), he(l.dataset.go);
            return
        }
        const i = a.closest("[data-go-step]");
        if (i) {
            n.preventDefault(), C(R.get(i.dataset.goStep));
            return
        }
        const d = a.closest("[data-peek]");
        if (d) {
            Tt(d.dataset.peek);
            return
        }
        const u = a.closest("[data-ch]");
        if (u) {
            const w = +u.dataset.ch,
                T = v.get(),
                H = O(w);
            !H.some(L => T.seen[L.id]) || a.closest(".chrow") ? Be(w) : C(R.get((H.find(L => !T.seen[L.id]) || H[0]).id));
            return
        }
        const o = a.closest("[data-quiz]");
        if (o) {
            le(+o.dataset.quiz);
            return
        }
        const h = a.closest("[data-clan]");
        if (h && !a.closest("#pNasab")) {
            oe("clans", h.dataset.clan);
            return
        }
        const p = a.closest("[data-pick]");
        if (p) {
            St(+p.dataset.pick);
            return
        }
        const r = a.closest("[data-thm]");
        if (r) {
            v.set(w => {
                w.theme = r.dataset.thm, w.themeTs = Date.now()
            }), r.parentElement.querySelectorAll("button").forEach(w => w.classList.toggle("on", w === r));
            return
        }
        const M = a.closest("[data-v]");
        if (M) {
            z = M.dataset.v, ne(ae(b[y]));
            return
        }
        const g = a.closest("[data-act]")?.dataset.act;
        if (g)
            if (g === "close") P();
            else if (g === "backov") backOverlay();
            else if (g === "hot-close") {
                const box = q("#storyDisc");
                if (box) box.hidden = true;
                markDiscovery(q("#story"), null);
            } else if (g === "storymode") enterStoryMode();
            else if (g === "story-classic") showClassic();
            else if (g === "story-map") {
                showClassic();
                z = "map";
                ne("map");
            } else if (g === "story-family") {
                he(m.prophet?.id || (b[y].people || []).find(ee));
            } else if (g === "fulltrail") {
                fullTrail = !fullTrail;
                ne(ae(b[y]));
            }             else if (g === "next") {
            const w = b[y];
            if (wantStory()) {
                const pre = b.filter(isChapter1Step);
                pre.indexOf(w) === pre.length - 1 ? le(1) : C(y + 1);
            } else {
                const T = k.get(w.id),
                    H = O(T);
                H.indexOf(w) === H.length - 1 ? le(T) : C(y + 1)
            }
        } else g === "prev" ? C(y - 1) : g === "menu" ? Ce() : g === "search" ? (N(), gt()) : g === "home" ? se() : g === "chapter" ? Be(k.get(b[y].id)) : g === "more" ? vt() : g === "bm" ? ft() : g === "full" ? Fe(!document.body.classList.contains("full")) : g === "review" ? le(0, !0) : g === "lessons" ? (N(), yt()) : g === "bookmarks" ? (N(), wt()) : g === "reference" ? (N(), oe()) : g === "about" ? (N(), kt()) : g === "sync" ? (N(), ve()) : g === "qnext" ? Mt() : g === "quizhub" ? openQuizHub() : g === "qclose" && (j = null, v.get().pos && F.has(v.get().pos) ? C(R.get(v.get().pos)) : se())
    }), document.addEventListener("keydown", n => {
        if (n.key === "Escape") {
            Y.length ? P() : document.body.classList.contains("full") && Fe(!1);
            return
        }
        Y.length || document.body.dataset.scr !== "stepScr" || /INPUT|TEXTAREA/.test(document.activeElement?.tagName) || (n.key === "ArrowRight" && (document.querySelector('.st-nav [data-act="next"]') || document.querySelector('#sheet [data-act="next"]'))?.click(), n.key === "ArrowLeft" && y > 0 && C(y - 1))
    });
    let e = null,
        t = null,
        swipeFromChrome = !1,
        sheetScroll = 0;
    q("#sheet").addEventListener("touchstart", n => {
        e = n.touches[0].clientX, t = n.touches[0].clientY;
        swipeFromChrome = !!n.target.closest(".grab, .nav");
        sheetScroll = q("#sheetBody")?.scrollTop || 0
    }, {
        passive: !0
    }), q("#sheet").addEventListener("touchend", n => {
        if (e === null) return;
        const a = n.changedTouches[0].clientX - e,
            l = n.changedTouches[0].clientY - t,
            scrolled = Math.abs((q("#sheetBody")?.scrollTop || 0) - sheetScroll) > 8;
        e = null;
        if (Y.length || !swipeFromChrome || scrolled) return;
        Math.abs(a) > 80 && Math.abs(a) > Math.abs(l) * 2.2 && (a < 0 ? document.querySelector('#sheet [data-act="next"]').click() : y > 0 && C(y - 1))
    }, {
        passive: !0
    });
    document.addEventListener("touchmove", n => {
        if (!Y.length) return;
        const body = Y[Y.length - 1].querySelector(".ov-b");
        if (body && body.contains(n.target)) return;
        if (n.target.closest(".ov-p")) return;
        n.preventDefault()
    }, {
        passive: !1
    });
    let s;
    addEventListener("resize", () => {
        clearTimeout(s), s = setTimeout(() => {
            document.body.dataset.scr === "stepScr" && ne(ae(b[y]))
        }, 120)
    })
}

function Tt(e) {
    const t = F.get(e);
    B('<div class="lbl">Chapter ' + k.get(e) + "</div><h2>" + f(t.t) + '</h2><p class="st-x">' + f(t.text) + "</p>" + (t.rem ? '<div class="rem"><b>Remember</b>' + f(t.rem) + "</div>" : ""), "list")
}
Ze();
