const RULES = [
    [/Sirat Rasul Allah|Sirat Ibn Hisham|al-Sirah al-Nabawiyyah|Ibn Ishaq \/ Ibn Hisham|Ibn Hisham/i, "Ibn Hisham's Life of the Messenger of Allah, the classical biography based on Ibn Ishaq"],
    [/al-Raheeq al-Makhtum|Al-Raheeq al-Makhtum|Sealed Nectar|Rahiq/i, "The Sealed Nectar, a modern award-winning Seerah by Safiur Rahman Mubarakpuri"],
    [/Sahih al-Bukhari|Sahih Bukhari/i, "Sahih al-Bukhari, the most rigorously authenticated Sunni hadith collection"],
    [/Sahih Muslim/i, "Sahih Muslim, a principal authenticated Sunni hadith collection"],
    [/Jami' al-Tirmidhi|Tirmidhi/i, "Jami' al-Tirmidhi, a classical Sunni hadith collection"],
    [/Sunan Abi Dawud|Abu Dawud/i, "Sunan Abi Dawud, a classical Sunni hadith collection"],
    [/Sunan al-Nasa'i|Nasa'i/i, "Sunan al-Nasa'i, a classical Sunni hadith collection"],
    [/Sunan Ibn Majah|Ibn Majah/i, "Sunan Ibn Majah, a classical Sunni hadith collection"],
    [/Musnad Ahmad/i, "Musnad Ahmad, Ahmad ibn Hanbal's large hadith collection"],
    [/Tabaqat Ibn Sa'?d|Ibn Sa'd/i, "The Great Generations of Ibn Sa'd, a classical biographical dictionary of the Prophet's generation"],
    [/al-Bidayah|Ibn Kathir/i, "Ibn Kathir's The Beginning and the End, a classical history that includes the Seerah"],
    [/al-Isti'?ab|Ibn 'Abd al-Barr/i, "al-Isti'ab, Ibn 'Abd al-Barr's biographical dictionary of the Companions"],
    [/Usd al-Ghabah|Ibn al-Athir/i, "The Lions of the Forest, Ibn al-Athir's biographical dictionary of the Companions"],
    [/al-Isabah|Ibn Hajar/i, "al-Isabah, Ibn Hajar's biographical dictionary of the Companions"],
    [/al-Ahad wa al-Mathani|Ibn Abi 'Asim/i, "The Unique and the Paired Reports, Ibn Abi 'Asim's hadith collection"],
    [/al-Mu'jam al-Kabir|al-Tabarani/i, "The Great Lexicon, al-Tabarani's large hadith collection"],
    [/al-Dhahabi|Siyar A'lam/i, "al-Dhahabi's biographical notices of notable Muslims"],
    [/Yasir Qadhi, Seerah ep (\d+)/i, null],
    [/Yasir Qadhi, Seerah video (\d+)/i, null],
    [/Qur'an|Quran/i, "The Qur'an"],
    [/Wikipedia/i, "Wikipedia, used only as a last resort"]
];

export function englishSource(label) {
    const raw = String(label || "").trim();
    if (!raw) return "";
    const ep = raw.match(/Yasir Qadhi, Seerah ep (\d+)(?: \(lecture notes\))?(?::\s*(.*))?/i);
    if (ep) {
        return "Yasir Qadhi's Seerah lecture notes, episode " + ep[1] + (ep[2] ? ": " + ep[2] : "");
    }
    const vid = raw.match(/Yasir Qadhi, Seerah video (\d+)/i);
    if (vid) return "Yasir Qadhi's Seerah lecture video, episode " + vid[1];
    const q = raw.match(/Qur'an\s+(.+)/i);
    if (q) return "The Qur'an, " + q[1].replace(/^Al-/, "Surah ");
    for (const [re, en] of RULES) {
        if (en && re.test(raw)) {
            if (raw.toLowerCase().includes(en.toLowerCase().slice(0, 18))) return raw;
            return raw + " — " + en;
        }
    }
    if (/[\u0600-\u06FF]/.test(raw)) return raw + " — classical Arabic source";
    return raw;
}

export function sourcePairHTML(label, url, esc) {
    const en = englishSource(label);
    const body = url
        ? `<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(en)}</a>`
        : esc(en);
    return body;
}
