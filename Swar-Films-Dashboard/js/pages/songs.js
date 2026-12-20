// Swar Films - Songs Management (Odesli/Songlink Auto-Fetch by ISRC + Smart Link Tracker + 54-Field Super Admin Edit)
function getCurrentLoggedInAccountName(role) {
    const email = (currentUser.email || '').toLowerCase();
    const hierarchy = JSON.parse(localStorage.getItem('swarFilmsUsersV2') || '[]');
    const matched = hierarchy.find(u => u.email.toLowerCase() === email);
    if (matched) return matched.name;

    if (role === 'label') return 'Swar Films Originals';
    if (role === 'sub_label') return 'Yuraj Pandat';
    if (role === 'admin') return 'Raj Cine Vision Production';
    return 'Swar Films';
}

function getPdlApiConfig() {
    const defaultToken = 'eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyX2lkIjoiNjRkMDg1ZTU1NzlmYjkwMjkyMDBiN2E1Iiwic2NvcGUiOlsiQWRtaW4iLCJQZGxUZWFtIiwiUmlnaHRzTWFuYWdlciIsIk5vdGlmaWNhdGlvbiIsIlVwZGF0ZUFydGlzdCJdLCJleHRyYSI6e30sImV4cCI6MTc5NzA5NTI0OSwiaWF0IjoxNzY1OTkxMjQ5LCJpc3MiOiJUU00iLCJzdWIiOiI2NGQwODVlNTU3OWZiOTAyOTIwMGI3YTUifQ.xVXkSTvSb346T2frFTdZsvctgwEsKBGePmipzCSafgRp3QFty5rCnRlaNj_kDc4IEPbxNkZCH_8t09erUjR7XvWTn2WkZiINru5xXahpnsHCzs1iEQHC_JVpEvBpqQmOT4F16FtqMyCOBxnQlb9zDFP3vokRIn1Wqa8gfOAajKSKXZIAeQi1eXClft1dAmhah-RjVipI6uzJ7mH8dprRnKe4iU6E-8B_wyuuq5AbCdOGu97Uty3Q-tiIZ33r1EU6B4WDUKAWuz6G8hth0cfY3YA21ur_R9cuwnVINzLyEt6wCPc4OX1oila4X0P-A-u0xubM3YgkFrXNX3V2iGp3KA';
    const saved = localStorage.getItem('swarFilmsPdlApiConfigV2');
    if (!saved) {
        const defaultCfg = {
            endpointUrl: '/api/pdl-proxy',
            apiKey: defaultToken,
            partnerName: 'PDL COSMOS (pdl.gaonaweb.com)',
            autoSyncOnApprove: false
        };
        localStorage.setItem('swarFilmsPdlApiConfigV2', JSON.stringify(defaultCfg));
        return defaultCfg;
    }
    return JSON.parse(saved);
}

function savePdlApiConfig(cfg) {
    localStorage.setItem('swarFilmsPdlApiConfigV2', JSON.stringify(cfg));
}

function generateInitialSongsCatalog() {
    const baseTracks = [
        {
            title: 'Jhandeyan Ne Raunka Lagaiyan Paunahariya',
            album: 'Jhandeyan Ne Raunka Lagaiyan Paunahariya',
            artist: 'Mamta',
            upc: '8909734289236',
            isrc: 'IN5SK2603934',
            uploadedDate: 'Dec 18, 2026',
            uploadedBy: 'Swar Films Originals',
            ownerTier: 'label',
            parentLabel: 'Swar Films Originals',
            coverUrl: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=300&q=80'
        },
        {
            title: 'Ho Ghar Wale Shak Karde Mainu Ram Japan Na Dinde',
            album: 'Ho Ghar Wale Shak Karde Mainu Ram Japan Na Dinde',
            artist: 'Mamta',
            upc: '8909734292939',
            isrc: 'IN5SK2603935',
            uploadedDate: 'Dec 18, 2026',
            uploadedBy: 'Swar Films Originals',
            ownerTier: 'label',
            parentLabel: 'Swar Films Originals',
            coverUrl: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&w=300&q=80'
        },
        {
            title: 'Raati Sochdi Guran Da Naam japna Hari Da Naam Japna',
            album: 'Raati Sochdi Guran Da Naam japna Hari Da Naam Japna',
            artist: 'Mamta',
            upc: '8909734292946',
            isrc: 'IN5SK2603936',
            uploadedDate: 'Dec 18, 2026',
            uploadedBy: 'Yuraj Pandat',
            ownerTier: 'sub_label',
            parentLabel: 'Swar Films Originals',
            coverUrl: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=300&q=80'
        },
        {
            title: 'Naye Saal Pe Scooty',
            album: 'Naye Saal Pe Scooty',
            artist: 'Sandeep Habri , Moni Hooda',
            upc: '8909734246239',
            isrc: 'IN5SK2603919',
            uploadedDate: 'Dec 15, 2026',
            uploadedBy: 'Kushal Yadav Official',
            ownerTier: 'sub_label',
            parentLabel: 'Swar Films Originals',
            coverUrl: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=300&q=80'
        },
        {
            title: 'Bahu Falane Ki',
            album: 'Bahu Falane Ki',
            artist: 'Sharwan Balambiya, Payal Barman',
            upc: '8909734241340',
            isrc: 'INR8Z2600088',
            uploadedDate: 'Dec 15, 2026',
            uploadedBy: 'YK Music Group',
            ownerTier: 'label',
            parentLabel: 'YK Music Group',
            coverUrl: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?auto=format&fit=crop&w=300&q=80'
        },
        {
            title: 'Bas Kaam Bataye Ja Se',
            album: 'Bas Kaam Bataye Ja Se',
            artist: 'Ajesh Kumar',
            upc: '8909734292953',
            isrc: 'IN5SK2603937',
            uploadedDate: 'Dec 14, 2026',
            uploadedBy: 'Swar Films Originals',
            ownerTier: 'label',
            parentLabel: 'Swar Films Originals',
            coverUrl: 'https://images.unsplash.com/photo-1511379938547-c1f69419868d?auto=format&fit=crop&w=300&q=80'
        },
        {
            title: 'Jhanjar',
            album: 'Jhanjar',
            artist: 'Ajesh Kumar',
            upc: '8909734292960',
            isrc: 'IN5SK2603938',
            uploadedDate: 'Dec 12, 2026',
            uploadedBy: 'Rohtak Folk Studio',
            ownerTier: 'sub_label',
            parentLabel: 'Swar Films Originals',
            coverUrl: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?auto=format&fit=crop&w=300&q=80'
        }
    ];

    const fullList = [];
    for (let i = 0; i < 42; i++) {
        const template = baseTracks[i % baseTracks.length];
        fullList.push({
            id: 'SNG-' + (101 + i),
            crbtCutName: template.title,
            title: i < baseTracks.length ? template.title : `${template.title} (Vol. ${Math.floor(i / baseTracks.length) + 1})`,
            album: template.album,
            language: 'haryanvi',
            albumType: 'Single',
            contentType: 'Audio',
            genre: 'Folk',
            subGenre: 'Lokgeet',
            mood: 'Romantic',
            description: '',
            upc: String(8909734289236 + i),
            isrc: 'IN5SK260' + String(3934 + i).padStart(4, '0'),
            uploadedBy: template.uploadedBy,
            iprsLabel: 'No',
            ipiLabel: '',
            publisher: template.uploadedBy,
            albumArtist: template.artist,
            artist: template.artist,
            featArtist: '',
            remixer: '',
            composer: 'Swar Films Studio',
