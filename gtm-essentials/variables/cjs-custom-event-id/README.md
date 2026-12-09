# Custom Event ID

Makes a globally unique event ID for each GTM event. Pass it to Meta as
`eventID` (Pixel) and `event_id` (Conversions API) so Meta merges the browser
and server copies of the same event into one, instead of counting it twice.

**It needs a companion variable,
[`DLV - gtm.uniqueEventId`](../dlv-gtm-unique-event-id/).** Without it, GTM reports an
unknown variable and won't let you preview or publish the container.

## The two variables

| Variable | Type | What it returns | Sent to Meta? |
|---|---|---|---|
| [`DLV - gtm.uniqueEventId`](../dlv-gtm-unique-event-id/) | Data Layer Variable | GTM's page-local event counter (`1`, `2`, `3`, …) | No. It's only the cache key. |
| `cJS - Custom Event ID` | Custom JavaScript | A globally unique ID, e.g. `1754870400000.k3j9x2qa` | Yes, as `eventID` / `event_id` |

## How it works

GTM gives every event it processes (`gtm.js`, `gtm.dom`, `gtm.formSubmit`,
custom `dataLayer` events, …) a `gtm.uniqueEventId`, a number that goes up by
one for each event. The DLV reads that number. The cJS uses it to decide when
to make a new ID:

1. **Read the event number.** `{{DLV - gtm.uniqueEventId}}` returns the
   number for the event that's firing now.
2. **Compare it to the last one.** The script keeps the last event number it
   saw in `window.customEventIdKey`.
3. **New event → new ID.** If the number changed, it builds an ID from the
   current time in milliseconds, a `.`, and 8 random characters
   (`1754870400000.k3j9x2qa`). It saves the ID in `window.customEventId` and
   the number in `window.customEventIdKey`.
4. **Same event → same ID.** If the number didn't change, it returns the ID
   it saved in step 3.

### Why the caching matters

GTM runs a Custom JavaScript variable again every time a tag references it.
If the script made a new random ID on each run, the Pixel tag and the CAPI
tag on the same form submit would get **different** IDs, and Meta would count
the lead twice. Caching by event number keeps the ID the same for every tag
on one event, and different across events:

| Event | DLV | cJS (Pixel tag) | cJS (CAPI tag) |
|---|---|---|---|
| Page view | `3` | `1754870400000.k3j9x2qa` | `1754870400000.k3j9x2qa` |
| Form submit | `6` | `1754870412345.p8m2c7rd` | `1754870412345.p8m2c7rd` |

### Why not send the DLV value directly?

The counter starts over on every page load, so a form submit on two
different pages can both be event `6`. Meta would treat the second one as a
duplicate and drop it. The timestamp + random value is what makes the ID
unique across pages, visitors, and sessions.

## Setup

Both variables come in the
[`gtm-essentials-variables.json`](../gtm-essentials-variables/) import and the
[GTM Starter Kit](../../gtm-starter-kit/). If you imported either one, you're
done.

To add them by hand, **create the DLV first** so the cJS reference resolves:

1. **`DLV - gtm.uniqueEventId`**: import
   [`dlv-gtm-unique-event-id.json`](../dlv-gtm-unique-event-id/dlv-gtm-unique-event-id.json),
   or build it (see the [DLV README](../dlv-gtm-unique-event-id/)):
   - **Type:** Data Layer Variable
   - **Name:** `DLV - gtm.uniqueEventId`
   - **Data Layer Variable Name:** `gtm.uniqueEventId`
2. **`cJS - Custom Event ID`**:
   - **Type:** Custom JavaScript
   - **Name:** `cJS - Custom Event ID`
   - **Custom JavaScript:** paste
     [`cjs-custom-event-id.js`](cjs-custom-event-id.js) (everything from
     `function() {` on; GTM accepts the comment header too).

## Using the value

### In a Meta Pixel event tag (Custom HTML)

```javascript
fbq('track', 'Lead', { ... }, { eventID: '{{cJS - Custom Event ID}}' });
```

The [Lead tags](../../../meta/pixel/lead/) in this repo already do this.

### In a Meta Conversions API payload

Send the same variable as `event_id`. If the CAPI tag fires on the **same**
GTM event as the Pixel tag, both resolve to the same ID and Meta
deduplicates them.

## Checking it in Preview mode

1. Open GTM Preview and submit a test form.
2. Click the form-submit event and open the **Variables** tab.
   `DLV - gtm.uniqueEventId` should show a number, and
   `cJS - Custom Event ID` should show a `timestamp.random` value.
3. Open the **Tags** tab. The Pixel and CAPI tags on that event should show
   the same `eventID` / `event_id`.
4. Click a different event. The cJS value should be different.

## Known limitations

- The cache is stored on `window`, so it resets on every page load. That's
  fine: the timestamp + random value keeps IDs unique across pages.
- If the browser tag and the server payload fire on **different** GTM events,
  their IDs won't match. Fire both from the same trigger/event.
- If `DLV - gtm.uniqueEventId` is missing or renamed, GTM flags the cJS as
  referencing an unknown variable and blocks Preview and Publish until you
  fix it.

## Disclaimer

This script is provided as-is under the MIT License. Test thoroughly in your
own setup before relying on it for revenue attribution.

---

**Created by W.H. Boggs** — [whboggs.com](https://whboggs.com)
[→ Free Meta Ads audit](https://whboggs.com/audit)
