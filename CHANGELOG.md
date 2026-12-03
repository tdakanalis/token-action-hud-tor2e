## [1.8.1](https://github.com/tdakanalis/token-action-hud-tor2e/compare/v1.8.0...v1.8.1) (2026-12-03)


### Bug Fixes

* **hud:** keep the action search icon clear of the menu row ([0a73763](https://github.com/tdakanalis/token-action-hud-tor2e/commit/0a73763555740a58a85a7f1399fb6d1d43a376b4))

# [1.8.0](https://github.com/tdakanalis/token-action-hud-tor2e/compare/v1.7.3...v1.8.0) (2026-12-03)


### Bug Fixes

* **combat:** attack directly with adversary weapons from the Combat tab ([d80da64](https://github.com/tdakanalis/token-action-hud-tor2e/commit/d80da648261d79e0c8a747b13437f587495663eb))
* **combat:** clarify what opens when selecting Parry or a stored weapon ([badc248](https://github.com/tdakanalis/token-action-hud-tor2e/commit/badc248a2a08a58703efdfca12c02aec78739d92))
* **combat:** include the defender’s Protection bonus in HUD rolls ([32b4ccd](https://github.com/tdakanalis/token-action-hud-tor2e/commit/32b4ccd1355ce098fc6728881996666c2051a022))
* **combat:** keep engaged opponents in step when a hero changes stance ([bc8c0c0](https://github.com/tdakanalis/token-action-hud-tor2e/commit/bc8c0c091b95ced01dc27044e424fbdac287703d))
* **combat:** list adversary attacks under Weapons ([06fafa6](https://github.com/tdakanalis/token-action-hud-tor2e/commit/06fafa6663785e89162637d4b97d7c5d37833eac))
* **combat:** resolve repeated hits on the same defender separately ([e76aade](https://github.com/tdakanalis/token-action-hud-tor2e/commit/e76aadeaad84b48dd8bf3adb2d0da5736d2410d1))
* **combat:** show adversary armour regardless of equipment status ([0c882b1](https://github.com/tdakanalis/token-action-hud-tor2e/commit/0c882b142d8f7662d0fbc8188f2535140ad0aee5))
* **combat:** show the correct rank and Favoured status for each weapon ([3162db2](https://github.com/tdakanalis/token-action-hud-tor2e/commit/3162db26cac359401f614561c40acc062717423b))
* **company:** keep roll confirmations private when hero ownership changes ([db78a3f](https://github.com/tdakanalis/token-action-hud-tor2e/commit/db78a3fa2c5b1a162f03dbf92b64572369cbce26))
* **fellowship:** show standings for the table’s chosen Standing mode ([e36a34a](https://github.com/tdakanalis/token-action-hud-tor2e/commit/e36a34a59d8c78135104b4fc2457909a4c8984a3))
* **health:** match condition badges and group counts to the character sheets ([c93bff9](https://github.com/tdakanalis/token-action-hud-tor2e/commit/c93bff9070d0481a4242a5802065a97683e6057a))
* **health:** respect player health permissions on active effects ([b290915](https://github.com/tdakanalis/token-action-hud-tor2e/commit/b29091566083b465c0693cf77c51a323c729ffcd))
* **health:** review wound duration and advance healing from the HUD ([b13feb3](https://github.com/tdakanalis/token-action-hud-tor2e/commit/b13feb3e9edadf2504b3976e6d2ad36bd71dfa02))
* **hud:** let players open action search and dismiss it with Escape ([d09250f](https://github.com/tdakanalis/token-action-hud-tor2e/commit/d09250f00ba77ed93ba85cb055340ee8e7c4ea4c))
* **journeys:** notify the assigned hero’s owner when a journey event changes ([5716d66](https://github.com/tdakanalis/token-action-hud-tor2e/commit/5716d662b0ffede3f2017d5fbe34319a44763ecd))
* **journeys:** show current company members in their assigned travel roles ([047ff7b](https://github.com/tdakanalis/token-action-hud-tor2e/commit/047ff7b4e00586fd0ec1511b8e53910c74c059eb))
* **skills:** preserve common skill bonuses across languages ([5d7d8bd](https://github.com/tdakanalis/token-action-hud-tor2e/commit/5d7d8bd99c21b4df573cc90775d4c7acb192c2f4))
* **skills:** show right-click and keyboard options for adversary skills ([eda1b8d](https://github.com/tdakanalis/token-action-hud-tor2e/commit/eda1b8d6a50215ccf81a53ae4620453cadc36756))
* **skills:** use Shadow dice for hostile NPC quick rolls ([4e17d17](https://github.com/tdakanalis/token-action-hud-tor2e/commit/4e17d176b8f69b8e0221d4ff610514a004a98426))


### Features

* **combat:** engage a hero and an adversary by selecting their tokens ([9d1aaaf](https://github.com/tdakanalis/token-action-hud-tor2e/commit/9d1aaafef1a0a8867b3c659c09f10ca4673bae7d))
* **combat:** let Loremasters adjust adversary weapon and skill ranks ([b374871](https://github.com/tdakanalis/token-action-hud-tor2e/commit/b3748713bd85d8eaa67fb71c085bdc1d40bc08ed))
* **combat:** open the matching chat card for each pending hit ([951b621](https://github.com/tdakanalis/token-action-hud-tor2e/commit/951b6219e0f1d3c999ed19500f8f780ad82179c4))
* **combat:** roll custom combat skills with Extended Weapon Selection ([8cb53ce](https://github.com/tdakanalis/token-action-hud-tor2e/commit/8cb53cef09005daa39ec0c66b9857d9e44ca0bf5))
* **company:** request private skill rolls and see which heroes have answered ([1e59ce4](https://github.com/tdakanalis/token-action-hud-tor2e/commit/1e59ce47e709891960f117b52bac89fa87da5ffc))
* **fellowship:** identify active undertakings, patrons, and company connections ([6b76256](https://github.com/tdakanalis/token-action-hud-tor2e/commit/6b762564183ae6f86618450bf2fb50bab50ade10))
* **fellowship:** show Reputation Points and rating in Simple Standing mode ([07a7606](https://github.com/tdakanalis/token-action-hud-tor2e/commit/07a7606b10fc92a5924b6c38a32e6055b9c5cb75))
* **hud:** find an action by name and run it from the keyboard ([718872e](https://github.com/tdakanalis/token-action-hud-tor2e/commit/718872e44b218e98b2d028886cdd608d37e427a3))
* **journeys:** add a rolled event to the selected Journey Log ([7b84c62](https://github.com/tdakanalis/token-action-hud-tor2e/commit/7b84c62716254a4d7c3f60c724d3e2203d2d268a))
* **journeys:** follow the active Journey Log and roll for the assigned role ([1e0d506](https://github.com/tdakanalis/token-action-hud-tor2e/commit/1e0d5066c4318f73d04416c8ded0f9486d25aad4))
* **journeys:** see a mount’s Vigour and mark it as used ([2e2e691](https://github.com/tdakanalis/token-action-hud-tor2e/commit/2e2e6912e7680aa0a1b584322fadab22c2dd01c1))
* **skills:** roll adversary skills when enabled by the Loremaster ([70504a2](https://github.com/tdakanalis/token-action-hud-tor2e/commit/70504a2a44e96534d59ba3c518681cd3dcac7395))

## [1.7.3](https://github.com/tdakanalis/token-action-hud-tor2e/compare/v1.7.2...v1.7.3) (2026-11-21)


### Bug Fixes

* **hud:** restore context menus after the HUD closes ([fb7f69a](https://github.com/tdakanalis/token-action-hud-tor2e/commit/fb7f69a95622ab09621ae6e50d95d43d659371b5))

## [1.7.2](https://github.com/tdakanalis/token-action-hud-tor2e/compare/v1.7.1...v1.7.2) (2026-11-21)


### Bug Fixes

* **hud:** deduplicate combat tasks and trim redundant shortcuts ([0720134](https://github.com/tdakanalis/token-action-hud-tor2e/commit/07201345117248d4b25cdc054f4e6a75e0dede49))

## [1.7.1](https://github.com/tdakanalis/token-action-hud-tor2e/compare/v1.7.0...v1.7.1) (2026-11-21)


### Bug Fixes

* **hud:** widen the Macros menu like Community ([b089446](https://github.com/tdakanalis/token-action-hud-tor2e/commit/b089446027d56394b6030b2f76ad7b4d3ea668c7))

# [1.7.0](https://github.com/tdakanalis/token-action-hud-tor2e/compare/v1.6.1...v1.7.0) (2026-11-21)


### Bug Fixes

* **community:** align compact menus and travel cards ([e532194](https://github.com/tdakanalis/token-action-hud-tor2e/commit/e5321945dd19476a2eb7c42b42926c2b68bdb5e4))
* **community:** remove optional Loremaster launchers ([e3390f2](https://github.com/tdakanalis/token-action-hud-tor2e/commit/e3390f27b13e55f6acb240d33e5cdd075a26bd7f))
* **community:** simplify Fellowship shortcuts ([5c244fb](https://github.com/tdakanalis/token-action-hud-tor2e/commit/5c244fbe97d2b62d790a9ac2462636e42fb7b5cc))
* **permissions:** enforce player visibility and Loremaster bulk access ([37ffac4](https://github.com/tdakanalis/token-action-hud-tor2e/commit/37ffac4cd4d3db741386190f709dcf2e42a8ebb3))
* **rest:** explain when the Loremaster is required ([62bc1f6](https://github.com/tdakanalis/token-action-hud-tor2e/commit/62bc1f6d466d97e5af46341ecee18be17f33b1c0))


### Features

* **community:** show song types inline ([165bc94](https://github.com/tdakanalis/token-action-hud-tor2e/commit/165bc94cd9d204352b8c2ba0161aebc0bfbaf8d0))
* expand TOR2E HUD controls and streamline interaction ([15c09c3](https://github.com/tdakanalis/token-action-hud-tor2e/commit/15c09c30aa698e1f15ccb1a8f928eda7be8e78f7))
* **settings:** control skill edits and company resource sharing ([10a544f](https://github.com/tdakanalis/token-action-hud-tor2e/commit/10a544ff687ec461de55c596da957d55db779403))

## [1.6.1](https://github.com/tdakanalis/token-action-hud-tor2e/compare/v1.6.0...v1.6.1) (2026-11-21)


### Bug Fixes

* prevent HUD crash when weapon proficiency is missing ([eae61b4](https://github.com/tdakanalis/token-action-hud-tor2e/commit/eae61b4ce3e5ca84e8d96d85ad9af43ea700ae07))

# [1.6.0](https://github.com/tdakanalis/token-action-hud-tor2e/compare/v1.5.2...v1.6.0) (2026-08-18)


### Bug Fixes

* **compatibility:** accept any Token Action HUD Core 2.x ([06247b7](https://github.com/tdakanalis/token-action-hud-tor2e/commit/06247b7c11ed5b9d922c874eeb9926ae636af8bb))
* **health:** add daunted, fix miserable in group mode and adversary Resolve ([f89cf71](https://github.com/tdakanalis/token-action-hud-tor2e/commit/f89cf71091e9cb511c2462b3f3ceba3c40a71d66))
* **robustness:** stop a bad skill value taking down the HUD, drop debug logging ([ff1529e](https://github.com/tdakanalis/token-action-hud-tor2e/commit/ff1529ec5191a8fab8d226833c2d5226500aed0b))
* **settings:** apply player-visibility settings on change and enforce on click ([4470ca8](https://github.com/tdakanalis/token-action-hud-tor2e/commit/4470ca8e3be7369b0363a5aa706dd104fce69dd1))


### Features

* **community:** favoured and used toggles, Eye Awareness ([9707ae8](https://github.com/tdakanalis/token-action-hud-tor2e/commit/9707ae888f26fa5e46190e480fa3650f0e6b9967))
* **songs:** play community songs from the HUD ([c67278d](https://github.com/tdakanalis/token-action-hud-tor2e/commit/c67278d55a3027f2cedeff97ba75168cf940a63c))
* **v14:** add support for Foundry VTT v14 and TOR2E system v6 ([853839f](https://github.com/tdakanalis/token-action-hud-tor2e/commit/853839fc7739d5ee92b859e2a2d5fc1460afb000))

## [1.5.2](https://github.com/tdakanalis/token-action-hud-tor2e/compare/v1.5.1...v1.5.2) (2025-08-26)


### Bug Fixes

* **metadata:** update the module.json to include tor2e and dnd5e system requirement and compatibility information ([881b3ce](https://github.com/tdakanalis/token-action-hud-tor2e/commit/881b3ce4c8555e036ef6825b382de46144fe0bf5))

## [1.5.1](https://github.com/tdakanalis/token-action-hud-tor2e/compare/v1.5.0...v1.5.1) (2025-06-07)


### Bug Fixes

* **macros:** fix image display for macros ([9010d8c](https://github.com/tdakanalis/token-action-hud-tor2e/commit/9010d8c459139532a0d38b96b5928c3354a304b0))

# [1.5.0](https://github.com/tdakanalis/token-action-hud-tor2e/compare/v1.4.0...v1.5.0) (2025-05-27)


### Features

* **macros:** Add support for grouping macros into subcategories by organizing them into folders ([f3df938](https://github.com/tdakanalis/token-action-hud-tor2e/commit/f3df938044e8839ca85853b8371bf9f4236c3bb1))

# [1.4.0](https://github.com/tdakanalis/token-action-hud-tor2e/compare/v1.3.0...v1.4.0) (2025-05-18)


### Features

* **war-gear:** Add support for equip/unequip/drop of weapon or armour ([d4dd00b](https://github.com/tdakanalis/token-action-hud-tor2e/commit/d4dd00b76531ead60fb7cabb95d7f0622ef6c240))

# [1.3.0](https://github.com/tdakanalis/token-action-hud-tor2e/compare/v1.2.0...v1.3.0) (2025-05-17)


### Features

* **effects:** Add support for applying effects and statuses to a group of multiple selected tokens ([9df88d0](https://github.com/tdakanalis/token-action-hud-tor2e/commit/9df88d0cb137e72b5f1ad5e54051f8731acf9545))
* **macros:** Add support for calling available macros. ([abfa47b](https://github.com/tdakanalis/token-action-hud-tor2e/commit/abfa47bae4306e4fa36eb0bc99ea42dc5e6058e2))

# [1.2.0](https://github.com/tdakanalis/token-action-hud-tor2e/compare/v1.1.0...v1.2.0) (2025-05-16)


### Features

* **combat:** Add GM utilities to add/remove combatants and target/untarget tokens ([34d8400](https://github.com/tdakanalis/token-action-hud-tor2e/commit/34d84002b59ba784c1aed02a7f84b4526d335ea2))
* **items:** Add support for right-clicking an item to open its sheet ([85b56c5](https://github.com/tdakanalis/token-action-hud-tor2e/commit/85b56c591f2433133b6ba7069c71b0c63c6b3959))

# [1.1.0](https://github.com/tdakanalis/token-action-hud-tor2e/compare/v1.0.2...v1.1.0) (2025-05-14)


### Features

* **adversaries:** Add support for adversaries, lore characters and NPCs. ([c374755](https://github.com/tdakanalis/token-action-hud-tor2e/commit/c374755a31487ab8000afc3ff035d26ace48da75))
* **v13:** Add support for Foundry VTT v13 ([2e2f477](https://github.com/tdakanalis/token-action-hud-tor2e/commit/2e2f477c659b27a0bcd8e2b11133ce70a8450dff))

## [1.0.2](https://github.com/tdakanalis/token-action-hud-tor2e/compare/v1.0.1...v1.0.2) (2025-04-23)


### Bug Fixes

* **readme:** Fix README and LICENSE files ([3ff4578](https://github.com/tdakanalis/token-action-hud-tor2e/commit/3ff4578df1a22f1e21dd4c1080839e9239f3c513))

## [1.0.1](https://github.com/tdakanalis/token-action-hud-tor2e/compare/v1.0.0...v1.0.1) (2025-04-23)


### Bug Fixes

* **players:** Fix actions for non-English languages ([b8e8375](https://github.com/tdakanalis/token-action-hud-tor2e/commit/b8e8375fa65bc53ca020250e1d3c1474d5824d81))

# 1.0.0 (2025-04-23)


### Features

* **players:** Add HUD menu for player characters ([d39c296](https://github.com/tdakanalis/token-action-hud-tor2e/commit/d39c296c330d9be480dafda6511ee1e064c7fc5e))
