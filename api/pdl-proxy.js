// Vercel Serverless Proxy for PDL COSMOS API + S3 Signed URL File Upload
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
        const { endpoint, fullUrl, method, token, payload, fileBase64, contentType } = req.body || {};

        // Mode A: Upload Binary File (Poster JPG / Audio WAV) to COSMOS Signed S3 URL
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

        // Mode B: Standard COSMOS JSON API Call (http://pdl.gaonaweb.com/v2.0/...)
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
            error: 'PDL Proxy Connection Failed',
            details: error.message
        });
    }
}
