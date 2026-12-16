# Meta Test Events — Send a Lead from the Console

Two copy-paste console scripts that send a **Lead** event with a Meta **test event code**, so you can check that it shows up under **Events Manager → Test events** without submitting a real form.

> **Which script should I use?**
> - **Using the toolkit's browser Pixel Lead tags** (`fbq('track', 'Lead', …)` in a Custom HTML tag)? Use **`console-lead-capi.js`**. The Pixel ignores `test_event_code`, so the dataLayer script fires your tags, but the Lead never shows under Test events.
> - **Only use `console-lead-datalayer.js` if you have a Conversions API tag in GTM** (usually server-side GTM) that you've set up to read `test_event_code`. Nothing reads it by default: send it to the server container as an event parameter, create a variable for it, and put that variable in the tag's **Test Event Code** field.

| Script | Sends the Lead… | Use it to check… |
|---|---|---|
| [`console-lead-capi.js`](console-lead-capi.js) | Straight to Meta's **Conversions API**, with `test_event_code` | That the dataset receives server Lead events, with no GTM changes |
| [`console-lead-datalayer.js`](console-lead-datalayer.js) | To the page's **dataLayer**, with a `test_event_code` key | That your GTM trigger fires your Lead tags, and that your Conversions API tag forwards the test code |

> **Why two scripts?** `test_event_code` is a Conversions API parameter. The browser Pixel's `fbq('track', 'Lead')` has no documented field for it, so a test code only reaches Meta through a Conversions API request: sent directly (script 1) or by your own tag (script 2).

## Before you start: get the test code

1. Open **Events Manager** and select the client's dataset (Pixel).
2. Go to the **Test events** tab.
3. Copy the test code shown for server events, e.g. `TEST12345`.

Leave the Test events tab open: events arrive there live.

## Quick start

Each script has a **REPLACE THESE** block at the top. Swap every `REPLACEME` for your value; everything below it is optional and fine as is. If you leave a `REPLACEME`, the script asks for that value when it runs, so you can paste the script unchanged and answer the prompts.

| Script | Replace | Also asked when it runs |
|---|---|---|
| `console-lead-capi.js` | `PIXEL_ID`, `TEST_EVENT_CODE` | The access token, every time. It never goes in the file |
| `console-lead-datalayer.js` | `EVENT_NAME` (your Lead trigger's event), `TEST_EVENT_CODE` | Nothing else |

```js
// ======== REPLACE THESE (any value left as REPLACEME is asked for) ========
const EVENT_NAME = 'form_submit'; // was 'REPLACEME'
const TEST_EVENT_CODE = 'TEST12345'; // was 'REPLACEME'
```

## Script 1 — Conversions API (`console-lead-capi.js`)

### What it does

1. Asks for the Conversions API access token, plus the Pixel / dataset ID and test code if they're still `REPLACEME`.
2. Builds one `Lead` event: `action_source: website`, the current page as `event_source_url`, your browser's user agent, and the `_fbp` / `_fbc` Pixel cookies when present. If `TEST_EMAIL` is set, it also sends that address SHA-256 hashed.
3. POSTs it to `https://graph.facebook.com/v27.0/<PIXEL_ID>/events` with `test_event_code` next to `data`.
4. Logs Meta's reply (`events_received`, `fbtrace_id`) or Meta's error message.

### You need

- The **Pixel / dataset ID**.
- A **Conversions API access token**: in Events Manager, open the dataset's **Settings** → **Conversions API** → **Generate access token**.
- The **test event code** (above).

### Run it

1. Open the client's site in Chrome and open DevTools → **Console**.
2. Paste the whole contents of `console-lead-capi.js` and press **Enter**.
3. Paste the access token when asked (and any value you left as `REPLACEME`). The token is typed into a prompt, not into the file.
4. Look for `✅ Sent Lead with test code …`, then check **Test events**. It can take a minute to appear.

### Settings (top of the script)

| Setting | Default | Notes |
|---|---|---|
| `PIXEL_ID` | `REPLACEME` | **Replace:** Pixel / dataset ID. Asked for if left as `REPLACEME` |
| `TEST_EVENT_CODE` | `REPLACEME` | **Replace:** e.g. `TEST12345`. Asked for if left as `REPLACEME` |
| `TEST_EMAIL` | empty | Optional. Hashed before sending; improves match quality in the test |
| `API_VERSION` | `v27.0` | Graph API version |
| `EVENT_SOURCE_URL` | the current page | Change it when running from a blank tab (see Troubleshooting) |

## Script 2 — dataLayer (`console-lead-datalayer.js`)

### What it does

1. Uses the dataLayer event name your Lead trigger listens for (e.g. `form_submit`, or your form listener's success event) and the test code, asking for either one that's still `REPLACEME`.
2. Pushes `{ event: '<name>', test_event_code: '<code>', …EXTRA_KEYS }` to `window.dataLayer`.
3. Tells you whether GTM is listening to that array and, if so, which `gtm.uniqueEventId` GTM gave the push.

### You need

- GTM on the page, with a Lead tag on a trigger for that event name.
- For the test code to reach Meta: a **Conversions API tag** (e.g. in server-side GTM) whose **Test Event Code** field reads a Data Layer Variable named `test_event_code`. Without that, the tags fire but Meta never gets the code, so the event won't appear under Test events. The browser Pixel tag ignores it.

### Run it

1. Open the client's site (GTM **Preview** helps you see which tags fire) and open DevTools → **Console**.
2. Paste the contents of `console-lead-datalayer.js` and press **Enter**.
3. Answer any prompts (for values left as `REPLACEME`), then check Tag Assistant and **Test events**.

### Settings (top of the script)

| Setting | Default | Notes |
|---|---|---|
| `EVENT_NAME` | `REPLACEME` | **Replace:** the event your Lead trigger listens for. Asked for if left as `REPLACEME` |
| `TEST_EVENT_CODE` | `REPLACEME` | **Replace:** e.g. `TEST12345`. Asked for if left as `REPLACEME` |
| `TEST_CODE_KEY` | `test_event_code` | The dataLayer key your tag reads the code from |
| `DATALAYER_NAME` | `dataLayer` | Only if the GTM install renamed it |
| `EXTRA_KEYS` | `{}` | Any keys your Lead tag or variables read, e.g. `form_id` |

> The MTK Chrome Extension (MTK Marketing Toolkit) does the same push from **Tools → Fire dataLayer Event**, with a **Test code** box, and reads back what each GTM container received.

## Important: test events count

Meta's Conversions API docs say: *"Events sent with `test_event_code` are not dropped. They flow into Events Manager and are used for targeting and ads measurement purposes."* So each run adds a real Lead to the dataset.

- Run it a few times at most, ideally with a test-only email.
- Script 1 sends `lead_type: Console Test`, so you can tell these leads apart in custom conversions and reports.
- Script 2 fires **every** tag on that trigger, including GA4 and Google Ads conversions, not only Meta.
- Never leave a test code in a live tag or payload. Meta's docs say to remove it in production.

## Keep the access token safe

- Don't save the token in the script, commit it, or paste it into tickets or chats. Script 1 asks for it at run time and doesn't print it.
- Run Script 1 only in your own browser. Anything typed into the console can be seen by other scripts on the page.
- If a token was exposed, generate a new one in Events Manager.

## Troubleshooting

| What you see | Why / fix |
|---|---|
| `Invalid OAuth access token` | Wrong or expired token: generate a new one for **this** dataset |
| `Failed to fetch`, or a Content-Security-Policy error in the console | The site blocks requests to `graph.facebook.com`. Open a blank tab (`about:blank`), set `EVENT_SOURCE_URL` to the site's page and run Script 1 there. `_fbp` / `_fbc` won't be sent from a blank tab |
| `events_received: 1` but nothing in Test events | Check the test code belongs to the same dataset as the Pixel ID; wait a minute and refresh |
| Script 2: "GTM is not hooked into it" | GTM isn't loaded yet, isn't installed, or uses a renamed array (set `DATALAYER_NAME`) |
| Script 2: tags fired but nothing in Test events | Your Conversions API tag isn't forwarding `test_event_code`, so map it as described above |

## Disclaimer

These scripts call Meta's public Conversions API and the standard GTM dataLayer. They are provided as-is under the MIT License. Test thoroughly, and remember that test events are recorded like real ones.

---

**Packaged by W.H. Boggs** — [whboggs.com](https://whboggs.com)
[→ Free Meta Ads audit](https://whboggs.com/audit)
