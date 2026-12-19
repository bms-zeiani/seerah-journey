import { esc as F } from "./model.js";

let r = null;
let lastBox = null;
const _ = s => { r = s; };
const P = s => (r?.places || []).find(y => y.id === s);

function pathFrom(points) {
    if (points.length < 2) return "";
    let b = "M" + points[0].x + "," + points[0].y;
    for (let o = 1; o < points.length; o++) {
        const l = points[o - 1], i = points[o], k = (l.x + i.x) / 2, c = (l.y + i.y) / 2;
        const p = i.x - l.x, N = i.y - l.y, j = Math.hypot(p, N) || 1, O = j * 0.1;
        b += " Q" + (k - N / j * O).toFixed(0) + "," + (c + p / j * O).toFixed(0) + " " + i.x + "," + i.y;
    }
    return b;
}

function $(s) {
    if (!r) return "";
    const y = s.w || 390, Q = s.h || 420, x = [];
    const v = t => { const n = P(t); n && x.push(n); };
    (s.focus || []).forEach(v);
    (s.routes || []).forEach(t => t.via.forEach(v));
    (s.unlocked || []).forEach(v);
    (s.trail || []).forEach(v);
    x.length || v("makkah");
    let S = Math.min(...x.map(t => t.x)), z = Math.max(...x.map(t => t.x)), E = Math.min(...x.map(t => t.y)), H = Math.max(...x.map(t => t.y));
    const B = s.minSpan || 1100;
    let U = (S + z) / 2, X = (E + H) / 2, g = Math.max(z - S, B), d = Math.max(H - E, B * .6);
    const L = s.pad ?? .42;
    g *= 1 + L;
    d *= 1 + L;
    const u = y / Q;
    g / d > u ? d = g / u : g = d * u;
    const R = s.topFrac || 0, Z = s.botFrac || 0, W = 1 - R - Z, m = d / Math.max(.35, W), h = m * u, M = U - h / 2, w = X - m * (R + W / 2), q = h / y;
    const a = t => +(t * q).toFixed(1);
    const D = (r.land || []).map(t => {
        let n = "";
        for (let e = 0; e < t.length; e += 2) n += (e ? "L" : "M") + t[e] + "," + t[e + 1];
        return '<path class="m-land" d="' + n + 'Z"/>';
    }).join("");
    const A = t => t.x > M - a(40) && t.x < M + h + a(40) && t.y > w - a(40) && t.y < w + m + a(40);
    const I = (r.regions || []).filter(A).map(t =>
        '<g class="m-regb"><text class="m-reg" x="' + t.x + '" y="' + t.y + '" font-size="' + a(11) + '" letter-spacing="' + a(2.4) + '" text-anchor="middle">' + F(t.en.toUpperCase()) + '</text>' +
        (t.ar ? '<text class="m-regar" x="' + t.x + '" y="' + (t.y + a(16)) + '" font-size="' + a(12) + '" text-anchor="middle" lang="ar">' + F(t.ar) + "</text>" : "") + "</g>"
    ).join("");

    const ridges = [
        [[-180, 420], [-40, -200], [80, -780], [40, -1400], [-90, -1900]],
        [[220, 380], [360, -80], [520, -420], [700, -200]],
        [[900, 80], [1180, -260], [1500, -700]]
    ].map(line => '<path class="m-ridge" d="' + line.map((p, i) => (i ? "L" : "M") + p[0] + "," + p[1]).join(" ") + '"/>').join("");

    const caravan = [
        ["makkah", "madinah"],
        ["makkah", "taif"],
        ["makkah", "busra"],
        ["makkah", "yemen"],
        ["madinah", "badr"],
        ["madinah", "khaybar"]
    ].map(pair => {
        if (!s.fullTrail) return "";
        const pts = pair.map(P).filter(Boolean);
        return pts.length === 2 ? '<path class="m-caravan" d="' + pathFrom(pts) + '"/>' : "";
    }).join("");

    let V = "", Y = "", C = "";
    if (s.fullTrail) {
        (s.routes || []).forEach((t, n) => {
            const e = t.via.map(P).filter(Boolean);
            if (e.length < 2) return;
            const b = pathFrom(e);
            const f = "ar" + n + Math.random().toString(36).slice(2, 6);
            V += '<marker id="' + f + '" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path class="m-arw-' + (t.side || "a") + '" d="M0,0L10,5L0,10z"/></marker>';
            Y += '<path class="m-rt m-rt-' + (t.side || "a") + '" d="' + b + '" stroke-width="' + a(3.5) + '" stroke-dasharray="' + a(1) + " " + a(7) + '" marker-end="url(#' + f + ')"/>';
        });
    }

    const journey = (s.trail || []).map(P).filter(Boolean);
    const trail = journey.length > 1 ? '<path class="m-trail' + (s.fullTrail ? " m-trail-full" : " m-trail-leg") + '" d="' + pathFrom(journey) + '" stroke-width="' + a(s.fullTrail ? 3.4 : 5.2) + '"/>' : "";

    const G = new Set(s.focus || []);
    const unlocked = new Set(s.unlocked || []);
    const showAll = !s.unlocked;
    const places = (r.places || []).filter(t => A(t) && (showAll || unlocked.has(t.id) || G.has(t.id) || (r.base || []).includes(t.id)));
    const K = places.map(t => {
        const n = G.has(t.id), e = a(n ? 15 : 11);
        const pin = t.kind === "battle"
            ? '<path class="m-x" d="M' + (t.x - e / 2) + "," + (t.y - e / 2) + "l" + e + "," + e + "m0," + -e + "l" + -e + "," + e + '" stroke-width="' + a(n ? 3.2 : 2.2) + '"/>'
            : '<circle class="m-pin" cx="' + t.x + '" cy="' + t.y + '" r="' + (e / 2) + '" filter="url(#pinglow)"/>';
        const f = a(n ? 16 : 12);
        const left = t.x > U;
        const tx = left ? t.x - e * .9 : t.x + e * .9;
        const anchor = left ? "end" : "start";
        const o = F(t.en) + (t.approx ? '<tspan class="m-apx" font-size="' + a(10) + '"> approx.</tspan>' : "");
        return '<g class="m-pl' + (n ? " m-big" : "") + (unlocked.has(t.id) || showAll ? " m-on" : "") + '" data-place="' + F(t.id) + '" tabindex="0" role="button" aria-label="' + F(t.en) + '">' +
            pin +
            '<text x="' + tx + '" y="' + (t.y + f * .2) + '" font-size="' + f + '" text-anchor="' + anchor + '" stroke-width="' + a(3.5) + '">' + o + "</text>" +
            (t.ar ? '<text class="m-ar" x="' + tx + '" y="' + (t.y + f * 1.2) + '" font-size="' + a(11) + '" text-anchor="' + anchor + '" lang="ar">' + F(t.ar) + "</text>" : "") +
            "</g>";
    }).join("");

    const cx = M + h - a(54), cy = w + a(54), cr = a(28);
    const compass = '<g class="m-compass" transform="translate(' + cx + " " + cy + ')">' +
        '<circle r="' + cr + '"/><path d="M0,' + (-cr + a(4)) + " L" + a(5) + ",0 L0," + (cr - a(4)) + " L" + (-a(5)) + ',0 Z"/>' +
        '<text y="' + (-cr - a(6)) + '" text-anchor="middle" font-size="' + a(11) + '">N</text></g>';

    const box = [M, w, h, m].map(t => t.toFixed(0)).join(" ");
    const from = s.animate && lastBox ? lastBox : box;
    lastBox = box;
    return '<svg class="jmap' + (s.animate ? " m-anim" : "") + '" viewBox="' + from + '" data-view="' + box + '" preserveAspectRatio="xMidYMid slice" role="img" aria-label="' + F(s.aria || "Map") + '"><defs>' + V +
        '<pattern id="parch" width="28" height="28" patternUnits="userSpaceOnUse"><rect width="28" height="28" fill="#2a2118"/><path d="M0 14h28M14 0v28" stroke="#3a2e22" stroke-width=".6"/></pattern>' +
        '<filter id="pinglow" x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation="2.4" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>' +
        '<rect class="m-sea" x="' + M + '" y="' + w + '" width="' + h + '" height="' + m + '"/>' +
        '<rect class="m-parch" x="' + M + '" y="' + w + '" width="' + h + '" height="' + m + '"/>' +
        D + ridges + caravan + I + trail + Y + K + C + compass + "</svg>";
}

export function animateMap(root) {
    const svg = root?.querySelector?.("svg.jmap");
    if (!svg) return;
    const target = svg.getAttribute("data-view");
    if (!target) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
        svg.setAttribute("viewBox", target);
        return;
    }
    const from = (svg.getAttribute("viewBox") || target).split(/\s+/).map(Number);
    const to = target.split(/\s+/).map(Number);
    const t0 = performance.now(), dur = 620;
    const tick = now => {
        const p = Math.min(1, (now - t0) / dur);
        const e = 1 - Math.pow(1 - p, 3);
        svg.setAttribute("viewBox", from.map((v, i) => (v + (to[i] - v) * e).toFixed(1)).join(" "));
        if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
}

export { $ as mapSVG, P as placeOf, _ as setMap };
