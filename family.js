import { esc } from "./model.js";
import { shortName } from "./lineage.js";

const SPOUSE = /\b((later|first|former)\s+)?(wife|husband)\b/i;
const PARENT = /^(mother|father)$/i;
const CHILD = /^(son|daughter)$/i;
const SIBLING = /^(brother|sister|half-brother|half-sister)(\s*\(.*\))?$/i;
const HOUSEHOLD = /umm walad|umm al-walad|mother of (his son )?ibrahim|master; father of her son/i;

function cleanName(en) {
    return String(en || "").replace(/\s*\([^)]*\)/g, "").split(",")[0].trim();
}

export function displayName(model, id) {
    const t = model.byId.get(id);
    if (!t) return id;
    if (t.id === model.prophet?.id) return "Muhammad ﷺ";
    if (t.grp) return t.en;
    const short = shortName(t);
    const clash = (model.people || []).some(p => p.id !== id && !p.grp && !p.lin && shortName(p) === short);
    return clash ? cleanName(t.en) || short : short;
}

export function invertLabel(rev, other, genderFn) {
    const raw = String(rev || "").trim();
    if (!raw) return "Related";
    const r = raw.toLowerCase();
    const g = genderFn ? genderFn(other) : null;
    const childWord = g === "f" ? "Daughter" : "Son";
    const parentWord = g === "f" ? "Mother" : "Father";
    const sibWord = g === "f" ? "Sister" : "Brother";
    if (/^later wife$/.test(r)) return "Later husband";
    if (/^later husband$/.test(r)) return "Later wife";
    if (/^first wife$/.test(r)) return "First husband";
    if (/^first husband$/.test(r)) return "First wife";
    if (/^former wife$/.test(r)) return "Former husband";
    if (/^former husband$/.test(r)) return "Former wife";
    if (/^wife$/.test(r)) return "Husband";
    if (/^husband$/.test(r)) return "Wife";
    if (/^mother$/.test(r) || /^father$/.test(r)) return childWord;
    if (/^son$/.test(r) || /^daughter$/.test(r)) return parentWord;
    if (/^brother$/.test(r) || /^sister$/.test(r)) return sibWord;
    if (/^half-sister/.test(r) || /^half-brother/.test(r)) return g === "f" ? "Half-sister" : "Half-brother";
    if (/umm walad|mother of (his son )?ibrahim/.test(r)) return "Father of Ibrahim";
    if (/master; father of her son/.test(r)) return "Umm walad (mother of Ibrahim)";
    if (/^wet-nurse$/.test(r)) return "Nursed by her";
    if (/^nursed by her$/.test(r)) return "Wet-nurse";
    if (/^nurse$/.test(r)) return "Cared for by her";
    if (/^cared for by her$/.test(r)) return "Nurse";
    if (/^cousin$/.test(r)) return "Cousin";
    if (/^nephew$/.test(r)) return g === "f" ? "Aunt" : "Uncle";
    if (/^niece$/.test(r)) return g === "f" ? "Aunt" : "Uncle";
    if (/^aunt$/.test(r) || /^uncle$/.test(r)) return g === "f" ? "Niece" : "Nephew";
    if (/freed & adopted son/.test(r)) return "Freed and adopted by him";
    if (/freed and adopted by/.test(r)) return "Freed & adopted son";
    if (/^his freed slave$/.test(r)) return "Freed by him";
    if (/^freed by him$/.test(r)) return "His freed slave";
    if (/^former master$/.test(r)) return "His freed slave";
    if (/^protector$/.test(r)) return g === "f" ? "Protected her" : "Protected him";
    if (/^partner against abu jahl$/.test(r)) return "Partner against Abu Jahl";
    if (/^sent by$/.test(r)) return g === "f" ? "Sent her" : "Sent him";
    if (/^supported by$/.test(r)) return g === "f" ? "Supported her" : "Supported him";
    return raw;
}

export function enrichModel(model) {
    for (const links of model.lnOf.values()) {
        for (const link of links) {
            if (!link.label && link.rev) {
                link.label = invertLabel(link.rev, model.byId.get(link.id), model.gender);
            }
        }
    }
    return model;
}

function isPerson(p) {
    return p && !p.grp && !p.lin;
}

function viaFatherName(person) {
    const via = String(person?.via || "").split(",").map(s => s.trim()).filter(Boolean);
    return via.length ? via[via.length - 1] : "";
}

function fatherOf(model, person) {
    if (!person) return null;
    const named = (model.lnOf.get(person.id) || []).find(s => /^father$/i.test(s.label || ""));
    if (named) {
        const p = model.byId.get(named.id);
        if (isPerson(p)) return p;
    }
    if (person.p) {
        const p = model.byId.get(person.p);
        if (isPerson(p)) return p;
    }
    return null;
}

function fatherPlain(model, person) {
    const father = fatherOf(model, person);
    if (father) return { id: father.id, name: displayName(model, father.id), clickable: true };
    const last = viaFatherName(person);
    if (last) return { id: null, name: last, clickable: false };
    const m = String(person?.en || "").match(/\b(?:ibn|bin)\s+(.+)$/i);
    return m ? { id: null, name: m[1].replace(/\s*\(.*\)$/, "").trim(), clickable: false } : null;
}

function motherPlain(model, person) {
    const mother = motherOf(model, person.id);
    if (mother && isPerson(mother)) return { id: mother.id, name: displayName(model, mother.id), clickable: true };
    return null;
}

function motherOf(model, id) {
    const links = model.lnOf.get(id) || [];
    const hit = links.find(s => /^mother$/i.test(s.label || ""));
    if (hit) return model.byId.get(hit.id) || null;
    const parentish = links.find(s => /^(son|daughter)$/i.test(s.rev || "") && model.gender(model.byId.get(s.id)) === "f");
    return parentish ? model.byId.get(parentish.id) || null : null;
}

function addUnique(list, item) {
    if (!item?.id || list.some(x => x.id === item.id)) return;
    list.push(item);
}

function visibleOk(visible, id) {
    return !visible || visible.has(id);
}

export function resolveFamily(model, id, visible = null) {
    const self = model.byId.get(id);
    const empty = { father: null, mother: null, spouses: [], household: [], siblings: [], children: [], other: [], hidden: 0 };
    if (!self) return empty;

    const fatherP = fatherOf(model, self);
    const motherP = motherOf(model, id);
    let hidden = 0;
    const keep = person => {
        if (!isPerson(person) || person.id === id) return false;
        if (!visibleOk(visible, person.id)) {
            hidden++;
            return false;
        }
        return true;
    };

    const father = keep(fatherP) ? { id: fatherP.id, label: "Father" } : null;
    const mother = keep(motherP) ? { id: motherP.id, label: "Mother" } : null;

    const spouses = [], household = [], siblings = [], children = [], other = [];
    const claimed = new Set([id, father?.id, mother?.id].filter(Boolean));

    for (const link of model.lnOf.get(id) || []) {
        const person = model.byId.get(link.id);
        if (!isPerson(person) || claimed.has(person.id)) continue;
        const label = link.label || invertLabel(link.rev, person, model.gender);
        const item = { id: person.id, label, src: link.src || null };
        if (HOUSEHOLD.test(label) || HOUSEHOLD.test(link.rev || "")) {
            if (keep(person)) addUnique(household, item), claimed.add(person.id);
            continue;
        }
        if (SPOUSE.test(label) || SPOUSE.test(link.rev || "")) {
            if (keep(person)) addUnique(spouses, item), claimed.add(person.id);
            continue;
        }
        if (PARENT.test(label)) continue;
        if (CHILD.test(label)) {
            if (keep(person)) addUnique(children, item), claimed.add(person.id);
            continue;
        }
        if (SIBLING.test(label)) {
            if (keep(person)) addUnique(siblings, item), claimed.add(person.id);
        }
    }

    for (const cid of model.children.get(id) || []) {
        const person = model.byId.get(cid);
        if (!isPerson(person) || claimed.has(cid)) continue;
        if (keep(person)) {
            addUnique(children, { id: cid, label: model.gender(person) === "f" ? "Daughter" : "Son" });
            claimed.add(cid);
        }
    }

    const fatherId = fatherP?.id || null;
    const motherId = motherP?.id || null;
    for (const person of model.people) {
        if (!isPerson(person) || claimed.has(person.id) || person.id === id) continue;
        const sameFather = fatherId && !person.via && fatherOf(model, person)?.id === fatherId;
        const sameMother = motherId && motherOf(model, person.id)?.id === motherId;
        if (sameFather || sameMother) {
            if (keep(person)) {
                const otherMother = motherOf(model, person.id)?.id || null;
                const knownHalf = Boolean(motherId && otherMother && motherId !== otherMother);
                addUnique(siblings, {
                    id: person.id,
                    label: knownHalf
                        ? (model.gender(person) === "f" ? "Half-sister" : "Half-brother")
                        : (model.gender(person) === "f" ? "Sister" : "Brother")
                });
                claimed.add(person.id);
            }
        }
    }

    for (const link of model.lnOf.get(id) || []) {
        const person = model.byId.get(link.id);
        if (!isPerson(person) || claimed.has(person.id)) continue;
        const label = link.label || invertLabel(link.rev, person, model.gender);
        if (keep(person)) {
            addUnique(other, { id: person.id, label });
            claimed.add(person.id);
        }
    }

    return {
        father,
        mother,
        fatherPlain: father ? null : fatherPlain(model, self),
        motherPlain: mother ? null : motherPlain(model, self),
        spouses,
        household,
        siblings,
        children,
        other,
        hidden
    };
}

function shortRole(role) {
    const r = String(role || "");
    if (/umm walad/i.test(r)) return "Umm walad (mother of Ibrahim)";
    if (/master; father of her son/i.test(r)) return "Household";
    if (/freed & adopted son/i.test(r)) return "Adopted son";
    if (/freed and adopted by/i.test(r)) return "Freed him";
    return r;
}

function clanBadge(model, person) {
    const clan = person?.cl && model.clanBy.get(person.cl);
    if (!clan || /other|unknown/i.test(clan.en)) return "";
    const short = clan.en.replace(/^Banu /, "").replace(/^Allies & freed Companions$/i, "Allies").replace(/ \(Ansar\)$/, "").replace(/ of Madinah.*$/, "");
    return `<span class="famv-clan">${esc(short)}</span>`;
}

function personCard(model, id, role, extraClass = "") {
    const p = model.byId.get(id);
    if (!p) return "";
    const ar = String(p.ar || "").replace(/\s*رَسُول اللَّه\s*ﷺ?/, "").split(/\s+ب[\u064B-\u0652]*ن[\u064B-\u0652]*(?:ت[\u064B-\u0652]*)?\s+/)[0];
    return `<button type="button" class="famv-card ${extraClass}" data-go="${esc(id)}">
      <span class="famv-role">${esc(shortRole(role))}</span>
      <b>${esc(displayName(model, id))}</b>
      <span class="famv-ar" lang="ar" dir="rtl">${esc(ar)}</span>
      ${clanBadge(model, p)}
    </button>`;
}

function groupBlock(model, title, items, emptyText) {
    if (!items.length) return emptyText ? `<div class="famv-group"><div class="famv-k">${esc(title)}</div><p class="famv-empty">${esc(emptyText)}</p></div>` : "";
    return `<div class="famv-group"><div class="famv-k">${esc(title)}</div><div class="famv-chips">${items.map(it => personCard(model, it.id, it.label)).join("")}</div></div>`;
}

function parentSlot(model, linked, plain, role) {
    if (linked) return personCard(model, linked.id, role, "famv-parent");
    if (plain?.name) {
        return `<div class="famv-card famv-parent famv-plain"><span class="famv-role">${esc(role)}</span><b>${esc(plain.name)}</b><span class="famv-note-inline">Named in the lineage</span></div>`;
    }
    return `<div class="famv-card famv-parent famv-plain"><span class="famv-role">${esc(role)}</span><b>Not named in this data</b></div>`;
}

export function familyHTML(model, id, opts = {}) {
    const self = model.byId.get(id);
    if (!self) return "";
    const fam = resolveFamily(model, id, opts.visible || null);
    const spouseTitle = fam.spouses.length > 1 && model.gender(self) !== "f" ? "Wives" : "Spouse";
    const sibs = [{ id, label: "This person", self: true }, ...fam.siblings];
    const many = sibs.length > 3;

    const parentRow = `<div class="famv-tier"><div class="famv-k">Parents</div><div class="famv-parents">${parentSlot(model, fam.father, fam.fatherPlain, "Father")}${parentSlot(model, fam.mother, fam.motherPlain, "Mother")}</div></div>`;
    const midRow = `<div class="famv-tier"><div class="famv-k">This person and siblings</div>${many ? '<p class="famv-cue">Swipe sideways to see every sibling</p>' : ""}<div class="famv-sibs" tabindex="0">${sibs.map(it => it.self ? personCard(model, id, "This person", "famv-self") : personCard(model, it.id, it.label)).join("")}</div></div>`;
    const house = [];
    if (fam.spouses.length) house.push(groupBlock(model, spouseTitle, fam.spouses));
    if (fam.household.length) house.push(groupBlock(model, "Household", fam.household.map(it => ({
        ...it,
        label: /umm walad|mother of ibrahim|master; father/i.test(it.label) ? "Umm walad (mother of Ibrahim)" : it.label
    }))));
    if (fam.children.length) house.push(`<div class="famv-group"><div class="famv-k">Children</div><div class="famv-children">${fam.children.map(ch => personCard(model, ch.id, ch.label, "famv-child")).join("")}</div></div>`);
    const other = fam.other.length ? groupBlock(model, "Also connected", fam.other) : "";
    const hidden = fam.hidden ? `<p class="famv-note">+ ${fam.hidden} related ${fam.hidden === 1 ? "person appears" : "people appear"} later in the journey.</p>` : "";
    const journey = opts.journey ? `<div class="famv-tier famv-journey"><div class="famv-k">Seerah journey</div>${opts.journey}</div>` : "";

    return `<section class="famv" aria-label="Family of ${esc(displayName(model, id))}">
      <div class="lbl">Family hierarchy</div>
      ${parentRow}
      <div class="famv-line" aria-hidden="true"></div>
      ${midRow}
      <div class="famv-line" aria-hidden="true"></div>
      <div class="famv-tier">
        <div class="famv-k">Spouse, children and household</div>
        ${house.join("") || '<p class="famv-empty">No spouse or children are recorded for this person in the data yet.</p>'}
        ${other}
      </div>
      ${journey}
      ${hidden}
      <p class="famv-note">Tap a relative to open that person's own family hierarchy and Seerah path. Links are taken from both sides of the data.</p>
    </section>`;
}
