import {test} from 'node:test';
import assert from 'node:assert/strict';
import {pendingSteps} from '../scripts/pending-attacks.js';

test('each visible hit has its own pending steps for the exact target and encounter', () => {
    const token = {id: 'target', actor: {isOwner: true}};
    const combat = {uuid: 'Combat.1'};
    const data = {combatKey: combat.uuid, target: {id: token.id}, state: {}, piercingShot: true};
    const card = {visible: true, isContentVisible: true, flags: {tor2e: data}};
    const steps = (m, gm = false) => pendingSteps(m, token, combat, {isGM: gm});
    assert.deepEqual(steps(card, true), ['protection', 'damage']);
    assert.deepEqual(steps(card), ['protection']);
    for (const alternate of [{isContentVisible: false}, {visible: false}]) assert.deepEqual(steps({...card, ...alternate}), []);
    data.state.protectionRolled = true;
    assert.deepEqual(steps(card), []);
    assert.deepEqual(steps(card, true), ['damage']);
    data.state.damageDealt = true;
    assert.deepEqual(steps(card, true), []);
    data.state = {};
    assert.deepEqual(steps({...card, flags: {tor2e: {...data, combatKey: 'Combat.2'}}}, true), []);
    assert.deepEqual(steps({...card, flags: {tor2e: {...data, target: {id: 'other'}}}}, true), []);
    token.actor.isOwner = false;
    assert.deepEqual(steps(card), []);
});
