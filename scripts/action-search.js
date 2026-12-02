import {MODULE_ID} from './constants.js';

const label = key => game.i18n.localize('tokenActionHud.tor2e.search.' + key);
const selector = '.tah-action-button[value]:not(:disabled,.disabled,[aria-disabled="true"])';
let activeHud, dialog;

export function filterActions(actions, query) {
    const normalize = value => value.normalize('NFD').replace(/\p{M}/gu, '').toLocaleLowerCase();
    const words = normalize(query.trim()).split(/\s+/);
    return actions.filter(({name, group}) => words.every(word => normalize(name + ' ' + group).includes(word)));
}

function closeSearch() { dialog?.close(); }

export function findAction() {
    const app = activeHud;
    const root = app?.element?.[0] ?? app?.element;
    if (!root?.isConnected || app.isUnlocked || !root.getClientRects().length) return false;
    if (dialog?.open) return true;
    const actions = [...root.querySelectorAll(selector)].map(button => {
        const name = button.querySelector('.tah-button-text')?.textContent?.trim() || button.dataset.actionId;
        const tab = button.closest('.tah-tab-group')?.dataset.name;
        const subgroup = button.closest('[data-part="subgroup"]')?.querySelector('.tah-list-subgroup-title-text')?.textContent.trim();
        return {button, name, group: [tab, subgroup].filter(Boolean).join(' › ')};
    }).filter(row => row.name);
    if (!actions.length) return false;
    const panel = document.createElement('dialog');
    panel.className = 'tor2e-action-search';
    panel.setAttribute('aria-label', label('find'));
    const input = document.createElement('input');
    input.type = 'search';
    input.placeholder = label('find');
    input.setAttribute('aria-label', input.placeholder);
    input.setAttribute('role','combobox');
    input.setAttribute('aria-expanded','true');
    input.setAttribute('aria-controls','tor2e-search-results');
    const list = document.createElement('div');
    list.id = 'tor2e-search-results';
    list.setAttribute('role', 'listbox');
    const info = document.createElement('small');
    info.textContent = label('keys');
    panel.append(input, list, info);
    document.body.append(panel);
    dialog = panel;
    let selected = 0, results = [];
    function execute(row) {
        if (!row) return;
        panel.close();
        if (row.button.isConnected && root.contains(row.button) && row.button.matches(selector) && !app.isUnlocked) row.button.click();
    }
    function select(index) {
        selected = index;
        Array.from(list.children).forEach((el, i) => el.setAttribute('aria-selected', String(i === index)));
        if (results.length) {
            input.setAttribute('aria-activedescendant', list.children[index].id);
            list.children[index].scrollIntoView({block:'nearest'});
        } else input.removeAttribute('aria-activedescendant');
    }
    function render() {
        results = filterActions(actions, input.value);
        list.replaceChildren();
        results.forEach((row, i) => {
            const option = document.createElement('div');
            option.id = 'tor2e-search-option-' + i;
            option.setAttribute('role','option');
            const title = document.createElement('span');
            title.textContent = row.name;
            const group = document.createElement('small');
            group.textContent = row.group;
            option.append(title, group);
            option.addEventListener('click', () => execute(row));
            list.append(option);
        });
        if (!results.length) list.textContent = label('empty');
        select(0);
    }
    input.addEventListener('input', render);
    panel.addEventListener('keydown', event => {
        event.stopPropagation();
        if (event.key === 'Escape') {
            event.preventDefault();
            panel.close();
            return;
        }
        if (event.key === 'Enter' || event.key === 'ArrowDown' || event.key === 'ArrowUp') {
            event.preventDefault();
            if (event.key === 'Enter') execute(results[selected]);
            else if (results.length) select((selected + (event.key === 'ArrowDown' ? 1 : -1) + results.length) % results.length);
        }
    });
    panel.addEventListener('click', event => { if (event.target === panel) panel.close(); });
    panel.addEventListener('close', () => { panel.remove(); if (dialog === panel) dialog = null; }, {once:true});
    panel.showModal();
    render();
    input.focus();
    return true;
}

export function registerActionSearch() {
    Hooks.once('init', () => game.keybindings.register(MODULE_ID, 'findAction', {
        name: 'tokenActionHud.tor2e.search.find', editable: [{key:'KeyK', modifiers:['Alt']}], onDown: findAction
    }));
    Hooks.on('renderTokenActionHud', app => {
        closeSearch();
        activeHud = app;
        const root = app.element?.[0] ?? app.element;
        const tools = root?.querySelector('[data-part="characterName"]') ?? root?.querySelector('[data-part="groups"]');
        if (!tools || tools.querySelector('.tor2e-find-action') || !root.querySelector(selector)) return;
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'tor2e-find-action';
        button.title = label('find');
        button.setAttribute('aria-label', button.title);
        button.innerHTML = '<i class="fa-solid fa-magnifying-glass" aria-hidden="true"></i>';
        button.addEventListener('click', event => {event.stopPropagation(); findAction();});
        tools.prepend(button);
    });
    Hooks.on('closeTokenActionHud', () => {activeHud = null; closeSearch();});
    Hooks.on('controlToken', closeSearch);
}
