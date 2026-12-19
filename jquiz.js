import { QUIZ_BANK, questionsFor } from "./quizbank.js";

const shuffle = u => {
    u = [...u];
    for (let h = u.length - 1; h > 0; h--) {
        const M = Math.random() * (h + 1) | 0;
        [u[h], u[M]] = [u[M], u[h]];
    }
    return u;
};

function pack(q) {
    const choices = shuffle(q.choices);
    return {
        id: q.id,
        prompt: q.prompt,
        sub: q.kind === "quran" ? "Qur'an connection" : q.kind === "family" ? "Family and companions" : q.kind === "geography" ? "Places" : q.kind === "chrono" ? "Chronology" : "Cause and turning point",
        answer: q.answer,
        choices,
        step: q.step,
        explain: q.explain,
        quran: q.quran || "",
        ch: q.ch,
        kind: q.kind
    };
}

export function createQuizBank() {
    function round(chapter, n = 5) {
        const pool = questionsFor({ chapter, maxChapter: chapter || 8 });
        return shuffle(pool).slice(0, n).map(pack);
    }
    function modeRound(mode, opts = {}) {
        const maxChapter = opts.maxChapter || 8;
        const chapter = opts.chapter || 0;
        const missed = opts.missed || [];
        let pool = questionsFor({ chapter, mode, maxChapter, missed });
        if (mode === "sprint") pool = shuffle(pool).slice(0, 5);
        else if (mode === "deep") pool = shuffle(pool).slice(0, Math.min(10, pool.length));
        else if (mode === "family" || mode === "map") pool = shuffle(pool).slice(0, Math.min(8, pool.length));
        else if (mode === "missed") pool = shuffle(pool).slice(0, Math.min(8, pool.length));
        else pool = shuffle(pool).slice(0, 5);
        return pool.map(pack);
    }
    function review(ids, chapters) {
        const missed = (ids || []).filter(id => String(id).startsWith("q"));
        if (missed.length) return modeRound("missed", { missed, maxChapter: 8 });
        const ch = (chapters && chapters[0]) || 1;
        return round(ch, 5);
    }
    return {
        round,
        review,
        modeRound,
        bank: QUIZ_BANK,
        count: (maxChapter = 8, chapter = 0) => questionsFor({ chapter, maxChapter }).length,
        make: id => {
            const q = QUIZ_BANK.find(x => x.id === id);
            return q ? pack(q) : null;
        }
    };
}
