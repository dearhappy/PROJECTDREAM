// Optional Vercel Serverless API Proxy to Google Apps Script
// Eliminates browser/WebView CORS redirect issues with script.googleusercontent.com
// Set GAS_WEBAPP_URL in Vercel Project Settings -> Environment Variables

export default async function handler(req, res) {
  if (req.method === 'OPTIONS') {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
    return res.status(200).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ ok: false, code: 'METHOD_NOT_ALLOWED', error: 'Use POST' });
  }

  const gasUrl = process.env.GAS_WEBAPP_URL;
  if (!gasUrl) {
    return res.status(500).json({
      ok: false,
      code: 'CONFIG_MISSING',
      error: 'GAS_WEBAPP_URL environment variable is not configured in Vercel.'
    });
  }

  try {
    const payload = typeof req.body === 'string' ? req.body : JSON.stringify(req.body || {});
    const gasResponse = await fetch(gasUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: payload,
      redirect: 'follow'
    });

    const text = await gasResponse.text();
    let json;
    try {
      json = JSON.parse(text);
    } catch (e) {
      return res.status(502).json({
        ok: false,
        code: 'INVALID_UPSTREAM_JSON',
        error: 'Apps Script returned non-JSON response. Verify Web App deployment permissions.',
        rawPreview: text.slice(0, 300)
      });
    }

    res.setHeader('Cache-Control', 'no-store');
    return res.status(200).json(json);
  } catch (err) {
    return res.status(502).json({
      ok: false,
      code: 'UPSTREAM_ERROR',
      error: err.message || 'Failed to reach Google Apps Script'
    });
  }
}
