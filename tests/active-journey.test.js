import {test} from 'node:test';
import assert from 'node:assert/strict';
import {latestEvent, pinnedLog, storeJourneyRole} from '../scripts/active-journey.js';

test('only an accessible pinned log and the newest unresolved event supply a role prompt', () => {
    globalThis.game = {user:{}, i18n:{localize: key => key}};
    globalThis.CONFIG = {tor2e:{roles:{2:'Scout'}}};
    const log = {type:'journey-log', testUserPermission:()=>false, system:{events:[{target:'Éclaireur', type:3, result:''}]}, getFlag:()=>({target:'Éclaireur', role:'scouts'})};
    const company = {getFlag:()=>'log', items:new Map([['log',log]])};
    assert.equal(pinnedLog(company),null);
    log.isOwner = true;
    assert.equal(pinnedLog(company),log);
    assert.deepEqual(latestEvent(log),{index:0,role:'scouts',type:3});
    log.system.events[0].result='Done';
    assert.equal(latestEvent(log),null);
    company.items.clear();
    assert.equal(pinnedLog(company),null);
});

test('recording a result does not announce the same event again', () => {
    globalThis.game = {i18n:{localize:k=>k}};
    globalThis.CONFIG = {tor2e:{roles:{2:'Scout'}}};
    const stored = {index:0,role:'scouts',target:'Scout',type:2};
    const log = {type:'journey-log',getFlag:()=>stored};
    const changes = {system:{events:[{target:'Scout',type:2,result:'Success'}]}};
    globalThis.foundry = {utils:{setProperty:()=>assert.fail('duplicate announcement')}};
    storeJourneyRole(log,changes);
});
