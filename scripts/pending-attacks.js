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

export function targetEncounter(token) {
    const combatant = token?.document?.findCombat?.()?.combatant ?? token?.combatant;
    const combat = combatant?.parent;
    if (!combat || combat !== game.combat || combatant.defeated) return null;
    return combat;
}

export async function revealAttack(message, token, step) {
    if (!pendingSteps(message, token, targetEncounter(token), game.user).includes(step)) return;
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
