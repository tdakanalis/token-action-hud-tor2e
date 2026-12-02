import {test} from 'node:test';
import assert from 'node:assert/strict';
import {pendingCards, pendingSteps} from '../scripts/pending-attacks.js';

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

test('native protection copies resolve only their originating hit', () => {
    const target = {id:'hero',actor:{isOwner:true}}, combat = {uuid:'Combat.test'};
    const card = (id, origin, state, visible = true) => ({id,visible,isContentVisible:visible,
        flags:{tor2e:{combatKey:combat.uuid,target:{id:target.id},piercingShot:true,hudAttackOrigin:origin,state}}});
    const messages = [card('a','1',{}),card('b','2',{}),card('c','1',{protectionRolled:true}),
        card('d','2',{damageDealt:true,protectionRolled:true},false)];
    const rows = pendingCards(messages,target,combat,{isGM:true});
    assert.deepEqual(rows.map(({message,step})=>[message.id,step]),[['c','damage'],['b','protection'],['b','damage']]);
});

test('existing native cards only pair with an unambiguous matching attack payload', () => {
    const target = {id:'hero',actor:{isOwner:true}}, combat = {uuid:'Combat.test'};
    const card = (id, total, state) => ({id,visible:true,isContentVisible:true,
        flags:{tor2e:{combatKey:combat.uuid,target:{id:target.id},weapon:{name:'Spear'},roll:{total},piercingShot:true,state}}});
    const messages = [card('one',21,{}),card('two',25,{}),card('three',21,{protectionRolled:true})];
    assert.deepEqual(pendingCards(messages,target,combat,{}).map(row=>row.message.id),['two']);
});
