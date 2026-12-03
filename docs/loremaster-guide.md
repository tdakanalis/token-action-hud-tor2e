# Loremaster’s guide

**Token Action HUD for The One Ring, Second Edition**

Set up one hero and one company. Then use the HUD to call for a roll, run an adversary, resolve a hit and hand a journey event to the right player.

![A Loremaster’s map, lantern and carved figures overlooking a valley at dusk, with controls from the current HUD.](illustrations/loremaster-cover.jpg)

This guide includes the upcoming HUD features. On v1.7.3 you can already manage group conditions and open journey logs. Company roll requests, linked attack cards, active journeys and action search arrive with the update.

**In this guide**

1. [Get one hero ready to play](#get-one-hero-ready-to-play)
2. [Decide what players can see and change](#decide-what-players-can-see-and-change)
3. [Ask the company for a roll](#ask-the-company-for-a-roll)
4. [Run an adversary and resolve the hit](#run-an-adversary-and-resolve-the-hit)
5. [Hand a journey event to its hero](#hand-a-journey-event-to-its-hero)
6. [Change a condition across a group](#change-a-condition-across-a-group)

## Get one hero ready to play

*Before the session, have one player select their hero and open an Awareness roll. That checks the setup from the seat that matters.*

![A hero’s resource header and Community menu show what to check on the player’s screen.](illustrations/loremaster-setup.jpg)

1. **Enable the HUD in the world.** In Foundry Setup, install **The One Ring 2nd Edition**, **socketlib**, **Token Action HUD Core** and **Token Action HUD for TOR2E**. Launch the TOR2E world, open **Game Settings → Manage Modules**, enable the three modules, save and reload.
2. **Give the player their hero.** In the Actors directory, right-click the hero and choose **Configure Ownership**. Give the player **Owner** access, assign that character to their user, and place its token on the active scene. Ask the player to select it. Their hero’s name and resource totals should appear above the HUD.
3. **Connect the company.** Open the Community sheet and add the hero as a member. If the world has several Communities, set this one as active on its sheet. On the Community sheet, assign the travel roles you intend to use. Give the player **Observer** access to the Community if they should see it in the HUD.

### Try it from the player’s seat

Ask them to open **Skills → Awareness**, then cancel the roll. Next, ask them to open **Community** and name their travel role. If only the first test succeeds, check the current Community, membership, viewing access and solo mode before changing player permissions.

**Fit the HUD to the table.** The Core settings control scale, style and menu direction. Unlock the toolbar to move or customize it, then lock it again for play. A player can also bind **Find a HUD action** to a different key in Foundry’s keybindings.

## Decide what players can see and change

*For a first session, a player can own their hero, view the company, and leave changes to shared resources in your hands.*

![The same Short rest action as seen by a player with viewing access to the company and by its owner.](illustrations/loremaster-access.jpg)

Open **Game Settings → Configure Settings** and find the TOR2E HUD module. These choices affect its toolbar. Foundry ownership still governs access to the underlying actors and documents.

| If your table wants… | Setting to check |
| --- | --- |
| Players to manage health on their own heroes | **Allow players to apply health statuses**, on by default. This also governs related warnings and header badges. |
| Players to manage effects | **Allow players to apply effects**, on by default. A health-related active effect also requires the health setting. **Enable token overlay for effect statuses** controls how an applied effect is drawn on the token. |
| Players to spend earned advances from the HUD | **Allow player skill edits from the HUD**, on by default. Turn it off to keep rank and Favoured or Magical edits with you. Players can still roll. |
| Exact Endurance and Hope totals for other visible company members | **Share company resource totals**, off by default. Each player can already see totals for heroes they own. |
| Players to see Eye Awareness | **Allow players to see Eye Awareness**, off by default. They also need company access, and TOR2E’s Loremaster-only Eye Awareness setting must permit it. |

### When a player asks you to run a rest

If the player sees **Ask the Loremaster**, select their hero and run **Miscellaneous → Rest** for them. For a Fellowship recovery, use **Community → Recover Hope from Fellowship**. TOR2E can spend the shared pool during these actions. You can keep the player’s company access at Observer.

Bulk condition changes, encounter administration and rolling a journey event belong to the Loremaster.

## Ask the company for a roll

*At the ford, you want each scout to make an Awareness roll. Send the request once and watch for the replies.*

![The Loremaster’s company roll dialog with Awareness selected, the hero checkbox and the Request roll button.](illustrations/loremaster-request.jpg)

1. **Send the invitation.** Select the Community token or a member hero. Open **Community → Company rolls → Ask the company for a roll**. Choose **Awareness**, leave only the intended heroes checked, and click **Request roll**.
2. **Tell players where to look.** Each invited owner selects their hero and clicks **Skills → Requested rolls → Awareness**. They use the normal TOR2E roll dialog. Cancelling leaves the invitation open.
3. **Follow up, then close.** In **Company rolls**, the skill now has a completed/total count. Click that row to see which heroes are **Waiting** or **Completed**. Choose **Keep request** to let others answer, or **Close request** when you are finished.

**Someone rolled but still shows Waiting?** Check whether they rolled from the invitation. An ordinary Awareness roll is a separate action. Blind rolls can still mark a request complete without revealing the dice total in the receipt.

## Run an adversary and resolve the hit

*Keep track of whose token is selected. You attack from the attacker and look up a pending hit from the defender.*

![Loremaster combat controls for engaging selected combatants and attacking with an adversary’s spear.](illustrations/loremaster-combat.jpg)

1. **Set the engagement.** With the hero and adversary in the same encounter, select both tokens. Under **Combat → Engagements**, choose **Engage selected combatants** and complete TOR2E’s engagement action.
2. **Attack from the adversary.** Select the adversary alone and target the hero. Under **Combat → Weapons**, click the weapon. Adversaries can attack with their listed weapons directly. If needed, **Traits** gives access to their fell abilities and the available secondary actions.
3. **Resolve from the defender.** Select the struck token. Under **Combat → Resolve this attack**, choose **Apply damage** for the relevant hit. The HUD takes you to the matching chat card. Right-click that card and choose TOR2E’s damage command.

### Two hits on the same hero

Match the attacker and hit number before opening a card. For a piercing hit, the defender’s owner can choose **Protection roll** for that hit and roll on its card. The other hit keeps its own entry. You handle damage as Loremaster.

If an old encounter already has indistinguishable cards from before the update, check the original chat history before applying damage.

**Running an NPC or lore token?** Select it alone. An NPC rolls the skill items on its own **Skills** menu. For either token, click its **Occupation** under **Traits** to open that field on the sheet when an occupation is present.

## Hand a journey event to its hero

*When the company has several logs, choose the one for today’s road before you roll an event.*

![The three journey controls for choosing a log, rolling an event and recording an outcome.](illustrations/loremaster-journey.jpg)

1. **Choose the log.** Select the Community or a member hero. Under **Community → Journeys & mounts**, find the intended log and choose **Follow journey** beside its name. **Active journey** now points the company to that log.
2. **Roll the event.** Choose **Add event with roll** for the same log. Confirm in TOR2E’s event window. The system writes the event into the log. If it calls for an assigned role, that hero’s owner gets a notification.
3. **Give the player the roll.** Ask them to select their hero and open **Community → Active journey**. Their skill button shows the event. Once they roll and the table agrees on the outcome, choose **Record event result**. Enter the outcome in the focused field on the log and save it.

**No role prompt?** Check the hero’s current assignment, Community access and the pinned log. The prompt appears when the last event in the log is unfinished and calls for that role. Solo mode hides group travel roles. The native event shortcut requires TOR2E 6.

Choose **Stop following** when the journey ends, or follow a different log when the company sets out again. The old log remains available to read.

## Change a condition across a group

*Two companions drink from the same poisoned spring. One already has Poisoned. You want both to have it.*

![The Loremaster’s Apply Poisoned and Remove Poisoned buttons for a multi-token selection, each with a condition count.](illustrations/loremaster-group.jpg)

1. **Select the affected tokens together.** Open **Miscellaneous → Group conditions**. Check the count beside the condition. For example, **1/2** means one of the two eligible actors already has it.
2. **Choose the desired end state.** Click **Apply Poisoned** to give it to the eligible actors in your selection. Both should now have it. Later, select only those who recovered and choose **Remove Poisoned**.
3. **Handle an individual wound separately.** Select the hero alone and choose **Miscellaneous → Health → Wounded** to review an existing wound’s duration. On an already wounded hero, Shift-click **Wounded** to subtract one day. TOR2E clears the wound when the duration reaches zero.

### Three quick diagnoses

**Only one token’s controls appear.** Check that both tokens remain selected. For an engagement, they must also be combatants in the same encounter.

**A player can see fewer effects than you.** Check their actor ownership and both player health and effect settings. Their HUD reflects their access.

**A button is missing for everyone.** Check the actor type, current combat step, company roster and the relevant TOR2E option. Close-combat stances, extended weapon selection and standing modes each depend on the system’s state.
