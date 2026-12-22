// Vercel Serverless Proxy for PDL COSMOS API (apicms.infinitesoul.in) + S3 Upload + ISRC-to-DSP Auto-Resolver (Deezer/iTunes + Odesli)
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
        const { action, isrc, songUrl, title, artist, endpoint, fullUrl, method, token, payload, fileBase64, contentType } = req.body || {};

        // Mode 0: Smart ISRC / URL -> All DSP Links Resolver
        if (action === 'odesli_lookup') {
            let seedUrl = (songUrl && songUrl.startsWith('http')) ? songUrl.trim() : '';
            let directAppleUrl = '';
            let directDeezerUrl = '';

            // 1. If no URL pasted yet, resolve ISRC via Deezer Public API & Apple iTunes Search API
            if (!seedUrl && isrc && isrc !== '-') {
                const cleanIsrc = isrc.trim().toUpperCase();

                // Try Deezer ISRC endpoint (free, no key needed)
                try {
                    const dzRes = await fetch(`https://api.deezer.com/2.0/track/isrc:${encodeURIComponent(cleanIsrc)}`);
                    const dzData = await dzRes.json();
                    if (dzData && dzData.link) {
                        directDeezerUrl = dzData.link;
                        seedUrl = dzData.link;
                    }
                } catch (e) {}

                // Try Apple iTunes Search by Title + Artist if Deezer didn't have it
                if (!seedUrl && title) {
                    try {
                        const term = encodeURIComponent(`${title} ${artist || ''}`.trim());
                        const itRes = await fetch(`https://itunes.apple.com/search?term=${term}&media=music&entity=song&country=IN&limit=5`);
                        const itData = await itRes.json();
                        if (itData && Array.isArray(itData.results) && itData.results.length > 0) {
                            directAppleUrl = itData.results[0].trackViewUrl || '';
                            seedUrl = directAppleUrl;
                        }
                    } catch (e) {}
                }
            }

            if (!seedUrl) {
                return res.status(404).json({
                    error: 'ISRC se direct link nahi mila. Kripya neeche kisi ek platform (Spotify ya YouTube) ka link paste karke dobara Auto-Fetch dabayein.'
                });
            }

            // 2. Pass seedUrl into Odesli / Songlink API to get Spotify, Apple, YouTube Music, Amazon Music
            const odesliRes = await fetch(`https://api.song.link/v1-alpha.1/links?url=${encodeURIComponent(seedUrl)}&userCountry=IN`);
            const odesliData = await odesliRes.json();

            if (!odesliRes.ok || !odesliData.linksByPlatform) {
                return res.status(200).json({
                    linksByPlatform: {
                        ...(directAppleUrl ? { appleMusic: { url: directAppleUrl } } : {}),
                        ...(directDeezerUrl ? { deezer: { url: directDeezerUrl } } : {})
                    }
                });
            }

            return res.status(200).json(odesliData);
        }

        // Mode A: Upload Binary File to COSMOS Signed S3 URL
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

        // Mode B: Live PDL COSMOS JSON API Call (https://apicms.infinitesoul.in)
        if (!endpoint) {
            return res.status(400).json({ error: 'Missing PDL endpoint path' });
        }

        const targetUrl = `https://apicms.infinitesoul.in${endpoint}`;
        const pdlResponse = await fetch(targetUrl, {
            method: method || 'POST',
            headers: {
                'Accept': 'application/json, text/plain, */*',
                'Content-Type': 'application/json;charset=UTF-8',
                'Origin': 'https://cosmos.pdlindia.org',
                'Referer': 'https://cosmos.pdlindia.org/',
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
            error: 'Proxy Request Failed',
            details: error.message
        });
    }
}
