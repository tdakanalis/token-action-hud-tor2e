import {pendingSteps, revealAttack, targetEncounter} from './pending-attacks.js';
import {latestEvent, pinJourney, pinnedLog} from './active-journey.js';
import {addCompanyRolls, answerRequest, askCompany, reviewRequest} from './company-rolls.js';
import {canSeeEyeAwareness, hasHealthStatus, getControlledTokens, getCurrentCommunity, isAllowedForUser} from './utils.js';

const PREFIX = 'tokenActionHud.tor2e.';
export const label = key => game.i18n.localize(PREFIX + key);
export const roleSkills = {guide: 'travel', scouts: 'explore', lookouts: 'awareness', hunters: 'hunting'};

function selectedEncounter() {
    const tokens = getControlledTokens();
    if (tokens.length < 2) return null;
    const combatFor = token => token.document?.findCombat?.()?.combat ?? token.combatant?.parent;
    const combat = combatFor(tokens[0]);
    return combat && tokens.every(token => combatFor(token) === combat) ? combat : null;
}

export function canView(document) {
    return Boolean(document && (document.isOwner || document.testUserPermission?.(game.user, 'OBSERVER')));
}

export function canViewEffect(effect) {
    if (!effect || !isAllowedForUser('displayPlayerEffects') || (!effect.isOwner && !effect.visible)) return false;
    const health = ['weary', 'wounded', 'poisoned', 'miserable', 'daunted'];
    return isAllowedForUser('displayPlayerHealthEvents') || !health.some(status => effect.statuses?.has(status));
}

export function communityFor(actor) {
    if (actor?.type === 'community') return canView(actor) ? actor : null;
    const community = getCurrentCommunity();
    return canView(community) && (!actor || community.system.members.some(member => member.id === actor.id))
        ? community : null;
}

export function travelAssignments(community) {
    const assigned = community?.sheet?._assignedMembers?.() ?? community?.system.travel ?? {};
    const memberIds = new Set(community?.system.members.map(member => member.id));
    return Object.fromEntries(Object.keys(roleSkills).map(role => {
        const entries = role === 'guide' ? [assigned.guide] : assigned[role] ?? [];
        const actors = entries.filter(entry => memberIds.has(entry?.id)).map(entry => game.actors.get(entry.id)).filter(Boolean);
        return [role, actors];
    }));
}

// Native rest also opens Hope recovery. Check both documents before entering
// that flow; the system currently updates Hope before spending Fellowship.
export function canRecoverHope(actor, community) {
    return Boolean(actor?.isOwner && (!community || community.isOwner));
}

export function checkHopeRecoveryPermission(actor, community) {
    if (canRecoverHope(actor, community)) return true;
    ui.notifications.warn(label('actions.hopeRecoveryPermission'));
    return false;
}

export async function openSystemSheet(document, tab, field) {
    if (!canView(document)) return;
    if (document.documentName === 'ActiveEffect' && !canViewEffect(document)) return;
    if (field === 'system.eyeAwareness.value' && !canSeeEyeAwareness()) return;
    const sheet = document.sheet;
    await sheet.render(true);
    if (tab) {
        if (sheet.tabGroups?.primary !== undefined && sheet.changeTab) {
            if (sheet.constructor.TABS?.primary?.tabs?.some(entry => entry.id === tab)) sheet.changeTab(tab, 'primary');
        }
        else sheet.activateTab?.(tab);
    }
    const root = sheet.element instanceof HTMLElement ? sheet.element : sheet.element?.[0];
    const input = field && root?.querySelector(`[name="${CSS.escape(field)}"]`);
    const containingTab = input?.closest('[data-tab][data-group]');
    if (containingTab && sheet.changeTab) sheet.changeTab(containingTab.dataset.tab, containingTab.dataset.group);
    input?.scrollIntoView({block: 'center'});
    input?.focus();
}

// These are navigation and dispatch controls. TOR2E retains ownership of game rules.
export async function loadFeatures(handler) {
    const actor = handler.actor;
    const community = communityFor(actor);
    const groups = handler.GROUP;
    const addGroup = (id, parent) => {
        const group = {id: 'tor2e_' + id, name: label('groups.' + id)};
        handler.addGroup(group, {id: groups[parent].id}, true);
        return group;
    };
    const add = (group, id, name, command, args = [], extra = {}) => handler.addActions([{
        id: 'tor2e_' + id, name, cssClass: 'tor2e-action',
        encodedValue: ['hud', command, ...args].join(handler.delimiter), ...extra
    }], group);

    addCompanyRolls(actor, community, addGroup, add);
    if (actor && canView(actor)) {
        if (actor.type === 'character' && isAllowedForUser('displayPlayerHealthEvents')
            && actor.shouldBeMiserable?.() && !actor.hasStatusEffectById?.('miserable')) {
            add(groups.resources, 'check_miserable', label('actions.check.miserable'), 'sheet', [actor.uuid, 'combat'],
                {cssClass: 'tor2e-action tor2e-warning', tooltip: label('actions.conditionWarning')});
        }
        if (isAllowedForUser('displayPlayerEffects') && (actor.effects?.size || actor.effects?.length)) {
            const group = addGroup('activeEffects', 'misc');
            for (const effect of actor.effects) {
                if (!canViewEffect(effect)) continue;
                add(group, effect.id, effect.name, 'sheet', [effect.uuid], {
                    img: effect.img ?? effect.icon, hasContextMenu: true,
                    cssClass: `tor2e-action toggle ${effect.disabled || effect.isSuppressed ? '' : 'active'}`,
                    info1: {text: label(effect.disabled ? 'states.disabled' : effect.isSuppressed ? 'states.suppressed' : 'states.active')}
                });
            }
        }
        if (actor.type === 'character' && actor.isOwner) {
            const group = addGroup('combatTasks', 'combat');
            const combatant = handler.token?.document?.findCombat?.()?.combatant ?? handler.token?.combatant;
            const stance = combatant?.getStance?.()?.class;
            const tasks = [...actor.items, ...game.items].filter(item => item.type === 'combat-task' && canView(item));
            const seen = new Set();
            const actionIds = new Set();
            for (const task of tasks) {
                const associated = task.system.associatedStance?.value?.toLowerCase() || 'all';
                if (stance && associated !== 'all' && !stance.toLowerCase().includes(associated)) continue;
                const skill = task.system.associatedSkill?.value || 'none';
                const description = task.system.description?.value ?? '';
                // The actor's copy comes first. Compare the task's rules data so
                // same-name variants with different instructions remain available.
                const name = task.name.trim().replace(/\s+/g, ' ').toLowerCase();
                const signature = JSON.stringify([name, associated, skill, description.trim()]);
                if (seen.has(signature)) continue;
                seen.add(signature);
                const actionId = actionIds.has(task.id) ? task.uuid : task.id;
                actionIds.add(actionId);
                add(group, actionId, task.name, 'task', [task.uuid], {
                    img: task.img, tooltip: task.isOwner ? description : undefined, hasContextMenu: true,
                    info1: {text: skill === 'none' ? '' : game.i18n.localize('tor2e.commonSkills.' + skill)}
                });
            }
        }
        const combatant = handler.token?.document?.findCombat?.()?.combatant ?? handler.token?.combatant;
        if (combatant) {
            const encounter = targetEncounter(handler.token);
            let pendingGroup;
            if (encounter) for (const message of game.messages ?? []) {
                for (const step of pendingSteps(message, handler.token, encounter, game.user)) {
                    pendingGroup ??= addGroup('pendingAttacks', 'combat');
                    const attacker = message.flags.tor2e.attacker?.name ?? '';
                    add(pendingGroup, step + message.id, label('actions.' + step), 'attackCard', [message.id, step],
                        {info1: {text: attacker}, info2: {text: new Date(message.timestamp).toLocaleTimeString()},
                            tooltip: label('actions.attackCardHint')});
                }
            }
            const group = addGroup('engagements', 'combat');
            const combat = combatant.parent;
            for (const foe of combatant.getCombatData?.()?.engagedWith ?? []) {
                const opponent = combat.combatants.get(foe.tokenId)?.token;
                if (!opponent?.object?.visible) continue;
                add(group, 'target_' + opponent.id, opponent.name, 'target', [opponent.id], {img: opponent.texture?.src});
            }
            add(group, 'clearTargets', label('actions.clearTargets'), 'clearTargets');

        }
    }

    const encounter = game.user.isGM && selectedEncounter();
    if (encounter?.engagementAction) {
        add(addGroup('engagements', 'combat'), 'engage', label('actions.engageSelected'), 'engage', [encounter.uuid]);
    }

    const actors = [...new Set(handler.actors ?? (actor ? [actor] : []))]
        .filter(a => a.isOwner && ['character', 'adversary', 'npc', 'lore'].includes(a.type));
    if (actors.length > 1 && game.user.isGM) {
        const group = addGroup('groupConditions', 'misc');
        for (const status of handler._getHealthStatuses(actors)) {
            const eligible = actors.filter(a => a.type === 'character' || !['miserable', 'daunted'].includes(status));
            const active = eligible.filter(a => hasHealthStatus(a, status)).length;
            const definition = CONFIG.statusEffects.find(effect => effect.id === status);
            const name = game.i18n.localize(definition?.label ?? definition?.name ?? 'tor2e.actors.stateOfHealth.' + status);
            for (const apply of [true, false]) add(group, `${status}_${apply}`, `${label(apply ? 'actions.apply' : 'actions.remove')} ${name}`,
                'condition', [status, String(apply)], {info1: {text: `${active}/${eligible.length}`}});
        }
    }

    if (community) {
        if (actor?.type === 'character' && actor.isOwner && community.isOwner) {
            add(groups.fellowship, 'recoverHope', label('actions.recoverHope'), 'recoverHope', [actor.uuid, community.uuid], {
                img: 'systems/tor2e/assets/images/icons/fellowship.webp'
            });
        }
        const membersGroup = addGroup('members', 'community');
        for (const member of community.system.members ?? []) {
            const character = game.actors.get(member.id);
            if (!canView(character)) continue;
            const totals = character.isOwner || isAllowedForUser('shareCompanyResourceTotals') ? {
                info1: {text: `${character.extendedData?.getEndurance?.() ?? ''}/${character.system.resources?.endurance?.max ?? ''}`},
                info2: {text: `${character.extendedData?.getHopePoint?.() ?? ''}/${character.system.resources?.hope?.max ?? ''}`}
            } : {};
            add(membersGroup, member.id, character.name, 'sheet', [character.uuid], {img: character.img, ...totals});
        }
        // Characters already have the assigned-role controls in the Travel group.
        if (actor?.type === 'community' && !game.settings.get('tor2e', 'soloMode')) {
            const assigned = travelAssignments(community);
            for (const [role, skill] of Object.entries(roleSkills)) {
                for (const character of assigned[role]) {
                    if (!character.isOwner) continue;
                    add(groups.travel, `${role}_${character.id}`, `${game.i18n.localize('tor2e.travel.roles.' + role + '.label')} · ${character.name}`,
                        'roleRoll', [character.uuid, skill], {img: character.img});
                }
            }
        }
        const journeyGroup = addGroup('journeys', 'community');
        const active = !game.settings.get('tor2e', 'soloMode') && pinnedLog(community);
        if (active) {
            const group = addGroup('activeJourney', 'community');
            add(group, 'current_' + active.id, active.name, 'sheet', [active.uuid], {img: active.img});
            const event = latestEvent(active);
            for (const [role, members] of Object.entries(travelAssignments(community))) {
                for (const hero of members.filter(hero => hero.isOwner && (hero.id === actor?.id || actor?.type === 'community'))) {
                    const skill = roleSkills[role];
                    const due = event?.role === role;
                    add(group, 'follow_' + role + hero.id, game.i18n.localize('tor2e.commonSkills.' + skill),
                        'followRole', [active.id, hero.id, role, due ? String(event.index) : 'role'],
                        {info1: {text: game.i18n.localize('tor2e.travel.roles.' + role + '.label')},
                            info2: {text: due ? game.i18n.localize(CONFIG.tor2e.eventTypes[event.type]) : hero.name}});
                }
            }
            if (event && game.user.isGM) add(group, 'record_' + active.id, label('actions.recordJourney'), 'recordJourney', [active.id, String(event.index)]);
        }
        for (const item of community.items.filter(item => ['journey-log', 'mount'].includes(item.type))) {
            if (item.type === 'journey-log' && game.user.isGM && !game.settings.get('tor2e', 'soloMode')) {
                const clear = active?.id === item.id;
                add(journeyGroup, 'pin_' + item.id, label(clear ? 'actions.unpinJourney' : 'actions.pinJourney'), 'pinJourney',
                    [item.id, clear ? 'clear' : 'set'], {info1: {text: item.name}});
            }
            add(journeyGroup, item.id, item.name, 'sheet', [item.uuid], {
                img: item.img, hasContextMenu: true,
                info1: {text: item.type === 'mount' ? String(item.system.vigour?.value ?? 0) : item.system.log?.from?.value ?? ''},
                info2: {text: item.type === 'journey-log' ? item.system.log?.to?.value ?? '' : ''}
            });
            if (item.type === 'journey-log' && game.user.isGM && Number(game.system.version.split('.')[0]) >= 6) {
                add(journeyGroup, 'event_' + item.id, label('actions.journeyEvent'), 'journeyEvent', [item.uuid],
                    {tooltip: label('actions.journeyEventHint')});
            }
        }
    }
    if (actor && canView(actor)) {
        const group = addGroup('fellowshipPhase', 'community');
        const showStandingItems = game.settings.settings?.has('tor2e.standingActivation')
            && game.settings.get('tor2e', 'standingActivation') === 'extended';
        for (const item of actor.items.filter(item => item.type === 'undertaking' || (showStandingItems && item.type === 'standing'))) {
            add(group, item.id, item.name, 'sheet', [item.uuid], {img: item.img,
                info1: {text: item.system.location?.value ?? ''}, info2: {text: String(item.system.year?.value ?? item.system.rating?.value ?? '')},
                info3: {text: item.type === 'undertaking' && item.system.active?.value ? label('states.active') : ''}});
        }
        if (community) for (const role of ['patron', 'connection']) {
            for (const contact of community.system[role + 's'] ?? []) {
                const document = game.actors.get(contact.id);
                if (!canView(document)) continue;
                const marker = role === 'patron' && contact.isActivePatron ? 'activePatron' : role;
                add(group, contact.id, document.name, 'sheet', [document.uuid], {img: document.img,
                    info1: {text: label('states.' + marker)}});
            }
        }
    }
}

export function rollCommonSkill(actor, key, interactive) {
    // TOR2E indexes Active Effect bonuses by the stable skill key.
    return game.tor2e.macro.utility._executeSkillMacro(actor, key, interactive,
        () => actor.system.commonSkills[key]);
}

export async function handleFeatureAction(handler, command, args) {
    const [id, option, field] = args;
    if (command === 'pinJourney') return pinJourney(communityFor(handler.actor), id, option === 'clear');
    if (command === 'recordJourney' || command === 'followRole') {
        const company = communityFor(handler.actor);
        const log = pinnedLog(company);
        if (!log || log.id !== id || game.settings.get('tor2e', 'soloMode')) return;
        const event = latestEvent(log);
        if (command === 'recordJourney') {
            if (game.user.isGM && event && String(event.index) === option) return openSystemSheet(log, undefined, `system.events.${event.index}.result`);
            return;
        }
        const hero = travelAssignments(company)[field]?.find(member => member.id === option);
        if (!hero?.isOwner || (handler.actor?.type !== 'community' && handler.actor?.id !== hero.id)) return;
        if (args[3] !== 'role' && (event?.role !== field || String(event?.index) !== args[3])) return;
        return rollCommonSkill(hero, roleSkills[field], true);
    }
    if (command === 'askCompany') {
        const company = communityFor(handler.actor);
        if (company?.id === id) return askCompany(company);
    }
    if (command === 'reviewRequest') return reviewRequest(id, communityFor(handler.actor));
    if (command === 'answerRequest') return answerRequest(id, handler.actor, rollCommonSkill);
    if (command === 'attackCard') return revealAttack(game.messages.get(id), handler.token, option);
    if (command === 'sheet') return openSystemSheet(await fromUuid(id), option, field);
    if (command === 'roleRoll') {
        const actor = await fromUuid(id);
        const role = Object.keys(roleSkills).find(key => roleSkills[key] === option);
        if (!actor?.isOwner || !role || game.settings.get('tor2e', 'soloMode')
            || !travelAssignments(communityFor(handler.actor))[role].some(member => member.id === actor.id)) return;
        return rollCommonSkill(actor, option, !handler.isShift);
    }
    if (command === 'task') {
        const item = await fromUuid(id);
        if (!canView(item) || item.type !== 'combat-task' || !handler.actor?.isOwner) return;
        const skill = item.system.associatedSkill?.value;
        await shareSystemItem(handler.actor, item);
        if (!skill || skill === 'none') return;
        return rollCommonSkill(handler.actor, skill, !handler.isShift);
    }
    if (command === 'journeyEvent' && game.user.isGM) {
        const item = await fromUuid(id);
        if (!canView(item) || item.type !== 'journey-log') return;
        const sheet = item.sheet;
        const addWithRoll = sheet.options?.actions?.addEventWithRoll;
        if (typeof addWithRoll === 'function') {
            return addWithRoll.call(sheet, new MouseEvent('click', {altKey: true}));
        }
        return openSystemSheet(item);
    }
    if (command === 'recoverHope') {
        const actor = await fromUuid(id);
        const community = await fromUuid(option);
        if (!actor || !community || actor.type !== 'character' || community.type !== 'community'
            || !community.system.members.some(member => member.id === actor.id)) return;
        if (!checkHopeRecoveryPermission(actor, community)) return;
        const {Tor2eRecoverHopeDialog} = await import('/systems/tor2e/modules/rest/Tor2eRecoverHopeDialog.js');
        return Tor2eRecoverHopeDialog.create({
            actorId: actor.id, actorHopePoints: actor.system.resources.hope,
            communityId: community.id, fellowshipPoints: community.system.fellowshipPoints
        });
    }
    if (command === 'target') {
        const target = globalThis.canvas?.tokens?.get(id);
        if (target?.visible) return target.setTarget(true, {releaseOthers: true});
    }
    if (command === 'clearTargets') {
        for (const target of Array.from(game.user.targets)) await target.setTarget(false, {releaseOthers: false});
        return;
    }
    if (command === 'engage' && game.user.isGM) {
        const combat = selectedEncounter();
        if (combat?.uuid === id) return combat.engagementAction?.(combat);
    }
    if (command === 'condition' && game.user.isGM) {
        const allowed = handler._getHealthStatuses?.(handler.actors ?? []) ?? ['weary', 'wounded', 'poisoned', 'miserable', 'daunted'];
        if (!allowed.includes(id)) return;
        for (const actor of new Set(handler.actors ?? [handler.actor])) {
            if (!actor?.isOwner || !['character', 'adversary', 'npc', 'lore'].includes(actor.type)
                || (actor.type !== 'character' && ['miserable', 'daunted'].includes(id))) continue;
            if (option === 'true') await actor.addStatusEffectById(id);
            else if (option === 'false') await actor.deleteStatusEffectById(id);
        }
    }
    if (command === 'integration') {
        if (id === 'macro_combat_manoeuvres' && handler.actor?.type === 'character' && handler.actor.isOwner
            && (!game.user.character || game.user.character.id === handler.actor.id) && game.modules.get('tor-2e-gamecontrol')?.active && typeof game.Tor2eGameControl?.[id] === 'function') {
            return game.Tor2eGameControl[id]();
        }
    }
}

export async function shareSystemItem(actor, item) {
    if (!canView(item) || !canView(actor)) return;
    const {Tor2eChatMessage} = await import('/systems/tor2e/modules/chat/Tor2eChatMessage.js');
    return new Tor2eChatMessage().createItemDescriptionMessage(actor, item);
}
