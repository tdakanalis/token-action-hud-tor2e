import {test} from 'node:test';
import assert from 'node:assert/strict';
import {filterActions} from '../scripts/action-search.js';

test('search combines terms across localized titles and groups without losing layout order', () => {
    const rows = [{name:'Épée',group:'Combat › Weapons'},{name:'Protection',group:'Combat › Attributes'}];
    assert.deepEqual(filterActions(rows,'epee combat'), [rows[0]]);
    assert.deepEqual(filterActions(rows,'combat'),rows);
    assert.deepEqual(filterActions(rows,'missing'),[]);
});
