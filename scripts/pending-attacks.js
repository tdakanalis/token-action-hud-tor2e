// The TOR2E damage card carries the combat UUID and the target token ID.
export function pendingSteps(message, token, combat, user) {
    const data = message?.flags?.tor2e;
    if (!token?.actor?.isOwner || !combat?.uuid || !message?.visible || !message.isContentVisible ||
        data?.combatKey !== combat.uuid || data.target?.id !== token.id || !data.state) return [];
    const steps = [];
    if (data.piercingShot && !data.state.protectionRolled) steps.push('protection');
    if (user.isGM && !data.state.damageDealt) steps.push('damage');
    return steps;
}

export function pendingCards(messages, token, combat, user) {
    const hits = new Map();
    const legacy = new Map();
    for (const card of messages ?? []) {
        const data = card.flags?.tor2e;
        if (!card.visible || !card.isContentVisible || !combat || data?.combatKey !== combat.uuid ||
            data?.target?.id !== token?.id || !data?.state) continue;
        let key = data.hudAttackOrigin || card.id;
        // Cards created before this module tracked origins can still be paired
        // when exactly one original carries the same native attack payload.
        if (!data.hudAttackOrigin && data.roll && data.weapon) {
            const signature = JSON.stringify([data.attacker, data.weapon, data.roll, data.damages, data.difficulty]);
            if (!data.state.protectionRolled) {
                legacy.set(signature, legacy.has(signature) ? null : card.id);
            } else key = legacy.get(signature) || key;
        }
        const hit = hits.get(key) ?? {cards: [], protection: false, damage: false};
        hit.cards.push(card);
        hit.protection ||= data.state.protectionRolled;
        hit.damage ||= data.state.damageDealt;
        hits.set(key, hit);
    }
    const rows = [];
    let number = 0;
    for (const hit of hits.values()) {
        number++;
        const card = hit.cards.at(-1);
        for (const step of pendingSteps(card, token, combat, user)) {
            if (!hit[step]) rows.push({message: card, step, number, timestamp: hit.cards[0].timestamp});
        }
    }
    return rows;
}

export function registerAttackOrigins() {
    // TOR2E copies its complete card payload to a new message after Protection or Injury.
    // Carry an opaque hit ID through that copy, including when resolving a pre-upgrade card.
    Hooks.on('preCreateChatMessage', message => {
        const data = message.flags?.tor2e;
        if (data?.combatKey && data.target?.id && data.state && !data.hudAttackOrigin) {
            message.updateSource({'flags.tor2e.hudAttackOrigin': foundry.utils.randomID()});
        }
    });
    document.addEventListener('click', event => {
        const link = event.target.closest?.('.button-protection-roll, .button-injury-roll');
        const id = link?.closest('[data-message-id]')?.dataset.messageId;
        const data = id && game.messages.get(id)?.flags?.tor2e;
        if (data?.state && !data.hudAttackOrigin) data.hudAttackOrigin = id;
    }, true);
}

export function targetEncounter(token) {
    const combatant = token?.document?.findCombat?.()?.combatant ?? token?.combatant;
    const combat = combatant?.parent;
    if (!combat || combat !== game.combat || combatant.defeated) return null;
    return combat;
}

export async function revealAttack(message, token, step) {
    if (!pendingCards(game.messages, token, targetEncounter(token), game.user).some(row => row.message === message && row.step === step)) return;
    if (ui.sidebar.changeTab) ui.sidebar.changeTab('chat', 'primary');
    else ui.sidebar.activateTab('chat');
    await ui.sidebar.expand?.();
    const root = ui.chat.element?.[0] ?? ui.chat.element;
    const selector = `.chat-log [data-message-id="${CSS.escape(message.id)}"]`;
    if (!root?.querySelector(selector)) await ui.chat.postOne(message, {notify: false, scroll: false});
    const card = root?.querySelector(selector);
    if (!card) return;
    card.scrollIntoView({block: 'center'});
    card.tabIndex = -1;
    card.focus({preventScroll: true});
    card.animate([{outline: '2px solid #e8ba59'}, {outline: '2px solid transparent'}], 2200);
}
