<p align="center">
  <img src="docs/images/logo.svg" alt="Universal Scheduler Card logo" width="120">
</p>

<h1 align="center">Universal Scheduler Card</h1>

<p align="center"><b>A friendly Home Assistant schedule card.</b> Create and manage schedules for lights, climate,
covers, switches, fans, scenes and more, on any dashboard, in plain language.</p>

<p align="center">
  <a href="https://github.com/herzoglabs/universal-scheduler-card/actions/workflows/ci.yml"><img src="https://github.com/herzoglabs/universal-scheduler-card/actions/workflows/ci.yml/badge.svg" alt="CI"></a>
  <a href="https://github.com/herzoglabs/universal-scheduler-card/releases/latest"><img src="https://img.shields.io/github/v/release/herzoglabs/universal-scheduler-card" alt="Latest release"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-blue.svg" alt="License: MIT"></a>
  <a href="https://hacs.xyz"><img src="https://img.shields.io/badge/HACS-Custom-orange.svg" alt="HACS: Custom repository"></a>
</p>

Universal Scheduler Card is a custom [Lovelace](https://www.home-assistant.io/dashboards/) card for
[Home Assistant](https://www.home-assistant.io) that makes it easy to **schedule devices**: turn lights on at
sunset, set the heating for weekday mornings, close the blinds at night, run a scene or script at a set time. It is
a front end for the [Scheduler component](https://github.com/nielsfaber/scheduler-component) by Niels Faber, which
does all the scheduling, so your schedules keep working even if you remove the card.

**Good for you if** you want a home schedule that family members can read and change from a phone or wall tablet,
without writing automations or YAML.

<p align="center">
  <img src="docs/images/hero.png" alt="A day drawn as bands from midnight to midnight, with the card on four iPhones: a 6:30 am lamp schedule being set, the device picker, climate settings and the schedule list, and markers on the day for 06:30, 07:30, 20:00 and 22:30" width="100%">
</p>

<p align="center">
  <img src="docs/images/hero-desktop.png" alt="The card on a desktop dashboard in a browser window: three cards side by side, one for all schedules, one for a single climate device and one for lights and plugs" width="100%">
</p>

<p align="center">
  <img src="docs/images/demo.gif" alt="Creating a schedule on an iPhone, with the big time and a marker on a 24-hour axis following the wheel: the editor slides up, the time wheel spins to 6:30 am, a device is found by search, weekdays are chosen, and the schedule is saved into the list" width="320">
</p>

<sub>Screenshots use made-up devices from the development page.</sub>

## What it is, and is not

- It is **only a card**. The Scheduler component runs every schedule; this card talks to it the way the
  Scheduler's own card does.
- It adds **no** helpers, automations, scripts, services or integrations, and it never edits files in your
  Home Assistant configuration.
- Schedules you make live in the Scheduler component. They are your data and stay there if you remove the card.

## Why use it

- **Anyone can read it.** "Turn on at 6:30 am · Mon to Fri · next run tomorrow", not cron fields or YAML.
- **One card for every device type.** Lights, climate, covers, switches, fans, scenes and scripts in one list,
  with search across all of them.
- **Built on the standard Scheduler component.** Schedules are stored by the component, not by the card.
  Nothing extra is added to Home Assistant, and nothing is left behind if you uninstall.
- **Designed for the dashboard.** Light and dark themes, phone and tablet layouts, undo for deletes.

## Features

- **A readable list.** Each schedule shows what it does, when, on which days, and when it next runs. Three row
  styles (classic, one line, alarm), tabs by device type, and a switch to turn each schedule on or off.
- **Plain-language editor.** Choose a device, then what it should do. The choices adapt to what the device can
  actually do, read from its own attributes:
  - **Lights:** on, off, brightness, colour temperature, colour, transition.
  - **Climate:** mode, target temperature, fan mode.
  - **Covers:** open, close, position, tilt (with a caution for garage doors and gates).
  - **Switches, fans, input booleans, humidifiers, media players, sirens, remotes, water heaters,
    automations:** on and off.
  - **Scenes and scripts:** run.
  - **Locks, vacuums, lawn mowers, buttons, numbers, selects, valves:** start from a custom action.
- **Search every device.** The device picker searches by name, entity id or type across everything the card is
  allowed to schedule, not a short fixed list.
- **Several times in one schedule**, on any days of the week, or at sunrise and sunset (with an offset).
- **Run once.** Run once and delete the schedule afterwards, or keep it switched off.
- **Dates.** Limit a schedule to a date range. Outside the dates it stays in the list but does nothing.
- **Conditions.** Only run when something is true, and either skip the run or wait until it is.
- **Also control other devices** at the same times (same, opposite, always on, always off).
- **Overlap check.** Warns, or blocks saving, when the same device is already scheduled at the same time.
- **Skip rule (optional).** Offer one switch in the editor that skips runs while an entity of your choice is on
  (for example a holiday helper). It is never switched on for you.
- **Safe to use.** Edit, duplicate and delete with Undo; unsaved changes are protected; a read-only mode hides
  add, edit and delete.
- **Looks like Home Assistant.** Follows your theme, light or dark, and your 12 or 24 hour clock.
- **Custom action** (advanced, admins by default): any service call, as YAML or in a form.

## Requirements

- Home Assistant **2024.11** or newer (the Scheduler component's own minimum). Last checked on **2026.12.4**.
- The [Scheduler component](https://github.com/nielsfaber/scheduler-component) installed and set up
  (version 3.3.9 was used for testing).
- A current browser. The editor uses the browser's popover feature so it can sit above Home Assistant's
  dialogs (Chrome, Edge, Safari 17+, Firefox 125+).

<!-- ha-marketplace:exclude-start -->
## Installation

### Home Assistant Marketplace / HACS

[![Open your Home Assistant instance and open this repository in the Marketplace.](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=herzoglabs&repository=universal-scheduler-card&category=plugin)

Use the badge above, or add it by hand as a custom repository:

1. In HACS, open the three-dot menu, then **Custom repositories**.
2. Add `https://github.com/herzoglabs/universal-scheduler-card` with the type **Dashboard** (called *Lovelace* in
   older versions of HACS).
3. Find **Universal Scheduler Card** in the Marketplace (or HACS) and download it.
4. Reload your browser (hard refresh).

HACS adds the resource for you.

### Manual

1. Download `universal-scheduler-card.js` from the [latest release](../../releases/latest).
2. Copy it to `/config/www/universal-scheduler-card/` on your Home Assistant.
3. Go to **Settings, Dashboards, three-dot menu, Resources** (turn on Advanced mode in your user profile if you
   do not see it) and add a resource:
   - URL: `/local/universal-scheduler-card/universal-scheduler-card.js`
   - Type: **JavaScript module**
4. Hard-refresh the browser.

When you update the file, change the URL to `.../universal-scheduler-card.js?v=2` (and `?v=3`, and so on) so the
browser fetches the new copy.
<!-- ha-marketplace:exclude-end -->

## Adding the card

Edit a dashboard, choose **Add card**, and search for **Universal Scheduler Card**. The settings form covers
every option below. You can also use YAML:

```yaml
type: custom:universal-scheduler-card
```

## Configuration

| Option | Default | What it does |
|---|---|---|
| `title` | none | A title above the list. |
| `entity` | none | Lock the card to **one device**. Only its schedules are shown and new ones are for it. |
| `entities` | none | Show only schedules for **these devices** (a list). Use either `entity` or `entities`. |
| `title_size` | `regular` | Size of the title: `small`, `regular`, `large` or `custom`. |
| `title_px` | `22` | Title size in pixels (12 to 48), used when `title_size` is `custom`. |
| `text_size` | `regular` | Size of the text in the list: `small`, `regular` or `large`. |
| `row_style` | `classic` | `classic`, `one_line` or `alarm`. |
| `days` | `smart` | How days are shown on each row: `smart` (words, circles for custom days), `circles` or `text`. |
| `show_next_run` | `true` | Show when each schedule next runs. |
| `day_bar` | `true` | Show the small day bar for schedules with several times. |
| `overlap` | `block` | `block` stops saving an overlapping schedule; `warn` only warns. |
| `read_only` | `false` | Hide add, edit and delete. |
| `advanced` | `admin_only` | Who sees conditions, other devices and custom actions: `admin_only` or `everyone`. |
| `editor.order` | `time_first` | Which comes first in the dialog: `time_first` or `device_first`. |
| `editor.actions` | `chips` | How actions are picked: `chips` or `list`. |
| `guards` | none | Optional skip rules (see below). |

`advanced: admin_only` only hides the controls on the card. Home Assistant itself does not stop anyone with
access from creating schedules, so do not rely on it as a security boundary.

### Skip rule

```yaml
type: custom:universal-scheduler-card
guards:
  - label: Skip while on holiday
    entity: input_boolean.holiday_mode
    state: "off"      # the schedule runs only while the entity is in this state
```

The editor then offers one switch, "Skip while on holiday". It is never turned on for you.

## Good to know

- **Renaming a schedule.** The Scheduler component (3.3.9) saves a rename but then drops the schedule's switch
  and keeps serving the old values until its storage is reloaded. The card calls `scheduler.reload_storage` for
  you after a rename. Home Assistant may keep the old entity id (it is based on the original name).
- **Run once** is stored the way the Scheduler component stores one-off schedules, so other tools that read the
  Scheduler (including its own card) show them correctly.
- **Language.** The card is in English only for now.
- **Your schedules are shared.** The same schedule can appear on more than one card or dashboard, because the
  list comes from the Scheduler component, not from the card.

## Troubleshooting

| What you see | Try |
|---|---|
| "Custom element doesn't exist: universal-scheduler-card" | The resource is missing or the URL is wrong. Check **Settings, Dashboards, Resources**, then hard-refresh. |
| The card shows an error about the Scheduler | The Scheduler component is not installed or not loaded. Install it first, then restart Home Assistant. |
| An old version still shows after an update | Change the resource URL's `?v=` number (manual install) and hard-refresh. |
| A new schedule has no switch after a rename | Call the `scheduler.reload_storage` action from Developer tools. The card normally does this itself. |
| Nothing happens when a schedule is due | Check the target device in the Scheduler component's own list. The card only creates and edits schedules; it does not run them. |

For anything else, please [open an issue](https://github.com/herzoglabs/universal-scheduler-card/issues/new/choose).
Say which Home Assistant, Scheduler and browser versions you use, and remove any private names or addresses from
what you paste.

## Removing it

Remove the card from your dashboards, then uninstall it (HACS: **Remove**; manual: delete the resource and the
file). The card never created anything else in Home Assistant, so nothing else is left behind.

- Dashboards that still contain the card show an "unknown card" error until you remove it from them.
- Schedules you made with the card are ordinary Scheduler schedules and keep running. Delete them in the card
  **before** uninstalling, or use the Scheduler component's own tools afterwards.

## Development

```sh
npm install
npm test          # unit tests (core logic, mock backend, store, card, editor)
npm run lint
npm run build     # dist/universal-scheduler-card.js
npm run dev       # open /dev/index.html: the real card on a fake Home Assistant and fake Scheduler
```

The dev page and the tests use a mock Home Assistant and Scheduler. See [CONTRIBUTING.md](CONTRIBUTING.md) and
[docs/how-it-works.md](docs/how-it-works.md).

## Frequently asked questions

**Do I need the Scheduler component?** Yes. This card only creates and edits schedules; the
[Scheduler component](https://github.com/nielsfaber/scheduler-component) (installed from HACS) runs them.

**Is this the same as the Scheduler card?** No. It is an independent card that reads and writes the same
schedules, so you can use both side by side. Schedules made in either one show up in the other.

**Can I schedule a thermostat, heater or air conditioner?** Yes. Climate devices offer mode, target temperature
and fan mode, based on what the device supports.

**Can I schedule lights at sunrise or sunset?** Yes, with an optional offset (for example 30 minutes before
sunset).

**Does it work with the Home Assistant Companion app and wall tablets?** Yes, in any current browser or the
app. It uses the same dashboard system as every other card.

**Where are my schedules stored?** In the Scheduler component, inside your Home Assistant. Removing the card
does not delete them.

## Credits

- The [Scheduler component](https://github.com/nielsfaber/scheduler-component) and
  [Scheduler card](https://github.com/nielsfaber/scheduler-card) by Niels Faber (Apache-2.0) do the scheduling
  and set the data format this card uses. This project is independent and is not affiliated with or endorsed by
  Niels Faber or the Home Assistant project.
- Built with [Lit](https://lit.dev) and [Material Design Icons](https://pictogrammers.com/library/mdi/)
  (Apache-2.0).

## Licence

[MIT](LICENSE)
