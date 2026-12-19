export const PHOTOS = {
    hijaz: {
        src: "./images/hijaz.jpg",
        alt: "Desert and mountains of the Hijaz",
        caption: "The Hijaz: desert floor and mountain wall around Makkah.",
        credit: "Tom and Linda Anderson, Wikimedia Commons, public domain",
        href: "https://commons.wikimedia.org/wiki/File:Hijiaz_Mountains_1_by_Tom_And_Linda_Anderson_3820939164.jpg"
    },
    desert: {
        src: "./images/desert.jpg",
        alt: "Rocky desert below the Ta'if escarpment",
        caption: "The Hijaz desert road country, the kind of route that ran between Makkah, Banu Sa'd and al-Abwa'.",
        credit: "Peter Dowley, Wikimedia Commons, CC BY 2.0",
        href: "https://commons.wikimedia.org/wiki/File:Below_the_Taif_escarpment_(3974372531).jpg"
    },
    banisad: {
        src: "./images/bani-sad.jpg",
        alt: "Highlands near Ta'if",
        caption: "The high country south-east of Makkah, toward the lands of Banu Sa'd.",
        credit: "Nick Shields, Wikimedia Commons, CC BY 2.0",
        href: "https://commons.wikimedia.org/wiki/File:Taif_Mountains_(8355942584).jpg"
    },
    hira: {
        src: "./images/hira.jpg",
        alt: "Jabal al-Nur, the mountain of the Cave of Hira'",
        caption: "Jabal al-Nur, above Makkah. The Cave of Hira' is near the summit.",
        credit: "Richard Mortel, Wikimedia Commons, CC BY 2.0",
        href: "https://commons.wikimedia.org/wiki/File:Jabal_al-Nur,_Mecca,_Saudi_Arabia_(2).jpg"
    },
    taif: {
        src: "./images/taif.jpg",
        alt: "Sunset over the mountains of al-Ta'if",
        caption: "The highlands of al-Ta'if, where the Prophet ﷺ went after the Year of Sorrow.",
        credit: "Richard Mortel, Wikimedia Commons, CC BY 2.0",
        href: "https://commons.wikimedia.org/wiki/File:Al-Hada_sunset,_al-Taif,_Saudi_Arabia_(3).jpg"
    },
    thawr: {
        src: "./images/thawr.jpg",
        alt: "Jabal Thawr south of Makkah",
        caption: "Jabal Thawr, south of Makkah, where the Cave of Thawr lies.",
        credit: "Abdul Razzaq Phulphoto, Wikimedia Commons, CC BY-SA 3.0",
        href: "https://commons.wikimedia.org/wiki/File:Jabele_thor_-_panoramio.jpg"
    },
    quba: {
        src: "./images/quba.jpg",
        alt: "Masjid Quba' in Madinah",
        caption: "Masjid Quba', the first mosque built after the Hijrah.",
        credit: "Basheer Olakara, Wikimedia Commons, CC BY 2.0",
        href: "https://commons.wikimedia.org/wiki/File:Masjid_al-Quba_(6171318123).jpg"
    },
    madinah: {
        src: "./images/madinah.jpg",
        alt: "Date-palm oasis in the Madinah region",
        caption: "A date-palm oasis of the Madinah region.",
        credit: "Saudi Press Agency, Wikimedia Commons, CC BY-SA 4.0",
        href: "https://commons.wikimedia.org/wiki/File:Vegetation_Cover_in_Madinah_Region,_Western_Saudi_Arabia_(2025).jpg"
    },
    badr: {
        src: "./images/badr.jpg",
        alt: "Desert valley and palms at Badr",
        caption: "The valley of Badr, between Makkah and Madinah.",
        credit: "Devu Anchal, Wikimedia Commons, CC BY 3.0",
        href: "https://commons.wikimedia.org/wiki/File:Badr_Saudi_Arabia_-_panoramio_(5).jpg"
    },
    uhud: {
        src: "./images/uhud.jpg",
        alt: "Mount Uhud north of Madinah",
        caption: "Mount Uhud, north of Madinah.",
        credit: "Md iet, Wikimedia Commons, CC BY-SA 3.0",
        href: "https://commons.wikimedia.org/wiki/File:Ravine_of_Mount_Uhud_.JPG"
    },
    jerusalem: {
        src: "./images/jerusalem.jpg",
        alt: "The dome of al-Aqsa Mosque in Jerusalem",
        caption: "Al-Aqsa Mosque in Jerusalem, the furthest place of worship named in the Night Journey.",
        credit: "Rhododendrites, Wikimedia Commons, CC BY-SA 4.0",
        href: "https://commons.wikimedia.org/wiki/File:Dome_of_the_Al-Aqsa_Mosque_(20160).jpg"
    }
};

export const STEP_PHOTOS = {
    s15: "hijaz",
    s16: "hijaz",
    s17: "banisad",
    s18: "desert",
    s19: "desert",
    s21: "desert",
    s29: "hira",
    s30: "hira",
    s57: "taif",
    s58: "taif",
    s61: "jerusalem",
    s73: "thawr",
    s77: "quba",
    s78: "madinah",
    s79: "madinah",
    s94: "badr",
    s109: "uhud",
    s113: "uhud",
    s160: "hijaz",
    s168: "taif"
};

export function photoForStep(id) {
    const key = STEP_PHOTOS[id];
    return key ? PHOTOS[key] : null;
}

export function photoHTML(photo, esc) {
    if (!photo) return "";
    return `<figure class="sitepic">
      <img src="${esc(photo.src)}" alt="${esc(photo.alt)}" width="1280" height="720" loading="lazy" decoding="async">
      <figcaption>
        <span>${esc(photo.caption)}</span>
        <a href="${esc(photo.href)}" target="_blank" rel="noopener noreferrer">${esc(photo.credit)}</a>
      </figcaption>
    </figure>`;
}
