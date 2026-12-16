/*
  Marketing Toolkit — Meta Test Events — Lead via dataLayer (console)
  Version: v1.1.0
  Last updated: 2026-12-16
  https://github.com/whboggs/marketing-toolkit

  HOW TO USE
  1. Replace each REPLACEME below with your value (or leave it, and you'll be asked).
  2. Paste the whole script into the DevTools console on the client's site, press Enter.

  Pushes your lead event to the dataLayer with a test_event_code key, so your
  GTM Lead tags fire as if a real form was submitted.

  The test code only reaches Meta if a tag forwards it — e.g. a Conversions API
  tag whose Test Event Code field reads a Data Layer Variable `test_event_code`.
  Fires for real: every tag on this event's trigger (GA4, Google Ads, Meta) fires.
*/
(() => {
  // ======== REPLACE THESE (any value left as REPLACEME is asked for) ========
  const EVENT_NAME = 'REPLACEME'; // the event your Lead tag's trigger listens for, e.g. 'form_submit'
  const TEST_EVENT_CODE = 'REPLACEME'; // from Events Manager → Test events, e.g. 'TEST12345'

  // ======== Optional: fine as they are ========
  const TEST_CODE_KEY = 'test_event_code'; // the dataLayer key your tag reads the code from
  const DATALAYER_NAME = 'dataLayer'; // only change this if the GTM install renamed it
  const EXTRA_KEYS = {
    // any keys your Lead tag or variables read, e.g.:
    // form_id: 'contact-form',
  };

  // A setting still left as REPLACEME (or empty) counts as not filled in.
  const isSet = (value) => Boolean(value && value.trim() && !/^REPLACEME/i.test(value.trim()));

  // Ask for anything not filled in (Cancel stops the script).
  const ask = (label, value) => {
    if (isSet(value)) return value.trim();
    const answer = prompt(label);
    return answer ? answer.trim() : '';
  };

  const eventName = ask('dataLayer event name (what your Lead trigger listens for)', EVENT_NAME);
  if (!eventName) return console.error('❌ Stopped: no event name.');
  const testCode = ask('Test event code (e.g. TEST12345)', TEST_EVENT_CODE);
  if (!testCode) return console.error('❌ Stopped: no test event code.');

  const dl = (window[DATALAYER_NAME] = window[DATALAYER_NAME] || []);
  // GTM replaces dataLayer.push with its own; untouched means nothing is listening.
  const gtmListening = dl.push !== Array.prototype.push;

  // The pushed object: event name, the test code, then your extra keys.
  const payload = { event: eventName, [TEST_CODE_KEY]: testCode, ...EXTRA_KEYS };
  dl.push(payload);

  if (!gtmListening) {
    console.warn(`⚠️ Pushed to ${DATALAYER_NAME}, but GTM is not hooked into it — no tag will fire. Is GTM installed, loaded, and using this array?`, payload);
    return;
  }
  // GTM stamps each processed push with gtm.uniqueEventId.
  const id = payload['gtm.uniqueEventId'];
  console.log(`✅ Pushed ${eventName} with ${TEST_CODE_KEY} = ${testCode}` + (id != null ? ` (gtm.uniqueEventId ${id})` : ''), payload);
  console.log('Check GTM Preview / Tag Assistant for the tags that fired, then Events Manager → Test events.');
})();
