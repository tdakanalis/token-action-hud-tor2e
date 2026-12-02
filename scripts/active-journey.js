import {MODULE_ID} from './constants.js';

const roles = {guide: 1, scouts: 2, lookouts: 3, hunters: 4};
const solo = () => game.settings.get('tor2e', 'soloMode');
export const pinnedLog = company => {
    const id = company?.getFlag?.(MODULE_ID, 'activeJourney');
    const item = id && company.items.get(id);
    return item?.type === 'journey-log' && (item.isOwner || item.testUserPermission(game.user, 'OBSERVER')) ? item : null;
};

function roleFor(target) {
    return Object.keys(roles).find(role => target && target === game.i18n.localize(CONFIG.tor2e.roles[roles[role]]));
}

// The system stores the target as localized text. Preserve the author's role key
// alongside it so players in another language can follow the same event.
export function storeJourneyRole(item, changes) {
    if (item.type !== 'journey-log' || !Array.isArray(changes.system?.events)) return;
    const event = changes.system.events.at(-1);
    const previous = item.getFlag(MODULE_ID, 'journeyTarget');
    const role = roleFor(event?.target) ?? (previous?.target === event?.target ? previous?.role : null);
    const target = role ? {target: event.target, role, index: changes.system.events.length - 1, type: event.type} : null;
    if (target ? !Object.entries(target).every(([key, value]) => previous?.[key] === value) : previous) {
        foundry.utils.setProperty(changes, `flags.${MODULE_ID}.journeyTarget`, target);
    }
}

export function latestEvent(item) {
    const events = item?.system.events;
    const event = events?.at(-1);
    if (!event || !event.target || String(event.result ?? '').trim()) return null;
    const saved = item.getFlag(MODULE_ID, 'journeyTarget');
    const role = saved?.target === event.target && Object.hasOwn(roles, saved.role) ? saved.role : roleFor(event.target);
    return {index: events.length - 1, role, type: event.type};
}

export async function pinJourney(company, id, clear) {
    if (!game.user.isGM || !company || solo()) return;
    const item = company.items.get(id);
    if (item?.type !== 'journey-log') return;
    if (clear) {
        if (pinnedLog(company)?.id === id) return company.unsetFlag(MODULE_ID, 'activeJourney');
    } else return company.setFlag(MODULE_ID, 'activeJourney', id);
}
