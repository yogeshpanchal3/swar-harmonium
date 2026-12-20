// Vercel Serverless Proxy for PDL COSMOS API + S3 File Upload + Odesli Songlink DSP Auto-Fetcher
export const config = {
    api: {
        bodyParser: {
            sizeLimit: '50mb'
        }
    }
};

export default async function handler(req, res) {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

    if (req.method === 'OPTIONS') {
        return res.status(200).end();
    }

    try {
        const { action, isrc, songUrl, endpoint, fullUrl, method, token, payload, fileBase64, contentType } = req.body || {};

        // Mode 1: Odesli / Songlink Free API (Auto-fetch DSP links by ISRC or any 1 DSP URL)
        if (action === 'odesli_fetch') {
            let odesliUrl = '';
            if (songUrl && songUrl.trim().startsWith('http')) {
                odesliUrl = `https://api.song.link/v1-alpha.1/links?url=${encodeURIComponent(songUrl.trim())}&userCountry=IN`;
            } else if (isrc && isrc.trim()) {
                odesliUrl = `https://api.song.link/v1-alpha.1/links?platform=isrc&type=song&id=${encodeURIComponent(isrc.trim())}&userCountry=IN`;
            } else {
                return res.status(400).json({ error: 'Valid ISRC or Song URL required' });
            }

            const odRes = await fetch(odesliUrl);
            const odData = await odRes.json();
            if (!odRes.ok) {
                return res.status(odRes.status).json({ error: odData.message || 'Song not indexed yet on Odesli' });
            }
            return res.status(200).json(odData);
        }

        // Mode 2: Upload Binary File (Poster JPG / Audio WAV) to COSMOS Signed S3 URL
        if (fullUrl && fileBase64) {
            const binaryBuffer = Buffer.from(fileBase64, 'base64');
            const s3Res = await fetch(fullUrl, {
                method: 'PUT',
                headers: {
                    'Content-Type': contentType || 'application/octet-stream',
                    'Content-Length': String(binaryBuffer.length)
                },
                body: binaryBuffer
            });

            if (!s3Res.ok) {
                const errTxt = await s3Res.text();
                return res.status(s3Res.status).json({ error: 'S3 Upload Failed', details: errTxt });
            }
            return res.status(200).json({ success: true, uploadedBytes: binaryBuffer.length });
        }

        // Mode 3: Standard COSMOS JSON API Call
        if (!endpoint) {
            return res.status(400).json({ error: 'Missing PDL endpoint path' });
        }

        const targetUrl = `http://pdl.gaonaweb.com${endpoint}`;
        const pdlResponse = await fetch(targetUrl, {
            method: method || 'POST',
            headers: {
                'Accept': 'application/json, text/plain, */*',
                'Content-Type': 'application/json;charset=UTF-8',
                ...(token ? { 'Authorization': token.startsWith('Bearer ') ? token : `Bearer ${token}` } : {})
            },
            ...(payload && method !== 'GET' ? { body: JSON.stringify(payload) } : {})
        });

        const rawText = await pdlResponse.text();
        let parsed;
        try {
            parsed = JSON.parse(rawText);
        } catch (e) {
            parsed = { raw: rawText };
        }

        return res.status(pdlResponse.status).json(parsed);
    } catch (error) {
        return res.status(500).json({
            error: 'Proxy Connection Failed',
            details: error.message
        });
    }
}
