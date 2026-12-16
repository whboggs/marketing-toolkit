/*
  Marketing Toolkit — Meta Test Events — Lead via Conversions API (console)
  Version: v1.1.0
  Last updated: 2026-12-16
  https://github.com/whboggs/marketing-toolkit

  HOW TO USE
  1. Replace each REPLACEME below with your value (or leave it, and you'll be asked).
  2. Paste the whole script into the DevTools console on the client's site, press Enter.
  3. Paste your access token when asked.

  Sends one Lead event straight to Meta's Conversions API with a test code, so
  it appears under Events Manager → Test events. No GTM changes needed.

  The access token is asked for when it runs and is never saved in this file.
  Never paste a real token into this file, a ticket, or a chat.
*/
(async () => {
  // ======== REPLACE THESE (any value left as REPLACEME is asked for) ========
  const PIXEL_ID = 'REPLACEME'; // your Pixel / dataset ID, e.g. '123456789012345'
  const TEST_EVENT_CODE = 'REPLACEME'; // from Events Manager → Test events, e.g. 'TEST12345'
  // The access token is NOT set here: you're always asked for it, so it never
  // ends up saved in a copy of this file.

  // ======== Optional: fine as they are ========
  const TEST_EMAIL = ''; // a test-only address, hashed before sending (better matching)
  const API_VERSION = 'v27.0'; // Graph API version
  const EVENT_SOURCE_URL = location.href; // the page the lead "happened" on

  // A setting still left as REPLACEME (or empty) counts as not filled in.
  const isSet = (value) => Boolean(value && value.trim() && !/^REPLACEME/i.test(value.trim()));

  // Ask for anything not filled in (Cancel stops the script).
  const ask = (label, value) => {
    if (isSet(value)) return value.trim();
    const answer = prompt(label);
    if (!answer || !answer.trim()) throw new Error(`Stopped: no ${label.split(' (')[0]}.`);
    return answer.trim();
  };

  // SHA-256 in lowercase hex, as Meta expects for hashed customer data.
  const sha256 = async (text) => {
    const bytes = new TextEncoder().encode(text.trim().toLowerCase());
    const digest = await crypto.subtle.digest('SHA-256', bytes);
    return [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, '0')).join('');
  };

  // Read a cookie by name (the Pixel's _fbp / _fbc cookies improve matching).
  const cookie = (name) => {
    const match = document.cookie.match(new RegExp(`(?:^|; )${name}=([^;]*)`));
    return match ? decodeURIComponent(match[1]) : '';
  };

  try {
    const pixelId = ask('Pixel / dataset ID', PIXEL_ID);
    const testCode = ask('Test event code (e.g. TEST12345)', TEST_EVENT_CODE);
    const token = ask('Conversions API access token (not saved)', '');

    // Customer information: the user agent is required for website events;
    // the Pixel cookies and a hashed test email are added when available.
    const userData = { client_user_agent: navigator.userAgent };
    if (cookie('_fbp')) userData.fbp = cookie('_fbp');
    if (cookie('_fbc')) userData.fbc = cookie('_fbc');
    if (TEST_EMAIL) userData.em = [await sha256(TEST_EMAIL)];

    // One Lead event. event_id lets you find it in Test events and would let
    // Meta dedupe it against a browser Pixel event sharing the same ID.
    const event = {
      event_name: 'Lead',
      event_time: Math.floor(Date.now() / 1000), // Unix seconds
      event_id: `console-test-lead-${Date.now()}`,
      action_source: 'website',
      event_source_url: EVENT_SOURCE_URL,
      user_data: userData,
      custom_data: {
        lead_type: 'Console Test', // marks it as a test in your reports
        content_name: new URL(EVENT_SOURCE_URL).pathname,
      },
    };

    // Form-encoded body: test_event_code sits next to `data`, as Meta documents.
    const body = new URLSearchParams({
      data: JSON.stringify([event]),
      test_event_code: testCode,
      access_token: token,
    });

    const res = await fetch(`https://graph.facebook.com/${API_VERSION}/${encodeURIComponent(pixelId)}/events`, {
      method: 'POST',
      body,
    });
    const json = await res.json();

    if (!res.ok || json.error) {
      console.error('❌ Meta rejected the event:', json.error ? json.error.message : json, json);
      return;
    }
    console.log(`✅ Sent Lead with test code ${testCode} — events_received: ${json.events_received}`, json);
    console.log('Event sent (token not shown):', event);
    console.log('Now check Events Manager → your dataset → Test events. It can take a minute to appear.');
  } catch (err) {
    // A Content-Security-Policy block shows up here as a failed fetch.
    console.error('❌', err.message || err);
    if (err instanceof TypeError) {
      console.warn('If the page blocked the request (Content-Security-Policy), run this in a blank tab (about:blank) and set EVENT_SOURCE_URL to the site page.');
    }
  }
})();
