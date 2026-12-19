const q = "https://arqadhi.blogspot.com/2015/11/",
    z = {
        anc: "#9AA3AD",
        muh: "#0F766E",
        ans: "#2563EB",
        mus: "#14A38F",
        opp: "#C2410C",
        lat: "#B7791F",
        help: "#7C3AED",
        hyp: "#BE185D",
        oth: "#8A939E"
    },
    R = [
        ["muslim", "Muslim", ["muh", "ans", "mus"]],
        ["opp", "Opponent", ["opp", "hyp"]],
        ["lat", "Later Muslim", ["lat"]],
        ["anc", "Ancestors", ["anc"]],
        ["oth", "Other", ["help", "oth"]]
    ];

function G(r) {
    return r ? String(r).replace(/ﷺ/g, "").normalize("NFKD").replace(/[ً-ٰٟـ]/g, "").replace(/[أإآٱ]/g, "\u0627").replace(/ة/g, "\u0647").replace(/ى/g, "\u064A").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/['’‘`ʿʾʼʻʾʿ-]/g, "").replace(/[^\p{L}\p{N}\s]/gu, " ").replace(/\s+/g, " ").trim() : ""
}

function I(r) {
    return String(r ?? "").replace(/[&<>"']/g, m => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[m])
}
const g = /\b(wife|mother|daughter|sister|aunt|nurse|grandmother)\b/i,
    w = /\b(husband|son|father|brother|uncle|grandfather|nephew)\b/i;

function K(r, m, y = []) {
    const b = [...r.people, ...y],
        c = b.filter(t => !t.lin),
        M = b.filter(t => t.lin),
        o = new Map(b.map(t => [t.id, t])),
        E = m || {},
        F = r.stances || {},
        S = (r.clans || []).map((t, e) => ({
            key: t[0],
            en: t[1],
            ar: t[2],
            idx: e
        })),
        O = new Map(S.map(t => [t.key, t])),
        x = r.episodes || {},
        A = Math.max(1, ...Object.keys(x).map(Number).filter(Number.isFinite), ...c.flatMap(t => (t.mo || []).map(e => e[1] | 0))),
        p = new Map;
    for (const t of c) t.p && o.has(t.p) && (p.has(t.p) || p.set(t.p, []), p.get(t.p).push(t.id));
    const f = new Map;
    for (const t of c)
        if (t.grp && t.cl) {
            const e = o.get(t.p);
            !(e && e.grp && e.cl === t.cl) && !f.has(t.cl) && f.set(t.cl, t.id)
        } const a = new Map;
    for (const t of c)
        for (const [e, s, n] of t.ln || []) {
            if (!o.has(e) || e === t.id) continue;
            const i = [t.id, e].sort().join("|");
            a.has(i) || a.set(i, {
                a: t.id,
                b: e,
                lab: {},
                src: null
            }), a.get(i).lab[t.id] = s, n && !a.get(i).src && (a.get(i).src = n)
        }
    const k = [...a.values()],
        u = new Map;
    for (const t of k)
        for (const [e, s] of [
                [t.a, t.b],
                [t.b, t.a]
            ]) u.has(e) || u.set(e, []), u.get(e).push({
            id: s,
            label: t.lab[e] || null,
            rev: t.lab[s] || null,
            src: t.src
        });
    const d = new Map,
        h = (t, e) => {
            d.has(t) || d.set(t, new Set), d.get(t).add(e)
        };
    for (const t of c)
        for (const [e, s] of t.ln || []) g.test(s) && !w.test(s) ? h(e, "f") : w.test(s) && !g.test(s) && h(e, "m"), /\bhusband\b/i.test(s) && h(t.id, "f"), /\bwife\b/i.test(s) && h(t.id, "m");

    function C(t) {
        if (!t) return null;
        if (/\bbint\b/i.test(t.en || "") || /\bbint\b/i.test(t.aka || "")) return "f";
        const e = new Set(d.get(t.id) || []),
            s = g.test(t.rel || ""),
            n = w.test(t.rel || "");
        return s && !n ? e.add("f") : n && !s && e.add("m"), (/\b(ibn|bin)\b/i.test(t.en || "") || !/\bbint\b/i.test(t.aka || "") && /\b(ibn|bin)\b/i.test(t.aka || "")) && e.add("m"), e.size === 1 ? [...e][0] : null
    }

    function L(t) {
        if (!t || t.grp || !["muh", "ans", "mus"].includes(t.st) || /Prophet ﷺ himself/.test(t.rel || "")) return "";
        const e = C(t);
        return e === "f" ? "\u0631\u0636\u064A \u0627\u0644\u0644\u0647 \u0639\u0646\u0647\u0627" : e === "m" ? "\u0631\u0636\u064A \u0627\u0644\u0644\u0647 \u0639\u0646\u0647" : ""
    }
    const N = t => o.get(t)?.un || E[t] || "",
        B = o.get("muhammad") || c.find(t => /Prophet ﷺ himself/.test(t.rel || ""));

    function T(t) {
        const e = [],
            s = new Set([t]);
        let n = o.get(t);
        for (; n && n.p && o.has(n.p) && !s.has(n.p);) s.add(n.p), e.unshift({
            p: o.get(n.p),
            via: n.via || ""
        }), n = o.get(n.p);
        return e
    }

    function D(t) {
        const e = new Set,
            s = [t.id];
        for (; s.length;) {
            const n = s.pop();
            for (const i of p.get(n) || []) o.get(i).grp ? s.push(i) : e.add(i)
        }
        if (f.get(t.cl) === t.id)
            for (const n of c) !n.grp && n.cl === t.cl && e.add(n.id);
        return [...e].map(n => o.get(n))
    }
    const v = (t, e) => (t.mo || []).filter(s => s[1] > e).length,
        P = (t, e) => (t.mo || []).filter(s => s[1] <= e),
        _ = (t, e) => v(t, e) === 0;

    function j(t, e) {
        const s = new Set;
        for (const n of c) {
            if (n.grp || n.st === "anc" || e && e.has(n.id)) {
                s.add(n.id);
                continue
            }
            const i = (n.mo || []).map(l => l[1]).filter(l => l >= 1);
            (!i.length || i.some(l => l <= t)) && s.add(n.id)
        }
        for (const n of M) s.add(n.id);
        return s
    }
    return {
        people: c,
        lin: M,
        byId: o,
        stances: F,
        clans: S,
        clanBy: O,
        episodes: x,
        maxEp: A,
        children: p,
        hubFor: f,
        lnLinks: k,
        lnOf: u,
        flags: E,
        flagText: N,
        honor: L,
        gender: C,
        prophet: B,
        chain: T,
        members: D,
        hiddenCount: v,
        visMoments: P,
        full: _,
        computeVisible: j,
        updatedTo: r._meta?.updatedTo || A
    }
}
export {
    q as EP_BASE, z as STANCE_COLORS, R as STANCE_GROUPS, K as buildModel, I as esc, G as norm
};
