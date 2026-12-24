// Swar Films - Full 54-Field Upload New Song Form (Auto-Saves Audio Sample in IndexedDB for Super Admin Composition Scan)
let uploadedPosterDataUrl = '';
let selectedUploadGenre = '';
let isSongUploadInProgress = false;

window.swarLiveMediaFiles = window.swarLiveMediaFiles || {};

// IndexedDB Helper to persist audio snippet across role switches & page reloads
function saveAudioSampleToIndexedDB(songId, audioFile) {
    return new Promise((resolve) => {
        if (!audioFile || !window.indexedDB) return resolve(false);
        try {
            // Slice first ~1.5 MB (~8-10 seconds of WAV audio with header)
            const blobSlice = audioFile.slice(0, Math.min(audioFile.size, 1500000));
            const reader = new FileReader();
            reader.onload = function () {
                const base64 = (reader.result || '').split(',')[1] || '';
                if (!base64) return resolve(false);

                const req = indexedDB.open('SwarFilmsMediaDB', 1);
                req.onupgradeneeded = function (ev) {
                    const db = ev.target.result;
                    if (!db.objectStoreNames.contains('audioSamples')) {
                        db.createObjectStore('audioSamples', { keyPath: 'songId' });
                    }
                };
                req.onsuccess = function (ev) {
                    const db = ev.target.result;
                    const tx = db.transaction('audioSamples', 'readwrite');
                    tx.objectStore('audioSamples').put({ songId, audioBase64: base64 });
                    tx.oncomplete = () => resolve(true);
                    tx.onerror = () => resolve(false);
                };
                req.onerror = () => resolve(false);
            };
            reader.onerror = () => resolve(false);
            reader.readAsDataURL(blobSlice);
        } catch (e) {
            resolve(false);
        }
    });
}

function toSmartTitleCase(str) {
    if (!str) return '';
    return str.replace(/\S+/g, function (word) {
        return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
    });
}

function applyTitleCaseOnInput(el) {
    const start = el.selectionStart;
    const end = el.selectionEnd;
    const formatted = toSmartTitleCase(el.value);
    if (el.value !== formatted) {
        el.value = formatted;
        try {
            el.setSelectionRange(start, end);
        } catch (e) {}
    }
    return formatted;
}

function handleCrbtAutoSync(el) {
    const formatted = applyTitleCaseOnInput(el);
    const titleEl = document.getElementById('up54_title');
    const albumEl = document.getElementById('up54_album');
    if (titleEl) titleEl.value = formatted;
    if (albumEl) albumEl.value = formatted;
}

function handleAlbumArtistAutoSync(el) {
    const formatted = applyTitleCaseOnInput(el);
    const trackArtistEl = document.getElementById('up54_trackArtist');
    if (trackArtistEl) trackArtistEl.value = formatted;
}

function handleMusicReleaseDateSync(el) {
    const goLiveEl = document.getElementById('up54_goLiveDate');
    if (goLiveEl) {
        goLiveEl.value = el.value;
    }
}

function getUploadDropdownOptions() {
    const metaStore = typeof getMetadataStore === 'function'
        ? getMetadataStore()
        : JSON.parse(localStorage.getItem('swarFilmsMetadataV1') || 'null');

    const genreMap = typeof INITIAL_GENRE_MAP !== 'undefined' ? INITIAL_GENRE_MAP : {
        'Folk': ['Lokgeet', 'Hori', 'Rasiya', 'Bhangra', 'Ghoomar', 'Dhamal', 'Bhajan'],
        'Pop': ['Haryanvi Pop', 'Punjabi Pop', 'Hindi Pop', 'Desi Pop', 'Indian Pop', 'Sad Songs', 'Love Songs'],
        'Hindu Devotional': ['Bhajan', 'Aarti', 'Chalisa', 'Kirtan', 'Mantra', 'Geet'],
        'Hip-Hop/Rap': ['Hip-Hop', 'Rap', 'Desi Hip-Hop', 'Underground Rap'],
        'Film': ['Romantic', 'Sad Songs', 'Dance', 'Item Song', 'Devotional', 'BGM'],
        'Ghazal': ['Ghazal']
    };

    const languages = metaStore && metaStore.languages
        ? metaStore.languages.filter(x => x.status === 'Active').map(x => x.value)
        : ['haryanvi', 'hindi', 'punjabi', 'bhojpuri', 'rajasthani', 'english', 'instrumental', 'sanskrit'];

    const albumTypes = metaStore && metaStore.albumTypes
        ? metaStore.albumTypes.filter(x => x.status === 'Active').map(x => x.value)
        : ['Single', 'EP', 'Album', 'Compilation', 'Soundtrack', 'Live', 'Remix'];

    const contentTypes = metaStore && metaStore.contentTypes
        ? metaStore.contentTypes.filter(x => x.status === 'Active').map(x => x.value)
        : ['Audio', 'Video', 'Ringtone', 'CRBT'];

    const genres = Object.keys(genreMap);

    const moods = metaStore && metaStore.moods
        ? metaStore.moods.filter(x => x.status === 'Active').map(x => x.value)
        : ['Romantic', 'Happy', 'Sad', 'Dance', 'Bhangra', 'Partiotic', 'Nostalgic', 'Inspirational', 'Spiritual', 'Peppy', 'Calm'];

    const parental = metaStore && metaStore.parentalAdvisory
        ? metaStore.parentalAdvisory.filter(x => x.status === 'Active').map(x => x.value)
        : ['Not Explicit', 'Explicit', 'Cleaned'];

    return { languages, albumTypes, contentTypes, genres, genreMap, moods, parental };
}

function renderUploadSongPage(currentRole) {
    isSongUploadInProgress = false;
    const rawAccountName = typeof getCurrentLoggedInAccountName === 'function'
        ? getCurrentLoggedInAccountName(currentRole)
        : (currentRole === 'sub_label' ? 'Yuraj Pandat' : 'Swar Films Originals');
    const accountName = toSmartTitleCase(rawAccountName);

    const opts = getUploadDropdownOptions();

    const reqBadge = `<span class="ml-1.5 px-1.5 py-0.5 rounded text-[10px] font-bold bg-[#dc3545] text-white">Required</span>`;
    const optBadge = `<span class="ml-1.5 px-1.5 py-0.5 rounded text-[10px] font-bold bg-[#198754] text-white">Optional</span>`;
    const sectionHeaderStyle = `style="background: linear-gradient(90deg, #4e73df 0%, #6f42c1 100%);"`;

    const html = `
        <form id="swarUpload54Form" novalidate onsubmit="handleFull54FieldSongSubmit(event)" class="space-y-6 pb-8">

            <!-- CARD 1: AUDIO & POSTER FILES -->
            <div class="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                <div ${sectionHeaderStyle} class="px-5 py-3 text-white font-bold text-xs tracking-wide">
                    Audio &amp; Poster Files
                </div>
                <div class="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label class="block text-xs font-semibold text-gray-700 mb-2">Audio File ${reqBadge}</label>
                        <input type="file" id="up54_audioFile" data-label="Audio File (WAV)" accept=".wav,audio/wav" required onchange="validateWavAudioFile(this)"
                            class="w-full text-xs text-gray-600 file:mr-3 file:py-2 file:px-3.5 file:rounded-l-md file:border-0 file:border-r file:border-gray-300 file:text-xs file:font-semibold file:bg-gray-100 file:text-gray-700 hover:file:bg-gray-200 border border-gray-300 rounded-md">
                        <p id="up54_audioHint" class="text-[11px] text-gray-500 font-semibold mt-1.5">WAV format ONLY (Max 500MB)</p>
                    </div>

                    <div>
                        <label class="block text-xs font-semibold text-gray-700 mb-2">Poster Image ${reqBadge}</label>
                        <div class="flex items-start gap-3">
                            <div class="flex-1">
                                <input type="file" id="up54_posterFile" data-label="Poster Image" accept="image/*" required onchange="validate3000PosterFile(this)"
                                    class="w-full text-xs text-gray-600 file:mr-3 file:py-2 file:px-3.5 file:rounded-l-md file:border-0 file:border-r file:border-gray-300 file:text-xs file:font-semibold file:bg-gray-100 file:text-gray-700 hover:file:bg-gray-200 border border-gray-300 rounded-md">
                                <p id="up54_posterHint" class="text-[11px] text-red-500 font-semibold mt-1.5">Must be exactly 3000 &times; 3000 pixels</p>
                            </div>
                            <img id="up54_posterPreview" src="https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=300&q=80"
                                class="w-16 h-16 rounded border border-gray-300 object-cover flex-shrink-0" alt="Poster Preview">
                        </div>
                    </div>
                </div>
            </div>

            <!-- CARD 2: BASIC INFORMATION (Fields 1 to 9) -->
            <div class="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                <div ${sectionHeaderStyle} class="px-5 py-3 text-white font-bold text-xs tracking-wide">
                    Basic Information
                </div>
                <div class="p-6 space-y-5 text-xs">
                    <div>
                        <label class="block font-semibold text-gray-700 mb-1.5">1. CRBT Cut Name ${reqBadge}</label>
                        <input type="text" id="up54_crbt" data-label="1. CRBT Cut Name" required oninput="handleCrbtAutoSync(this)"
                            placeholder="e.g. Tera Jug Jug Sukar Manau"
                            class="w-full px-3.5 py-2.5 border border-gray-300 rounded-md focus:outline-none focus:border-indigo-500">
                        <p class="text-[11px] text-gray-400 mt-1">The name of the CRBT cut (Auto-fills Song Name &amp; Album Name in Title Case)</p>
                    </div>

                    <div>
                        <label class="block font-semibold text-gray-700 mb-1.5">2. Song Name ${reqBadge}</label>
                        <input type="text" id="up54_title" data-label="2. Song Name" required oninput="applyTitleCaseOnInput(this)"
                            class="w-full px-3.5 py-2.5 border border-gray-300 rounded-md focus:outline-none focus:border-indigo-500">
                        <p class="text-[11px] text-gray-400 mt-1">Title of the song</p>
                    </div>

                    <div>
                        <label class="block font-semibold text-gray-700 mb-1.5">3. Film/Album Name ${reqBadge}</label>
                        <input type="text" id="up54_album" data-label="3. Film/Album Name" required oninput="applyTitleCaseOnInput(this)"
                            class="w-full px-3.5 py-2.5 border border-gray-300 rounded-md focus:outline-none focus:border-indigo-500">
                        <p class="text-[11px] text-gray-400 mt-1">What is the title for this album? e.g. Jai Hanuman, Ram Bhajans</p>
                    </div>

                    <div class="grid grid-cols-1 md:grid-cols-3 gap-5">
                        <div>
                            <label class="block font-semibold text-gray-700 mb-1.5">4. Language ${reqBadge}</label>
                            <select id="up54_language" data-label="4. Language" required class="w-full px-3.5 py-2.5 border border-gray-300 rounded-md bg-white focus:outline-none focus:border-indigo-500">
                                <option value="">Select Language...</option>
                                ${opts.languages.map(l => `<option value="${l}">${l}</option>`).join('')}
                            </select>
                        </div>

                        <div>
                            <label class="block font-semibold text-gray-700 mb-1.5">5. Album Type ${reqBadge}</label>
                            <select id="up54_albumType" data-label="5. Album Type" required class="w-full px-3.5 py-2.5 border border-gray-300 rounded-md bg-white focus:outline-none focus:border-indigo-500">
                                ${opts.albumTypes.map(t => `<option value="${t}" ${t.toLowerCase() === 'single' ? 'selected' : ''}>${t}</option>`).join('')}
                            </select>
                        </div>

                        <div>
                            <label class="block font-semibold text-gray-700 mb-1.5">6. Content Type ${reqBadge}</label>
                            <select id="up54_contentType" data-label="6. Content Type" required class="w-full px-3.5 py-2.5 border border-gray-300 rounded-md bg-white focus:outline-none focus:border-indigo-500">
                                ${opts.contentTypes.map(c => `<option value="${c}" ${c.toLowerCase() === 'audio' ? 'selected' : ''}>${c}</option>`).join('')}
                            </select>
                        </div>
                    </div>

                    <div class="grid grid-cols-1 md:grid-cols-3 gap-5">
                        <div>
                            <label class="block font-semibold text-gray-700 mb-1.5">7. Genre ${reqBadge}</label>
                            <select id="up54_genre" data-label="7. Genre" required onchange="onUploadGenreChange(this.value)"
                                class="w-full px-3.5 py-2.5 border border-gray-300 rounded-md bg-white focus:outline-none focus:border-indigo-500">
                                <option value="">Select Genre...</option>
                                ${opts.genres.map(g => `<option value="${g}">${g}</option>`).join('')}
                            </select>
                        </div>

                        <div>
                            <label class="block font-semibold text-gray-700 mb-1.5">8. Sub-Genre ${reqBadge}</label>
                            <select id="up54_subGenre" data-label="8. Sub-Genre" required
                                class="w-full px-3.5 py-2.5 border border-gray-300 rounded-md bg-gray-100 focus:outline-none focus:border-indigo-500">
                                <option value="">Select Genre First...</option>
                            </select>
                            <p class="text-[11px] text-gray-400 mt-1">Based on selected Genre</p>
                        </div>

                        <div>
                            <label class="block font-semibold text-gray-700 mb-1.5">9. Mood ${reqBadge}</label>
                            <select id="up54_mood" data-label="9. Mood" required class="w-full px-3.5 py-2.5 border border-gray-300 rounded-md bg-white focus:outline-none focus:border-indigo-500">
                                <option value="">Select Mood...</option>
                                ${opts.moods.map(m => `<option value="${m}">${m}</option>`).join('')}
                            </select>
                        </div>
                    </div>
                </div>
            </div>

            <!-- CARD 3: DESCRIPTION & IDENTIFIERS (Fields 10 to 13) -->
            <div class="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                <div ${sectionHeaderStyle} class="px-5 py-3 text-white font-bold text-xs tracking-wide">
                    Description &amp; Identifiers
                </div>
                <div class="p-6 space-y-5 text-xs">
                    <div>
                        <label class="block font-semibold text-gray-700 mb-1.5">10. Description ${optBadge}</label>
                        <textarea id="up54_desc" rows="3" class="w-full px-3.5 py-2.5 border border-gray-300 rounded-md focus:outline-none focus:border-indigo-500"></textarea>
                    </div>

                    <div class="grid grid-cols-1 md:grid-cols-3 gap-5">
                        <div>
                            <label class="block font-semibold text-gray-700 mb-1.5">11. UPC ID ${optBadge}</label>
                            <input type="text" id="up54_upc" class="w-full px-3.5 py-2.5 border border-gray-300 rounded-md font-mono focus:outline-none focus:border-indigo-500">
                            <p class="text-[11px] text-gray-400 mt-1">Leave blank (PDL se automatic aayega)</p>
                        </div>

                        <div>
                            <label class="block font-semibold text-gray-700 mb-1.5">12. ISRC ID ${optBadge}</label>
                            <input type="text" id="up54_isrc" class="w-full px-3.5 py-2.5 border border-gray-300 rounded-md font-mono focus:outline-none focus:border-indigo-500">
                            <p class="text-[11px] text-gray-400 mt-1">Leave blank (Approve hone par ISRC Pool se milega)</p>
                        </div>

                        <div>
                            <label class="block font-semibold text-gray-700 mb-1.5">13. Label ${reqBadge}</label>
                            <input type="text" id="up54_label" data-label="13. Label" value="${accountName}" required oninput="applyTitleCaseOnInput(this)"
                                class="w-full px-3.5 py-2.5 border border-gray-300 rounded-md font-medium text-gray-800 focus:outline-none focus:border-indigo-500">
                        </div>
                    </div>
                </div>
            </div>

            <!-- CARD 4: IPRS & PUBLISHER INFORMATION (Fields 14 to 16) -->
            <div class="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                <div ${sectionHeaderStyle} class="px-5 py-3 text-white font-bold text-xs tracking-wide">
                    IPRS &amp; Publisher Information
                </div>
                <div class="p-6 grid grid-cols-1 md:grid-cols-3 gap-5 text-xs">
                    <div>
                        <label class="block font-semibold text-gray-700 mb-1.5">14. IPRS Ownership (Label)</label>
                        <select id="up54_iprsLabel" class="w-full px-3.5 py-2.5 border border-gray-300 rounded-md bg-white focus:outline-none focus:border-indigo-500">
                            <option value="No">No</option>
                            <option value="Yes">Yes</option>
                        </select>
                    </div>

                    <div>
                        <label class="block font-semibold text-gray-700 mb-1.5">15. IPI (Label)</label>
                        <input type="text" id="up54_ipiLabel" class="w-full px-3.5 py-2.5 border border-gray-300 rounded-md focus:outline-none focus:border-indigo-500">
                        <p class="text-[11px] text-gray-400 mt-1">Optional. If specified, album will be reviewed</p>
                    </div>

                    <div>
                        <label class="block font-semibold text-gray-700 mb-1.5">16. Publisher ${reqBadge}</label>
                        <input type="text" id="up54_publisher" data-label="16. Publisher" value="${accountName}" required oninput="applyTitleCaseOnInput(this)"
                            class="w-full px-3.5 py-2.5 border border-gray-300 rounded-md font-medium text-gray-800 focus:outline-none focus:border-indigo-500">
                    </div>
                </div>
            </div>

            <!-- CARD 5: ARTIST INFORMATION (Fields 17 to 20) -->
            <div class="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                <div ${sectionHeaderStyle} class="px-5 py-3 text-white font-bold text-xs tracking-wide">
                    Artist Information
                </div>
                <div class="p-6 space-y-5 text-xs">
                    <div>
                        <label class="block font-semibold text-gray-700 mb-1.5">17. Album Level Main Artist/Singer ${reqBadge}</label>
                        <input type="text" id="up54_albumArtist" data-label="17. Album Level Main Artist/Singer" required oninput="handleAlbumArtistAutoSync(this)"
                            class="w-full px-3.5 py-2.5 border border-gray-300 rounded-md focus:outline-none focus:border-indigo-500">
                        <p class="text-[11px] text-gray-400 mt-1">Auto-fills Track Level Main Artist in Title Case</p>
                    </div>

                    <div>
                        <label class="block font-semibold text-gray-700 mb-1.5">18. Track Level Main Artist/Singer ${reqBadge}</label>
                        <input type="text" id="up54_trackArtist" data-label="18. Track Level Main Artist/Singer" required oninput="applyTitleCaseOnInput(this)"
                            class="w-full px-3.5 py-2.5 border border-gray-300 rounded-md focus:outline-none focus:border-indigo-500">
                        <p class="text-[11px] text-gray-400 mt-1">Comma separated for multiple artists</p>
                    </div>

                    <div>
                        <label class="block font-semibold text-gray-700 mb-1.5">19. Track Level Featuring Artist/Singer ${optBadge}</label>
                        <input type="text" id="up54_featArtist" oninput="applyTitleCaseOnInput(this)"
                            class="w-full px-3.5 py-2.5 border border-gray-300 rounded-md focus:outline-none focus:border-indigo-500">
                    </div>

                    <div>
                        <label class="block font-semibold text-gray-700 mb-1.5">20. Track Level Remixer Name ${optBadge}</label>
                        <input type="text" id="up54_remixer" oninput="applyTitleCaseOnInput(this)"
                            class="w-full px-3.5 py-2.5 border border-gray-300 rounded-md focus:outline-none focus:border-indigo-500">
                    </div>
                </div>
            </div>

            <!-- CARD 6: COMPOSER & LYRICIST INFORMATION (Fields 21 to 26) -->
            <div class="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                <div ${sectionHeaderStyle} class="px-5 py-3 text-white font-bold text-xs tracking-wide">
                    Composer &amp; Lyricist Information
                </div>
                <div class="p-6 space-y-5 text-xs">
                    <div>
                        <label class="block font-semibold text-gray-700 mb-1.5">21. Composer ${reqBadge}</label>
                        <input type="text" id="up54_composer" data-label="21. Composer" required oninput="applyTitleCaseOnInput(this)"
                            class="w-full px-3.5 py-2.5 border border-gray-300 rounded-md focus:outline-none focus:border-indigo-500">
                    </div>

                    <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
                        <div>
                            <label class="block font-semibold text-gray-700 mb-1.5">22. IPRS Member (Composer)</label>
                            <select id="up54_iprsComposer" class="w-full px-3.5 py-2.5 border border-gray-300 rounded-md bg-white">
                                <option value="No">No</option>
                                <option value="Yes">Yes</option>
                            </select>
                        </div>
                        <div>
                            <label class="block font-semibold text-gray-700 mb-1.5">23. IPI (Composer)</label>
                            <input type="text" id="up54_ipiComposer" class="w-full px-3.5 py-2.5 border border-gray-300 rounded-md">
                        </div>
                    </div>

                    <div>
                        <label class="block font-semibold text-gray-700 mb-1.5">24. Lyricist ${reqBadge}</label>
                        <input type="text" id="up54_lyricist" data-label="24. Lyricist" required oninput="applyTitleCaseOnInput(this)"
                            class="w-full px-3.5 py-2.5 border border-gray-300 rounded-md focus:outline-none focus:border-indigo-500">
                    </div>

                    <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
                        <div>
                            <label class="block font-semibold text-gray-700 mb-1.5">25. IPI (Lyricist)</label>
                            <input type="text" id="up54_ipiLyricist" class="w-full px-3.5 py-2.5 border border-gray-300 rounded-md">
                        </div>
                        <div>
                            <label class="block font-semibold text-gray-700 mb-1.5">26. IPRS Member (Lyricist)</label>
                            <select id="up54_iprsLyricist" class="w-full px-3.5 py-2.5 border border-gray-300 rounded-md bg-white">
                                <option value="No">No</option>
                                <option value="Yes">Yes</option>
                            </select>
                        </div>
                    </div>
                </div>
            </div>

            <!-- CARD 7: TRACK DETAILS (Fields 27 to 30) -->
            <div class="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                <div ${sectionHeaderStyle} class="px-5 py-3 text-white font-bold text-xs tracking-wide">
                    Track Details
                </div>
                <div class="p-6 grid grid-cols-1 md:grid-cols-2 gap-5 text-xs">
                    <div>
                        <label class="block font-semibold text-gray-700 mb-1.5">27. Dolby ISRC</label>
                        <input type="text" id="up54_dolbyIsrc" class="w-full px-3.5 py-2.5 border border-gray-300 rounded-md">
                    </div>

                    <div>
                        <label class="block font-semibold text-gray-700 mb-1.5">28. Track Number</label>
                        <input type="number" id="up54_trackNo" value="1" min="1" class="w-full px-3.5 py-2.5 border border-gray-300 rounded-md">
                    </div>

                    <div>
                        <label class="block font-semibold text-gray-700 mb-1.5">29. Track Duration</label>
                        <input type="text" id="up54_duration" placeholder="HH:MM:SS" class="w-full px-3.5 py-2.5 border border-gray-300 rounded-md">
                    </div>

                    <div>
                        <label class="block font-semibold text-gray-700 mb-1.5">30. Time for CRBT Cut ${reqBadge}</label>
                        <input type="text" id="up54_crbtTime" data-label="30. Time for CRBT Cut" value="00:00:05" required class="w-full px-3.5 py-2.5 border border-gray-300 rounded-md">
                    </div>
                </div>
            </div>

            <!-- CARD 8: RELEASE DATES & TIMES (Fields 31 to 35) -->
            <div class="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                <div ${sectionHeaderStyle} class="px-5 py-3 text-white font-bold text-xs tracking-wide">
                    Release Dates &amp; Times
                </div>
                <div class="p-6 space-y-5 text-xs">
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
                        <div>
                            <label class="block font-semibold text-gray-700 mb-1.5">31. Original Release Date of Movie ${optBadge}</label>
                            <input type="date" id="up54_movieReleaseDate" class="w-full px-3.5 py-2.5 border border-gray-300 rounded-md">
                        </div>

                        <div>
                            <label class="block font-semibold text-gray-700 mb-1.5">32. Original Release Date of Music ${reqBadge}</label>
                            <input type="date" id="up54_musicReleaseDate" data-label="32. Original Release Date of Music" required onchange="handleMusicReleaseDateSync(this)"
                                class="w-full px-3.5 py-2.5 border border-gray-300 rounded-md">
                            <p class="text-[11px] text-gray-400 mt-1">Auto-fills Go Live Date (33)</p>
                        </div>
                    </div>

                    <div class="grid grid-cols-1 md:grid-cols-3 gap-5">
                        <div>
                            <label class="block font-semibold text-gray-700 mb-1.5">33. Go Live Date ${reqBadge}</label>
                            <input type="date" id="up54_goLiveDate" data-label="33. Go Live Date" required class="w-full px-3.5 py-2.5 border border-gray-300 rounded-md">
                        </div>

                        <div>
                            <label class="block font-semibold text-gray-700 mb-1.5">34. Time of Music Release</label>
                            <input type="text" id="up54_releaseTime" placeholder="HH:MM:SS" class="w-full px-3.5 py-2.5 border border-gray-300 rounded-md">
                            <p class="text-[11px] text-gray-400 mt-1">24-hour format only: 13:15:00 (HH:MM:SS)</p>
                        </div>

                        <div>
                            <label class="block font-semibold text-gray-700 mb-1.5">35. Date of Expiry</label>
                            <input type="date" id="up54_expiryDate" value="2050-12-31" class="w-full px-3.5 py-2.5 border border-gray-300 rounded-md">
                        </div>
                    </div>
                </div>
            </div>

            <!-- CARD 9: COPYRIGHT & FILM DETAILS (Fields 36 to 41) -->
            <div class="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                <div ${sectionHeaderStyle} class="px-5 py-3 text-white font-bold text-xs tracking-wide">
                    Copyright &amp; Film Details
                </div>
                <div class="p-6 grid grid-cols-1 md:grid-cols-2 gap-5 text-xs">
                    <div>
                        <label class="block font-semibold text-gray-700 mb-1.5">36. C-Line ${reqBadge}</label>
                        <input type="text" id="up54_cLine" data-label="36. C-Line" value="${accountName}" required oninput="applyTitleCaseOnInput(this)"
                            class="w-full px-3.5 py-2.5 border border-gray-300 rounded-md">
                        <p class="text-[11px] text-gray-400 mt-1">Copyright line</p>
                    </div>

                    <div>
                        <label class="block font-semibold text-gray-700 mb-1.5">37. P-Line ${reqBadge}</label>
                        <input type="text" id="up54_pLine" data-label="37. P-Line" value="${accountName}" required oninput="applyTitleCaseOnInput(this)"
                            class="w-full px-3.5 py-2.5 border border-gray-300 rounded-md">
                        <p class="text-[11px] text-gray-400 mt-1">Phonographic copyright line</p>
                    </div>

                    <div>
                        <label class="block font-semibold text-gray-700 mb-1.5">38. Film Banner</label>
                        <input type="text" id="up54_filmBanner" oninput="applyTitleCaseOnInput(this)" class="w-full px-3.5 py-2.5 border border-gray-300 rounded-md">
                    </div>

                    <div>
                        <label class="block font-semibold text-gray-700 mb-1.5">39. Film Director</label>
                        <input type="text" id="up54_filmDirector" oninput="applyTitleCaseOnInput(this)" class="w-full px-3.5 py-2.5 border border-gray-300 rounded-md">
                    </div>

                    <div>
                        <label class="block font-semibold text-gray-700 mb-1.5">40. Film Producer</label>
                        <input type="text" id="up54_filmProducer" oninput="applyTitleCaseOnInput(this)" class="w-full px-3.5 py-2.5 border border-gray-300 rounded-md">
                    </div>

                    <div>
                        <label class="block font-semibold text-gray-700 mb-1.5">41. Film Star Cast / Actors</label>
                        <input type="text" id="up54_filmCast" oninput="applyTitleCaseOnInput(this)" class="w-full px-3.5 py-2.5 border border-gray-300 rounded-md">
                    </div>
                </div>
            </div>

            <!-- CARD 10: CONTENT CLASSIFICATION (Fields 42 to 43) -->
            <div class="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                <div ${sectionHeaderStyle} class="px-5 py-3 text-white font-bold text-xs tracking-wide">
                    Content Classification
                </div>
                <div class="p-6 grid grid-cols-1 md:grid-cols-2 gap-5 text-xs">
                    <div>
                        <label class="block font-semibold text-gray-700 mb-1.5">42. Parental Advisory ${reqBadge}</label>
                        <select id="up54_parental" data-label="42. Parental Advisory" required class="w-full px-3.5 py-2.5 border border-gray-300 rounded-md bg-white">
                            ${opts.parental.map(p => `<option value="${p}">${p}</option>`).join('')}
                        </select>
                    </div>

                    <div>
                        <label class="block font-semibold text-gray-700 mb-1.5">43. Is Instrumental ${reqBadge}</label>
                        <select id="up54_instrumental" data-label="43. Is Instrumental" required class="w-full px-3.5 py-2.5 border border-gray-300 rounded-md bg-white">
                            <option value="No">No</option>
                            <option value="Yes">Yes</option>
                        </select>
                    </div>
                </div>
            </div>

            <!-- CARD 11: PLATFORM ARTIST IDS (Fields 44 to 52) -->
            <div class="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                <div ${sectionHeaderStyle} class="px-5 py-3 text-white font-bold text-xs tracking-wide">
                    Platform Artist IDs
                </div>
                <div class="p-6 space-y-5 text-xs">
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
                        <div>
                            <label class="block font-semibold text-gray-700 mb-1.5">44. Spotify Artist Profile/ID (Main Artist) ${optBadge}</label>
                            <input type="text" id="up54_spMain" class="w-full px-3.5 py-2.5 border border-gray-300 rounded-md">
                        </div>
                        <div>
                            <label class="block font-semibold text-gray-700 mb-1.5">45. Spotify Artist Profile/ID (Featured Artist) ${optBadge}</label>
                            <input type="text" id="up54_spFeat" class="w-full px-3.5 py-2.5 border border-gray-300 rounded-md">
                        </div>
                    </div>

                    <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
                        <div>
                            <label class="block font-semibold text-gray-700 mb-1.5">46. Apple Artist ID (Track Main Artist) ${optBadge}</label>
                            <input type="text" id="up54_apMain" placeholder="e.g. 1375966951" class="w-full px-3.5 py-2.5 border border-gray-300 rounded-md">
                        </div>
                        <div>
                            <label class="block font-semibold text-gray-700 mb-1.5">47. Apple Artist ID (Remixer)</label>
                            <input type="text" id="up54_apRemixer" class="w-full px-3.5 py-2.5 border border-gray-300 rounded-md">
                        </div>
                    </div>

                    <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
                        <div>
                            <label class="block font-semibold text-gray-700 mb-1.5">48. Apple Artist ID (Composer) ${optBadge}</label>
                            <input type="text" id="up54_apComposer" placeholder="e.g. 1375966951" class="w-full px-3.5 py-2.5 border border-gray-300 rounded-md">
                        </div>
                        <div>
                            <label class="block font-semibold text-gray-700 mb-1.5">49. Apple Artist ID (Lyricist)</label>
                            <input type="text" id="up54_apLyricist" class="w-full px-3.5 py-2.5 border border-gray-300 rounded-md">
                        </div>
                    </div>

                    <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
                        <div>
                            <label class="block font-semibold text-gray-700 mb-1.5">50. Apple Artist ID (Film Producer)</label>
                            <input type="text" id="up54_apProducer" class="w-full px-3.5 py-2.5 border border-gray-300 rounded-md">
                        </div>
                        <div>
                            <label class="block font-semibold text-gray-700 mb-1.5">51. Apple Artist ID (Film Director)</label>
                            <input type="text" id="up54_apDirector" class="w-full px-3.5 py-2.5 border border-gray-300 rounded-md">
                        </div>
                    </div>

                    <div>
                        <label class="block font-semibold text-gray-700 mb-1.5">52. Apple Artist ID (Starcast)</label>
                        <input type="text" id="up54_apStarcast" class="w-full px-3.5 py-2.5 border border-gray-300 rounded-md">
                    </div>
                </div>
            </div>

            <!-- CARD 12: SOCIAL MEDIA LINKS (Fields 53 to 54) -->
            <div class="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                <div ${sectionHeaderStyle} class="px-5 py-3 text-white font-bold text-xs tracking-wide">
                    Social Media Links
                </div>
                <div class="p-6 grid grid-cols-1 md:grid-cols-2 gap-5 text-xs">
                    <div>
                        <label class="block font-semibold text-gray-700 mb-1.5">53. Facebook Page Link (Track Main Artist) ${optBadge}</label>
                        <input type="text" id="up54_fbLink" class="w-full px-3.5 py-2.5 border border-gray-300 rounded-md">
                    </div>
                    <div>
                        <label class="block font-semibold text-gray-700 mb-1.5">54. Instagram Artist Handle (Track Main Artist) ${optBadge}</label>
                        <input type="text" id="up54_igLink" class="w-full px-3.5 py-2.5 border border-gray-300 rounded-md">
                    </div>
                </div>
            </div>

            <!-- BOTTOM SUBMIT CARD -->
            <div class="bg-white rounded-xl shadow-sm border border-gray-200 p-6 text-center">
                <button type="submit" id="up54_submitBtn"
                    class="px-8 py-3 rounded-lg bg-[#4a89dc] hover:bg-[#3b77c7] text-white text-sm font-semibold inline-flex items-center gap-2 shadow-sm transition cursor-pointer">
                    <i class="fa-solid fa-upload"></i>
                    <span>Upload Song</span>
                </button>
                <p class="text-[11px] text-gray-500 mt-2">All fields marked with <span class="text-red-500 font-bold">*</span> are mandatory</p>
            </div>
        </form>
    `;

    document.getElementById('mainContent').innerHTML = html;
}

function onUploadGenreChange(genreVal) {
    const subSelect = document.getElementById('up54_subGenre');
    const opts = getUploadDropdownOptions();
    const list = opts.genreMap[genreVal] || [];

    if (!genreVal || list.length === 0) {
        subSelect.className = 'w-full px-3.5 py-2.5 border border-gray-300 rounded-md bg-gray-100 focus:outline-none';
        subSelect.innerHTML = `<option value="">Select Genre First...</option>`;
        return;
    }

    subSelect.className = 'w-full px-3.5 py-2.5 border border-gray-300 rounded-md bg-white focus:outline-none focus:border-indigo-500';
    subSelect.innerHTML = `<option value="">Select Sub-Genre...</option>` +
        list.map(sg => `<option value="${sg}">${sg}</option>`).join('');
}

function validateWavAudioFile(input) {
    const file = input.files[0];
    const hint = document.getElementById('up54_audioHint');
    if (!file) return;

    if (!file.name.toLowerCase().endsWith('.wav')) {
        alert('Error: Sirf .WAV audio file hi allowed hai!');
        input.value = '';
        hint.className = 'text-[11px] text-red-600 font-bold mt-1.5';
        hint.innerText = 'Invalid file! Please select a WAV format file ONLY.';
        return;
    }

    hint.className = 'text-[11px] text-emerald-600 font-bold mt-1.5';
    hint.innerText = `✓ Valid WAV File: ${file.name} (${(file.size / (1024 * 1024)).toFixed(2)} MB)`;
}

function validate3000PosterFile(input) {
    const file = input.files[0];
    const hint = document.getElementById('up54_posterHint');
    const preview = document.getElementById('up54_posterPreview');
    if (!file) return;

    const reader = new FileReader();
    reader.onload = function (ev) {
        const img = new Image();
        img.onload = function () {
            if (img.width !== 3000 || img.height !== 3000) {
                hint.className = 'text-[11px] text-amber-600 font-semibold mt-1.5';
                hint.innerText = `Selected: ${img.width} × ${img.height} px (Recommended: 3000 × 3000 px)`;
            } else {
                hint.className = 'text-[11px] text-emerald-600 font-bold mt-1.5';
                hint.innerText = `✓ Exact 3000 × 3000 pixels verified!`;
            }

            const canvas = document.createElement('canvas');
            canvas.width = 300;
            canvas.height = 300;
            const ctx = canvas.getContext('2d');
            ctx.drawImage(img, 0, 0, 300, 300);
            uploadedPosterDataUrl = canvas.toDataURL('image/jpeg', 0.8);
            preview.src = uploadedPosterDataUrl;
        };
        img.src = ev.target.result;
    };
    reader.readAsDataURL(file);
}

async function handleFull54FieldSongSubmit(e) {
    e.preventDefault();
    if (isSongUploadInProgress) return;

    const form = document.getElementById('swarUpload54Form');
    const requiredEls = form.querySelectorAll('[required]');
    for (let i = 0; i < requiredEls.length; i++) {
        const el = requiredEls[i];
        el.classList.remove('border-red-500', 'ring-2', 'ring-red-200');
        const isEmptyFile = el.type === 'file' && (!el.files || el.files.length === 0);
        const isEmptyVal = el.type !== 'file' && !el.value.trim();

        if (isEmptyFile || isEmptyVal) {
            el.classList.add('border-red-500', 'ring-2', 'ring-red-200');
            el.scrollIntoView({ behavior: 'smooth', block: 'center' });
            el.focus();
            alert(`Kripya ye Required field bharein:\n"${el.getAttribute('data-label') || 'Mandatory Field'}"`);
            return;
        }
    }

    isSongUploadInProgress = true;
    const submitBtn = document.getElementById('up54_submitBtn');
    if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> <span>Uploading...</span>`;
    }

    const audioFileObj = document.getElementById('up54_audioFile').files[0];
    const posterFileObj = document.getElementById('up54_posterFile').files[0];

    const today = new Date().toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' });
    const rawAcc = document.getElementById('up54_label').value.trim() ||
        (typeof getCurrentLoggedInAccountName === 'function' ? getCurrentLoggedInAccountName(currentUser.role) : 'Swar Films Originals');
    const accountName = toSmartTitleCase(rawAcc);

    const crbtCutName = toSmartTitleCase(document.getElementById('up54_crbt').value.trim());
    const title = toSmartTitleCase(document.getElementById('up54_title').value.trim()) || crbtCutName;
    const album = toSmartTitleCase(document.getElementById('up54_album').value.trim()) || crbtCutName;

    const language = document.getElementById('up54_language').value;
    const albumType = document.getElementById('up54_albumType').value;
    const contentType = document.getElementById('up54_contentType').value;
    const genre = document.getElementById('up54_genre').value;
    const subGenre = document.getElementById('up54_subGenre').value;
    const mood = document.getElementById('up54_mood').value;
    const description = document.getElementById('up54_desc').value.trim();
    const upc = document.getElementById('up54_upc').value.trim() || '-';
    const isrc = document.getElementById('up54_isrc').value.trim() || '-';

    const iprsLabel = document.getElementById('up54_iprsLabel').value;
    const ipiLabel = document.getElementById('up54_ipiLabel').value.trim();
    const publisher = toSmartTitleCase(document.getElementById('up54_publisher').value.trim()) || accountName;

    const albumArtist = toSmartTitleCase(document.getElementById('up54_albumArtist').value.trim());
    const trackArtist = toSmartTitleCase(document.getElementById('up54_trackArtist').value.trim()) || albumArtist;
    const featArtist = toSmartTitleCase(document.getElementById('up54_featArtist').value.trim());
    const remixer = toSmartTitleCase(document.getElementById('up54_remixer').value.trim());

    const composer = toSmartTitleCase(document.getElementById('up54_composer').value.trim());
    const iprsComposer = document.getElementById('up54_iprsComposer').value;
    const ipiComposer = document.getElementById('up54_ipiComposer').value.trim();
    const lyricist = toSmartTitleCase(document.getElementById('up54_lyricist').value.trim());
    const ipiLyricist = document.getElementById('up54_ipiLyricist').value.trim();
    const iprsLyricist = document.getElementById('up54_iprsLyricist').value;

    const dolbyIsrc = document.getElementById('up54_dolbyIsrc').value.trim();
    const trackNo = document.getElementById('up54_trackNo').value || '1';
    const duration = document.getElementById('up54_duration').value.trim();
    const crbtTime = document.getElementById('up54_crbtTime').value.trim() || '00:00:05';

    const movieReleaseDate = document.getElementById('up54_movieReleaseDate').value;
    const musicReleaseDate = document.getElementById('up54_musicReleaseDate').value;
    const goLiveDate = document.getElementById('up54_goLiveDate').value;
    const releaseTime = document.getElementById('up54_releaseTime').value.trim();
    const expiryDate = document.getElementById('up54_expiryDate').value || '2050-12-31';

    const cLine = toSmartTitleCase(document.getElementById('up54_cLine').value.trim());
    const pLine = toSmartTitleCase(document.getElementById('up54_pLine').value.trim());
    const filmBanner = toSmartTitleCase(document.getElementById('up54_filmBanner').value.trim());
    const filmDirector = toSmartTitleCase(document.getElementById('up54_filmDirector').value.trim());
    const filmProducer = toSmartTitleCase(document.getElementById('up54_filmProducer').value.trim());
    const filmCast = toSmartTitleCase(document.getElementById('up54_filmCast').value.trim());

    const parental = document.getElementById('up54_parental').value;
    const instrumental = document.getElementById('up54_instrumental').value;

    const spMain = document.getElementById('up54_spMain').value.trim();
    const spFeat = document.getElementById('up54_spFeat').value.trim();
    const apMain = document.getElementById('up54_apMain').value.trim();
    const apRemixer = document.getElementById('up54_apRemixer').value.trim();
    const apComposer = document.getElementById('up54_apComposer').value.trim();
    const apLyricist = document.getElementById('up54_apLyricist').value.trim();
    const apProducer = document.getElementById('up54_apProducer').value.trim();
    const apDirector = document.getElementById('up54_apDirector').value.trim();
    const apStarcast = document.getElementById('up54_apStarcast').value.trim();
    const fbLink = document.getElementById('up54_fbLink').value.trim();
    const igLink = document.getElementById('up54_igLink').value.trim();

    const posterSrc = uploadedPosterDataUrl || 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=300&q=80';
    const nowMs = Date.now();
    const songUniqueId = 'SNG-' + nowMs;

    window.swarLiveMediaFiles[songUniqueId] = {
        audioFile: audioFileObj,
        posterFile: posterFileObj
    };

    try {
        // Persist audio snippet in IndexedDB so Super Admin Approvals Queue can scan it without opening file picker
        await saveAudioSampleToIndexedDB(songUniqueId, audioFileObj);

        const songsList = typeof getSongsCatalog === 'function'
            ? getSongsCatalog()
            : JSON.parse(localStorage.getItem('swarFilmsSongsCatalogV3') || '[]');

        const isDuplicateRecent = songsList.some(s =>
            s.title.toLowerCase() === title.toLowerCase() &&
            s.uploadedBy.toLowerCase() === accountName.toLowerCase() &&
            s.createdAtMs && (nowMs - s.createdAtMs) < 10000
        );

        if (!isDuplicateRecent) {
            songsList.unshift({
                id: songUniqueId,
                createdAtMs: nowMs,
                crbtCutName,
                title,
                album,
                language,
                albumType,
                contentType,
                genre,
                subGenre,
                mood,
                description,
                upc,
                isrc,
                uploadedBy: accountName,
                iprsLabel,
                ipiLabel,
                publisher,
                albumArtist,
                artist: trackArtist,
                featArtist,
                remixer,
                composer,
                iprsComposer,
                ipiComposer,
                lyricist,
                ipiLyricist,
                iprsLyricist,
                dolbyIsrc,
                trackNo,
                duration,
                crbtTime,
                movieReleaseDate,
                musicReleaseDate,
                goLiveDate,
                releaseTime,
                expiryDate,
                cLine,
                pLine,
                filmBanner,
                filmDirector,
                filmProducer,
                filmCast,
                parental,
                instrumental,
                spMain,
                spFeat,
                apMain,
                apRemixer,
                apComposer,
                apLyricist,
                apProducer,
                apDirector,
                apStarcast,
                fbLink,
                igLink,
                audioFileName: audioFileObj ? audioFileObj.name : `${title}.wav`,
                audioFileSize: audioFileObj ? audioFileObj.size : 2440320,
                posterFileName: posterFileObj ? posterFileObj.name : `${title}.jpg`,
                posterFileSize: posterFileObj ? posterFileObj.size : 278050,
                status: 'Pending Approval',
                pdlStatus: '',
                pdlSentAt: '',
                pdlTxnId: '',
                takedownReason: '',
                takedownDate: '',
                takedownBy: '',
                uploadedDate: today,
                ownerTier: currentUser.role === 'sub_label' ? 'sub_label' : 'label',
                parentLabel: currentUser.role === 'label' ? accountName : 'Swar Films Originals',
                coverUrl: posterSrc
            });

            localStorage.setItem('swarFilmsSongsCatalogV3', JSON.stringify(songsList));

            const aprQueue = typeof getPendingApprovalsQueue === 'function'
                ? getPendingApprovalsQueue()
                : JSON.parse(localStorage.getItem('swarFilmsPendingApprovalsV2') || '[]');

            aprQueue.unshift({
                id: 'APR-' + songUniqueId,
                songRefId: songUniqueId,
                title,
                album,
                crbtCutName,
                language,
                albumType,
                contentType,
                genre,
                subGenre,
                mood,
                mainArtistAlbum: albumArtist,
                mainArtistTrack: trackArtist,
                featuringArtist: featArtist || '-',
                composer,
                lyricist,
                label: accountName,
                uploadedByEmail: currentUser.email,
                isrc,
                upc,
                parentalAdvisory: parental,
                isInstrumental: instrumental,
                goLiveDate,
                cLine,
                pLine,
                submittedDate: today,
                daysAgoText: '0 days ago',
                isOverdue: false,
                coverUrl: posterSrc
            });

            localStorage.setItem('swarFilmsPendingApprovalsV2', JSON.stringify(aprQueue));
        }

        uploadedPosterDataUrl = '';
        isSongUploadInProgress = false;
        alert('Song successfully upload');
        navigateTo('my_songs');
    } catch (err) {
        isSongUploadInProgress = false;
        if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.innerHTML = `<i class="fa-solid fa-upload"></i> <span>Upload Song</span>`;
        }
        alert('Storage limit full hone ki wajah se error aaya. Kripya thodi chhoti poster file try karein.');
    }
}
