import {test} from 'node:test';
import assert from 'node:assert/strict';
import {answerRequest, companyRequests} from '../scripts/company-rolls.js';
import {MODULE_ID} from '../scripts/constants.js';

test('private invitations require a GM author and count each hero only once', async () => {
    const gm = {isGM: true}, player = {id: 'p'};
    const hero = {id: 'h', isOwner: true, system: {commonSkills: {travel: {label:'Travel'}}}, testUserPermission: user => user === player};
    const msg = (author, data) => ({id:'i', author, visible:true, isContentVisible:true, flags:{[MODULE_ID]:data}});
    const invite = {hero:'h', skill:'travel'};
    const valid = msg(gm, {invite});
    globalThis.game = {actors:new Map([['h', hero]]), messages:[valid, msg(player,{invite}), {...valid,isContentVisible:false},
        msg({id:'other'},{response:'i'})]};
    const rows = () => companyRequests(game.messages, game.actors);
    assert.equal(rows().length, 1);
    assert.equal(rows()[0].done, false);
    await answerRequest('i', hero, async () => undefined);
    assert.equal(rows()[0].done, false);
    game.messages.push(msg(player,{response:'i'}),msg(player,{response:'i'}));
    assert.deepEqual(rows().map(row=>row.done), [true]);
    await answerRequest('i', hero, () => assert.fail('already answered'));
});
