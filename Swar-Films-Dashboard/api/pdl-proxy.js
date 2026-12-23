// Serverless Proxy for PDL COSMOS API + S3 Upload + Real Audio Composition/Cover Fingerprint Scanner (AudD)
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
        const { action, audioBase64, isrc, songUrl, title, artist, endpoint, fullUrl, method, token, payload, fileBase64, contentType } = req.body || {};

        // Mode 0A: REAL AUDIO FINGERPRINT & COMPOSITION / COVER SCANNER (AudD API — Scans Actual Sound/Melody, NOT Song Name)
        if (action === 'scan_audio_composition') {
            const auddToken = process.env.AUDD_API_TOKEN || '';
            if (!auddToken) {
                return res.status(400).json({
                    error: 'Vercel par AUDD_API_TOKEN set nahi hai. Kripya audd.io se API token lekar Vercel Environment Variables mein AUDD_API_TOKEN add karein.'
                });
            }

            if (!audioBase64) {
                return res.status(400).json({
                    error: 'Audio snippet nahi mila. Kripya song ki .WAV file attach karke scan karein.'
                });
            }

            const audioBuffer = Buffer.from(audioBase64, 'base64');
            const formData = new FormData();
            formData.append('api_token', auddToken);
            formData.append('return', 'apple_music,spotify,deezer');
            formData.append('file', new Blob([audioBuffer], { type: 'audio/wav' }), 'sample.wav');

            const auddRes = await fetch('https://api.audd.io/', {
                method: 'POST',
                body: formData
            });

            const auddData = await auddRes.json();
            if (auddData.status === 'error') {
                return res.status(400).json({
                    error: (auddData.error && auddData.error.error_message) || 'Audio scan failed'
                });
            }

            if (!auddData.result) {
                return res.status(200).json({
                    matchStatus: 'clear'
                });
            }

            const r = auddData.result;
            const spotifyUrl = (r.spotify && r.spotify.external_urls && r.spotify.external_urls.spotify) || '';
            const appleUrl = (r.apple_music && r.apple_music.url) || '';
            const songLink = r.song_link || spotifyUrl || appleUrl || '';
            const matchedIsrc = (r.spotify && r.spotify.external_ids && r.spotify.external_ids.isrc) ||
                (r.apple_music && r.apple_music.isrc) || '';

            // Check if exact same artist/ISRC (Already Live) vs Different Artist (Cover / Same Composition)
            const cleanInArtist = String(artist || '').toLowerCase().trim();
            const cleanOutArtist = String(r.artist || '').toLowerCase().trim();
            const isSameArtist = cleanInArtist && cleanOutArtist && (cleanOutArtist.includes(cleanInArtist) || cleanInArtist.includes(cleanOutArtist));

            return res.status(200).json({
                matchStatus: isSameArtist ? 'exact_live' : 'composition_match',
                matchedTitle: r.title || 'Unknown Track',
                matchedArtist: r.artist || 'Unknown Artist',
                matchedAlbum: r.album || '',
                matchedLabel: r.label || '',
                matchedReleaseDate: r.release_date || '',
                matchedIsrc,
                directUrl: spotifyUrl || appleUrl || songLink,
                odesliPageUrl: songLink
            });
        }

        // Mode 0B: Smart ISRC / URL -> All DSP Links Resolver
        if (action === 'odesli_lookup') {
            let seedUrl = (songUrl && songUrl.startsWith('http')) ? songUrl.trim() : '';
            let directAppleUrl = '';
            let directDeezerUrl = '';

            if (!seedUrl && isrc && isrc !== '-') {
                const cleanIsrc = isrc.trim().toUpperCase();
                try {
                    const dzRes = await fetch(`https://api.deezer.com/2.0/track/isrc:${encodeURIComponent(cleanIsrc)}`);
                    const dzData = await dzRes.json();
                    if (dzData && dzData.link) {
                        directDeezerUrl = dzData.link;
                        seedUrl = dzData.link;
                    }
                } catch (e) {}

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

        // Mode B: Live PDL COSMOS JSON API Call
        if (!endpoint) {
            return res.status(400).json({ error: 'Missing PDL endpoint path' });
        }

        const cleanToken = (token || '').trim().replace(/^Bearer\s+/i, '');
        const targetUrl = `https://apicms.infinitesoul.in${endpoint}`;
        const pdlResponse = await fetch(targetUrl, {
            method: method || 'POST',
            headers: {
                'Accept': 'application/json, text/plain, */*',
                'Content-Type': 'application/json;charset=UTF-8',
                'Origin': 'https://cosmos.pdlindia.org',
                'Referer': 'https://cosmos.pdlindia.org/',
                ...(cleanToken ? { 'Authorization': `Bearer ${cleanToken}` } : {})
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
