import {MODULE_ID} from './constants.js';

const inFlight = new Set();
const text = key => game.i18n.localize('tokenActionHud.tor2e.rollRequest.' + key);
const skillName = key => game.i18n.localize('tor2e.commonSkills.' + key);
const flags = message => message.flags?.[MODULE_ID] ?? {};
const visible = message => message.visible && message.isContentVisible;

// One whisper per hero keeps even the participant list private. Responses contain no roll data.
export function companyRequests(messages, actors) {
    const receipts = new Map();
    const invitations = [];
    for (const message of messages ?? []) {
        const {invite, response} = flags(message);
        if ((!invite && !response) || !visible(message)) continue;
        if (invite && message.author?.isGM && !invite.closed) invitations.push(message);
        if (response && message.author) {
            if (!receipts.has(response)) receipts.set(response, []);
            receipts.get(response).push(message.author);
        }
    }
    return invitations.map(message => {
        const invite = flags(message).invite;
        const hero = actors.get(invite.hero);
        const done = receipts.get(message.id)?.some(user => hero?.testUserPermission(user, 'OWNER')) ?? false;
        return {message, invite, hero, done};
    });
}

function members(company) {
    return (company?.system.members ?? []).map(({id}) => game.actors.get(id)).filter(hero => hero?.type === 'character');
}

export async function askCompany(company) {
    if (!company || !game.user.isGM) return;
    const heroes = members(company);
    const skills = Object.keys(heroes[0]?.system.commonSkills ?? {}).filter(key => heroes[0].system.commonSkills[key]?.label);
    if (!skills.length) return;
    const escape = foundry.utils.escapeHTML;
    const options = skills.sort((a,b) => skillName(a).localeCompare(skillName(b)))
        .map(key => `<option value="${escape(key)}">${escape(skillName(key))}</option>`).join('');
    const boxes = heroes.map(hero => `<label class="checkbox"><input type="checkbox" name="hero" value="${escape(hero.id)}" checked> ${escape(hero.name)}</label>`).join('');
    const selected = await foundry.applications.api.DialogV2.prompt({
        window: {title: text('ask')},
        content: `<label>${escape(text('skill'))}<select name="skill">${options}</select></label><fieldset><legend>${escape(text('heroes'))}</legend>${boxes}</fieldset>`,
        ok: {label: text('send'), callback: (_, button) => new FormData(button.form)}, rejectClose: false
    });
    if (!selected || !game.user.isGM) return;
    const skill = selected.get('skill');
    if (!skills.includes(skill)) return;
    const batch = foundry.utils.randomID();
    const chosen = members(company).filter(hero => selected.getAll('hero').includes(hero.id) && hero.system.commonSkills[skill]?.label);
    const docs = chosen.map(hero => ({
        whisper: game.users.filter(user => user.isGM || hero.testUserPermission(user, 'OWNER')).map(user => user.id),
        content: escape(`${text('requested')} · ${hero.name} · ${skillName(skill)}`),
        flags: {[MODULE_ID]: {invite: {batch, hero: hero.id, company: company.id, skill}}}
    }));
    if (docs.length) await ChatMessage.createDocuments(docs);
}

export function addCompanyRolls(actor, company, addGroup, add) {
    const gm = game.user.isGM;
    const rows = companyRequests(game.messages, game.actors);
    if (gm && company && members(company).length) {
        const group = addGroup('companyRolls', 'community');
        add(group, 'askCompany', text('ask'), 'askCompany', [company.id]);
        const batches = Map.groupBy(rows.filter(row => row.invite.company === company.id), row => row.invite.batch);
        for (const [batch, requests] of batches) {
            const waiting = requests.filter(row => !row.done);
            const summary = waiting.map(row => row.hero?.name ?? text('missing')).join(', ') || text('complete');
            add(group, batch, skillName(requests[0].invite.skill), 'reviewRequest', [batch],
                {info1: {text: `${requests.length - waiting.length}/${requests.length}`}, tooltip: summary});
        }
    }
    const mine = rows.filter(row => !row.done && actor?.isOwner && row.hero?.id === actor.id);
    if (!mine.length) return;
    const group = addGroup('requestedRolls', 'skills');
    for (const {message, invite} of mine) add(group, message.id, skillName(invite.skill), 'answerRequest', [message.id]);
}

export async function reviewRequest(batch, company) {
    if (!game.user.isGM || !company) return;
    const rows = companyRequests(game.messages, game.actors).filter(row => row.invite.batch === batch && row.invite.company === company.id);
    if (!rows.length) return;
    const details = rows.map(row => `<li>${foundry.utils.escapeHTML(row.hero?.name ?? text('missing'))} — ${row.done ? text('complete') : text('waiting')}</li>`).join('');
    const closed = await foundry.applications.api.DialogV2.confirm({window: {title: skillName(rows[0].invite.skill)},
        content: `<ul>${details}</ul>`, yes: {label: text('close')}, no: {label: text('keep')}, defaultYes: false});
    if (closed) await ChatMessage.updateDocuments(rows.map(({message}) => ({_id: message.id, [`flags.${MODULE_ID}.invite.closed`]: true})));
}

export async function answerRequest(id, actor, roll) {
    const pending = () => companyRequests(game.messages, game.actors).find(row =>
        row.message.id === id && !row.done && actor?.isOwner && actor.id === row.invite.hero && actor.system.commonSkills?.[row.invite.skill]?.label);
    const row = pending();
    if (!row || inFlight.has(id)) return;
    inFlight.add(id);
    try {
        const result = await roll(actor, row.invite.skill, true);
        if (Number.isFinite(result?.total) && pending()) {
            const recipients = game.users.filter(user => row.message.whisper.includes(user.id) &&
                (user.isGM || actor.testUserPermission(user, 'OWNER')));
            if (recipients.length) await ChatMessage.create({
                whisper: recipients.map(user => user.id), content: foundry.utils.escapeHTML(`${actor.name} · ${text('complete')}`),
                flags: {[MODULE_ID]: {response: id}}
            });
        }
    } finally { inFlight.delete(id); }
}
