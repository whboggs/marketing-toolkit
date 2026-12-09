# DLV - gtm.uniqueEventId

A Data Layer Variable that reads GTM's built-in `gtm.uniqueEventId` key, the
page-local number GTM gives every event it processes. It is not sent to any
platform. Its only job is to act as the **cache key** for
[`cJS - Custom Event ID`](../cjs-custom-event-id/), which needs it to work.

## What it does

Every time GTM processes a `dataLayer` push (`gtm.js`, `gtm.dom`,
`gtm.load`, `gtm.formSubmit`, a custom `event`, and so on), it stamps the
event with `gtm.uniqueEventId`, a counter that goes up by one for each event:

| Event on the page | `{{DLV - gtm.uniqueEventId}}` |
|---|---|
| Consent Initialization | `1` |
| Initialization | `2` |
| Container Loaded (`gtm.js`) | `3` |
| DOM Ready (`gtm.dom`) | `4` |
| Window Loaded (`gtm.load`) | `5` |
| Form Submit (`gtm.formSubmit`) | `6` |

*(The exact numbers depend on what the site pushes. Only the order matters.)*

GTM sets this key itself. You don't push it, and you can't turn it off. This
variable reads it so other variables can reference it as
`{{DLV - gtm.uniqueEventId}}`.

## Why it exists

`cJS - Custom Event ID` must return:

- the **same** ID for every tag that fires on one event, so a Meta Pixel tag
  and a Conversions API tag on the same form submit share one `eventID` and
  Meta deduplicates them, and
- a **different** ID for every new event.

GTM runs a Custom JavaScript variable again each time a tag references it, so
the cJS needs a way to tell "same event, called again" from "new event". This
variable provides that: while the number stays the same, the cJS returns the
ID it already made. When the number changes, the cJS makes a new one.

## Why not send it to Meta directly?

The counter starts over on every page load. The form submit on page 1 and
the form submit on page 2 can both be event `6`. Meta would read those as
duplicates of one event and drop the second one. That's why the cJS uses
this number only to decide *when* to make a new ID, and sends a globally
unique timestamp + random value instead.

## Setup

### Option 1: import it (recommended)

It already comes with both bundles, so most containers won't need this step:

- [`gtm-essentials-variables.json`](../gtm-essentials-variables/) (all GTM
  Essentials variables)
- [GTM Starter Kit](../../gtm-starter-kit/)

To add **only** this variable, import
[`dlv-gtm-unique-event-id.json`](dlv-gtm-unique-event-id.json):

1. GTM → **Admin → Import Container**.
2. Choose `dlv-gtm-unique-event-id.json` and select your workspace.
3. Pick **Merge** and **Rename conflicting** so nothing existing is
   overwritten.
4. Preview, then Confirm.

It's filed under the **GTM Essentials** folder.

### Option 2: build it by hand

**Variables → User-Defined Variables → New:**

- **Type:** Data Layer Variable
- **Name:** `DLV - gtm.uniqueEventId` (must match exactly, since the cJS
  references it by this name)
- **Data Layer Variable Name:** `gtm.uniqueEventId`
- **Data Layer Version:** Version 2
- **Set Default Value:** off

## Checking it in Preview mode

Open GTM Preview, click any event in the left sidebar, and open the
**Variables** tab. `DLV - gtm.uniqueEventId` should show a number that goes
up as you click down the list of events. If it shows `undefined`, check the
**Data Layer Variable Name** for a typo (it's case-sensitive).

## Disclaimer

This variable is provided as-is under the MIT License. Test thoroughly in
your own setup before relying on it for revenue attribution.

---

**Created by W.H. Boggs** — [whboggs.com](https://whboggs.com)
[→ Free Meta Ads audit](https://whboggs.com/audit)
