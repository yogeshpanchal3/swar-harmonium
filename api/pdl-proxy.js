// Serverless Proxy for PDL COSMOS API + S3 Upload + ISRC-to-DSP Resolver + All-DSP Live & Cover Scanner
export const config = {
    api: {
        bodyParser: {
            sizeLimit: '50mb'
        }
    }
};

function cleanCompareText(str) {
    return String(str || '')
        .toLowerCase()
        .replace(/\(.*?\)|\[.*?\]/g, '')
        .replace(/[^a-z0-9\s]/g, '')
        .replace(/\s+/g, ' ')
        .trim();
}

export default async function handler(req, res) {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

    if (req.method === 'OPTIONS') {
        return res.status(200).end();
    }

    try {
        const { action, isrc, songUrl, title, artist, endpoint, fullUrl, method, token, payload, fileBase64, contentType } = req.body || {};

        // Mode 0A: All-DSP Live & Cover / Composition Match Check (Returns Direct DSP Link)
        if (action === 'check_dsp_and_cover') {
            const cleanTitle = cleanCompareText(title);
            const cleanArtist = cleanCompareText(artist);
            const cleanIsrc = (isrc && isrc !== '-') ? isrc.trim().toUpperCase() : '';

            let matchStatus = 'clear'; // 'clear' | 'exact_live' | 'cover_match'
            let matchedTitle = '';
            let matchedArtist = '';
            let matchedLabel = '';
            let matchedIsrc = '';
            let platformName = '';
            let directUrl = '';
            let odesliPageUrl = '';

            // 1. Direct ISRC Lookup on Deezer (checks global DSP distribution)
            if (cleanIsrc) {
                try {
                    const dzIsrcRes = await fetch(`https://api.deezer.com/2.0/track/isrc:${encodeURIComponent(cleanIsrc)}`);
                    const dzIsrcData = await dzIsrcRes.json();
                    if (dzIsrcData && dzIsrcData.link) {
                        matchStatus = 'exact_live';
                        matchedTitle = dzIsrcData.title || title;
                        matchedArtist = (dzIsrcData.artist && dzIsrcData.artist.name) || artist;
                        matchedIsrc = dzIsrcData.isrc || cleanIsrc;
                        platformName = 'Deezer / Global DSPs';
                        directUrl = dzIsrcData.link;
                    }
                } catch (e) {}
            }

            // 2. Title Search on Apple Music India (catches both exact live & cover versions by other singers)
            if (!directUrl && cleanTitle) {
                try {
                    const term = encodeURIComponent(title.trim());
                    const itRes = await fetch(`https://itunes.apple.com/search?term=${term}&media=music&entity=song&country=IN&limit=10`);
                    const itData = await itRes.json();
                    const results = (itData && Array.isArray(itData.results)) ? itData.results : [];

                    for (const item of results) {
                        const rTitle = cleanCompareText(item.trackName);
                        const rArtist = cleanCompareText(item.artistName);
                        if (!rTitle) continue;

                        const titleMatches = (rTitle === cleanTitle) || rTitle.includes(cleanTitle) || cleanTitle.includes(rTitle);
                        if (!titleMatches) continue;

                        const artistMatches = cleanArtist && (rArtist.includes(cleanArtist) || cleanArtist.includes(rArtist));
                        matchedTitle = item.trackName || title;
                        matchedArtist = item.artistName || '';
                        matchedLabel = item.collectionName || '';
                        platformName = 'Apple Music';
                        directUrl = item.trackViewUrl || '';
                        matchStatus = artistMatches ? 'exact_live' : 'cover_match';
                        break;
                    }
                } catch (e) {}
            }

            // 3. Fallback Title Search on Deezer
            if (!directUrl && cleanTitle) {
                try {
                    const dzSearchRes = await fetch(`https://api.deezer.com/search?q=track:"${encodeURIComponent(title.trim())}"&limit=10`);
                    const dzSearchData = await dzSearchRes.json();
                    const tracks = (dzSearchData && Array.isArray(dzSearchData.data)) ? dzSearchData.data : [];

                    for (const tr of tracks) {
                        const rTitle = cleanCompareText(tr.title);
                        const rArtist = cleanCompareText(tr.artist && tr.artist.name);
                        const titleMatches = (rTitle === cleanTitle) || rTitle.includes(cleanTitle) || cleanTitle.includes(rTitle);
                        if (!titleMatches) continue;

                        const artistMatches = cleanArtist && (rArtist.includes(cleanArtist) || cleanArtist.includes(rArtist));
                        matchedTitle = tr.title || title;
                        matchedArtist = (tr.artist && tr.artist.name) || '';
                        matchedIsrc = tr.isrc || '';
                        platformName = 'Deezer / Spotify Network';
                        directUrl = tr.link || '';
                        matchStatus = artistMatches ? 'exact_live' : 'cover_match';
                        break;
                    }
                } catch (e) {}
            }

            // 4. Resolve Multi-Platform Odesli Link (Spotify + YouTube + Apple) if a match URL was found
            if (directUrl) {
                try {
                    const odRes = await fetch(`https://api.song.link/v1-alpha.1/links?url=${encodeURIComponent(directUrl)}&userCountry=IN`);
                    const odData = await odRes.json();
                    if (odData && odData.pageUrl) {
                        odesliPageUrl = odData.pageUrl;
                    }
                    if (odData && odData.linksByPlatform) {
                        if (odData.linksByPlatform.spotify && odData.linksByPlatform.spotify.url) {
                            directUrl = odData.linksByPlatform.spotify.url;
                            platformName = 'Spotify';
                        } else if (odData.linksByPlatform.youtubeMusic && odData.linksByPlatform.youtubeMusic.url) {
                            directUrl = odData.linksByPlatform.youtubeMusic.url;
                            platformName = 'YouTube Music';
                        }
                    }
                } catch (e) {}
            }

            return res.status(200).json({
                matchStatus,
                matchedTitle,
                matchedArtist,
                matchedLabel,
                matchedIsrc,
                platformName,
                directUrl,
                odesliPageUrl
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
