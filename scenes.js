// Chapter 1 cinematic scene paintings. Paths stay relative for GitHub Pages.

export const STEP_SCENE = {
    s1: "makkah", s2: "makkah", s3: "makkah", s4: "makkah", s5: "makkah", s6: "makkah",
    s7: "empires", s8: "empires",
    s9: "makkah", s9b: "makkah", s10: "makkah", n1: "makkah", n1b: "makkah", n1c: "makkah",
    s11: "zamzam", s12: "zamzam", s13: "zamzam",
    s14: "makkah",
    s15: "elephant",
    s16: "makkah",
    s17: "banisad", s18: "banisad",
    s19: "abwa",
    s20: "makkah",
    s21: "busra",
    s22: "banisad",
    s23: "makkah", s24: "makkah", s25: "makkah", s26: "makkah",
    s27: "hira",
    s28: "makkah",
    s29: "hira"
};

export const SCENES = {
    makkah: {
        id: "makkah",
        file: "./images/scenes/ch1-makkah-valley.jpg",
        title: "The valley of Makkah",
        mood: "dust",
        alt: "A painterly view of the Ka'bah sanctuary in the mountain valley of Makkah at dusk, with stone houses and lantern light. No people are shown.",
        hotspots: [
            { id: "kabah", x: 50, y: 46, label: "The Ka'bah sanctuary", note: "The Ka'bah stands in the heart of the valley. Ibrahim and Isma'il raised its foundations as a house for the worship of Allah alone; later generations placed idols around it, and the hunafa' still refused them." },
            { id: "hills", x: 18, y: 28, label: "The Hijaz hills", note: "Black volcanic hills close the valley on every side. Makkah grew as a sanctuary town in this harsh Hijaz country, living by pilgrimage and the caravan roads." },
            { id: "alleys", x: 22, y: 82, label: "Stone courtyard alleys", note: "Stone houses and lantern-lit alleys ring the sanctuary. Qusayy settled Quraysh around the Ka'bah, and the valley became the gathering place of the clans." }
        ]
    },
    empires: {
        id: "empires",
        file: "./images/scenes/ch1-arabia-empires.jpg",
        title: "Arabia between the empires",
        mood: "stars",
        alt: "A painterly desert overlook at dusk, with a stone cairn, caravan trails, and a starry sky. No people are shown.",
        hotspots: [
            { id: "cairn", x: 17, y: 36, label: "The desert cairn", note: "Arabia lay between Rome and Persia: tribal, without an empire of its own. Cairns and trails marked the open country through which seekers and caravans moved." },
            { id: "trail", x: 58, y: 70, label: "The caravan trail", note: "Trade roads ran north to Syria and south toward Yemen. Salman al-Farisi's search for truth followed such roads from Persia toward a land of palm trees." },
            { id: "stars", x: 42, y: 16, label: "The night sky", note: "The Qur'an recalls the struggle of Rome and Persia in Surah al-Rum. Above the exhausted empires, Arabia waited under an open sky." }
        ]
    },
    zamzam: {
        id: "zamzam",
        file: "./images/scenes/ch1-zamzam-courtyard.jpg",
        title: "The courtyard of Zamzam",
        mood: "stars",
        alt: "A painterly night courtyard with a circular stone well, a copper basin, jars, and lanterns. No people are shown.",
        hotspots: [
            { id: "well", x: 38, y: 62, label: "The stone well", note: "Zamzam sprang for Hajar and Isma'il, then was lost for generations. 'Abd al-Muttalib rediscovered the well and restored the watering of the pilgrims." },
            { id: "basin", x: 74, y: 70, label: "The copper basin", note: "Hashim fed and watered the pilgrims, earning his name by crumbling bread into broth. The duty of siqayah stayed with his house." },
            { id: "moon", x: 78, y: 16, label: "The night courtyard", note: "When 'Abd al-Muttalib had ten sons, he drew lots at the sanctuary over his vow. The lot fell on 'Abdullah, and a ransom of camels was accepted in his place." }
        ]
    },
    elephant: {
        id: "elephant",
        file: "./images/scenes/ch1-year-elephant.jpg",
        title: "The Year of the Elephant",
        mood: "storm",
        alt: "A painterly storm-lit canyon with golden light breaking through dark clouds and birds in the sky. No people or animals of the army are shown.",
        hotspots: [
            { id: "sky", x: 52, y: 26, label: "The storm-lit canyon sky", note: "Abrahah marched from Yemen to destroy the Ka'bah. Allah turned the army back, and the Arabs named that year the Year of the Elephant." },
            { id: "birds", x: 60, y: 34, label: "The ranks of birds", note: "Surah al-Fil recalls how Allah confounded their plan and sent birds against them. The House has a Lord who protects it." },
            { id: "floor", x: 48, y: 78, label: "The canyon floor", note: "'Abd al-Muttalib told Abrahah that the camels were his, and the House had a Lord who would defend it. Makkah was spared in the year the Prophet ﷺ was born." }
        ]
    },
    banisad: {
        id: "banisad",
        file: "./images/scenes/ch1-bani-sad-desert.jpg",
        title: "The highlands of Banu Sa'd",
        mood: "dust",
        alt: "A painterly desert highland with a black Bedouin tent, an acacia tree, and rolling pasture. No people are shown.",
        hotspots: [
            { id: "tent", x: 22, y: 62, label: "The black Bedouin tent", note: "Noble Makkan families sent infants to the desert for healthier air and pure Arabic. Halimah of Banu Sa'd took the orphaned boy into her tent." },
            { id: "acacia", x: 70, y: 50, label: "The acacia highland pasture", note: "Among these pastures the opening of his chest is reported, and later he herded sheep. Shepherding taught patience, gentleness, and care for the weak." },
            { id: "dunes", x: 50, y: 30, label: "The rolling highlands", note: "The lands of Banu Sa'd lie in the high country toward al-Ta'if, away from the crowded valley of Makkah." }
        ]
    },
    abwa: {
        id: "abwa",
        file: "./images/scenes/ch1-al-abwa-pass.jpg",
        title: "The pass of al-Abwa'",
        mood: "mist",
        alt: "A painterly dusk mountain pass with a winding trail, a crescent moon, and evening mist. No people are shown.",
        hotspots: [
            { id: "trail", x: 50, y: 70, label: "The winding caravan trail", note: "When he was about six, Aminah took him to Yathrib to visit his father's grave. On the way home she died at al-Abwa', between Makkah and Madinah." },
            { id: "crescent", x: 28, y: 16, label: "The crescent dusk sky", note: "Umm Ayman brought the orphaned boy back to Makkah. Surah al-Duha later recalls that Allah found him an orphan and sheltered him." },
            { id: "pass", x: 20, y: 42, label: "The mountain walls", note: "Al-Abwa' is a pass on the road north of Makkah. The journey marked the loss of his mother after the earlier loss of his father." }
        ]
    },
    busra: {
        id: "busra",
        file: "./images/scenes/ch1-busra-caravan-road.jpg",
        title: "The caravan road to Busra",
        mood: "dust",
        alt: "A painterly Roman-era road with a basalt arch, stone buildings, cypress trees, and olive groves. No people are shown.",
        hotspots: [
            { id: "arch", x: 42, y: 40, label: "The Roman basalt arch", note: "At about twelve he travelled with Abu Talib on the Syrian caravan road. Busra lay on the Roman frontier, where the Hijaz met the settled north." },
            { id: "court", x: 64, y: 48, label: "The stone monastery courtyard", note: "The monk Bahira, who usually ignored passing caravans, hosted them at Busra and recognised signs of the awaited prophet. He urged Abu Talib to take the boy home." },
            { id: "road", x: 30, y: 78, label: "The basalt caravan road", note: "Quraysh lived by the summer journey to Syria and the winter journey to Yemen, the two journeys named in Surah Quraysh." }
        ]
    },
    hira: {
        id: "hira",
        file: "./images/scenes/ch1-hira-overlook.jpg",
        title: "The overlook from Cave Hira'",
        mood: "stars",
        alt: "A painterly view from inside a granite cave looking over mountains toward distant lights at dusk. No people are shown.",
        hotspots: [
            { id: "cave", x: 50, y: 82, label: "The granite cave threshold", note: "As he neared forty he loved solitude and spent nights in the cave of Hira' on Jabal al-Nur, then returned to Khadijah for supplies." },
            { id: "lights", x: 52, y: 58, label: "The distant Makkah lights", note: "From the mountain the valley of Makkah lies below. When the Ka'bah was rebuilt, he had already been known as al-Amin, the trustworthy." },
            { id: "stars", x: 50, y: 18, label: "The night sky over Hira'", note: "'A'ishah reports that the first signs of revelation were true dreams. Quiet reflection in this cave prepared the heart for what was coming." }
        ]
    }
};

export function sceneForStep(id) {
    const key = STEP_SCENE[id];
    return key ? SCENES[key] : null;
}

export function isChapter1Step(step) {
    return !!(step && (step.era === "pre" || STEP_SCENE[step.id]));
}
