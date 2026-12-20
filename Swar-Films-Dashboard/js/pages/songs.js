// Swar Films - Songs Management (Complete COSMOS v2.0 4-Step Pipeline: Meta + S3 Artwork + S3 Audio + PDL Submit)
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

function fileToBase64Pure(fileObj) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => {
            const parts = String(reader.result).split(',');
            resolve(parts[1] || '');
        };
        reader.onerror = reject;
        reader.readAsDataURL(fileObj);
    });
}

// Helper: Extract MongoDB ObjectId (_id or id) from any COSMOS API response structure
function extractCosmosIds(resp) {
    if (!resp || typeof resp !== 'object') return { albumId: '', songId: '' };

    const candidates = [
        resp.album,
        Array.isArray(resp.albums) ? resp.albums[0] : null,
        Array.isArray(resp.data) ? resp.data[0] : resp.data,
        Array.isArray(resp.result) ? resp.result[0] : resp.result,
        resp
    ].filter(Boolean);

    let albumId = '';
    let songId = '';

    for (const obj of candidates) {
        const foundAId = obj._id || obj.id || obj.album_id;
        if (foundAId && typeof foundAId === 'string') {
            albumId = foundAId;
        }
        if (Array.isArray(obj.songs) && obj.songs[0]) {
            songId = obj.songs[0]._id || obj.songs[0].id || '';
        }
        if (albumId) break;
    }

    return { albumId, songId };
}

function buildCosmosV2Payload(song, audioFile, posterFile) {
    const splitArtists = (str) => (str || 'Unknown Artist')
        .split(',')
        .map(name => name.trim())
        .filter(Boolean)
        .map(name => ({
            id: '',
            name: name,
            apple_id: '',
            meta_id: '',
            facebook_artist_page_url: '',
            insta_artist_page_url: '',
            spotify_id: '',
            locale: '',
            is_iprs_member: false,
            ipi_number: ''
        }));

    return {
        one: 'add',
        two: 'meta',
        version: '2',
        submitted_by_form: false,
        albums: [
            {
                is_update: false,
                name: song.album || song.title,
                label: song.uploadedBy || 'Swar Films',
                c_line: song.uploadedBy || 'Swar Films',
                p_line: song.uploadedBy || 'Swar Films',
                publisher: song.uploadedBy || 'Swar Films',
                album_type: 'Single',
                album_subtype: 'Single',
                upc_id: song.upc && song.upc !== '-' ? song.upc : '',
                songs: [
                    {
                        isrc: song.isrc && song.isrc !== '-' ? song.isrc : '',
                        dolby_isrc: '',
                        data: {
                            crbt_cut_name: song.title,
                            song_name: song.title,
                            album_name: song.album || song.title,
                            language: song.language || 'Haryanvi',
                            album_type: 'Single',
                            content_type: 'Audio',
                            genre: song.genre || 'Folk',
                            sub_genre: song.subGenre || 'Lokgeet',
                            mood: song.mood || 'Romantic',
                            description: `${song.title} by ${song.artist}`,
                            isrc: song.isrc && song.isrc !== '-' ? song.isrc : '',
                            dolby_isrc: '',
                            label: song.uploadedBy || 'Swar Films',
                            publisher: song.uploadedBy || 'Swar Films',
                            track_duration: '0:03:30',
                            time_for_crbt_cut: '0:00:30',
                            original_release_date_of_music: '20-12-2026',
                            go_live_date: '25-12-2026',
                            date_of_expiry: '31-12-2050',
                            c_line: song.uploadedBy || 'Swar Films',
                            p_line: song.uploadedBy || 'Swar Films',
                            'parental_advisory (EXPLICIT ETC)': 'Not Explicit',
                            is_instrumental: 'No',
                            upc_id: song.upc && song.upc !== '-' ? song.upc : ''
                        },
                        starcast: [],
                        lyricists: splitArtists(song.lyricist || 'Traditional'),
                        composers: splitArtists(song.composer || 'Swar Films Studio'),
                        directors: [],
                        producers: [],
                        track_main_artist: splitArtists(song.artist),
                        track_featured_artist: [],
                        track_remixer_artist: [],
                        media: {
                            id: '',
                            size: audioFile ? audioFile.size : (song.audioFileSize || 2440320),
                            md5: '',
                            filename: audioFile ? audioFile.name : (song.audioFileName || `${song.title}.wav`)
                        }
                    }
                ],
                inlay: {
                    id: '',
                    size: posterFile ? posterFile.size : (song.posterFileSize || 278050),
                    md5: '',
                    filename: posterFile ? posterFile.name : (song.posterFileName || `${song.title}.jpg`)
                },
                album_main_artist: splitArtists(song.artist),
                album_featured_artist: [],
                album_remixer_artist: [],
                film_director: [],
                film_producer: [],
                film_starcast: []
            }
        ]
    };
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
            title: i < baseTracks.length ? template.title : `${template.title} (Vol. ${Math.floor(i / baseTracks.length) + 1})`,
            album: template.album,
            artist: template.artist,
            lyricist: 'Traditional / Folk',
            composer: 'Swar Films Studio',
            upc: String(8909734289236 + i),
            isrc: 'IN5SK260' + String(3934 + i).padStart(4, '0'),
            status: 'Approved',
            pdlStatus: '',
            pdlSentAt: '',
            pdlTxnId: '',
            takedownReason: '',
            takedownDate: '',
            takedownBy: '',
            uploadedDate: template.uploadedDate,
            uploadedBy: template.uploadedBy,
            ownerTier: template.ownerTier,
            parentLabel: template.parentLabel,
            coverUrl: template.coverUrl
        });
    }
    return fullList;
}

function getSongsCatalog() {
    const saved = localStorage.getItem('swarFilmsSongsCatalogV3');
    if (!saved) {
        const initial = generateInitialSongsCatalog();
        localStorage.setItem('swarFilmsSongsCatalogV3', JSON.stringify(initial));
        return initial;
    }
    return JSON.parse(saved);
}

function saveSongsCatalog(list) {
    localStorage.setItem('swarFilmsSongsCatalogV3', JSON.stringify(list));
}

let songsSearchQuery = '';
let songsEntriesLimit = 25;
let songsCurrentPage = 1;
let selectedSongIds = [];
let openActionMenuSongId = null;
let showUploadSongBox = false;
let takedownModalSongId = null;
let viewDetailsModalSongId = null;
let showPdlApiModal = false;
let pdlMediaAttachSongId = null;
let currentSongsViewMode = 'all';

function renderSongsPage(currentRole, viewMode) {
    if (viewMode) {
        currentSongsViewMode = viewMode;
    }

    const allSongs = getSongsCatalog();
    const myAccountName = getCurrentLoggedInAccountName(currentRole);
    const pdlConfig = getPdlApiConfig();

    let roleScopedSongs = allSongs;
    if (currentRole === 'label') {
        if (currentSongsViewMode === 'sub_label_songs') {
            roleScopedSongs = allSongs.filter(s => s.ownerTier === 'sub_label');
        } else {
            roleScopedSongs = allSongs.filter(s => s.ownerTier === 'label' && s.uploadedBy.toLowerCase() === myAccountName.toLowerCase());
            if (roleScopedSongs.length === 0) {
                roleScopedSongs = allSongs.filter(s => s.ownerTier === 'label');
            }
        }
    } else if (currentRole === 'sub_label') {
        roleScopedSongs = allSongs.filter(s => s.ownerTier === 'sub_label' && s.uploadedBy.toLowerCase() === myAccountName.toLowerCase());
        if (roleScopedSongs.length === 0) {
            roleScopedSongs = allSongs.filter(s => s.ownerTier === 'sub_label');
        }
    }

    const searchedSongs = roleScopedSongs.filter(s => {
        const q = songsSearchQuery.toLowerCase();
        return !q ||
            s.title.toLowerCase().includes(q) ||
            s.artist.toLowerCase().includes(q) ||
            s.upc.includes(q) ||
            s.isrc.toLowerCase().includes(q) ||
            s.uploadedBy.toLowerCase().includes(q) ||
            s.status.toLowerCase().includes(q) ||
            (s.pdlStatus && s.pdlStatus.toLowerCase().includes(q));
    });

    const totalEntries = searchedSongs.length;
    const totalPages = Math.max(1, Math.ceil(totalEntries / songsEntriesLimit));
    if (songsCurrentPage > totalPages) songsCurrentPage = totalPages;
    if (songsCurrentPage < 1) songsCurrentPage = 1;

    const startIndex = (songsCurrentPage - 1) * songsEntriesLimit;
    const endIndex = Math.min(startIndex + songsEntriesLimit, totalEntries);
    const paginatedSongs = searchedSongs.slice(startIndex, endIndex);

    const allPageSelected = paginatedSongs.length > 0 && paginatedSongs.every(s => selectedSongIds.includes(s.id));

    const takedownTargetSong = takedownModalSongId ? allSongs.find(s => s.id === takedownModalSongId) : null;
    const detailsTargetSong = viewDetailsModalSongId ? allSongs.find(s => s.id === viewDetailsModalSongId) : null;
    const pdlAttachTargetSong = pdlMediaAttachSongId ? allSongs.find(s => s.id === pdlMediaAttachSongId) : null;

    const canManageTakedownDelete = (currentRole === 'super_admin' || currentRole === 'admin');
    const canSendToPdl = (currentRole === 'super_admin' || currentRole === 'admin');

    const html = `
        ${currentRole === 'label' ? `
            <div class="flex flex-wrap items-center justify-between gap-3 bg-white p-3.5 rounded-xl shadow-xs border border-gray-100">
                <div class="inline-flex rounded-lg bg-gray-100 p-1 text-xs font-semibold">
                    <button onclick="navigateTo('my_songs')"
                        class="px-4 py-2 rounded-md transition flex items-center gap-1.5 ${currentSongsViewMode === 'my_songs' ? 'bg-[#d96b52] text-white shadow-2xs' : 'text-gray-600 hover:text-gray-900'}">
                        <i class="fa-solid fa-music"></i>
                        <span>My Songs (${myAccountName})</span>
                    </button>
                    <button onclick="navigateTo('sub_label_songs')"
                        class="px-4 py-2 rounded-md transition flex items-center gap-1.5 ${currentSongsViewMode === 'sub_label_songs' ? 'bg-[#d96b52] text-white shadow-2xs' : 'text-gray-600 hover:text-gray-900'}">
                        <i class="fa-solid fa-users-rectangle"></i>
                        <span>Sub-Label Songs</span>
                    </button>
                </div>

                <div class="text-xs text-gray-500">
                    Active Label Account: <strong class="text-gray-800">${myAccountName}</strong>
                </div>
            </div>
        ` : ''}

        ${showUploadSongBox ? `
            <div class="bg-white rounded-xl p-5 shadow-md border border-emerald-300">
                <div class="flex items-center justify-between mb-4 pb-2 border-b border-gray-100">
                    <h3 class="font-bold text-sm text-gray-800">
                        <i class="fa-solid fa-cloud-arrow-up text-[#58a883] mr-1.5"></i>
                        Upload New Song &mdash; Uploading under: <span class="text-[#d96b52]">${myAccountName}</span>
                    </h3>
                    <button onclick="toggleUploadSongForm()" class="text-gray-400 hover:text-gray-600"><i class="fa-solid fa-xmark"></i></button>
                </div>
                <form onsubmit="submitNewSongRelease(event)" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-xs">
                    <div>
                        <label class="block font-semibold text-gray-600 mb-1">Song Title *</label>
                        <input type="text" id="upS_title" placeholder="e.g. Jhanjar" required class="w-full px-3 py-2 border rounded-md focus:outline-none focus:border-emerald-500">
                    </div>
                    <div>
                        <label class="block font-semibold text-gray-600 mb-1">Album / Movie Name *</label>
                        <input type="text" id="upS_album" placeholder="Same as Song Title for Single" required class="w-full px-3 py-2 border rounded-md focus:outline-none focus:border-emerald-500">
                    </div>
                    <div>
                        <label class="block font-semibold text-gray-600 mb-1">Primary Artist (Singer) *</label>
                        <input type="text" id="upS_artist" placeholder="e.g. Ajesh Kumar" required class="w-full px-3 py-2 border rounded-md focus:outline-none focus:border-emerald-500">
                    </div>
                    <div>
                        <label class="block font-semibold text-gray-600 mb-1">Language &amp; Genre</label>
                        <div class="flex gap-2">
                            <input type="text" id="upS_lang" value="Haryanvi" class="w-1/2 px-3 py-2 border rounded-md">
                            <input type="text" id="upS_genre" value="Folk" class="w-1/2 px-3 py-2 border rounded-md">
                        </div>
                    </div>
                    <div>
                        <label class="block font-semibold text-gray-600 mb-1">Uploading Account</label>
                        <input type="text" readonly value="${myAccountName}" class="w-full px-3 py-2 border rounded-md bg-gray-100 font-bold text-gray-700">
                    </div>
                    <div>
                        <label class="block font-semibold text-gray-600 mb-1">Cover Art URL</label>
                        <div class="flex gap-2">
                            <input type="url" id="upS_cover" value="https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=300&q=80" required class="w-full px-3 py-2 border rounded-md">
                            <button type="submit" class="bg-[#58a883] hover:bg-[#499370] text-white font-semibold px-4 py-2 rounded-md whitespace-nowrap">Upload Song</button>
                        </div>
                    </div>
                </form>
            </div>
        ` : ''}

        <!-- MAIN SONGS TABLE CARD -->
        <div class="bg-white rounded-xl shadow-sm border border-gray-100 p-5" onclick="closeSongDropdownOnOutsideClick(event)">
            <div class="flex flex-wrap items-center justify-between gap-4 mb-5">
                <div class="flex flex-wrap items-center gap-3">
                    <div class="flex flex-col text-xs text-gray-600">
                        <select onchange="changeSongsLimit(this.value)" class="border border-gray-300 rounded-md px-3 py-1.5 w-20 bg-white font-medium text-gray-700 focus:outline-none mb-1">
                            <option value="25" ${songsEntriesLimit == 25 ? 'selected' : ''}>25</option>
                            <option value="50" ${songsEntriesLimit == 50 ? 'selected' : ''}>50</option>
                            <option value="100" ${songsEntriesLimit == 100 ? 'selected' : ''}>100</option>
                        </select>
                        <span>entries per page</span>
                    </div>

                    ${canSendToPdl ? `
                        <button onclick="openPdlApiSettingsModal()"
                            class="bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-indigo-200 px-3.5 py-2 rounded-md text-xs font-semibold flex items-center gap-1.5 transition">
                            <i class="fa-solid fa-plug"></i>
                            <span>PDL COSMOS API ${pdlConfig.apiKey ? '(Connected)' : '(Configure)'}</span>
                        </button>
                    ` : ''}

                    ${(selectedSongIds.length > 0 && canSendToPdl) ? `
                        <button onclick="bulkSendSelectedToPdl()"
                            class="bg-[#2563eb] hover:bg-[#1d4ed8] text-white px-3.5 py-2 rounded-md text-xs font-semibold flex items-center gap-1.5 shadow-xs transition">
                            <i class="fa-solid fa-paper-plane"></i>
                            <span>Send Selected to PDL (${selectedSongIds.length})</span>
                        </button>
                    ` : ''}

                    ${(selectedSongIds.length > 0 && canManageTakedownDelete) ? `
                        <button onclick="bulkDeleteSelectedSongs()"
                            class="bg-[#dc3545] hover:bg-[#bb2d3b] text-white px-3.5 py-2 rounded-md text-xs font-semibold flex items-center gap-1.5 shadow-xs transition">
                            <i class="fa-solid fa-trash-can"></i>
                            <span>Delete Selected (${selectedSongIds.length})</span>
                        </button>
                    ` : ''}
                </div>

                <div class="flex flex-col text-xs">
                    <label class="text-gray-600 font-medium mb-1">Search:</label>
                    <input type="text" value="${songsSearchQuery}" oninput="searchSongsCatalog(this.value)"
                        class="border border-gray-300 rounded-md px-3 py-1.5 w-56 focus:outline-none focus:border-emerald-500">
                </div>
            </div>

            <div class="overflow-x-auto pb-32">
                <table class="w-full text-left border-collapse">
                    <thead>
                        <tr class="bg-[#f8f9fa] text-gray-700 text-[12px] font-bold border-b border-gray-200">
                            <th class="py-3 px-3 w-10">
                                <input type="checkbox" ${allPageSelected ? 'checked' : ''} onchange="toggleSelectAllSongs(this.checked)"
                                    class="rounded border-gray-300 text-emerald-600 focus:ring-0 cursor-pointer">
                            </th>
                            <th class="py-3 px-3 w-36"></th>
                            <th class="py-3 px-3">Song Details</th>
                            <th class="py-3 px-3">Artist</th>
                            <th class="py-3 px-3">UPC</th>
                            <th class="py-3 px-3">ISRC</th>
                            <th class="py-3 px-3">Status</th>
                            <th class="py-3 px-3">Uploaded</th>
                            <th class="py-3 px-3">Actions</th>
                        </tr>
                    </thead>
                    <tbody class="divide-y divide-gray-100 text-[12px]">
                        ${paginatedSongs.length === 0 ? `
                            <tr>
                                <td colspan="9" class="py-10 text-center text-gray-400">Is section mein abhi koi song nahi hai.</td>
                            </tr>
                        ` : paginatedSongs.map(song => `
                            <tr class="hover:bg-gray-50/70 transition align-top ${song.status === 'Takedown' ? 'bg-red-50/30' : ''}">
                                <td class="py-4 px-3">
                                    <input type="checkbox" ${selectedSongIds.includes(song.id) ? 'checked' : ''} onchange="toggleSingleSongSelect('${song.id}')"
                                        class="rounded border-gray-300 text-emerald-600 focus:ring-0 cursor-pointer">
                                </td>

                                <td class="py-3 px-3">
                                    <img src="${song.coverUrl}" alt="${song.title}"
                                        class="w-28 h-28 object-cover rounded-md shadow-sm border border-gray-200 bg-gray-100">
                                </td>

                                <td class="py-4 px-3 max-w-[210px]">
                                    <div class="font-bold text-gray-800 text-[13px] leading-snug">
                                        ${song.title}
                                    </div>
                                    <div class="text-[11px] text-gray-500 mt-1 leading-snug">
                                        From: ${song.album}
                                    </div>
                                    ${song.status === 'Takedown' && song.takedownReason ? `
                                        <div class="mt-2 p-2 rounded bg-red-50 border border-red-200 text-[11px] text-red-700 leading-snug">
                                            <strong>Takedown Reason:</strong> ${song.takedownReason}
                                        </div>
                                    ` : ''}
                                </td>

                                <td class="py-4 px-3 text-gray-700 font-medium max-w-[140px]">
                                    ${song.artist}
                                </td>

                                <td class="py-4 px-3 text-gray-700 font-mono text-[12px]">
                                    ${song.upc}
                                </td>

                                <td class="py-4 px-3 font-mono font-semibold text-[#d63384] text-[12px]">
                                    ${song.isrc}
                                </td>

                                <td class="py-4 px-3">
                                    <div class="flex flex-col items-start gap-1.5">
                                        ${song.status === 'Approved'
                                            ? '<span class="px-2.5 py-1 rounded text-[11px] font-semibold bg-[#d1f2e4] text-[#198754]">Approved</span>'
                                            : song.status === 'Pending Approval'
                                                ? '<span class="px-2.5 py-1 rounded text-[11px] font-semibold bg-amber-100 text-amber-800">Pending</span>'
                                                : `
                                                    <span class="px-2.5 py-1 rounded text-[11px] font-bold bg-red-100 text-red-700">Takedown</span>
                                                    <button onclick="openSongDetailsModal('${song.id}')" class="text-[10px] font-semibold text-red-600 underline hover:text-red-800">
                                                        View Reason
                                                    </button>
                                                `}

                                        ${song.pdlStatus === 'Sent' ? `
                                            <span title="Sent at ${song.pdlSentAt} | COSMOS ID: ${song.pdlTxnId}"
                                                class="px-2 py-0.5 rounded text-[10px] font-bold bg-blue-50 text-blue-700 border border-blue-200 inline-flex items-center gap-1">
                                                <i class="fa-solid fa-paper-plane text-[9px]"></i> Sent to PDL
                                            </span>
                                        ` : ''}
                                    </div>
                                </td>

                                <td class="py-4 px-3">
                                    <div class="text-gray-700 font-medium">${song.uploadedDate}</div>
                                    <div class="text-[11px] text-gray-500 mt-0.5">by <strong>${song.uploadedBy}</strong></div>
                                    ${song.ownerTier === 'sub_label' ? `<span class="inline-block mt-1 px-2 py-0.5 rounded bg-cyan-50 text-cyan-700 text-[10px] font-bold">Sub-Label</span>` : ''}
                                </td>

                                <td class="py-4 px-3 relative">
                                    <button onclick="toggleSongDropdown(event, '${song.id}')"
                                        class="w-7 h-8 rounded border ${openActionMenuSongId === song.id ? 'border-gray-800 bg-gray-100' : 'border-transparent hover:border-gray-300'} flex items-center justify-center text-gray-700 transition">
                                        <i class="fa-solid fa-ellipsis-vertical"></i>
                                    </button>

                                    ${openActionMenuSongId === song.id ? `
                                        <div onclick="event.stopPropagation()"
                                            class="absolute right-6 top-12 w-52 bg-white rounded-lg shadow-xl border border-gray-200 py-1.5 z-30 text-[12px] font-medium text-gray-700">
                                            <button onclick="openSongDetailsModal('${song.id}')"
                                                class="w-full px-3.5 py-2 text-left hover:bg-gray-50 flex items-center gap-2.5">
                                                <i class="fa-regular fa-eye w-4 text-gray-500"></i>
                                                <span>View Details</span>
                                            </button>

                                            <button onclick="exportSingleSongExcel('${song.id}', 'Excel')"
                                                class="w-full px-3.5 py-2 text-left hover:bg-gray-50 flex items-center gap-2.5">
                                                <i class="fa-regular fa-file-excel w-4 text-gray-500"></i>
                                                <span>Export to Excel</span>
                                            </button>

                                            <button onclick="initiateSendToPdl('${song.id}')"
                                                class="w-full px-3.5 py-2 text-left hover:bg-blue-50 text-[#2563eb] font-semibold flex items-center gap-2.5">
                                                <i class="fa-solid fa-paper-plane w-4"></i>
                                                <span>${song.pdlStatus === 'Sent' ? 'Resend to PDL' : 'Send to PDL'}</span>
                                            </button>

                                            ${canManageTakedownDelete ? (
                                                song.status === 'Approved' ? `
                                                    <button onclick="openTakedownReasonModal('${song.id}')"
                                                        class="w-full px-3.5 py-2 text-left hover:bg-amber-50 text-[#d97706] flex items-center gap-2.5">
                                                        <i class="fa-solid fa-ban w-4"></i>
                                                        <span>Takedown</span>
                                                    </button>
                                                ` : `
                                                    <button onclick="restoreTakedownSong('${song.id}')"
                                                        class="w-full px-3.5 py-2 text-left hover:bg-emerald-50 text-[#198754] flex items-center gap-2.5">
                                                        <i class="fa-solid fa-rotate-left w-4"></i>
                                                        <span>Restore Song</span>
                                                    </button>
                                                `
                                            ) : ''}

                                            <button onclick="previewSongAudio('${song.id}')"
                                                class="w-full px-3.5 py-2 text-left hover:bg-gray-50 flex items-center gap-2.5">
                                                <i class="fa-solid fa-play w-4 text-gray-500"></i>
                                                <span>Preview</span>
                                            </button>

                                            ${canManageTakedownDelete ? `
                                                <div class="border-t border-gray-100 my-1"></div>
                                                <button onclick="permanentDeleteSong('${song.id}')"
                                                    class="w-full px-3.5 py-2 text-left hover:bg-red-50 text-[#dc3545] font-semibold flex items-center gap-2.5">
                                                    <i class="fa-solid fa-trash-can w-4"></i>
                                                    <span>Delete Permanently</span>
                                                </button>
                                            ` : ''}
                                        </div>
                                    ` : ''}
                                </td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>

            <div class="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-gray-200 text-xs text-gray-600">
                <div>
                    Showing <span class="font-medium">${totalEntries === 0 ? 0 : startIndex + 1}</span> to <span class="font-medium">${endIndex}</span> of <span class="font-medium">${totalEntries.toLocaleString('en-IN')}</span> entries
                </div>

                <div class="inline-flex items-center rounded-md overflow-hidden border border-gray-200 shadow-xs select-none">
                    <button onclick="goToSongsPage(1)" ${songsCurrentPage === 1 ? 'disabled' : ''}
                        class="px-2.5 py-1.5 border-r border-gray-200 ${songsCurrentPage === 1 ? 'bg-gray-100 text-gray-400 cursor-not-allowed' : 'bg-white text-gray-600 hover:bg-gray-50'}">
                        &laquo;
                    </button>
                    <button onclick="goToSongsPage(${songsCurrentPage - 1})" ${songsCurrentPage === 1 ? 'disabled' : ''}
                        class="px-2.5 py-1.5 border-r border-gray-200 ${songsCurrentPage === 1 ? 'bg-gray-100 text-gray-400 cursor-not-allowed' : 'bg-white text-gray-600 hover:bg-gray-50'}">
                        &lsaquo;
                    </button>

                    ${buildSongsPaginationButtons(songsCurrentPage, totalPages)}

                    <button onclick="goToSongsPage(${songsCurrentPage + 1})" ${songsCurrentPage === totalPages ? 'disabled' : ''}
                        class="px-2.5 py-1.5 border-l border-gray-200 ${songsCurrentPage === totalPages ? 'bg-gray-100 text-gray-400 cursor-not-allowed' : 'bg-white text-gray-600 hover:bg-gray-50'}">
                        &rsaquo;
                    </button>
                    <button onclick="goToSongsPage(${totalPages})" ${songsCurrentPage === totalPages ? 'disabled' : ''}
                        class="px-2.5 py-1.5 border-l border-gray-200 ${songsCurrentPage === totalPages ? 'bg-gray-100 text-gray-400 cursor-not-allowed' : 'bg-white text-gray-600 hover:bg-gray-50'}">
                        &raquo;
                    </button>
                </div>
            </div>
        </div>

        <!-- MODAL A: ATTACH AUDIO & POSTER FILES FOR COSMOS S3 UPLOAD -->
        ${pdlAttachTargetSong ? `
            <div onclick="closePdlMediaAttachModal()" class="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
                <div onclick="event.stopPropagation()" class="bg-white rounded-xl shadow-2xl max-w-md w-full overflow-hidden border border-gray-200">
                    <div class="bg-[#2563eb] px-6 py-4 flex items-center justify-between text-white">
                        <div class="font-bold text-base flex items-center gap-2">
                            <i class="fa-solid fa-paper-plane"></i>
                            <span>Push Song + Media to PDL COSMOS</span>
                        </div>
                        <button onclick="closePdlMediaAttachModal()" class="text-white/85 hover:text-white text-lg">
                            <i class="fa-solid fa-xmark"></i>
                        </button>
                    </div>

                    <form onsubmit="submitPdlWithAttachedFiles(event, '${pdlAttachTargetSong.id}')" class="p-6 space-y-4 text-xs">
                        <div class="bg-blue-50 border border-blue-200 rounded-lg p-3 text-blue-900">
                            <div class="font-bold text-sm">${pdlAttachTargetSong.title}</div>
                            <div class="text-[11px] mt-0.5">ISRC: <strong class="font-mono">${pdlAttachTargetSong.isrc}</strong> • UPC: <strong class="font-mono">${pdlAttachTargetSong.upc}</strong></div>
                        </div>

                        <div>
                            <label class="block font-bold text-gray-700 mb-1">1. Select Audio File (.WAV / .MP3) *</label>
                            <input type="file" id="pdlPush_audio" accept=".wav,.mp3,audio/*" required
                                class="w-full text-xs border border-gray-300 rounded-lg p-2">
                        </div>

                        <div>
                            <label class="block font-bold text-gray-700 mb-1">2. Select 3000×3000 Poster (.JPG / .PNG) *</label>
                            <input type="file" id="pdlPush_poster" accept="image/*" required
                                class="w-full text-xs border border-gray-300 rounded-lg p-2">
                        </div>

                        <div class="pt-2 flex justify-end gap-2">
                            <button type="button" onclick="closePdlMediaAttachModal()" class="px-4 py-2 rounded-lg bg-gray-100 text-gray-700 font-semibold">Cancel</button>
                            <button type="submit" id="pdlPush_submitBtn" class="px-5 py-2 rounded-lg bg-[#2563eb] hover:bg-[#1d4ed8] text-white font-semibold flex items-center gap-1.5">
                                <i class="fa-solid fa-cloud-arrow-up"></i>
                                <span>Push to PDL Now</span>
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        ` : ''}

        <!-- MODAL B: PDL COSMOS API CONFIGURATION -->
        ${showPdlApiModal ? `
            <div onclick="closePdlApiSettingsModal()" class="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
                <div onclick="event.stopPropagation()" class="bg-white rounded-xl shadow-2xl max-w-lg w-full overflow-hidden border border-gray-200">
                    <div class="bg-[#2563eb] px-6 py-4 flex items-center justify-between text-white">
                        <div class="font-bold text-base flex items-center gap-2">
                            <i class="fa-solid fa-plug"></i>
                            <span>PDL COSMOS API Configuration</span>
                        </div>
                        <button onclick="closePdlApiSettingsModal()" class="text-white/85 hover:text-white text-lg">
                            <i class="fa-solid fa-xmark"></i>
                        </button>
                    </div>

                    <form onsubmit="savePdlApiSettingsForm(event)" class="p-6 space-y-4 text-xs">
                        <div class="bg-blue-50 border border-blue-200 rounded-lg p-3 text-blue-900 leading-relaxed">
                            <strong>Connected Endpoint:</strong> <code>http://pdl.gaonaweb.com/v2.0/album/add/meta</code> + S3 Media/Artwork Upload + <code>/v2.0/album/pdl/submit</code>.
                        </div>

                        <div>
                            <label class="block font-bold text-gray-700 mb-1">Partner Dashboard Name</label>
                            <input type="text" id="pdlCfg_name" value="${pdlConfig.partnerName || 'PDL COSMOS (pdl.gaonaweb.com)'}" required
                                class="w-full px-3.5 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500">
                        </div>

                        <div>
                            <label class="block font-bold text-gray-700 mb-1">Vercel Proxy Endpoint URL</label>
                            <input type="text" id="pdlCfg_url" value="${pdlConfig.endpointUrl || '/api/pdl-proxy'}" required
                                class="w-full px-3.5 py-2.5 border border-gray-300 rounded-lg font-mono focus:outline-none focus:border-blue-500">
                        </div>

                        <div>
                            <label class="block font-bold text-gray-700 mb-1">COSMOS Bearer Token (JWT)</label>
                            <textarea id="pdlCfg_key" rows="4" required
                                class="w-full px-3.5 py-2.5 border border-gray-300 rounded-lg font-mono text-[11px] focus:outline-none focus:border-blue-500">${pdlConfig.apiKey || ''}</textarea>
                        </div>

                        <div class="pt-2 flex justify-end gap-2">
                            <button type="button" onclick="closePdlApiSettingsModal()" class="px-4 py-2 rounded-lg bg-gray-100 text-gray-700 font-semibold">Cancel</button>
                            <button type="submit" class="px-5 py-2 rounded-lg bg-[#2563eb] hover:bg-[#1d4ed8] text-white font-semibold flex items-center gap-1.5">
                                <i class="fa-solid fa-check"></i>
                                <span>Save COSMOS Settings</span>
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        ` : ''}

        <!-- MODAL C: TAKEDOWN REASON -->
        ${takedownTargetSong ? `
            <div onclick="closeTakedownReasonModal()" class="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
                <div onclick="event.stopPropagation()" class="bg-white rounded-xl shadow-2xl max-w-md w-full overflow-hidden border border-gray-200">
                    <div class="bg-[#dc3545] px-6 py-4 flex items-center justify-between text-white">
                        <div class="font-bold text-base flex items-center gap-2">
                            <i class="fa-solid fa-ban"></i>
                            <span>Takedown Song from DSPs</span>
                        </div>
                        <button onclick="closeTakedownReasonModal()" class="text-white/85 hover:text-white text-lg">
                            <i class="fa-solid fa-xmark"></i>
                        </button>
                    </div>

                    <form onsubmit="submitSongTakedownReason(event, '${takedownTargetSong.id}')" class="p-6 space-y-4 text-xs">
                        <div class="bg-red-50 border border-red-200 rounded-lg p-3 text-red-900">
                            <div class="font-bold text-sm">${takedownTargetSong.title}</div>
                            <div class="text-[11px] mt-0.5">ISRC: <span class="font-mono font-bold">${takedownTargetSong.isrc}</span> • Account: ${takedownTargetSong.uploadedBy}</div>
                        </div>

                        <div>
                            <label class="block font-bold text-gray-700 mb-1">Select Takedown Category *</label>
                            <select id="td_category" onchange="fillTakedownPreset(this.value)" class="w-full px-3 py-2 border border-gray-300 rounded-lg bg-white font-medium">
                                <option value="">-- Choose Quick Reason or Write Below --</option>
                                <option value="Copyright Strike / Third-Party Ownership Claim">Copyright Strike / Third-Party Ownership Claim</option>
                                <option value="Duplicate Audio / Re-upload Violation">Duplicate Audio / Re-upload Violation</option>
                                <option value="Official Artist / Label Takedown Request">Official Artist / Label Takedown Request</option>
                                <option value="Audio Quality / Metadata Policy Mismatch">Audio Quality / Metadata Policy Mismatch</option>
                            </select>
                        </div>

                        <div>
                            <label class="block font-bold text-gray-700 mb-1">Takedown Reason *</label>
                            <textarea id="td_reasonInput" rows="3" required placeholder="Kyon takedown kar rahe ho uska poora kaaran yahan likhein..."
                                class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-red-500"></textarea>
                        </div>

                        <div class="pt-2 flex justify-end gap-2">
                            <button type="button" onclick="closeTakedownReasonModal()" class="px-4 py-2 rounded-lg bg-gray-100 text-gray-700 font-semibold">Cancel</button>
                            <button type="submit" class="px-4 py-2 rounded-lg bg-[#dc3545] hover:bg-[#bb2d3b] text-white font-semibold flex items-center gap-1.5">
                                <i class="fa-solid fa-ban"></i>
                                <span>Confirm Takedown</span>
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        ` : ''}

        <!-- MODAL D: SONG VIEW DETAILS -->
        ${detailsTargetSong ? `
            <div onclick="closeSongDetailsModal()" class="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
                <div onclick="event.stopPropagation()" class="bg-white rounded-xl shadow-2xl max-w-xl w-full overflow-hidden border border-gray-200">
                    <div class="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
                        <h3 class="text-lg font-bold text-gray-800">Song Metadata &amp; Status Details</h3>
                        <button onclick="closeSongDetailsModal()" class="text-gray-400 hover:text-gray-700 text-xl">
                            <i class="fa-solid fa-xmark"></i>
                        </button>
                    </div>

                    <div class="p-6 space-y-4 text-xs">
                        <div class="flex gap-4 items-center">
                            <img src="${detailsTargetSong.coverUrl}" class="w-24 h-24 rounded-lg object-cover border">
                            <div>
                                <h4 class="text-base font-bold text-gray-800">${detailsTargetSong.title}</h4>
                                <p class="text-gray-500 mt-0.5">Album: ${detailsTargetSong.album}</p>
                                <p class="text-gray-600 mt-1">Artist: <strong>${detailsTargetSong.artist}</strong></p>
                                <div class="mt-2 flex flex-wrap gap-1.5">
                                    ${detailsTargetSong.status === 'Approved'
                                        ? '<span class="px-2.5 py-1 rounded text-[11px] font-bold bg-[#d1f2e4] text-[#198754]">Status: Approved (Live)</span>'
                                        : detailsTargetSong.status === 'Pending Approval'
                                            ? '<span class="px-2.5 py-1 rounded text-[11px] font-bold bg-amber-100 text-amber-800">Status: Pending Approval</span>'
                                            : '<span class="px-2.5 py-1 rounded text-[11px] font-bold bg-red-100 text-red-700">Status: Takedown</span>'}

                                    ${detailsTargetSong.pdlStatus === 'Sent' ? `
                                        <span class="px-2.5 py-1 rounded text-[11px] font-bold bg-blue-50 text-blue-700 border border-blue-200">
                                            PDL COSMOS ID: ${detailsTargetSong.pdlTxnId} (${detailsTargetSong.pdlSentAt})
                                        </span>
                                    ` : ''}
                                </div>
                            </div>
                        </div>

                        ${detailsTargetSong.status === 'Takedown' ? `
                            <div class="bg-red-50 border-l-4 border-red-500 p-4 rounded-r-lg text-red-900 space-y-1">
                                <div class="font-bold text-sm flex items-center gap-1.5">
                                    <i class="fa-solid fa-triangle-exclamation"></i>
                                    <span>Takedown Reason History</span>
                                </div>
                                <p class="text-xs leading-relaxed"><strong>Reason:</strong> ${detailsTargetSong.takedownReason || 'No reason recorded'}</p>
                                <p class="text-[11px] text-red-700"><strong>Takedown Date:</strong> ${detailsTargetSong.takedownDate || 'N/A'} • <strong>Action By:</strong> ${detailsTargetSong.takedownBy || 'Swar Films Admin'}</p>
                            </div>
                        ` : ''}

                        <div class="grid grid-cols-2 gap-3 bg-gray-50 p-3.5 rounded-lg border border-gray-200">
                            <div><span class="text-gray-500">ISRC Code:</span> <strong class="font-mono text-[#d63384]">${detailsTargetSong.isrc}</strong></div>
                            <div><span class="text-gray-500">UPC Code:</span> <strong class="font-mono">${detailsTargetSong.upc}</strong></div>
                            <div><span class="text-gray-500">Uploaded By:</span> <strong>${detailsTargetSong.uploadedBy}</strong></div>
                            <div><span class="text-gray-500">Uploaded Date:</span> <strong>${detailsTargetSong.uploadedDate}</strong></div>
                        </div>

                        <div class="pt-2 flex justify-between items-center">
                            ${canManageTakedownDelete ? `
                                <button onclick="permanentDeleteSong('${detailsTargetSong.id}')"
                                    class="px-3.5 py-2 rounded-lg bg-red-50 hover:bg-red-100 text-red-600 font-semibold flex items-center gap-1.5">
                                    <i class="fa-solid fa-trash-can"></i>
                                    <span>Delete Permanently</span>
                                </button>
                            ` : '<div></div>'}

                            <button onclick="closeSongDetailsModal()" class="px-5 py-2 rounded-lg bg-gray-800 text-white font-semibold">
                                Close
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        ` : ''}
    `;

    document.getElementById('mainContent').innerHTML = html;
}

// Check if Audio & Poster files are cached; if not (e.g. after page refresh), open file attach modal first
function initiateSendToPdl(songId) {
    openActionMenuSongId = null;
    const cachedMedia = window.swarLiveMediaFiles && window.swarLiveMediaFiles[songId];
    if (cachedMedia && cachedMedia.audioFile && cachedMedia.posterFile) {
        sendSongToPdlApi(songId, cachedMedia.audioFile, cachedMedia.posterFile);
    } else {
        pdlMediaAttachSongId = songId;
        renderSongsPage(currentUser.role);
    }
}

function closePdlMediaAttachModal() {
    pdlMediaAttachSongId = null;
    renderSongsPage(currentUser.role);
}

async function submitPdlWithAttachedFiles(e, songId) {
    e.preventDefault();
    const audioFile = document.getElementById('pdlPush_audio').files[0];
    const posterFile = document.getElementById('pdlPush_poster').files[0];
    if (!audioFile || !posterFile) return;

    const btn = document.getElementById('pdlPush_submitBtn');
    if (btn) {
        btn.disabled = true;
        btn.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> <span>Uploading to COSMOS...</span>`;
    }

    pdlMediaAttachSongId = null;
    await sendSongToPdlApi(songId, audioFile, posterFile);
}

// FULL 4-STEP COSMOS API PIPELINE:
// 1. Add Metadata -> 2. Upload Artwork to S3 -> 3. Upload Audio to S3 -> 4. Submit to PDL
async function sendSongToPdlApi(songId, audioFileObj, posterFileObj) {
    const list = getSongsCatalog();
    const song = list.find(s => s.id === songId);
    if (!song) {
        renderSongsPage(currentUser.role);
        return;
    }

    const cfg = getPdlApiConfig();
    const cosmosPayload = buildCosmosV2Payload(song, audioFileObj, posterFileObj);
    const now = new Date();
    const timestamp = now.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }) + ' ' + now.toTimeString().slice(0, 5);
    const proxyEndpoint = cfg.endpointUrl || '/api/pdl-proxy';

    try {
        // STEP 1: Add Metadata
        const res = await fetch(proxyEndpoint, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                endpoint: '/v2.0/album/add/meta',
                method: 'POST',
                token: cfg.apiKey,
                payload: cosmosPayload
            })
        });

        const data = await res.json();
        if (!res.ok) {
            throw new Error(`Step 1 (Add Meta) Failed [${res.status}]: ${JSON.stringify(data)}`);
        }

        const { albumId, songId: cosmosSongId } = extractCosmosIds(data);
        let stepLogs = ['1. Metadata created'];

        if (!albumId) {
            renderSongsPage(currentUser.role);
            alert(
                `COSMOS Step 1 Response (Album ID check):\n` +
                `Server ne HTTP 200 diya lekin Album _id is format mein aaya:\n\n` +
                JSON.stringify(data).slice(0, 600)
            );
            return;
        }

        // STEP 2: Upload Artwork Poster to S3
        if (posterFileObj && albumId) {
            const artUrlRes = await fetch(proxyEndpoint, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    endpoint: `/v2.0/album/media/signedurl?id=${albumId}&type=Artwork&size=${posterFileObj.size}`,
                    method: 'GET',
                    token: cfg.apiKey
                })
            });
            const artUrlData = await artUrlRes.json();
            const signedArtUrl = artUrlData.url || artUrlData.signedUrl || (artUrlData.data && artUrlData.data.url) || (typeof artUrlData === 'string' ? artUrlData : '');
            if (signedArtUrl) {
                const posterB64 = await fileToBase64Pure(posterFileObj);
                const s3ArtRes = await fetch(proxyEndpoint, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        fullUrl: signedArtUrl,
                        fileBase64: posterB64,
                        contentType: posterFileObj.type || 'image/jpeg'
                    })
                });
                if (s3ArtRes.ok) stepLogs.push('2. Poster uploaded to S3');
            }
        }

        // STEP 3: Upload Audio Media to S3
        if (audioFileObj && cosmosSongId) {
            const audUrlRes = await fetch(proxyEndpoint, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    endpoint: `/v2.0/album/media/signedurl?id=${cosmosSongId}&type=Media&size=${audioFileObj.size}`,
                    method: 'GET',
                    token: cfg.apiKey
                })
            });
            const audUrlData = await audUrlRes.json();
            const signedAudUrl = audUrlData.url || audUrlData.signedUrl || (audUrlData.data && audUrlData.data.url) || (typeof audUrlData === 'string' ? audUrlData : '');
            if (signedAudUrl) {
                const audioB64 = await fileToBase64Pure(audioFileObj);
                const s3AudRes = await fetch(proxyEndpoint, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        fullUrl: signedAudUrl,
                        fileBase64: audioB64,
                        contentType: audioFileObj.type || 'audio/wav'
                    })
                });
                if (s3AudRes.ok) stepLogs.push('3. Audio uploaded to S3');
            }
        }

        // STEP 4: Final Submit to PDL
        const submitRes = await fetch(proxyEndpoint, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                endpoint: '/v2.0/album/pdl/submit',
                method: 'POST',
                token: cfg.apiKey,
                payload: {
                    id: albumId,
                    platforms_to_release: 'All',
                    allow_any_go_live_date: true
                }
            })
        });
        if (submitRes.ok) {
            stepLogs.push('4. Submitted to PDL Dashboard');
        }

        song.pdlStatus = 'Sent';
        song.pdlSentAt = timestamp;
        song.pdlTxnId = albumId;
        saveSongsCatalog(list);
        renderSongsPage(currentUser.role);

        alert(
            `✓ COSMOS 4-Step Push Complete!\n\n` +
            `• Song: ${song.title}\n` +
            `• COSMOS Album ID: ${albumId}\n` +
            `• Steps Completed:\n  ${stepLogs.join('\n  ')}`
        );
    } catch (err) {
        renderSongsPage(currentUser.role);
        alert(`COSMOS API Error:\n${err.message}`);
    }
}

async function bulkSendSelectedToPdl() {
    if (selectedSongIds.length === 0) return;
    initiateSendToPdl(selectedSongIds[0]);
}

function openPdlApiSettingsModal() {
    showPdlApiModal = true;
    renderSongsPage(currentUser.role);
}

function closePdlApiSettingsModal() {
    showPdlApiModal = false;
    renderSongsPage(currentUser.role);
}

function savePdlApiSettingsForm(e) {
    e.preventDefault();
    savePdlApiConfig({
        partnerName: document.getElementById('pdlCfg_name').value.trim(),
        endpointUrl: document.getElementById('pdlCfg_url').value.trim(),
        apiKey: document.getElementById('pdlCfg_key').value.trim(),
        autoSyncOnApprove: false
    });
    showPdlApiModal = false;
    renderSongsPage(currentUser.role);
    alert('PDL COSMOS API Settings saved!');
}

function buildSongsPaginationButtons(current, total) {
    let pages = [];
    if (total <= 7) {
        for (let i = 1; i <= total; i++) pages.push(i);
    } else {
        if (current <= 4) {
            pages = [1, 2, 3, 4, 5, '...', total];
        } else if (current >= total - 3) {
            pages = [1, '...', total - 4, total - 3, total - 2, total - 1, total];
        } else {
            pages = [1, '...', current - 1, current, current + 1, '...', total];
        }
    }

    return pages.map((p, idx) => {
        if (p === '...') {
            return `<span class="px-3 py-1.5 bg-white text-gray-400 ${idx > 0 ? 'border-l border-gray-200' : ''}">...</span>`;
        }
        const isActive = p === current;
        return `
            <button onclick="goToSongsPage(${p})"
                class="px-3 py-1.5 font-semibold transition ${idx > 0 ? 'border-l border-gray-200' : ''} ${isActive ? 'bg-[#e5a93c] text-white' : 'bg-white text-gray-600 hover:bg-gray-50'}">
                ${p}
            </button>
        `;
    }).join('');
}

function goToSongsPage(pageNum) {
    songsCurrentPage = pageNum;
    openActionMenuSongId = null;
    renderSongsPage(currentUser.role);
    document.getElementById('mainContent').scrollTo({ top: 0, behavior: 'smooth' });
}

function toggleSongDropdown(e, songId) {
    e.stopPropagation();
    openActionMenuSongId = openActionMenuSongId === songId ? null : songId;
    renderSongsPage(currentUser.role);
}

function closeSongDropdownOnOutsideClick() {
    if (openActionMenuSongId !== null) {
        openActionMenuSongId = null;
        renderSongsPage(currentUser.role);
    }
}

function searchSongsCatalog(val) {
    songsSearchQuery = val;
    songsCurrentPage = 1;
    renderSongsPage(currentUser.role);
}

function changeSongsLimit(val) {
    songsEntriesLimit = Number(val);
    songsCurrentPage = 1;
    renderSongsPage(currentUser.role);
}

function toggleSelectAllSongs(isChecked) {
    const all = getSongsCatalog();
    const startIndex = (songsCurrentPage - 1) * songsEntriesLimit;
    const currentPageItems = all.slice(startIndex, startIndex + songsEntriesLimit);

    if (isChecked) {
        currentPageItems.forEach(item => {
            if (!selectedSongIds.includes(item.id)) selectedSongIds.push(item.id);
        });
    } else {
        const pageIds = currentPageItems.map(i => i.id);
        selectedSongIds = selectedSongIds.filter(id => !pageIds.includes(id));
    }
    renderSongsPage(currentUser.role);
}

function toggleSingleSongSelect(songId) {
    if (selectedSongIds.includes(songId)) {
        selectedSongIds = selectedSongIds.filter(id => id !== songId);
    } else {
        selectedSongIds.push(songId);
    }
    renderSongsPage(currentUser.role);
}

function exportSelectedSongsCSV() {
    const all = getSongsCatalog();
    const toExport = selectedSongIds.length > 0
        ? all.filter(s => selectedSongIds.includes(s.id))
        : all;

    const csvRows = [
        ['Song Title', 'Album', 'Artist', 'UPC', 'ISRC', 'Status', 'PDL Sync', 'Takedown Reason', 'Uploaded Date', 'Account'].join(','),
        ...toExport.map(s => [
            `"${s.title}"`, `"${s.album}"`, `"${s.artist}"`, s.upc, s.isrc, s.status, s.pdlStatus || 'Not Sent', `"${s.takedownReason || ''}"`, `"${s.uploadedDate}"`, `"${s.uploadedBy}"`
        ].join(','))
    ];

    const blob = new Blob([csvRows.join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Swar_Films_Songs_Export_${toExport.length}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

function toggleUploadSongForm() {
    showUploadSongBox = !showUploadSongBox;
    renderSongsPage(currentUser.role);
}

function submitNewSongRelease(e) {
    e.preventDefault();
    const list = getSongsCatalog();
    const today = new Date().toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' });
    const accountName = getCurrentLoggedInAccountName(currentUser.role);
    const title = document.getElementById('upS_title').value.trim();
    const album = document.getElementById('upS_album').value.trim();
    const artist = document.getElementById('upS_artist').value.trim();
    const cover = document.getElementById('upS_cover').value.trim();

    const isSuperAdmin = currentUser.role === 'super_admin';
    const newSongStatus = isSuperAdmin ? 'Approved' : 'Pending Approval';

    list.unshift({
        id: 'SNG-' + Date.now(),
        title: title,
        album: album,
        artist: artist,
        lyricist: 'Swar Films Writer',
        composer: 'Swar Films Music',
        upc: isSuperAdmin ? '890973429' + Math.floor(1000 + Math.random() * 9000) : '-',
        isrc: isSuperAdmin ? 'IN5SK260' + Math.floor(1000 + Math.random() * 9000) : '-',
        status: newSongStatus,
        pdlStatus: '',
        pdlSentAt: '',
        pdlTxnId: '',
        takedownReason: '',
        takedownDate: '',
        takedownBy: '',
        uploadedDate: today,
        uploadedBy: accountName,
        ownerTier: currentUser.role === 'sub_label' ? 'sub_label' : 'label',
        parentLabel: currentUser.role === 'label' ? accountName : 'Swar Films Originals',
        coverUrl: cover
    });

    saveSongsCatalog(list);
    showUploadSongBox = false;
    songsCurrentPage = 1;
    renderSongsPage(currentUser.role);
}

function openTakedownReasonModal(songId) {
    openActionMenuSongId = null;
    takedownModalSongId = songId;
    renderSongsPage(currentUser.role);
}

function closeTakedownReasonModal() {
    takedownModalSongId = null;
    renderSongsPage(currentUser.role);
}

function fillTakedownPreset(val) {
    if (val) {
        document.getElementById('td_reasonInput').value = val;
    }
}

function submitSongTakedownReason(e, songId) {
    e.preventDefault();
    const reasonText = document.getElementById('td_reasonInput').value.trim();
    if (!reasonText) return;

    const list = getSongsCatalog();
    const song = list.find(s => s.id === songId);
    if (song) {
        const now = new Date();
        song.status = 'Takedown';
        song.takedownReason = reasonText;
        song.takedownDate = now.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }) + ' ' + now.toTimeString().slice(0, 5);
        song.takedownBy = `Swar Films (${currentUser.role.replace('_', ' ').toUpperCase()})`;
        saveSongsCatalog(list);
    }

    takedownModalSongId = null;
    renderSongsPage(currentUser.role);
}

function restoreTakedownSong(songId) {
    openActionMenuSongId = null;
    const list = getSongsCatalog();
    const song = list.find(s => s.id === songId);
    if (song && confirm(`Kya aap "${song.title}" ko wapas Approve / Live karna chahte hain?`)) {
        song.status = 'Approved';
        song.takedownReason = '';
        song.takedownDate = '';
        song.takedownBy = '';
        saveSongsCatalog(list);
    }
    renderSongsPage(currentUser.role);
}

function permanentDeleteSong(songId) {
    openActionMenuSongId = null;
    const list = getSongsCatalog();
    const song = list.find(s => s.id === songId);
    if (!song) return;

    if (confirm(`WARNING: Kya aap "${song.title}" (${song.isrc}) ko dashboard se PERMANENTLY DELETE karna chahte hain?`)) {
        const updatedList = list.filter(s => s.id !== songId);
        saveSongsCatalog(updatedList);
        selectedSongIds = selectedSongIds.filter(id => id !== songId);
        viewDetailsModalSongId = null;
        renderSongsPage(currentUser.role);
    } else {
        renderSongsPage(currentUser.role);
    }
}

function bulkDeleteSelectedSongs() {
    if (selectedSongIds.length === 0) return;
    if (confirm(`WARNING: Kya aap select kiye gaye ${selectedSongIds.length} songs ko dashboard se PERMANENTLY DELETE karna chahte hain?`)) {
        const updatedList = getSongsCatalog().filter(s => !selectedSongIds.includes(s.id));
        saveSongsCatalog(updatedList);
        selectedSongIds = [];
        renderSongsPage(currentUser.role);
    }
}

function openSongDetailsModal(songId) {
    openActionMenuSongId = null;
    viewDetailsModalSongId = songId;
    renderSongsPage(currentUser.role);
}

function closeSongDetailsModal() {
    viewDetailsModalSongId = null;
    renderSongsPage(currentUser.role);
}

function exportSingleSongExcel(songId, formatType) {
    openActionMenuSongId = null;
    const s = getSongsCatalog().find(item => item.id === songId);
    renderSongsPage(currentUser.role);
    if (!s) return;

    const csv = `Format,Song Title,Artist,UPC,ISRC,Account,Status,PDL Sync\n${formatType},"${s.title}","${s.artist}",${s.upc},${s.isrc},"${s.uploadedBy}",${s.status},${s.pdlStatus || 'Not Sent'}`;
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${s.isrc}_${formatType}_Metadata.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

function previewSongAudio(songId) {
    openActionMenuSongId = null;
    const s = getSongsCatalog().find(item => item.id === songId);
    renderSongsPage(currentUser.role);
    if (!s) return;
    alert(`Audio Preview Player\n\nPlaying: ${s.title}\nArtist: ${s.artist}\nISRC: ${s.isrc}`);
}
