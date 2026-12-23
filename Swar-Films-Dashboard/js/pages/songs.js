// Swar Films - Songs Management (Auto Real UPC Fetch & Save from PDL COSMOS + Multi-PC Token + Built-in MD5 + All 54 Fields)
const DEFAULT_COSMOS_BEARER_TOKEN = 'eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyX2lkIjoiNjkzMTJkYTMyZDU2YjYwZWI2YWJjMzBhIiwic2NvcGUiOlsiRHVwbGljYXRlVXBsb2FkZXIiLCJMYWJlbCIsIkFueUdvTGl2ZURhdGUiLCJBbnlEdXJhdGlvbiIsIkFkdmFuY2VNZXRhZGF0YSIsIlJlcXVlc3RTdWJMYWJlbCJdLCJleHRyYSI6eyJjbGllbnRfaXAiOiIxMDMuMjEyLjEzMS44MCIsImRldmljZV90b2tlbiI6ImE3ZDVmMzY1LWM1YjktNDk5YS04NzM4LTNjOTBiMWM3YWNiMSIsImhvc3QiOiJhcGljbXMuaW5maW5pdGVzb3VsLmluIiwib3JpZ2luIjoiaHR0cHM6Ly9jb3Ntb3MucGRsaW5kaWEub3JnIiwicmVmZXJlciI6Imh0dHBzOi8vY29zbW9zLnBkbGluZGlhLm9yZy8iLCJ1c2VyX2FnZW50IjoiTW96aWxsYS81LjAgKFdpbmRvd3MgTlQgMTAuMDsgV2luNjQ7IHg2NCkgQXBwbGVXZWJLaXQvNTM3LjM2IChLSFRNTCwgbGlrZSBHZWNrbykgQ2hyb21lLzE1OS4wLjAuMCBTYWZhcmkvNTM3LjM2In0sImV4cCI6MTc5ODYwNTY4OCwiaWF0IjoxNzk3NzQxNjg4LCJpc3MiOiJUU00iLCJzdWIiOiI2OTMxMmRhMzJkNTZiNjBlYjZhYmMzMGEifQ.MOjbD_-0rree4FYmTw_QiXRI9JrJon2Jr1Nf-F2KpICW6ylXIwBob_gfMWifylt420ntoCD_WLL6GFa9--iqUoYMv3TEbqNkesepRugAuUW_U3UfOILECMTwGouYIAMssuEHAiUlPWGuNW0eIdhY0gxzxHszf3pewliv4sAsKcjbgDYT9w1mxGoEiGyuZrAsBb8tmg_a09mpn_k6jSkQTad3zzinlCSpsRwCnU7_9u3uoeCWM-sKtbmY-d0DAV_nBy-bBCDho4kvk0QM9jBVCAmsD_pRip9mWluxOgx4OjO0DTLBGbiYrSDBIuWvaiCfEo81D75as3hoEkdRC1GBfQ';

function computeFileMd5Hex(file) {
    return new Promise((resolve, reject) => {
        if (!file) return resolve('');
        const reader = new FileReader();
        reader.onload = function (e) {
            try {
                const buf = new Uint8Array(e.target.result);
                resolve(md5BytesToHex(buf));
            } catch (err) {
                reject(err);
            }
        };
        reader.onerror = () => reject(new Error('MD5 file read failed'));
        reader.readAsArrayBuffer(file);
    });
}

function md5BytesToHex(bytes) {
    const cmn = (q, a, b, x, s, t) => {
        a = (((a + q) | 0) + ((x + t) | 0)) | 0;
        return (((a << s) | (a >>> (32 - s))) + b) | 0;
    };
    const ff = (a, b, c, d, x, s, t) => cmn((b & c) | (~b & d), a, b, x, s, t);
    const gg = (a, b, c, d, x, s, t) => cmn((b & d) | (c & ~d), a, b, x, s, t);
    const hh = (a, b, c, d, x, s, t) => cmn(b ^ c ^ d, a, b, x, s, t);
    const ii = (a, b, c, d, x, s, t) => cmn(c ^ (b | ~d), a, b, x, s, t);

    const n = bytes.length;
    const state = [1732584193, -271733879, -1732584194, 271733878];
    const totalWords = (((n + 8) >>> 6) + 1) << 4;
    const words = new Uint32Array(totalWords);
    for (let i = 0; i < n; i++) {
        words[i >> 2] |= bytes[i] << ((i % 4) << 3);
    }
    words[n >> 2] |= 0x80 << ((n % 4) << 3);
    words[totalWords - 2] = (n << 3) >>> 0;
    words[totalWords - 1] = (n >>> 29) >>> 0;

    for (let i = 0; i < totalWords; i += 16) {
        let [a, b, c, d] = state;

        a = ff(a, b, c, d, words[i + 0], 7, -680876936);
        d = ff(d, a, b, c, words[i + 1], 12, -389564586);
        c = ff(c, d, a, b, words[i + 2], 17, 606105819);
        b = ff(b, c, d, a, words[i + 3], 22, -1044525330);
        a = ff(a, b, c, d, words[i + 4], 7, -176418897);
        d = ff(d, a, b, c, words[i + 5], 12, 1200080426);
        c = ff(c, d, a, b, words[i + 6], 17, -1473231341);
        b = ff(b, c, d, a, words[i + 7], 22, -45705983);
        a = ff(a, b, c, d, words[i + 8], 7, 1770035416);
        d = ff(d, a, b, c, words[i + 9], 12, -1958414417);
        c = ff(c, d, a, b, words[i + 10], 17, -42063);
        b = ff(b, c, d, a, words[i + 11], 22, -1990404162);
        a = ff(a, b, c, d, words[i + 12], 7, 1804603682);
        d = ff(d, a, b, c, words[i + 13], 12, -40341101);
        c = ff(c, d, a, b, words[i + 14], 17, -1502002290);
        b = ff(b, c, d, a, words[i + 15], 22, 1236535329);

        a = gg(a, b, c, d, words[i + 1], 5, -165796510);
        d = gg(d, a, b, c, words[i + 6], 9, -1069501632);
        c = gg(c, d, a, b, words[i + 11], 14, 643717713);
        b = gg(b, c, d, a, words[i + 0], 20, -373897302);
        a = gg(a, b, c, d, words[i + 5], 5, -701558691);
        d = gg(d, a, b, c, words[i + 10], 9, 38016083);
        c = gg(c, d, a, b, words[i + 15], 14, -660478335);
        b = gg(b, c, d, a, words[i + 4], 20, -405537848);
        a = gg(a, b, c, d, words[i + 9], 5, 568446438);
        d = gg(d, a, b, c, words[i + 14], 9, -1019803690);
        c = gg(c, d, a, b, words[i + 3], 14, -187363961);
        b = gg(b, c, d, a, words[i + 8], 20, 1163531501);
        a = gg(a, b, c, d, words[i + 13], 5, -1444681467);
        d = gg(d, a, b, c, words[i + 2], 9, -51403784);
        c = gg(c, d, a, b, words[i + 7], 14, 1735328473);
        b = gg(b, c, d, a, words[i + 12], 20, -1926607734);

        a = hh(a, b, c, d, words[i + 5], 4, -378558);
        d = hh(d, a, b, c, words[i + 8], 11, -2022574463);
        c = hh(c, d, a, b, words[i + 11], 16, 1839030562);
        b = hh(b, c, d, a, words[i + 14], 23, -35309556);
        a = hh(a, b, c, d, words[i + 1], 4, -1530992060);
        d = hh(d, a, b, c, words[i + 4], 11, 1272893353);
        c = hh(c, d, a, b, words[i + 7], 16, -155497632);
        b = hh(b, c, d, a, words[i + 10], 23, -1094730640);
        a = hh(a, b, c, d, words[i + 13], 4, 681279174);
        d = hh(d, a, b, c, words[i + 0], 11, -358537222);
        c = hh(c, d, a, b, words[i + 3], 16, -722521979);
        b = hh(b, c, d, a, words[i + 6], 23, 76029189);
        a = hh(a, b, c, d, words[i + 9], 4, -640364487);
        d = hh(d, a, b, c, words[i + 12], 11, -421815835);
        c = hh(c, d, a, b, words[i + 15], 16, 530742520);
        b = hh(b, c, d, a, words[i + 2], 23, -995338651);

        a = ii(a, b, c, d, words[i + 0], 6, -198630844);
        d = ii(d, a, b, c, words[i + 7], 10, 1126891415);
        c = ii(c, d, a, b, words[i + 14], 15, -1416354905);
        b = ii(b, c, d, a, words[i + 5], 21, -57434055);
        a = ii(a, b, c, d, words[i + 12], 6, 1700485571);
        d = ii(d, a, b, c, words[i + 3], 10, -1894986606);
        c = ii(c, d, a, b, words[i + 10], 15, -1051523);
        b = ii(b, c, d, a, words[i + 1], 21, -2054922799);
        a = ii(a, b, c, d, words[i + 8], 6, 1873313359);
        d = ii(d, a, b, c, words[i + 15], 10, -30611744);
        c = ii(c, d, a, b, words[i + 6], 15, -1560198380);
        b = ii(b, c, d, a, words[i + 13], 21, 1309151649);
        a = ii(a, b, c, d, words[i + 4], 6, -145523070);
        d = ii(d, a, b, c, words[i + 11], 10, -1120210379);
        c = ii(c, d, a, b, words[i + 2], 15, 718787259);
        b = ii(b, c, d, a, words[i + 9], 21, -343485551);

        state[0] = (state[0] + a) | 0;
        state[1] = (state[1] + b) | 0;
        state[2] = (state[2] + c) | 0;
        state[3] = (state[3] + d) | 0;
    }

    const hexChars = '0123456789abcdef';
    let out = '';
    for (let i = 0; i < 4; i++) {
        for (let j = 0; j < 4; j++) {
            const byte = (state[i] >>> (j * 8)) & 0xff;
            out += hexChars[(byte >> 4) & 0x0f] + hexChars[byte & 0x0f];
        }
    }
    return out;
}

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
    const saved = localStorage.getItem('swarFilmsPdlApiConfigV2');
    const defaultCfg = {
        endpointUrl: '/api/pdl-proxy',
        apiKey: DEFAULT_COSMOS_BEARER_TOKEN,
        cosmosEmail: 'swarfilmsofficial@gmail.com',
        cosmosPassword: '',
        partnerName: 'PDL COSMOS (cosmos.pdlindia.org)',
        autoSyncOnApprove: false
    };
    if (!saved) {
        localStorage.setItem('swarFilmsPdlApiConfigV2', JSON.stringify(defaultCfg));
        return defaultCfg;
    }
    const parsed = JSON.parse(saved);
    const oldDemoSub = 'eyJ1c2VyX2lkIjoiNjRkMDg1ZTU1NzlmYjkwMjkyMDBiN2E1Ig';
    if (!parsed.apiKey || !parsed.apiKey.trim() || parsed.apiKey.includes(oldDemoSub)) {
        parsed.apiKey = DEFAULT_COSMOS_BEARER_TOKEN;
        localStorage.setItem('swarFilmsPdlApiConfigV2', JSON.stringify(parsed));
    }
    return parsed;
}

function savePdlApiConfig(cfg) {
    localStorage.setItem('swarFilmsPdlApiConfigV2', JSON.stringify(cfg));
}

function extractCosmosSignedUploadData(resp) {
    if (!resp || typeof resp !== 'object') {
        return { batchToken: '', albumId: '', upcCode: '', albumObj: null, audioUploadUrl: '', posterUploadUrl: '' };
    }

    const rootData = resp.data && typeof resp.data === 'object' ? resp.data : resp;
    const batchToken = rootData.token || resp.token || '';
    const signedAlbums = Array.isArray(rootData.signed_albums)
        ? rootData.signed_albums
        : Array.isArray(resp.signed_albums)
            ? resp.signed_albums
            : [];

    const albumObj = signedAlbums[0] || rootData.album || (Array.isArray(rootData.albums) ? rootData.albums[0] : null) || null;
    const albumId = (albumObj && (albumObj.id || albumObj._id)) || rootData.album_id || rootData.id || rootData._id || '';
    const upcCode = (albumObj && (albumObj.upc || albumObj.nue_meta_upc || albumObj.upc_id)) || rootData.upc || rootData.nue_meta_upc || rootData.upc_id || '';

    let posterUploadUrl = '';
    let audioUploadUrl = '';

    if (albumObj) {
        if (albumObj.inlay) {
            posterUploadUrl = albumObj.inlay.signed_url || albumObj.inlay.upload_url || albumObj.inlay.url || '';
        }
        if (Array.isArray(albumObj.songs) && albumObj.songs[0] && albumObj.songs[0].media) {
            const m = albumObj.songs[0].media;
            audioUploadUrl = m.signed_url || m.upload_url || m.url || '';
        }
    }

    return { batchToken, albumId, upcCode, albumObj, audioUploadUrl, posterUploadUrl };
}

function findRealUpcDeep(obj, targetIsrc) {
    if (!obj || typeof obj !== 'object') return '';

    if (Array.isArray(obj)) {
        if (targetIsrc && targetIsrc !== '-') {
            const cleanTarget = targetIsrc.trim().toUpperCase();
            const matchedItem = obj.find(item =>
                item && typeof item === 'object' &&
                Array.isArray(item.songs) &&
                item.songs.some(s => (s.isrc || '').trim().toUpperCase() === cleanTarget)
            );
            if (matchedItem) {
                const u = matchedItem.upc || matchedItem.nue_meta_upc || matchedItem.upc_id || '';
                if (u && String(u).trim().length >= 8) return String(u).trim();
            }
        }
        for (const item of obj) {
            const found = findRealUpcDeep(item, targetIsrc);
            if (found) return found;
        }
        return '';
    }

    const directCandidates = [obj.upc, obj.nue_meta_upc, obj.upc_id];
    for (const cand of directCandidates) {
        if (cand && String(cand).trim().length >= 8 && String(cand).trim() !== '-') {
            return String(cand).trim();
        }
    }

    for (const key of Object.keys(obj)) {
        if (typeof obj[key] === 'object' && obj[key] !== null) {
            const found = findRealUpcDeep(obj[key], targetIsrc);
            if (found) return found;
        }
    }
    return '';
}

function buildCosmosV2Payload(song, audioFile, posterFile, audioMd5, posterMd5) {
    const splitArtists = (str, extra = {}) => (str || '')
        .split(',')
        .map(name => name.trim())
        .filter(Boolean)
        .map(name => ({
            id: '',
            name: name,
            apple_id: extra.apple_id || '',
            meta_id: '',
            facebook_artist_page_url: extra.fb || '',
            insta_artist_page_url: extra.ig || '',
            spotify_id: extra.spotify_id || '',
            locale: '',
            is_iprs_member: extra.is_iprs || false,
            ipi_number: extra.ipi || ''
        }));

    const fallbackReleaseDate = song.musicReleaseDate || song.goLiveDate || new Date().toISOString().slice(0, 10);
    const resolvedMovieReleaseDate = song.movieReleaseDate || fallbackReleaseDate;

    return {
        one: 'add',
        two: 'meta',
        version: '2',
        submitted_by_form: false,
        albums: [
            {
                uploaded_via: 'AdvanceMetaData',
                is_update: false,
                name: song.album || song.title,
                label: song.uploadedBy || 'Swar Films',
                c_line: song.cLine || song.uploadedBy || 'Swar Films',
                p_line: song.pLine || song.uploadedBy || 'Swar Films',
                publisher: song.publisher || song.uploadedBy || 'Swar Films',
                album_type: song.albumType || 'Single',
                album_subtype: song.albumType || 'Single',
                upc_id: song.upc && song.upc !== '-' ? song.upc : '',
                songs: [
                    {
                        isrc: song.isrc && song.isrc !== '-' ? song.isrc : '',
                        dolby_isrc: song.dolbyIsrc || '',
                        data: {
                            crbt_cut_name: song.crbtCutName || song.title,
                            song_name: song.title,
                            album_name: song.album || song.title,
                            language: song.language || 'Haryanvi',
                            album_type: song.albumType || 'Single',
                            content_type: song.contentType || 'Audio',
                            genre: song.genre || 'Folk',
                            sub_genre: song.subGenre || 'Lokgeet',
                            mood: song.mood || 'Romantic',
                            description: song.description || `${song.title} by ${song.artist}`,
                            isrc: song.isrc && song.isrc !== '-' ? song.isrc : '',
                            dolby_isrc: song.dolbyIsrc || '',
                            label: song.uploadedBy || 'Swar Films',
                            publisher: song.publisher || song.uploadedBy || 'Swar Films',
                            track_duration: song.duration || '00:03:30',
                            time_for_crbt_cut: song.crbtTime || '00:00:05',
                            original_release_date_of_movie: resolvedMovieReleaseDate,
                            original_release_date_of_music: fallbackReleaseDate,
                            go_live_date: song.goLiveDate || fallbackReleaseDate,
                            date_of_expiry: song.expiryDate || '2050-12-31',
                            c_line: song.cLine || song.uploadedBy || 'Swar Films',
                            p_line: song.pLine || song.uploadedBy || 'Swar Films',
                            film_banner: song.filmBanner || '',
                            'parental_advisory (EXPLICIT ETC)': song.parental || 'Not Explicit',
                            is_instrumental: song.instrumental || 'No',
                            upc_id: song.upc && song.upc !== '-' ? song.upc : ''
                        },
                        starcast: splitArtists(song.filmCast, { apple_id: song.apStarcast }),
                        lyricists: splitArtists(song.lyricist || 'Traditional', {
                            apple_id: song.apLyricist,
                            is_iprs: song.iprsLyricist === 'Yes',
                            ipi: song.ipiLyricist
                        }),
                        composers: splitArtists(song.composer || 'Swar Films Studio', {
                            apple_id: song.apComposer,
                            is_iprs: song.iprsComposer === 'Yes',
                            ipi: song.ipiComposer
                        }),
                        directors: splitArtists(song.filmDirector, { apple_id: song.apDirector }),
                        producers: splitArtists(song.filmProducer, { apple_id: song.apProducer }),
                        track_main_artist: splitArtists(song.artist, {
                            apple_id: song.apMain,
                            spotify_id: song.spMain,
                            fb: song.fbLink,
                            ig: song.igLink
                        }),
                        track_featured_artist: splitArtists(song.featArtist, { spotify_id: song.spFeat }),
                        track_remixer_artist: splitArtists(song.remixer, { apple_id: song.apRemixer }),
                        media: {
                            id: '',
                            size: audioFile ? audioFile.size : (song.audioFileSize || 2440320),
                            md5: audioMd5 || '',
                            filename: audioFile ? audioFile.name : (song.audioFileName || `${song.title}.wav`)
                        }
                    }
                ],
                inlay: {
                    id: '',
                    size: posterFile ? posterFile.size : (song.posterFileSize || 278050),
                    md5: posterMd5 || '',
                    filename: posterFile ? posterFile.name : (song.posterFileName || `${song.title}.jpg`)
                },
                album_main_artist: splitArtists(song.albumArtist || song.artist),
                album_featured_artist: [],
                album_remixer_artist: [],
                film_director: splitArtists(song.filmDirector, { apple_id: song.apDirector }),
                film_producer: splitArtists(song.filmProducer, { apple_id: song.apProducer }),
                film_starcast: splitArtists(song.filmCast, { apple_id: song.apStarcast })
            }
        ]
    };
}

function getSongsCatalog() {
    const saved = localStorage.getItem('swarFilmsSongsCatalogV3');
    return saved ? JSON.parse(saved) : [];
}

function saveSongsCatalog(list) {
    localStorage.setItem('swarFilmsSongsCatalogV3', JSON.stringify(list));
}

let songsSearchQuery = '';
let songsStatusFilter = 'ALL'; // 'ALL' | 'Approved' | 'Pending Approval' | 'Takedown'
let songsEntriesLimit = 25;
let songsCurrentPage = 1;
let selectedSongIds = [];
let openActionMenuSongId = null;
let takedownModalSongId = null;
let viewDetailsModalSongId = null;
let editedDetailPosterDataUrl = '';
let showPdlApiModal = false;
let pdlMediaAttachSongId = null;
let dspLinksModalSongId = null;
let currentSongsViewMode = 'all';

function hideTopAddSongHeaderButton() {
    const headerSlot = document.getElementById('headerRightSlot');
    if (!headerSlot) return;
    headerSlot.querySelectorAll('button').forEach(btn => {
        if ((btn.textContent || '').toLowerCase().includes('add song')) {
            btn.style.display = 'none';
        }
    });
}

function renderSongsPage(currentRole, viewMode) {
    if (viewMode) {
        currentSongsViewMode = viewMode;
    }

    setTimeout(hideTopAddSongHeaderButton, 0);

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
        if (songsStatusFilter !== 'ALL' && (s.status || '') !== songsStatusFilter) {
            return false;
        }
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
    const dspTargetSong = dspLinksModalSongId ? allSongs.find(s => s.id === dspLinksModalSongId) : null;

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

        <!-- MAIN SONGS TABLE CARD -->
        <div class="bg-white rounded-xl shadow-sm border border-gray-100 p-5" onclick="closeSongDropdownOnOutsideClick(event)">
            <div class="flex flex-wrap items-end justify-between gap-4 mb-5">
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
                            <span>PDL COSMOS API (Connected)</span>
                        </button>

                        <button onclick="exportAll54ColumnsPdlCsv()"
                            class="bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200 px-3.5 py-2 rounded-md text-xs font-semibold flex items-center gap-1.5 transition">
                            <i class="fa-solid fa-file-csv"></i>
                            <span>Export PDL 54-Col Sheet</span>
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

                <!-- STATUS FILTER (Approved / Pending / Takedown) + SEARCH BOX -->
                <div class="flex flex-wrap items-end gap-3 text-xs">
                    <div class="flex flex-col">
                        <label class="text-gray-600 font-medium mb-1">Status Filter:</label>
                        <select onchange="filterSongsByStatus(this.value)"
                            class="border border-gray-300 rounded-md px-3 py-1.5 bg-white font-semibold text-gray-700 focus:outline-none focus:border-emerald-500">
                            <option value="ALL" ${songsStatusFilter === 'ALL' ? 'selected' : ''}>All Status</option>
                            <option value="Approved" ${songsStatusFilter === 'Approved' ? 'selected' : ''}>Approved</option>
                            <option value="Pending Approval" ${songsStatusFilter === 'Pending Approval' ? 'selected' : ''}>Pending</option>
                            <option value="Takedown" ${songsStatusFilter === 'Takedown' ? 'selected' : ''}>Takedown</option>
                        </select>
                    </div>

                    <div class="flex flex-col">
                        <label class="text-gray-600 font-medium mb-1">Search:</label>
                        <input type="text" value="${songsSearchQuery}" oninput="searchSongsCatalog(this.value)"
                            placeholder="Title, ISRC, Artist..."
                            class="border border-gray-300 rounded-md px-3 py-1.5 w-56 focus:outline-none focus:border-emerald-500">
                    </div>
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
                                <td colspan="9" class="py-10 text-center text-gray-400">
                                    ${songsStatusFilter !== 'ALL'
                                        ? `"${songsStatusFilter}" status mein abhi koi song nahi hai.`
                                        : 'Is section mein abhi koi song nahi hai.'}
                                </td>
                            </tr>
                        ` : paginatedSongs.map(song => {
                            const hasAnyDspLink = song.dspLinks && Object.values(song.dspLinks).some(v => v && v.startsWith('http'));
                            return `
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

                                    <td class="py-4 px-3 text-gray-700 font-mono font-semibold text-[12px]">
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
                                                <span title="Sent at ${song.pdlSentAt}"
                                                    class="px-2 py-0.5 rounded text-[10px] font-bold bg-blue-50 text-blue-700 border border-blue-200 inline-flex items-center gap-1">
                                                    <i class="fa-solid fa-paper-plane text-[9px]"></i> Sent to PDL
                                                </span>
                                            ` : ''}

                                            ${hasAnyDspLink ? `
                                                <button onclick="openDspLinksModal('${song.id}')"
                                                    class="px-2 py-0.5 rounded text-[10px] font-bold bg-purple-50 text-purple-700 border border-purple-200 inline-flex items-center gap-1 hover:bg-purple-100">
                                                    <i class="fa-solid fa-link text-[9px]"></i> Smart Link Live
                                                </button>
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
                                                class="absolute right-6 top-12 w-56 bg-white rounded-lg shadow-xl border border-gray-200 py-1.5 z-30 text-[12px] font-medium text-gray-700">
                                                <button onclick="openSongDetailsModal('${song.id}')"
                                                    class="w-full px-3.5 py-2 text-left hover:bg-gray-50 flex items-center gap-2.5">
                                                    <i class="fa-regular fa-eye w-4 text-gray-500"></i>
                                                    <span>View Details (All 54)</span>
                                                </button>

                                                <button onclick="openDspLinksModal('${song.id}')"
                                                    class="w-full px-3.5 py-2 text-left hover:bg-purple-50 text-purple-700 font-semibold flex items-center gap-2.5">
                                                    <i class="fa-solid fa-link w-4"></i>
                                                    <span>DSP &amp; Smart Links</span>
                                                </button>

                                                <button onclick="exportAll54ColumnsPdlCsv('${song.id}')"
                                                    class="w-full px-3.5 py-2 text-left hover:bg-emerald-50 text-emerald-700 font-semibold flex items-center gap-2.5">
                                                    <i class="fa-regular fa-file-excel w-4"></i>
                                                    <span>Export PDL 54-Col CSV</span>
                                                </button>

                                                ${canSendToPdl ? `
                                                    <button onclick="initiateSendToPdl('${song.id}')"
                                                        class="w-full px-3.5 py-2 text-left hover:bg-blue-50 text-[#2563eb] font-semibold flex items-center gap-2.5">
                                                        <i class="fa-solid fa-paper-plane w-4"></i>
                                                        <span>${song.pdlStatus === 'Sent' ? 'Resend / Sync UPC' : 'Send to PDL'}</span>
                                                    </button>
                                                ` : ''}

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
                            `;
                        }).join('')}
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

        ${dspTargetSong ? renderDspLinksModalHTML(dspTargetSong) : ''}

        ${pdlAttachTargetSong ? `
            <div class="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
                <div class="bg-white rounded-xl shadow-2xl max-w-md w-full overflow-hidden border border-gray-200">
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
                            <div class="text-[11px] mt-0.5">ISRC: <strong class="font-mono">${pdlAttachTargetSong.isrc}</strong> &bull; UPC: <strong class="font-mono">${pdlAttachTargetSong.upc}</strong></div>
                        </div>
                        <div>
                            <label class="block font-bold text-gray-700 mb-1">1. Select Audio File (.WAV / .MP3) *</label>
                            <input type="file" id="pdlPush_audio" accept=".wav,.mp3,audio/*" required class="w-full text-xs border border-gray-300 rounded-lg p-2">
                        </div>
                        <div>
                            <label class="block font-bold text-gray-700 mb-1">2. Select 3000×3000 Poster (.JPG / .PNG) *</label>
                            <input type="file" id="pdlPush_poster" accept="image/*" required class="w-full text-xs border border-gray-300 rounded-lg p-2">
                        </div>
                        <div class="pt-2 flex justify-end gap-2">
                            <button type="button" onclick="closePdlMediaAttachModal()" class="px-4 py-2 rounded-lg bg-gray-100 text-gray-700 font-semibold">Cancel</button>
                            <button type="submit" id="pdlPush_submitBtn" class="px-5 py-2 rounded-lg bg-[#2563eb] hover:bg-[#1d4ed8] text-white font-semibold">Push to PDL Now</button>
                        </div>
                    </form>
                </div>
            </div>
        ` : ''}

        ${showPdlApiModal ? `
            <div class="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
                <div class="bg-white rounded-xl shadow-2xl max-w-lg w-full overflow-hidden border border-gray-200">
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
                        <div class="bg-indigo-50 border border-indigo-200 rounded-lg p-3 space-y-2">
                            <div class="font-bold text-indigo-900">1-Click Auto-Generate Fresh Token (COSMOS Login)</div>
                            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
                                <input type="email" id="pdlCfg_email" value="${pdlConfig.cosmosEmail || 'swarfilmsofficial@gmail.com'}" placeholder="COSMOS Email" class="px-3 py-2 border border-indigo-200 rounded-md bg-white">
                                <input type="password" id="pdlCfg_pass" value="${pdlConfig.cosmosPassword || ''}" placeholder="COSMOS Password" class="px-3 py-2 border border-indigo-200 rounded-md bg-white">
                            </div>
                            <button type="button" id="pdlCfg_loginBtn" onclick="fetchFreshCosmosTokenFromLogin()" class="px-3.5 py-1.5 rounded-md bg-indigo-600 hover:bg-indigo-700 text-white font-semibold">
                                Get Fresh Bearer Token
                            </button>
                        </div>

                        <div>
                            <label class="block font-bold text-gray-700 mb-1">Partner Dashboard Name</label>
                            <input type="text" id="pdlCfg_name" value="${pdlConfig.partnerName || 'PDL COSMOS (cosmos.pdlindia.org)'}" required class="w-full px-3.5 py-2.5 border border-gray-300 rounded-lg">
                        </div>
                        <div>
                            <label class="block font-bold text-gray-700 mb-1">Proxy Endpoint URL</label>
                            <input type="text" id="pdlCfg_url" value="${pdlConfig.endpointUrl || '/api/pdl-proxy'}" required class="w-full px-3.5 py-2.5 border border-gray-300 rounded-lg font-mono">
                        </div>
                        <div>
                            <label class="block font-bold text-gray-700 mb-1">COSMOS Bearer Token (JWT)</label>
                            <textarea id="pdlCfg_key" rows="4" required class="w-full px-3.5 py-2.5 border border-gray-300 rounded-lg font-mono text-[11px]">${pdlConfig.apiKey || DEFAULT_COSMOS_BEARER_TOKEN}</textarea>
                        </div>
                        <div class="pt-2 flex justify-end gap-2">
                            <button type="button" onclick="closePdlApiSettingsModal()" class="px-4 py-2 rounded-lg bg-gray-100 text-gray-700 font-semibold">Cancel</button>
                            <button type="submit" class="px-5 py-2 rounded-lg bg-[#2563eb] text-white font-semibold">Save Settings</button>
                        </div>
                    </form>
                </div>
            </div>
        ` : ''}

        ${takedownTargetSong ? `
            <div class="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
                <div class="bg-white rounded-xl shadow-2xl max-w-md w-full overflow-hidden border border-gray-200">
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
                            <div class="text-[11px] mt-0.5">ISRC: <span class="font-mono font-bold">${takedownTargetSong.isrc}</span></div>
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
                            <textarea id="td_reasonInput" rows="3" required placeholder="Kyon takedown kar rahe ho uska poora kaaran yahan likhein..." class="w-full px-3 py-2 border border-gray-300 rounded-lg"></textarea>
                        </div>

                        <div class="pt-2 flex justify-end gap-2">
                            <button type="button" onclick="closeTakedownReasonModal()" class="px-4 py-2 rounded-lg bg-gray-100 text-gray-700 font-semibold">Cancel</button>
                            <button type="submit" class="px-4 py-2 rounded-lg bg-[#dc3545] text-white font-semibold">Confirm Takedown</button>
                        </div>
                    </form>
                </div>
            </div>
        ` : ''}

        ${detailsTargetSong ? renderFull54FieldSongDetailsModalHTML(detailsTargetSong, currentRole === 'super_admin') : ''}
    `;

    document.getElementById('mainContent').innerHTML = html;
}

async function fetchFreshCosmosTokenFromLogin() {
    const email = document.getElementById('pdlCfg_email').value.trim();
    const password = document.getElementById('pdlCfg_pass').value.trim();
    const proxyEndpoint = document.getElementById('pdlCfg_url').value.trim() || '/api/pdl-proxy';
    const btn = document.getElementById('pdlCfg_loginBtn');

    if (!email || !password) {
        alert('Kripya apna COSMOS Email aur Password daalein.');
        return;
    }

    btn.disabled = true;
    btn.innerText = 'Signing in...';

    try {
        const res = await fetch(proxyEndpoint, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                endpoint: '/v2.0/user/system/signin',
                method: 'POST',
                payload: { email, password }
            })
        });
        const data = await res.json();
        const freshToken = (data && data.data && (data.data.token || data.data.access_token)) || data.token || data.access_token || '';
        if (!res.ok || !freshToken) {
            throw new Error((data && data.data && data.data.msg) || data.message || JSON.stringify(data));
        }
        document.getElementById('pdlCfg_key').value = freshToken;
        alert('✓ Fresh COSMOS Bearer Token mil gaya hai! Ab "Save Settings" par click karein.');
    } catch (err) {
        alert(`Sign-in Failed: ${err.message}`);
    } finally {
        btn.disabled = false;
        btn.innerText = 'Get Fresh Bearer Token';
    }
}

function filterSongsByStatus(val) {
    songsStatusFilter = val;
    songsCurrentPage = 1;
    renderSongsPage(currentUser.role);
}

// 1-Click Export All 54 Columns in Exact PDL COSMOS Ingestion Format
function exportAll54ColumnsPdlCsv(singleSongId) {
    openActionMenuSongId = null;
    const all = getSongsCatalog();
    const songsToExport = singleSongId
        ? all.filter(s => s.id === singleSongId)
        : (selectedSongIds.length > 0 ? all.filter(s => selectedSongIds.includes(s.id)) : all);

    if (songsToExport.length === 0) {
        alert('Export karne ke liye koi song nahi mila.');
        return;
    }

    const headers = [
        'CRBT Cut Name', 'Song Name', 'Film/Album Name', 'Language', 'Album Type', 'Content Type',
        'Genre', 'Sub-Genre', 'Mood', 'Description', 'UPC ID', 'ISRC ID', 'Label',
        'IPRS Member (Label)', 'IPI Number (Label)', 'Publisher', 'Album Main Artist',
        'Track Main Artist', 'Track Featured Artist', 'Track Remixer Artist', 'Composer',
        'IPRS Member (Composer)', 'IPI Number (Composer)', 'Lyricist', 'IPI Number (Lyricist)',
        'IPRS Member (Lyricist)', 'Dolby ISRC', 'Track No.', 'Track Duration', 'Time for CRBT Cut',
        'Original Release Date of Movie', 'Original Release Date of Music', 'Go Live Date',
        'Release Time', 'Date of Expiry', 'C-Line', 'P-Line', 'Film Banner', 'Film Director',
        'Film Producer', 'Film Starcast', 'Parental Advisory (EXPLICIT ETC)', 'Is Instrumental',
        'Spotify Artist ID (Main)', 'Spotify Artist ID (Featured)', 'Apple Artist ID (Main)',
        'Apple Artist ID (Remixer)', 'Apple Artist ID (Composer)', 'Apple Artist ID (Lyricist)',
        'Apple Artist ID (Film Producer)', 'Apple Artist ID (Film Director)',
        'Apple Artist ID (Film Starcast)', 'Facebook Artist Page URL', 'Instagram Artist Page URL'
    ];

    const esc = v => `"${String(v ?? '').replace(/"/g, '""')}"`;

    const rows = songsToExport.map(s => [
        s.crbtCutName || s.title,
        s.title,
        s.album || s.title,
        s.language || 'haryanvi',
        s.albumType || 'Single',
        s.contentType || 'Audio',
        s.genre || 'Folk',
        s.subGenre || 'Lokgeet',
        s.mood || 'Romantic',
        s.description || '',
        s.upc === '-' ? '' : (s.upc || ''),
        s.isrc === '-' ? '' : (s.isrc || ''),
        s.uploadedBy || 'Swar Films Originals',
        s.iprsLabel || 'No',
        s.ipiLabel || '',
        s.publisher || s.uploadedBy || 'Swar Films Originals',
        s.albumArtist || s.artist || '',
        s.artist || '',
        s.featArtist || '',
        s.remixer || '',
        s.composer || '',
        s.iprsComposer || 'No',
        s.ipiComposer || '',
        s.lyricist || '',
        s.ipiLyricist || '',
        s.iprsLyricist || 'No',
        s.dolbyIsrc || '',
        s.trackNo || '1',
        s.duration || '00:03:30',
        s.crbtTime || '00:00:05',
        s.movieReleaseDate || s.musicReleaseDate || '',
        s.musicReleaseDate || '',
        s.goLiveDate || '',
        s.releaseTime || '',
        s.expiryDate || '2050-12-31',
        s.cLine || s.uploadedBy || '',
        s.pLine || s.uploadedBy || '',
        s.filmBanner || '',
        s.filmDirector || '',
        s.filmProducer || '',
        s.filmCast || '',
        s.parental || 'Not Explicit',
        s.instrumental || 'No',
        s.spMain || '',
        s.spFeat || '',
        s.apMain || '',
        s.apRemixer || '',
        s.apComposer || '',
        s.apLyricist || '',
        s.apProducer || '',
        s.apDirector || '',
        s.apStarcast || '',
        s.fbLink || '',
        s.igLink || ''
    ].map(esc).join(','));

    const csvContent = [headers.map(esc).join(','), ...rows].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = singleSongId
        ? `${songsToExport[0].title.replace(/\s+/g, '_')}_PDL_54_Metadata.csv`
        : `PDL_COSMOS_54_Metadata_${songsToExport.length}_Songs.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

function buildShareableSmartLinkUrl(song) {
    const baseDir = window.location.href.substring(0, window.location.href.lastIndexOf('/'));
    const links = song.dspLinks || {};
    const params = new URLSearchParams();
    params.set('id', song.id);
    if (song.isrc && song.isrc !== '-') params.set('isrc', song.isrc);
    params.set('t', song.title);
    params.set('a', song.artist);
    params.set('l', song.uploadedBy || 'Swar Films');
    if (links.spotify) params.set('sp', links.spotify);
    if (links.jiosaavn) params.set('js', links.jiosaavn);
    if (links.gaana) params.set('gn', links.gaana);
    if (links.apple) params.set('ap', links.apple);
    if (links.youtube) params.set('yt', links.youtube);
    if (links.amazon) params.set('am', links.amazon);
    return `${baseDir}/smartlink.html?${params.toString()}`;
}

function renderDspLinksModalHTML(song) {
    const links = song.dspLinks || { spotify: '', jiosaavn: '', gaana: '', apple: '', youtube: '', amazon: '' };
    const smartLink = buildShareableSmartLinkUrl(song);
    const searchQ = encodeURIComponent(`${song.title} ${song.artist}`);

    return `
        <div class="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
            <div class="bg-white rounded-xl shadow-2xl max-w-2xl w-full max-h-[92vh] flex flex-col overflow-hidden border border-gray-200">
                <div class="px-6 py-4 text-white flex items-center justify-between" style="background: linear-gradient(90deg, #6f42c1 0%, #4e73df 100%);">
                    <div class="font-bold text-base flex items-center gap-2">
                        <i class="fa-solid fa-link"></i>
                        <span>DSP Live Links &amp; Smart Fanlink</span>
                    </div>
                    <button onclick="closeDspLinksModal()" class="text-white/85 hover:text-white text-xl">
                        <i class="fa-solid fa-xmark"></i>
                    </button>
                </div>

                <form onsubmit="saveSongDspLinks(event, '${song.id}')" class="p-6 overflow-y-auto space-y-4 text-xs">
                    <div class="bg-purple-50 border border-purple-200 rounded-xl p-4 flex flex-wrap items-center justify-between gap-3">
                        <div>
                            <div class="font-bold text-sm text-gray-800">${song.title}</div>
                            <div class="text-[11px] text-gray-600 mt-0.5">Artist: <strong>${song.artist}</strong> &bull; ISRC: <strong class="font-mono text-[#d63384]">${song.isrc}</strong></div>
                        </div>

                        <button type="button" id="odesliFetchBtn" onclick="fetchDspLinksFromOdesli('${song.id}')"
                            class="px-4 py-2 rounded-lg bg-[#6f42c1] hover:bg-[#5a32a3] text-white font-semibold flex items-center gap-1.5 shadow-xs transition">
                            <i class="fa-solid fa-wand-magic-sparkles"></i>
                            <span>Auto-Fetch All Links</span>
                        </button>
                    </div>

                    <div id="odesliStatusMsg" class="hidden p-3 rounded-lg text-[11px] font-medium"></div>

                    <div class="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                        <div>
                            <div class="flex items-center justify-between mb-1">
                                <label class="font-bold text-gray-700"><i class="fa-brands fa-spotify text-[#1DB954] mr-1"></i> Spotify URL</label>
                                <a href="https://open.spotify.com/search/${searchQ}" target="_blank" class="text-[10px] text-blue-600 underline font-semibold">Search &nearr;</a>
                            </div>
                            <input type="url" id="dsp_spotify" value="${links.spotify || ''}" placeholder="https://open.spotify.com/track/..."
                                class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-purple-500">
                        </div>

                        <div>
                            <div class="flex items-center justify-between mb-1">
                                <label class="font-bold text-gray-700"><i class="fa-brands fa-apple text-gray-800 mr-1"></i> Apple Music URL</label>
                                <a href="https://music.apple.com/in/search?term=${searchQ}" target="_blank" class="text-[10px] text-blue-600 underline font-semibold">Search &nearr;</a>
                            </div>
                            <input type="url" id="dsp_apple" value="${links.apple || ''}" placeholder="https://music.apple.com/..."
                                class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-purple-500">
                        </div>

                        <div>
                            <div class="flex items-center justify-between mb-1">
                                <label class="font-bold text-gray-700"><i class="fa-brands fa-youtube text-red-600 mr-1"></i> YouTube Music / Video URL</label>
                                <a href="https://music.youtube.com/search?q=${searchQ}" target="_blank" class="text-[10px] text-blue-600 underline font-semibold">Search &nearr;</a>
                            </div>
                            <input type="url" id="dsp_youtube" value="${links.youtube || ''}" placeholder="Paste YouTube URL & click Auto-Fetch..."
                                class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-purple-500">
                        </div>

                        <div>
                            <div class="flex items-center justify-between mb-1">
                                <label class="font-bold text-gray-700"><i class="fa-brands fa-amazon text-sky-600 mr-1"></i> Amazon Music URL</label>
                                <a href="https://music.amazon.in/search/${searchQ}" target="_blank" class="text-[10px] text-blue-600 underline font-semibold">Search &nearr;</a>
                            </div>
                            <input type="url" id="dsp_amazon" value="${links.amazon || ''}" placeholder="https://music.amazon.in/..."
                                class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-purple-500">
                        </div>

                        <div>
                            <div class="flex items-center justify-between mb-1">
                                <label class="font-bold text-gray-700"><i class="fa-solid fa-music text-teal-600 mr-1"></i> JioSaavn URL</label>
                                <a href="https://www.jiosaavn.com/search/song/${searchQ}" target="_blank" class="text-[10px] text-blue-600 underline font-semibold">Find on JioSaavn &nearr;</a>
                            </div>
                            <input type="url" id="dsp_jiosaavn" value="${links.jiosaavn || ''}" placeholder="https://www.jiosaavn.com/song/..."
                                class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-purple-500">
                        </div>

                        <div>
                            <div class="flex items-center justify-between mb-1">
                                <label class="font-bold text-gray-700"><i class="fa-solid fa-headphones text-red-500 mr-1"></i> Gaana URL</label>
                                <a href="https://gaana.com/search/${searchQ}" target="_blank" class="text-[10px] text-blue-600 underline font-semibold">Find on Gaana &nearr;</a>
                            </div>
                            <input type="url" id="dsp_gaana" value="${links.gaana || ''}" placeholder="https://gaana.com/song/..."
                                class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-purple-500">
                        </div>
                    </div>

                    <div class="bg-slate-900 text-white rounded-xl p-4 space-y-2">
                        <div class="flex items-center justify-between">
                            <span class="text-[11px] font-bold uppercase tracking-wider text-amber-400">Shareable Smart Fanlink (Instagram Bio / WhatsApp)</span>
                            <a href="${smartLink}" target="_blank" class="text-[11px] text-cyan-300 underline font-semibold">Preview Fanlink Page &nearr;</a>
                        </div>
                        <div class="flex gap-2">
                            <input type="text" id="smartLinkCopyInput" readonly value="${smartLink}"
                                class="w-full px-3 py-2 rounded-lg bg-white/10 border border-white/15 text-[11px] font-mono text-slate-200">
                            <button type="button" onclick="copySmartLinkFromModal()"
                                class="px-4 py-2 rounded-lg bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold whitespace-nowrap">
                                Copy Link
                            </button>
                        </div>
                    </div>

                    <div class="pt-2 flex justify-end gap-2">
                        <button type="button" onclick="closeDspLinksModal()" class="px-4 py-2 rounded-lg bg-gray-100 text-gray-700 font-semibold">Close</button>
                        <button type="submit" class="px-5 py-2 rounded-lg bg-[#198754] hover:bg-[#157347] text-white font-semibold flex items-center gap-1.5">
                            <i class="fa-solid fa-check"></i>
                            <span>Save DSP Links</span>
                        </button>
                    </div>
                </form>
            </div>
        </div>
    `;
}

function openDspLinksModal(songId) {
    openActionMenuSongId = null;
    dspLinksModalSongId = songId;
    renderSongsPage(currentUser.role);
}

function closeDspLinksModal() {
    dspLinksModalSongId = null;
    renderSongsPage(currentUser.role);
}

async function fetchDspLinksFromOdesli(songId) {
    const song = getSongsCatalog().find(s => s.id === songId);
    if (!song) return;

    const btn = document.getElementById('odesliFetchBtn');
    const statusBox = document.getElementById('odesliStatusMsg');

    const seedUrl =
        document.getElementById('dsp_youtube').value.trim() ||
        document.getElementById('dsp_spotify').value.trim() ||
        document.getElementById('dsp_apple').value.trim() ||
        document.getElementById('dsp_amazon').value.trim();

    btn.disabled = true;
    btn.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> <span>Fetching DSP Links...</span>`;

    try {
        const res = await fetch('/api/pdl-proxy', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                action: 'odesli_lookup',
                isrc: song.isrc,
                title: song.title,
                artist: song.artist,
                songUrl: seedUrl
            })
        });

        const data = await res.json();
        const links = (data && data.linksByPlatform) || {};

        let foundCount = 0;
        if (links.spotify && links.spotify.url && !document.getElementById('dsp_spotify').value.trim()) {
            document.getElementById('dsp_spotify').value = links.spotify.url;
            foundCount++;
        }
        if (links.appleMusic && links.appleMusic.url && !document.getElementById('dsp_apple').value.trim()) {
            document.getElementById('dsp_apple').value = links.appleMusic.url;
            foundCount++;
        }
        if (links.youtubeMusic && links.youtubeMusic.url && !document.getElementById('dsp_youtube').value.trim()) {
            document.getElementById('dsp_youtube').value = links.youtubeMusic.url;
            foundCount++;
        } else if (links.youtube && links.youtube.url && !document.getElementById('dsp_youtube').value.trim()) {
            document.getElementById('dsp_youtube').value = links.youtube.url;
            foundCount++;
        }
        if (links.amazonMusic && links.amazonMusic.url && !document.getElementById('dsp_amazon').value.trim()) {
            document.getElementById('dsp_amazon').value = links.amazonMusic.url;
            foundCount++;
        }

        if (foundCount === 0) {
            statusBox.className = 'p-3 rounded-lg text-[11px] font-semibold bg-amber-50 text-amber-800 border border-amber-200 block';
            statusBox.innerText = 'Is ISRC ke liye abhi global links auto-match nahi hue. Apne gaane ka YouTube ya Spotify link paste karke dobara Auto-Fetch dabayein!';
        } else {
            statusBox.className = 'p-3 rounded-lg text-[11px] font-semibold bg-emerald-50 text-emerald-800 border border-emerald-200 block';
            statusBox.innerText = `✓ ${foundCount} DSP links automatic bhar gaye hain! Ab "Save DSP Links" par click karein.`;
        }
    } catch (err) {
        statusBox.className = 'p-3 rounded-lg text-[11px] font-semibold bg-amber-50 text-amber-800 border border-amber-200 block';
        statusBox.innerText = `Tip: Apna YouTube link paste karke dobara Auto-Fetch dabayein (${err.message})`;
    } finally {
        btn.disabled = false;
        btn.innerHTML = `<i class="fa-solid fa-wand-magic-sparkles"></i> <span>Auto-Fetch All Links</span>`;
    }
}

function saveSongDspLinks(e, songId) {
    e.preventDefault();
    const list = getSongsCatalog();
    const song = list.find(s => s.id === songId);
    if (!song) return;

    song.dspLinks = {
        spotify: document.getElementById('dsp_spotify').value.trim(),
        apple: document.getElementById('dsp_apple').value.trim(),
        youtube: document.getElementById('dsp_youtube').value.trim(),
        amazon: document.getElementById('dsp_amazon').value.trim(),
        jiosaavn: document.getElementById('dsp_jiosaavn').value.trim(),
        gaana: document.getElementById('dsp_gaana').value.trim()
    };

    saveSongsCatalog(list);
    dspLinksModalSongId = null;
    renderSongsPage(currentUser.role);
    alert(`✓ "${song.title}" ke DSP Links aur Smart Fanlink save ho gaye hain!`);
}

function copySmartLinkFromModal() {
    const inp = document.getElementById('smartLinkCopyInput');
    if (!inp) return;
    navigator.clipboard.writeText(inp.value);
    alert('✓ Smart Fanlink copy ho gaya! Ab aap ise Instagram Bio ya WhatsApp par share kar sakte hain.');
}

function onEditModalPosterFileChange(input) {
    if (input.files && input.files[0]) {
        const reader = new FileReader();
        reader.onload = function (ev) {
            editedDetailPosterDataUrl = ev.target.result;
            const img = document.getElementById('det54_posterPreview');
            if (img) img.src = editedDetailPosterDataUrl;
        };
        reader.readAsDataURL(input.files[0]);
    }
}

// COMPLETE ALL 54 UPLOAD COLUMNS MODAL (Editable by Super Admin, Read-Only for Others)
function renderFull54FieldSongDetailsModalHTML(song, isSuperAdmin) {
    const opts = typeof getUploadDropdownOptions === 'function' ? getUploadDropdownOptions() : {
        languages: ['haryanvi', 'hindi', 'punjabi', 'bhojpuri', 'rajasthani', 'english', 'instrumental', 'sanskrit'],
        albumTypes: ['Single', 'EP', 'Album', 'Compilation', 'Soundtrack', 'Live', 'Remix'],
        contentTypes: ['Audio', 'Video', 'Ringtone', 'CRBT'],
        genres: ['Folk', 'Pop', 'Hindu Devotional', 'Hip-Hop/Rap', 'Film', 'Ghazal'],
        genreMap: {
            'Folk': ['Lokgeet', 'Hori', 'Rasiya', 'Bhangra', 'Ghoomar', 'Dhamal', 'Bhajan'],
            'Pop': ['Haryanvi Pop', 'Punjabi Pop', 'Hindi Pop', 'Desi Pop', 'Indian Pop', 'Sad Songs', 'Love Songs'],
            'Hindu Devotional': ['Bhajan', 'Aarti', 'Chalisa', 'Kirtan', 'Mantra', 'Geet'],
            'Hip-Hop/Rap': ['Hip-Hop', 'Rap', 'Desi Hip-Hop', 'Underground Rap'],
            'Film': ['Romantic', 'Sad Songs', 'Dance', 'Item Song', 'Devotional', 'BGM'],
            'Ghazal': ['Ghazal']
        },
        moods: ['Romantic', 'Happy', 'Sad', 'Dance', 'Bhangra', 'Partiotic', 'Nostalgic', 'Inspirational', 'Spiritual', 'Peppy', 'Calm'],
        parental: ['Not Explicit', 'Explicit', 'Cleaned']
    };

    const currentGenre = song.genre || 'Folk';
    const subGenreList = opts.genreMap[currentGenre] || ['Lokgeet'];
    const disAttr = isSuperAdmin ? '' : 'disabled';
    const inputCls = isSuperAdmin
        ? 'w-full px-3 py-2 border border-gray-300 rounded-md bg-white text-gray-800 focus:outline-none focus:border-indigo-500'
        : 'w-full px-3 py-2 border border-gray-200 rounded-md bg-gray-100 text-gray-700 cursor-not-allowed';

    const secHeader = `style="background: linear-gradient(90deg, #4e73df 0%, #6f42c1 100%);"`;

    return `
        <div class="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-3 sm:p-5">
            <div class="bg-[#f4f6f9] rounded-xl shadow-2xl max-w-6xl w-full max-h-[94vh] flex flex-col overflow-hidden border border-gray-300">
                <!-- Header -->
                <div class="px-6 py-4 bg-white border-b border-gray-200 flex flex-wrap items-center justify-between gap-3">
                    <div class="flex items-center gap-3">
                        <img id="det54_posterPreview" src="${editedDetailPosterDataUrl || song.coverUrl}" class="w-12 h-12 rounded-lg object-cover border">
                        <div>
                            <div class="flex items-center gap-2">
                                <h3 class="text-base sm:text-lg font-bold text-gray-800">${song.title}</h3>
                                ${isSuperAdmin
                                    ? '<span class="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-indigo-100 text-indigo-700"><i class="fa-solid fa-pen-to-square mr-1"></i>Super Admin Edit Mode (All 54 Fields)</span>'
                                    : '<span class="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-gray-200 text-gray-700"><i class="fa-solid fa-lock mr-1"></i>Read-Only View</span>'}
                            </div>
                            <p class="text-[11px] text-gray-500">Complete 54 Upload Metadata Columns &bull; Uploaded by <strong>${song.uploadedBy}</strong></p>
                        </div>
                    </div>

                    <button type="button" onclick="closeSongDetailsModal()" class="text-gray-400 hover:text-gray-700 text-xl">
                        <i class="fa-solid fa-xmark"></i>
                    </button>
                </div>

                <!-- Scrollable 54-Field Form -->
                <form id="det54_editForm" onsubmit="saveEdited54FieldSongDetails(event, '${song.id}')" class="p-5 overflow-y-auto space-y-5 text-xs">

                    <!-- SECTION 1: BASIC INFORMATION (1 - 10) -->
                    <div class="bg-white rounded-xl shadow-xs border border-gray-200 overflow-hidden">
                        <div ${secHeader} class="px-4 py-2.5 text-white font-bold">Section 1: Basic Information (Columns 1 &ndash; 10)</div>
                        <div class="p-4 space-y-4">
                            <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
                                <div>
                                    <label class="block font-semibold text-gray-700 mb-1">1. CRBT Cut Name</label>
                                    <input type="text" id="det54_crbt" ${disAttr} value="${song.crbtCutName || song.title}" class="${inputCls}">
                                </div>
                                <div>
                                    <label class="block font-semibold text-gray-700 mb-1">2. Song Name *</label>
                                    <input type="text" id="det54_title" ${disAttr} required value="${song.title}" class="${inputCls}">
                                </div>
                                <div>
                                    <label class="block font-semibold text-gray-700 mb-1">3. Film/Album Name *</label>
                                    <input type="text" id="det54_album" ${disAttr} required value="${song.album || song.title}" class="${inputCls}">
                                </div>
                            </div>

                            <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
                                <div>
                                    <label class="block font-semibold text-gray-700 mb-1">4. Language</label>
                                    <select id="det54_language" ${disAttr} class="${inputCls}">
                                        ${opts.languages.map(l => `<option value="${l}" ${(song.language || '').toLowerCase() === l.toLowerCase() ? 'selected' : ''}>${l}</option>`).join('')}
                                    </select>
                                </div>
                                <div>
                                    <label class="block font-semibold text-gray-700 mb-1">5. Album Type</label>
                                    <select id="det54_albumType" ${disAttr} class="${inputCls}">
                                        ${opts.albumTypes.map(t => `<option value="${t}" ${(song.albumType || 'Single').toLowerCase() === t.toLowerCase() ? 'selected' : ''}>${t}</option>`).join('')}
                                    </select>
                                </div>
                                <div>
                                    <label class="block font-semibold text-gray-700 mb-1">6. Content Type</label>
                                    <select id="det54_contentType" ${disAttr} class="${inputCls}">
                                        ${opts.contentTypes.map(c => `<option value="${c}" ${(song.contentType || 'Audio').toLowerCase() === c.toLowerCase() ? 'selected' : ''}>${c}</option>`).join('')}
                                    </select>
                                </div>
                            </div>

                            <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
                                <div>
                                    <label class="block font-semibold text-gray-700 mb-1">7. Genre</label>
                                    <select id="det54_genre" ${disAttr} onchange="onDetailModalGenreChange(this.value)" class="${inputCls}">
                                        ${opts.genres.map(g => `<option value="${g}" ${currentGenre === g ? 'selected' : ''}>${g}</option>`).join('')}
                                    </select>
                                </div>
                                <div>
                                    <label class="block font-semibold text-gray-700 mb-1">8. Sub-Genre</label>
                                    <select id="det54_subGenre" ${disAttr} class="${inputCls}">
                                        ${subGenreList.map(sg => `<option value="${sg}" ${(song.subGenre || '') === sg ? 'selected' : ''}>${sg}</option>`).join('')}
                                    </select>
                                </div>
                                <div>
                                    <label class="block font-semibold text-gray-700 mb-1">9. Mood</label>
                                    <select id="det54_mood" ${disAttr} class="${inputCls}">
                                        ${opts.moods.map(m => `<option value="${m}" ${(song.mood || 'Romantic') === m ? 'selected' : ''}>${m}</option>`).join('')}
                                    </select>
                                </div>
                            </div>

                            <div>
                                <label class="block font-semibold text-gray-700 mb-1">10. Description</label>
                                <textarea id="det54_description" ${disAttr} rows="2" class="${inputCls}">${song.description || ''}</textarea>
                            </div>
                        </div>
                    </div>

                    <!-- SECTION 2: IDENTIFIERS, LABEL & IPRS (11 - 28) -->
                    <div class="bg-white rounded-xl shadow-xs border border-gray-200 overflow-hidden">
                        <div ${secHeader} class="px-4 py-2.5 text-white font-bold">Section 2: Identifiers, Artists, Composers, Lyricists &amp; IPRS (Columns 11 &ndash; 28)</div>
                        <div class="p-4 grid grid-cols-1 md:grid-cols-3 gap-4">
                            <div>
                                <label class="block font-semibold text-gray-700 mb-1">11. UPC ID</label>
                                <input type="text" id="det54_upc" ${disAttr} value="${song.upc === '-' ? '' : (song.upc || '')}" class="${inputCls} font-mono">
                            </div>
                            <div>
                                <label class="block font-semibold text-gray-700 mb-1">12. ISRC ID</label>
                                <input type="text" id="det54_isrc" ${disAttr} value="${song.isrc === '-' ? '' : (song.isrc || '')}" class="${inputCls} font-mono">
                            </div>
                            <div>
                                <label class="block font-semibold text-gray-700 mb-1">13. Label</label>
                                <input type="text" id="det54_label" ${disAttr} value="${song.uploadedBy || ''}" class="${inputCls}">
                            </div>
                            <div>
                                <label class="block font-semibold text-gray-700 mb-1">14. IPRS Member (Label)</label>
                                <select id="det54_iprsLabel" ${disAttr} class="${inputCls}">
                                    <option value="No" ${(song.iprsLabel || 'No') === 'No' ? 'selected' : ''}>No</option>
                                    <option value="Yes" ${song.iprsLabel === 'Yes' ? 'selected' : ''}>Yes</option>
                                </select>
                            </div>
                            <div>
                                <label class="block font-semibold text-gray-700 mb-1">15. IPI Number (Label)</label>
                                <input type="text" id="det54_ipiLabel" ${disAttr} value="${song.ipiLabel || ''}" class="${inputCls}">
                            </div>
                            <div>
                                <label class="block font-semibold text-gray-700 mb-1">16. Publisher</label>
                                <input type="text" id="det54_publisher" ${disAttr} value="${song.publisher || song.uploadedBy || ''}" class="${inputCls}">
                            </div>
                            <div>
                                <label class="block font-semibold text-gray-700 mb-1">17. Album Main Artist</label>
                                <input type="text" id="det54_albumArtist" ${disAttr} value="${song.albumArtist || song.artist || ''}" class="${inputCls}">
                            </div>
                            <div>
                                <label class="block font-semibold text-gray-700 mb-1">18. Track Main Artist (Singer)</label>
                                <input type="text" id="det54_trackArtist" ${disAttr} value="${song.artist || ''}" class="${inputCls}">
                            </div>
                            <div>
                                <label class="block font-semibold text-gray-700 mb-1">19. Track Featured Artist</label>
                                <input type="text" id="det54_featArtist" ${disAttr} value="${song.featArtist || ''}" class="${inputCls}">
                            </div>
                            <div>
                                <label class="block font-semibold text-gray-700 mb-1">20. Track Remixer Artist</label>
                                <input type="text" id="det54_remixer" ${disAttr} value="${song.remixer || ''}" class="${inputCls}">
                            </div>
                            <div>
                                <label class="block font-semibold text-gray-700 mb-1">21. Composer</label>
                                <input type="text" id="det54_composer" ${disAttr} value="${song.composer || ''}" class="${inputCls}">
                            </div>
                            <div>
                                <label class="block font-semibold text-gray-700 mb-1">22. IPRS Member (Composer)</label>
                                <select id="det54_iprsComposer" ${disAttr} class="${inputCls}">
                                    <option value="No" ${(song.iprsComposer || 'No') === 'No' ? 'selected' : ''}>No</option>
                                    <option value="Yes" ${song.iprsComposer === 'Yes' ? 'selected' : ''}>Yes</option>
                                </select>
                            </div>
                            <div>
                                <label class="block font-semibold text-gray-700 mb-1">23. IPI Number (Composer)</label>
                                <input type="text" id="det54_ipiComposer" ${disAttr} value="${song.ipiComposer || ''}" class="${inputCls}">
                            </div>
                            <div>
                                <label class="block font-semibold text-gray-700 mb-1">24. Lyricist</label>
                                <input type="text" id="det54_lyricist" ${disAttr} value="${song.lyricist || ''}" class="${inputCls}">
                            </div>
                            <div>
                                <label class="block font-semibold text-gray-700 mb-1">25. IPI Number (Lyricist)</label>
                                <input type="text" id="det54_ipiLyricist" ${disAttr} value="${song.ipiLyricist || ''}" class="${inputCls}">
                            </div>
                            <div>
                                <label class="block font-semibold text-gray-700 mb-1">26. IPRS Member (Lyricist)</label>
                                <select id="det54_iprsLyricist" ${disAttr} class="${inputCls}">
                                    <option value="No" ${(song.iprsLyricist || 'No') === 'No' ? 'selected' : ''}>No</option>
                                    <option value="Yes" ${song.iprsLyricist === 'Yes' ? 'selected' : ''}>Yes</option>
                                </select>
                            </div>
                            <div>
                                <label class="block font-semibold text-gray-700 mb-1">27. Dolby ISRC</label>
                                <input type="text" id="det54_dolbyIsrc" ${disAttr} value="${song.dolbyIsrc || ''}" class="${inputCls}">
                            </div>
                            <div>
                                <label class="block font-semibold text-gray-700 mb-1">28. Track No.</label>
                                <input type="text" id="det54_trackNo" ${disAttr} value="${song.trackNo || '1'}" class="${inputCls}">
                            </div>
                        </div>
                    </div>

                    <!-- SECTION 3: TIMING, RELEASE DATES, LEGAL & FILM CREDITS (29 - 43) -->
                    <div class="bg-white rounded-xl shadow-xs border border-gray-200 overflow-hidden">
                        <div ${secHeader} class="px-4 py-2.5 text-white font-bold">Section 3: Timing, Dates, Copyright &amp; Film Credits (Columns 29 &ndash; 43)</div>
                        <div class="p-4 grid grid-cols-1 md:grid-cols-3 gap-4">
                            <div>
                                <label class="block font-semibold text-gray-700 mb-1">29. Track Duration (HH:MM:SS)</label>
                                <input type="text" id="det54_duration" ${disAttr} value="${song.duration || '00:03:30'}" class="${inputCls}">
                            </div>
                            <div>
                                <label class="block font-semibold text-gray-700 mb-1">30. Time for CRBT Cut (HH:MM:SS)</label>
                                <input type="text" id="det54_crbtTime" ${disAttr} value="${song.crbtTime || '00:00:05'}" class="${inputCls}">
                            </div>
                            <div>
                                <label class="block font-semibold text-gray-700 mb-1">31. Original Release Date of Movie</label>
                                <input type="date" id="det54_movieReleaseDate" ${disAttr} value="${song.movieReleaseDate || song.musicReleaseDate || ''}" class="${inputCls}">
                            </div>
                            <div>
                                <label class="block font-semibold text-gray-700 mb-1">32. Original Release Date of Music</label>
                                <input type="date" id="det54_musicReleaseDate" ${disAttr} value="${song.musicReleaseDate || ''}" class="${inputCls}">
                            </div>
                            <div>
                                <label class="block font-semibold text-gray-700 mb-1">33. Go Live Date</label>
                                <input type="date" id="det54_goLiveDate" ${disAttr} value="${song.goLiveDate || ''}" class="${inputCls}">
                            </div>
                            <div>
                                <label class="block font-semibold text-gray-700 mb-1">34. Release Time</label>
                                <input type="time" id="det54_releaseTime" ${disAttr} value="${song.releaseTime || ''}" class="${inputCls}">
                            </div>
                            <div>
                                <label class="block font-semibold text-gray-700 mb-1">35. Date of Expiry</label>
                                <input type="date" id="det54_expiryDate" ${disAttr} value="${song.expiryDate || '2050-12-31'}" class="${inputCls}">
                            </div>
                            <div>
                                <label class="block font-semibold text-gray-700 mb-1">36. C-Line</label>
                                <input type="text" id="det54_cLine" ${disAttr} value="${song.cLine || song.uploadedBy || ''}" class="${inputCls}">
                            </div>
                            <div>
                                <label class="block font-semibold text-gray-700 mb-1">37. P-Line</label>
                                <input type="text" id="det54_pLine" ${disAttr} value="${song.pLine || song.uploadedBy || ''}" class="${inputCls}">
                            </div>
                            <div>
                                <label class="block font-semibold text-gray-700 mb-1">38. Film Banner</label>
                                <input type="text" id="det54_filmBanner" ${disAttr} value="${song.filmBanner || ''}" class="${inputCls}">
                            </div>
                            <div>
                                <label class="block font-semibold text-gray-700 mb-1">39. Film Director</label>
                                <input type="text" id="det54_filmDirector" ${disAttr} value="${song.filmDirector || ''}" class="${inputCls}">
                            </div>
                            <div>
                                <label class="block font-semibold text-gray-700 mb-1">40. Film Producer</label>
                                <input type="text" id="det54_filmProducer" ${disAttr} value="${song.filmProducer || ''}" class="${inputCls}">
                            </div>
                            <div>
                                <label class="block font-semibold text-gray-700 mb-1">41. Film Starcast</label>
                                <input type="text" id="det54_filmCast" ${disAttr} value="${song.filmCast || ''}" class="${inputCls}">
                            </div>
                            <div>
                                <label class="block font-semibold text-gray-700 mb-1">42. Parental Advisory (Explicit)</label>
                                <select id="det54_parental" ${disAttr} class="${inputCls}">
                                    ${opts.parental.map(p => `<option value="${p}" ${(song.parental || 'Not Explicit') === p ? 'selected' : ''}>${p}</option>`).join('')}
                                </select>
                            </div>
                            <div>
                                <label class="block font-semibold text-gray-700 mb-1">43. Is Instrumental</label>
                                <select id="det54_instrumental" ${disAttr} class="${inputCls}">
                                    <option value="No" ${(song.instrumental || 'No') === 'No' ? 'selected' : ''}>No</option>
                                    <option value="Yes" ${song.instrumental === 'Yes' ? 'selected' : ''}>Yes</option>
                                </select>
                            </div>
                        </div>
                    </div>

                    <!-- SECTION 4: SPOTIFY, APPLE & SOCIAL ARTIST IDS + COVER ART (44 - 54) -->
                    <div class="bg-white rounded-xl shadow-xs border border-gray-200 overflow-hidden">
                        <div ${secHeader} class="px-4 py-2.5 text-white font-bold">Section 4: Spotify, Apple Music, Social Artist Links &amp; Artwork (Columns 44 &ndash; 54)</div>
                        <div class="p-4 grid grid-cols-1 md:grid-cols-3 gap-4">
                            <div>
                                <label class="block font-semibold text-gray-700 mb-1">44. Spotify Artist ID (Main Artist)</label>
                                <input type="text" id="det54_spMain" ${disAttr} value="${song.spMain || ''}" class="${inputCls}">
                            </div>
                            <div>
                                <label class="block font-semibold text-gray-700 mb-1">45. Spotify Artist ID (Featured Artist)</label>
                                <input type="text" id="det54_spFeat" ${disAttr} value="${song.spFeat || ''}" class="${inputCls}">
                            </div>
                            <div>
                                <label class="block font-semibold text-gray-700 mb-1">46. Apple Artist ID (Main Artist)</label>
                                <input type="text" id="det54_apMain" ${disAttr} value="${song.apMain || ''}" class="${inputCls}">
                            </div>
                            <div>
                                <label class="block font-semibold text-gray-700 mb-1">47. Apple Artist ID (Remixer)</label>
                                <input type="text" id="det54_apRemixer" ${disAttr} value="${song.apRemixer || ''}" class="${inputCls}">
                            </div>
                            <div>
                                <label class="block font-semibold text-gray-700 mb-1">48. Apple Artist ID (Composer)</label>
                                <input type="text" id="det54_apComposer" ${disAttr} value="${song.apComposer || ''}" class="${inputCls}">
                            </div>
                            <div>
                                <label class="block font-semibold text-gray-700 mb-1">49. Apple Artist ID (Lyricist)</label>
                                <input type="text" id="det54_apLyricist" ${disAttr} value="${song.apLyricist || ''}" class="${inputCls}">
                            </div>
                            <div>
                                <label class="block font-semibold text-gray-700 mb-1">50. Apple Artist ID (Film Producer)</label>
                                <input type="text" id="det54_apProducer" ${disAttr} value="${song.apProducer || ''}" class="${inputCls}">
                            </div>
                            <div>
                                <label class="block font-semibold text-gray-700 mb-1">51. Apple Artist ID (Film Director)</label>
                                <input type="text" id="det54_apDirector" ${disAttr} value="${song.apDirector || ''}" class="${inputCls}">
                            </div>
                            <div>
                                <label class="block font-semibold text-gray-700 mb-1">52. Apple Artist ID (Film Starcast)</label>
                                <input type="text" id="det54_apStarcast" ${disAttr} value="${song.apStarcast || ''}" class="${inputCls}">
                            </div>
                            <div>
                                <label class="block font-semibold text-gray-700 mb-1">53. Facebook Artist Page URL</label>
                                <input type="url" id="det54_fbLink" ${disAttr} value="${song.fbLink || ''}" placeholder="https://facebook.com/..." class="${inputCls}">
                            </div>
                            <div>
                                <label class="block font-semibold text-gray-700 mb-1">54. Instagram Artist Page URL</label>
                                <input type="url" id="det54_igLink" ${disAttr} value="${song.igLink || ''}" placeholder="https://instagram.com/..." class="${inputCls}">
                            </div>
                            ${isSuperAdmin ? `
                                <div>
                                    <label class="block font-semibold text-gray-700 mb-1">Update Cover Artwork (3000×3000)</label>
                                    <input type="file" accept="image/*" onchange="onEditModalPosterFileChange(this)" class="w-full text-xs border border-gray-300 rounded-md p-1.5 bg-white">
                                </div>
                            ` : ''}
                        </div>
                    </div>

                    <!-- Footer Buttons -->
                    <div class="bg-white rounded-xl p-4 border border-gray-200 flex items-center justify-end gap-2.5">
                        <button type="button" onclick="closeSongDetailsModal()"
                            class="px-5 py-2 rounded-lg bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold">
                            Close
                        </button>
                        ${isSuperAdmin ? `
                            <button type="submit"
                                class="px-6 py-2 rounded-lg bg-[#198754] hover:bg-[#157347] text-white font-semibold flex items-center gap-1.5 shadow-sm">
                                <i class="fa-solid fa-floppy-disk"></i>
                                <span>Save All 54 Fields</span>
                            </button>
                        ` : ''}
                    </div>
                </form>
            </div>
        </div>
    `;
}

function onDetailModalGenreChange(genreVal) {
    const subSelect = document.getElementById('det54_subGenre');
    const opts = typeof getUploadDropdownOptions === 'function' ? getUploadDropdownOptions() : { genreMap: {} };
    const list = opts.genreMap[genreVal] || ['Lokgeet'];
    subSelect.innerHTML = list.map(sg => `<option value="${sg}">${sg}</option>`).join('');
}

function saveEdited54FieldSongDetails(e, songId) {
    e.preventDefault();
    if (currentUser.role !== 'super_admin') return;

    const list = getSongsCatalog();
    const song = list.find(s => s.id === songId);
    if (!song) return;

    // Columns 1 - 10
    song.crbtCutName = document.getElementById('det54_crbt').value.trim();
    song.title = document.getElementById('det54_title').value.trim();
    song.album = document.getElementById('det54_album').value.trim();
    song.language = document.getElementById('det54_language').value;
    song.albumType = document.getElementById('det54_albumType').value;
    song.contentType = document.getElementById('det54_contentType').value;
    song.genre = document.getElementById('det54_genre').value;
    song.subGenre = document.getElementById('det54_subGenre').value;
    song.mood = document.getElementById('det54_mood').value;
    song.description = document.getElementById('det54_description').value.trim();

    // Columns 11 - 28
    song.upc = document.getElementById('det54_upc').value.trim() || '-';
    song.isrc = document.getElementById('det54_isrc').value.trim() || '-';
    song.uploadedBy = document.getElementById('det54_label').value.trim();
    song.iprsLabel = document.getElementById('det54_iprsLabel').value;
    song.ipiLabel = document.getElementById('det54_ipiLabel').value.trim();
    song.publisher = document.getElementById('det54_publisher').value.trim();
    song.albumArtist = document.getElementById('det54_albumArtist').value.trim();
    song.artist = document.getElementById('det54_trackArtist').value.trim();
    song.featArtist = document.getElementById('det54_featArtist').value.trim();
    song.remixer = document.getElementById('det54_remixer').value.trim();
    song.composer = document.getElementById('det54_composer').value.trim();
    song.iprsComposer = document.getElementById('det54_iprsComposer').value;
    song.ipiComposer = document.getElementById('det54_ipiComposer').value.trim();
    song.lyricist = document.getElementById('det54_lyricist').value.trim();
    song.ipiLyricist = document.getElementById('det54_ipiLyricist').value.trim();
    song.iprsLyricist = document.getElementById('det54_iprsLyricist').value;
    song.dolbyIsrc = document.getElementById('det54_dolbyIsrc').value.trim();
    song.trackNo = document.getElementById('det54_trackNo').value.trim();

    // Columns 29 - 43
    song.duration = document.getElementById('det54_duration').value.trim();
    song.crbtTime = document.getElementById('det54_crbtTime').value.trim();
    song.movieReleaseDate = document.getElementById('det54_movieReleaseDate').value;
    song.musicReleaseDate = document.getElementById('det54_musicReleaseDate').value;
    song.goLiveDate = document.getElementById('det54_goLiveDate').value;
    song.releaseTime = document.getElementById('det54_releaseTime').value;
    song.expiryDate = document.getElementById('det54_expiryDate').value;
    song.cLine = document.getElementById('det54_cLine').value.trim();
    song.pLine = document.getElementById('det54_pLine').value.trim();
    song.filmBanner = document.getElementById('det54_filmBanner').value.trim();
    song.filmDirector = document.getElementById('det54_filmDirector').value.trim();
    song.filmProducer = document.getElementById('det54_filmProducer').value.trim();
    song.filmCast = document.getElementById('det54_filmCast').value.trim();
    song.parental = document.getElementById('det54_parental').value;
    song.instrumental = document.getElementById('det54_instrumental').value;

    // Columns 44 - 54 + Cover
    song.spMain = document.getElementById('det54_spMain').value.trim();
    song.spFeat = document.getElementById('det54_spFeat').value.trim();
    song.apMain = document.getElementById('det54_apMain').value.trim();
    song.apRemixer = document.getElementById('det54_apRemixer').value.trim();
    song.apComposer = document.getElementById('det54_apComposer').value.trim();
    song.apLyricist = document.getElementById('det54_apLyricist').value.trim();
    song.apProducer = document.getElementById('det54_apProducer').value.trim();
    song.apDirector = document.getElementById('det54_apDirector').value.trim();
    song.apStarcast = document.getElementById('det54_apStarcast').value.trim();
    song.fbLink = document.getElementById('det54_fbLink').value.trim();
    song.igLink = document.getElementById('det54_igLink').value.trim();

    if (editedDetailPosterDataUrl) {
        song.coverUrl = editedDetailPosterDataUrl;
    }

    saveSongsCatalog(list);
    editedDetailPosterDataUrl = '';
    viewDetailsModalSongId = null;
    renderSongsPage(currentUser.role);
    alert(`✓ "${song.title}" ke saare 54 columns successfully update ho gaye hain!`);
}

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
        btn.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> <span>Uploading &amp; Fetching Real UPC...</span>`;
    }

    pdlMediaAttachSongId = null;
    await sendSongToPdlApi(songId, audioFile, posterFile);
}

async function sendSongToPdlApi(songId, audioFileObj, posterFileObj) {
    const list = getSongsCatalog();
    const song = list.find(s => s.id === songId);
    if (!song) {
        renderSongsPage(currentUser.role);
        return;
    }

    const cfg = getPdlApiConfig();
    const activeToken = (cfg.apiKey && cfg.apiKey.trim()) ? cfg.apiKey.trim() : DEFAULT_COSMOS_BEARER_TOKEN;

    const now = new Date();
    const timestamp = now.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }) + ' ' + now.toTimeString().slice(0, 5);
    const proxyEndpoint = cfg.endpointUrl || '/api/pdl-proxy';

    try {
        // Compute exact MD5 checksums for Audio & Poster so COSMOS Verify succeeds
        const [audioMd5, posterMd5] = await Promise.all([
            computeFileMd5Hex(audioFileObj),
            computeFileMd5Hex(posterFileObj)
        ]);

        const cosmosPayload = buildCosmosV2Payload(song, audioFileObj, posterFileObj, audioMd5, posterMd5);

        // STEP 1: POST /v2.0/album/add/meta -> Get Signed S3 URLs + Batch Token
        const res = await fetch(proxyEndpoint, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                endpoint: '/v2.0/album/add/meta',
                method: 'POST',
                token: activeToken,
                payload: cosmosPayload
            })
        });

        const data = await res.json();
        if (!res.ok || data.success === false) {
            const errMsg = (data.data && data.data.msg) || data.message || data.error || JSON.stringify(data);
            throw new Error(`COSMOS Step 1 Rejected: ${errMsg}`);
        }

        const { batchToken, albumId, upcCode, audioUploadUrl, posterUploadUrl } = extractCosmosSignedUploadData(data);
        let resolvedRealUpc = upcCode || findRealUpcDeep(data, song.isrc);

        // STEP 2A: PUT 3000x3000 Poster JPG/PNG directly to PDL S3 Signed URL
        if (posterUploadUrl && posterFileObj) {
            const s3PosterRes = await fetch(posterUploadUrl, {
                method: 'PUT',
                headers: { 'Content-Type': posterFileObj.type || 'image/jpeg' },
                body: posterFileObj
            });
            if (!s3PosterRes.ok) {
                throw new Error(`Poster S3 Upload Failed (${s3PosterRes.status})`);
            }
        }

        // STEP 2B: PUT Audio WAV/MP3 directly to PDL S3 Signed URL
        if (audioUploadUrl && audioFileObj) {
            const s3AudioRes = await fetch(audioUploadUrl, {
                method: 'PUT',
                headers: { 'Content-Type': audioFileObj.type || 'audio/wav' },
                body: audioFileObj
            });
            if (!s3AudioRes.ok) {
                throw new Error(`Audio S3 Upload Failed (${s3AudioRes.status})`);
            }
        }

        // STEP 3: Exact Postman Collection Verify Call -> GET /v2.0/album/verify/meta?token=...
        let verifiedAlbumId = albumId;
        if (batchToken) {
            const cleanToken = encodeURIComponent(batchToken);
            const vRes = await fetch(proxyEndpoint, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    endpoint: `/v2.0/album/verify/meta?token=${cleanToken}`,
                    method: 'GET',
                    token: activeToken
                })
            });
            const vData = await vRes.json();
            if (!vRes.ok || (vData && vData.success === false)) {
                const vErr = (vData && vData.data && vData.data.msg) || JSON.stringify(vData);
                throw new Error(`S3 Upload Done, lekin COSMOS Verify Failed:\n${vErr}`);
            }
            if (vData && vData.data && (vData.data.id || vData.data._id)) {
                verifiedAlbumId = vData.data.id || vData.data._id;
            }
            if (!resolvedRealUpc) {
                resolvedRealUpc = findRealUpcDeep(vData, song.isrc);
            }
        }

        // STEP 4: Submit to PDL (POST /v2.0/album/pdl/submit)
        if (verifiedAlbumId) {
            try {
                const subRes = await fetch(proxyEndpoint, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        endpoint: '/v2.0/album/pdl/submit',
                        method: 'POST',
                        token: activeToken,
                        payload: {
                            id: verifiedAlbumId,
                            platforms_to_release: 'All',
                            allow_any_go_live_date: false
                        }
                    })
                });
                const subData = await subRes.json();
                if (!resolvedRealUpc) {
                    resolvedRealUpc = findRealUpcDeep(subData, song.isrc);
                }
            } catch (e) {}
        }

        // STEP 5: Fetch Real Generated UPC from COSMOS Album List (GET /v2.0/album/list)
        if (!resolvedRealUpc) {
            try {
                const searchName = encodeURIComponent(song.album || song.title);
                const listRes = await fetch(proxyEndpoint, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        endpoint: `/v2.0/album/list?curr_page=1&name=${searchName}&page_off_set=5&sort_by=submitted_date`,
                        method: 'GET',
                        token: activeToken
                    })
                });
                const listData = await listRes.json();
                resolvedRealUpc = findRealUpcDeep(listData, song.isrc);
            } catch (e) {}
        }

        if (resolvedRealUpc) {
            song.upc = resolvedRealUpc;
        }
        song.pdlStatus = 'Sent';
        song.pdlSentAt = timestamp;
        song.pdlTxnId = batchToken || 'COSMOS-OK';
        saveSongsCatalog(list);
        renderSongsPage(currentUser.role);
        alert(`✓ INGESTION SUCCESSFUL on PDL COSMOS!\n\n• Song: ${song.title}\n• ISRC: ${song.isrc}\n• Real UPC Saved: ${song.upc}\n• COSMOS Batch Token: ${batchToken}`);
    } catch (err) {
        renderSongsPage(currentUser.role);
        alert(`${err.message}`);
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
    const enteredKey = document.getElementById('pdlCfg_key').value.trim().replace(/^Bearer\s+/i, '').replace(/\s+/g, '');
    savePdlApiConfig({
        partnerName: document.getElementById('pdlCfg_name').value.trim(),
        endpointUrl: document.getElementById('pdlCfg_url').value.trim(),
        cosmosEmail: document.getElementById('pdlCfg_email').value.trim(),
        cosmosPassword: document.getElementById('pdlCfg_pass').value.trim(),
        apiKey: enteredKey || DEFAULT_COSMOS_BEARER_TOKEN,
        autoSyncOnApprove: false
    });
    showPdlApiModal = false;
    renderSongsPage(currentUser.role);
    alert('✓ PDL COSMOS API Settings saved!');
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
    exportAll54ColumnsPdlCsv();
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
    editedDetailPosterDataUrl = '';
    viewDetailsModalSongId = songId;
    renderSongsPage(currentUser.role);
}

function closeSongDetailsModal() {
    editedDetailPosterDataUrl = '';
    viewDetailsModalSongId = null;
    renderSongsPage(currentUser.role);
}

function exportSingleSongExcel(songId) {
    exportAll54ColumnsPdlCsv(songId);
}

function previewSongAudio(songId) {
    openActionMenuSongId = null;
    const s = getSongsCatalog().find(item => item.id === songId);
    renderSongsPage(currentUser.role);
    if (!s) return;
    alert(`Audio Preview Player\n\nPlaying: ${s.title}\nArtist: ${s.artist}\nISRC: ${s.isrc}`);
}
