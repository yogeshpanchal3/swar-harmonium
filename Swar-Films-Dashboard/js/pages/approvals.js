// Swar Films - Approvals Queue (Sequential ISRC Pool on Approve + No Auto-UPC + Direct Stored Audio Composition/Cover Scanner)
const DEFAULT_PENDING_APPROVALS = [];

function getAudioSampleFromIndexedDB(songId) {
    return new Promise((resolve) => {
        if (!songId || !window.indexedDB) return resolve('');
        try {
            const req = indexedDB.open('SwarFilmsMediaDB', 1);
            req.onupgradeneeded = function (ev) {
                const db = ev.target.result;
                if (!db.objectStoreNames.contains('audioSamples')) {
                    db.createObjectStore('audioSamples', { keyPath: 'songId' });
                }
            };
            req.onsuccess = function (ev) {
                const db = ev.target.result;
                const tx = db.transaction('audioSamples', 'readonly');
                const getReq = tx.objectStore('audioSamples').get(songId);
                getReq.onsuccess = function () {
                    resolve((getReq.result && getReq.result.audioBase64) || '');
                };
                getReq.onerror = () => resolve('');
            };
            req.onerror = () => resolve('');
        } catch (e) {
            resolve('');
        }
    });
}

function getPendingApprovalsQueue() {
    let queue = [];
    try {
        const saved = localStorage.getItem('swarFilmsPendingApprovalsV2');
        queue = saved ? JSON.parse(saved) : [...DEFAULT_PENDING_APPROVALS];
    } catch (err) {
        queue = [...DEFAULT_PENDING_APPROVALS];
    }

    try {
        const songsCatalog = JSON.parse(localStorage.getItem('swarFilmsSongsCatalogV3') || '[]');
        const pendingFromCatalog = songsCatalog.filter(s => s && s.status === 'Pending Approval');
        let changed = false;

        pendingFromCatalog.forEach(s => {
            const sTitle = (s.title || '').toLowerCase();
            const sLabel = (s.uploadedBy || '').toLowerCase();
            const alreadyInQueue = queue.some(q =>
                q.songRefId === s.id ||
                ((q.title || '').toLowerCase() === sTitle && (q.label || '').toLowerCase() === sLabel)
            );
            if (!alreadyInQueue && s.title) {
                queue.unshift({
                    id: 'APR-' + s.id,
                    songRefId: s.id,
                    title: s.title,
                    album: s.album || s.title,
                    crbtCutName: s.crbtCutName || s.title,
                    language: s.language || 'Haryanvi',
                    albumType: s.albumType || 'Single',
                    contentType: s.contentType || 'Audio',
                    genre: s.genre || 'Folk',
                    subGenre: s.subGenre || 'Lokgeet',
                    mood: s.mood || 'Romantic',
                    mainArtistAlbum: s.albumArtist || s.artist || '-',
                    mainArtistTrack: s.artist || '-',
                    featuringArtist: s.featArtist || '-',
                    composer: s.composer || 'Swar Films Studio',
                    lyricist: s.lyricist || 'Traditional',
                    label: s.uploadedBy || 'Swar Films',
                    uploadedByEmail: s.uploadedByEmail || 'sublabel@swarfilms.com',
                    isrc: s.isrc || '-',
                    upc: s.upc || '-',
                    parentalAdvisory: s.parental || 'Not Explicit',
                    isInstrumental: s.instrumental || 'No',
                    goLiveDate: s.goLiveDate || '2026-12-25',
                    cLine: s.cLine || s.uploadedBy || 'Swar Films',
                    pLine: s.pLine || s.uploadedBy || 'Swar Films',
                    submittedDate: s.uploadedDate || 'Dec 23, 2026',
                    daysAgoText: '0 days ago',
                    isOverdue: false,
                    coverUrl: s.coverUrl || 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=400&q=80'
                });
                changed = true;
            }
        });

        if (changed) {
            localStorage.setItem('swarFilmsPendingApprovalsV2', JSON.stringify(queue));
        }
    } catch (e) {}

    return queue;
}

function savePendingApprovalsQueue(list) {
    try {
        localStorage.setItem('swarFilmsPendingApprovalsV2', JSON.stringify(list));
    } catch (e) {}
}

let approvalSearchTerm = '';
let approvalEntriesLimit = 25;
let approvalCurrentPage = 1;
let viewingApprovalSongId = null;
let dspScanResultsByApprovalId = {};
let dspScanningApprovalId = null;

function sliceWavToBase64Sample(file) {
    return new Promise((resolve, reject) => {
        const maxBytes = Math.min(file.size, 1500000);
        const blobSlice = file.slice(0, maxBytes);
        const reader = new FileReader();
        reader.onload = function () {
            const dataUrl = reader.result || '';
            const base64 = dataUrl.split(',')[1] || '';
            resolve(base64);
        };
        reader.onerror = () => reject(new Error('Audio file read failed'));
        reader.readAsDataURL(blobSlice);
    });
}

function renderApprovalsPage(currentRole) {
    const queue = getPendingApprovalsQueue();

    const totalPending = queue.length;
    const submittedToday = queue.filter(item => item.daysAgoText === '0 days ago').length;
    const overdueCount = queue.filter(item => item.isOverdue).length;

    const filteredList = queue.filter(item => {
        const q = approvalSearchTerm.toLowerCase();
        return !q ||
            (item.title || '').toLowerCase().includes(q) ||
            (item.mainArtistTrack || '').toLowerCase().includes(q) ||
            (item.genre || '').toLowerCase().includes(q) ||
            (item.label || '').toLowerCase().includes(q) ||
            (item.uploadedByEmail || '').toLowerCase().includes(q);
    });

    const totalEntries = filteredList.length;
    const totalPages = Math.max(1, Math.ceil(totalEntries / approvalEntriesLimit));
    if (approvalCurrentPage > totalPages) approvalCurrentPage = totalPages;
    if (approvalCurrentPage < 1) approvalCurrentPage = 1;

    const startIndex = (approvalCurrentPage - 1) * approvalEntriesLimit;
    const endIndex = Math.min(startIndex + approvalEntriesLimit, totalEntries);
    const paginatedRows = filteredList.slice(startIndex, endIndex);

    const activeModalSong = viewingApprovalSongId
        ? queue.find(s => s.id === viewingApprovalSongId)
        : null;

    const html = `
        <!-- 3 TOP KPI CARDS -->
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-5">
            <div class="bg-white rounded-xl p-5 shadow-sm border border-gray-100 flex items-center gap-4">
                <div class="w-10 h-10 rounded-lg bg-amber-100 text-amber-600 flex items-center justify-center text-base">
                    <i class="fa-regular fa-clock"></i>
                </div>
                <div>
                    <div class="text-2xl font-bold text-gray-800 leading-tight">${totalPending}</div>
                    <div class="text-xs text-gray-500 font-medium">Total Pending</div>
                </div>
            </div>

            <div class="bg-white rounded-xl p-5 shadow-sm border border-gray-100 flex items-center gap-4">
                <div class="w-10 h-10 rounded-lg bg-cyan-100 text-cyan-600 flex items-center justify-center text-base">
                    <i class="fa-regular fa-calendar-check"></i>
                </div>
                <div>
                    <div class="text-2xl font-bold text-gray-800 leading-tight">${submittedToday}</div>
                    <div class="text-xs text-gray-500 font-medium">Submitted Today</div>
                </div>
            </div>

            <div class="bg-white rounded-xl p-5 shadow-sm border border-gray-100 flex items-center gap-4">
                <div class="w-10 h-10 rounded-lg bg-red-100 text-red-600 flex items-center justify-center text-base">
                    <i class="fa-solid fa-circle-exclamation"></i>
                </div>
                <div>
                    <div class="text-2xl font-bold text-gray-800 leading-tight">${overdueCount}</div>
                    <div class="text-xs text-gray-500 font-medium">Overdue (7+ days)</div>
                </div>
            </div>
        </div>

        <!-- MAIN APPROVALS TABLE CARD -->
        <div class="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
            <div class="flex flex-wrap items-center justify-between gap-4 mb-5">
                <div class="flex flex-col text-xs text-gray-600">
                    <select onchange="changeApprovalLimit(this.value)" class="border border-gray-300 rounded-md px-3 py-1.5 w-20 bg-white font-medium text-gray-700 focus:outline-none mb-1">
                        <option value="25" ${approvalEntriesLimit == 25 ? 'selected' : ''}>25</option>
                        <option value="50" ${approvalEntriesLimit == 50 ? 'selected' : ''}>50</option>
                        <option value="100" ${approvalEntriesLimit == 100 ? 'selected' : ''}>100</option>
                    </select>
                    <span>entries per page</span>
                </div>

                <div class="flex flex-col text-xs">
                    <label class="text-gray-600 font-medium mb-1">Search:</label>
                    <input type="text" value="${approvalSearchTerm}" oninput="searchApprovalsQueue(this.value)"
                        placeholder="Title, Artist, Label..."
                        class="border border-gray-300 rounded-md px-3 py-1.5 w-56 focus:outline-none focus:border-amber-500">
                </div>
            </div>

            <div class="overflow-x-auto">
                <table class="w-full text-left border-collapse">
                    <thead>
                        <tr class="bg-[#f8f9fa] text-gray-700 text-[12px] font-bold border-b border-gray-200">
                            <th class="py-3 px-4 w-32"></th>
                            <th class="py-3 px-4">Song Details</th>
                            <th class="py-3 px-4">Artist</th>
                            <th class="py-3 px-4">Genre</th>
                            <th class="py-3 px-4">Audio Composition / Cover Check</th>
                            <th class="py-3 px-4">Uploaded By</th>
                            <th class="py-3 px-4">Submitted</th>
                            <th class="py-3 px-4">Actions</th>
                        </tr>
                    </thead>
                    <tbody class="divide-y divide-gray-100 text-[12px]">
                        ${paginatedRows.length === 0 ? `
                            <tr>
                                <td colspan="8" class="py-10 text-center text-gray-400">
                                    Abhi koi pending song approval ke liye nahi hai.
                                </td>
                            </tr>
                        ` : paginatedRows.map(song => {
                            const scanRes = dspScanResultsByApprovalId[song.id];
                            const isScanning = dspScanningApprovalId === song.id;
                            return `
                                <tr class="hover:bg-gray-50/70 transition align-top">
                                    <td class="py-4 px-4">
                                        <img src="${song.coverUrl}" alt="${song.title}"
                                            class="w-24 h-24 object-cover rounded-md shadow-sm border border-gray-200 bg-gray-100">
                                    </td>

                                    <td class="py-4 px-4 max-w-[170px]">
                                        <div class="font-bold text-gray-800 text-[13px] leading-snug">${song.title}</div>
                                        <div class="text-[11px] text-gray-500 mt-1 leading-snug">From: ${song.album}</div>
                                    </td>

                                    <td class="py-4 px-4 text-gray-700 font-medium max-w-[110px]">
                                        ${song.mainArtistTrack}
                                    </td>

                                    <td class="py-4 px-4 text-gray-700">
                                        ${song.genre}
                                    </td>

                                    <td class="py-4 px-4 max-w-[260px]">
                                        ${isScanning ? `
                                            <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-indigo-50 text-indigo-700 font-semibold text-[11px]">
                                                <i class="fa-solid fa-wave-square fa-beat"></i> Scanning Uploaded Audio...
                                            </span>
                                        ` : !scanRes ? `
                                            <button type="button" onclick="triggerAudioCompositionScan('${song.id}')"
                                                class="px-3 py-1.5 rounded-md bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-indigo-200 font-semibold text-[11px] inline-flex items-center gap-1.5 transition cursor-pointer">
                                                <i class="fa-solid fa-wave-square"></i>
                                                <span>Scan Audio / Composition</span>
                                            </button>
                                        ` : scanRes.error ? `
                                            <div class="p-2 rounded bg-red-50 border border-red-200 text-red-700 text-[10px]">
                                                ${scanRes.error}
                                            </div>
                                        ` : scanRes.matchStatus === 'exact_live' ? `
                                            <div class="p-2.5 rounded-lg bg-red-50 border border-red-200 text-red-800 space-y-1">
                                                <div class="font-bold text-[11px] flex items-center gap-1">
                                                    <i class="fa-solid fa-triangle-exclamation text-red-600"></i>
                                                    <span>Same Audio Already Live!</span>
                                                </div>
                                                <div class="text-[10px] text-red-700 leading-snug">
                                                    Original: <strong>${scanRes.matchedTitle}</strong> (${scanRes.matchedArtist})
                                                    ${scanRes.matchedLabel ? `<br>Label: <strong>${scanRes.matchedLabel}</strong>` : ''}
                                                </div>
                                                <div class="flex flex-wrap gap-1.5 pt-1">
                                                    ${scanRes.directUrl ? `
                                                        <a href="${scanRes.directUrl}" target="_blank"
                                                            class="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-red-600 text-white font-bold text-[10px] hover:bg-red-700">
                                                            <i class="fa-solid fa-arrow-up-right-from-square"></i> Open Live Track
                                                        </a>
                                                    ` : ''}
                                                    ${scanRes.odesliPageUrl ? `
                                                        <a href="${scanRes.odesliPageUrl}" target="_blank"
                                                            class="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-white border border-red-300 text-red-700 font-bold text-[10px]">
                                                            All DSP Links &nearr;
                                                        </a>
                                                    ` : ''}
                                                </div>
                                            </div>
                                        ` : scanRes.matchStatus === 'composition_match' ? `
                                            <div class="p-2.5 rounded-lg bg-amber-50 border border-amber-300 text-amber-900 space-y-1">
                                                <div class="font-bold text-[11px] flex items-center gap-1">
                                                    <i class="fa-solid fa-music text-amber-600"></i>
                                                    <span>Composition / Cover Match!</span>
                                                </div>
                                                <div class="text-[10px] text-amber-800 leading-snug">
                                                    Matched Dhun: <strong>${scanRes.matchedTitle}</strong> by <strong>${scanRes.matchedArtist}</strong>
                                                    ${scanRes.matchedLabel ? `<br>Original Label: <strong>${scanRes.matchedLabel}</strong>` : ''}
                                                </div>
                                                <div class="flex flex-wrap gap-1.5 pt-1">
                                                    ${scanRes.directUrl ? `
                                                        <a href="${scanRes.directUrl}" target="_blank"
                                                            class="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-amber-600 text-white font-bold text-[10px] hover:bg-amber-700">
                                                            <i class="fa-solid fa-headphones"></i> Listen Original Link
                                                        </a>
                                                    ` : ''}
                                                    ${scanRes.odesliPageUrl ? `
                                                        <a href="${scanRes.odesliPageUrl}" target="_blank"
                                                            class="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-white border border-amber-400 text-amber-900 font-bold text-[10px]">
                                                            All DSPs &nearr;
                                                        </a>
                                                    ` : ''}
                                                </div>
                                            </div>
                                        ` : `
                                            <div class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-emerald-50 border border-emerald-200 text-emerald-700 font-bold text-[11px]">
                                                <i class="fa-solid fa-circle-check"></i>
                                                <span>Original Audio — No Match</span>
                                            </div>
                                        `}
                                    </td>

                                    <td class="py-4 px-4">
                                        <div class="font-bold text-gray-800">${song.label}</div>
                                        <div class="text-[11px] text-gray-500">${song.uploadedByEmail}</div>
                                    </td>

                                    <td class="py-4 px-4">
                                        <div class="text-gray-700 font-medium">${song.submittedDate}</div>
                                        <span class="inline-block mt-1 px-3 py-0.5 rounded-full text-[10px] font-bold bg-[#0dcaf0] text-white">
                                            ${song.daysAgoText}
                                        </span>
                                    </td>

                                    <td class="py-4 px-4">
                                        <div class="inline-flex rounded-md overflow-hidden shadow-xs">
                                            <button type="button" onclick="openApprovalSongDetailsModal('${song.id}')"
                                                class="bg-[#0dcaf0] hover:bg-[#0bacce] text-gray-900 px-3 py-2 text-xs font-semibold flex items-center gap-1 transition">
                                                <i class="fa-regular fa-eye"></i>
                                                <span>View</span>
                                            </button>

                                            <button type="button" onclick="approveAndMoveToSongs('${song.id}')"
                                                class="bg-[#198754] hover:bg-[#157347] text-white px-3 py-2 text-xs font-semibold flex items-center gap-1 transition">
                                                <i class="fa-solid fa-check"></i>
                                                <span>Approve</span>
                                            </button>

                                            <button type="button" onclick="rejectAndRemoveFromQueue('${song.id}')"
                                                class="bg-[#dc3545] hover:bg-[#bb2d3b] text-white px-3 py-2 text-xs font-semibold flex items-center gap-1 transition">
                                                <i class="fa-solid fa-xmark"></i>
                                                <span>Reject</span>
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            `;
                        }).join('')}
                    </tbody>
                </table>
            </div>

            <div class="flex flex-wrap items-center justify-between gap-4 pt-4 mt-4 border-t border-gray-200 text-xs text-gray-600">
                <div>
                    Showing <span class="font-medium">${totalEntries === 0 ? 0 : startIndex + 1}</span> to <span class="font-medium">${endIndex}</span> of <span class="font-medium">${totalEntries}</span> ${totalEntries === 1 ? 'entry' : 'entries'}
                </div>

                <div class="inline-flex items-center rounded-md overflow-hidden border border-gray-200 select-none">
                    <button type="button" onclick="goToApprovalPage(1)" ${approvalCurrentPage === 1 ? 'disabled' : ''}
                        class="px-2.5 py-1.5 border-r border-gray-200 ${approvalCurrentPage === 1 ? 'bg-gray-100 text-gray-400 cursor-not-allowed' : 'bg-white text-gray-600 hover:bg-gray-50'}">
                        &laquo;
                    </button>
                    <button type="button" onclick="goToApprovalPage(${approvalCurrentPage - 1})" ${approvalCurrentPage === 1 ? 'disabled' : ''}
                        class="px-2.5 py-1.5 border-r border-gray-200 ${approvalCurrentPage === 1 ? 'bg-gray-100 text-gray-400 cursor-not-allowed' : 'bg-white text-gray-600 hover:bg-gray-50'}">
                        &lsaquo;
                    </button>
                    <button class="px-3 py-1.5 font-semibold bg-[#e5a93c] text-white">${approvalCurrentPage}</button>
                    <button type="button" onclick="goToApprovalPage(${approvalCurrentPage + 1})" ${approvalCurrentPage === totalPages ? 'disabled' : ''}
                        class="px-2.5 py-1.5 border-l border-gray-200 ${approvalCurrentPage === totalPages ? 'bg-gray-100 text-gray-400 cursor-not-allowed' : 'bg-white text-gray-600 hover:bg-gray-50'}">
                        &rsaquo;
                    </button>
                    <button type="button" onclick="goToApprovalPage(${totalPages})" ${approvalCurrentPage === totalPages ? 'disabled' : ''}
                        class="px-2.5 py-1.5 border-l border-gray-200 ${approvalCurrentPage === totalPages ? 'bg-gray-100 text-gray-400 cursor-not-allowed' : 'bg-white text-gray-600 hover:bg-gray-50'}">
                        &raquo;
                    </button>
                </div>
            </div>
        </div>

        <!-- SONG DETAILS CENTERED MODAL -->
        ${activeModalSong ? renderApprovalSongDetailsModalHTML(activeModalSong) : ''}
    `;

    document.getElementById('mainContent').innerHTML = html;
}

async function triggerAudioCompositionScan(approvalId) {
    const queue = getPendingApprovalsQueue();
    const item = queue.find(x => x.id === approvalId);
    if (!item) return;

    dspScanningApprovalId = approvalId;
    renderApprovalsPage(currentUser.role);

    try {
        let audioBase64 = '';
        const cached = window.swarLiveMediaFiles && item.songRefId && window.swarLiveMediaFiles[item.songRefId];
        if (cached && cached.audioFile) {
            audioBase64 = await sliceWavToBase64Sample(cached.audioFile);
        } else if (item.songRefId) {
            audioBase64 = await getAudioSampleFromIndexedDB(item.songRefId);
        }

        if (!audioBase64) {
            dspScanResultsByApprovalId[approvalId] = {
                error: 'Is purane song ka audio sample stored nahi hai. Naye upload hone wale har song ka audio automatic scan hoga.'
            };
            return;
        }

        const res = await fetch('/api/pdl-proxy', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                action: 'scan_audio_composition',
                audioBase64,
                artist: item.mainArtistTrack || item.mainArtistAlbum || ''
            })
        });
        const data = await res.json();
        dspScanResultsByApprovalId[approvalId] = data;
    } catch (err) {
        dspScanResultsByApprovalId[approvalId] = { error: err.message };
    } finally {
        dspScanningApprovalId = null;
        renderApprovalsPage(currentUser.role);
    }
}

function renderApprovalSongDetailsModalHTML(song) {
    const metadataRows = [
        ['CRBT Cut Name', song.crbtCutName],
        ['Language', song.language],
        ['Album Type', song.albumType],
        ['Content Type', song.contentType],
        ['Genre', song.genre],
        ['Sub-Genre', song.subGenre],
        ['Mood', song.mood],
        ['Main Artist (Album)', song.mainArtistAlbum],
        ['Main Artist (Track)', song.mainArtistTrack],
        ['Featuring Artist', song.featuringArtist],
        ['Composer', song.composer],
        ['Lyricist', song.lyricist],
        ['Label', song.label],
        ['ISRC', song.isrc || '- (Approve par Pool se milega)'],
        ['UPC/EAN', song.upc || '- (PDL se copy hokar aayega)'],
        ['Parental Advisory', song.parentalAdvisory],
        ['Is Instrumental', song.isInstrumental],
        ['Go Live Date', song.goLiveDate],
        ['C-Line', song.cLine],
        ['P-Line', song.pLine]
    ];

    return `
        <div onclick="closeApprovalSongDetailsModal()" class="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
            <div onclick="event.stopPropagation()" class="bg-white rounded-xl shadow-2xl max-w-3xl w-full max-h-[90vh] flex flex-col overflow-hidden border border-gray-200">
                <div class="px-6 py-4 border-b border-gray-200 flex items-center justify-between bg-white">
                    <h3 class="text-lg font-bold text-gray-800">Song Details</h3>
                    <button type="button" onclick="closeApprovalSongDetailsModal()" class="text-gray-400 hover:text-gray-700 text-xl">
                        <i class="fa-solid fa-xmark"></i>
                    </button>
                </div>

                <div class="p-6 overflow-y-auto grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div>
                        <img src="${song.coverUrl}" alt="${song.title}"
                            class="w-full aspect-square object-cover rounded-lg shadow-sm border border-gray-200">
                    </div>

                    <div class="md:col-span-2">
                        <h4 class="text-xl font-bold text-gray-800">${song.title}</h4>
                        <p class="text-xs text-gray-500 mt-0.5 mb-3">From: ${song.album}</p>

                        <table class="w-full text-left border-collapse border border-gray-200 text-xs">
                            <tbody>
                                ${metadataRows.map(([label, val]) => `
                                    <tr class="border-b border-gray-200">
                                        <td class="py-1.5 px-3 font-bold text-gray-700 bg-gray-50/60 w-44 border-r border-gray-200">${label}</td>
                                        <td class="py-1.5 px-3 text-gray-700">${val || '-'}</td>
                                    </tr>
                                `).join('')}
                            </tbody>
                        </table>
                    </div>
                </div>

                <div class="px-6 py-3.5 border-t border-gray-200 bg-white flex flex-wrap items-center justify-end gap-2.5">
                    <button type="button" onclick="downloadPendingAudioWAV('${song.title}')"
                        class="px-4 py-2 rounded-md bg-[#dfa338] hover:bg-[#c98f28] text-white text-xs font-semibold flex items-center gap-1.5 transition">
                        <i class="fa-solid fa-download"></i>
                        <span>Download Audio (WAV)</span>
                    </button>

                    <a href="${song.coverUrl}" download="${song.title}_Poster.jpg" target="_blank"
                        class="px-4 py-2 rounded-md bg-[#6c757d] hover:bg-[#5c636a] text-white text-xs font-semibold flex items-center gap-1.5 transition">
                        <i class="fa-solid fa-download"></i>
                        <span>Download Poster</span>
                    </a>

                    <button type="button" onclick="closeApprovalSongDetailsModal()"
                        class="px-4 py-2 rounded-md bg-gray-100 hover:bg-gray-200 text-gray-700 text-xs font-semibold transition">
                        Close
                    </button>
                </div>
            </div>
        </div>
    `;
}

function openApprovalSongDetailsModal(songId) {
    viewingApprovalSongId = songId;
    renderApprovalsPage(currentUser.role);
}

function closeApprovalSongDetailsModal() {
    viewingApprovalSongId = null;
    renderApprovalsPage(currentUser.role);
}

function searchApprovalsQueue(val) {
    approvalSearchTerm = val;
    approvalCurrentPage = 1;
    renderApprovalsPage(currentUser.role);
}

function changeApprovalLimit(val) {
    approvalEntriesLimit = Number(val);
    approvalCurrentPage = 1;
    renderApprovalsPage(currentUser.role);
}

function goToApprovalPage(pageNum) {
    approvalCurrentPage = pageNum;
    renderApprovalsPage(currentUser.role);
}

function downloadPendingAudioWAV(title) {
    alert(`Downloading Master WAV file for "${title}"...`);
}

function approveAndMoveToSongs(songId) {
    const queue = getPendingApprovalsQueue();
    const songIndex = queue.findIndex(s => s.id === songId);
    if (songIndex === -1) return;

    const approvedSong = queue[songIndex];

    const songsCatalog = typeof getSongsCatalog === 'function'
        ? getSongsCatalog()
        : JSON.parse(localStorage.getItem('swarFilmsSongsCatalogV3') || '[]');

    const existingIdx = songsCatalog.findIndex(s =>
        (approvedSong.songRefId && s.id === approvedSong.songRefId) ||
        ((s.title || '').toLowerCase() === (approvedSong.title || '').toLowerCase() && s.status === 'Pending Approval')
    );

    const targetSongObj = existingIdx !== -1 ? songsCatalog[existingIdx] : {
        id: approvedSong.songRefId || ('SNG-' + Date.now()),
        title: approvedSong.title,
        artist: approvedSong.mainArtistTrack
    };

    const finalUPC = (approvedSong.upc && approvedSong.upc !== '-')
        ? approvedSong.upc
        : (existingIdx !== -1 && songsCatalog[existingIdx].upc && songsCatalog[existingIdx].upc !== '-'
            ? songsCatalog[existingIdx].upc
            : '-');

    let finalISRC = (approvedSong.isrc && approvedSong.isrc !== '-')
        ? approvedSong.isrc
        : (existingIdx !== -1 && songsCatalog[existingIdx].isrc && songsCatalog[existingIdx].isrc !== '-'
            ? songsCatalog[existingIdx].isrc
            : '');

    if (!finalISRC) {
        if (typeof allocateNextAvailableIsrcFromPool === 'function') {
            finalISRC = allocateNextAvailableIsrcFromPool(targetSongObj);
        }
        if (!finalISRC) {
            alert('ISRC Pool mein koi Available ISRC code nahi bacha hai! Pehle ISRC Management mein jakar "+ Add ISRC Range" se ISRC add karein.');
            return;
        }
    } else if (typeof markManualIsrcAsAssignedInPool === 'function') {
        markManualIsrcAsAssignedInPool(finalISRC, targetSongObj);
    }

    queue.splice(songIndex, 1);
    savePendingApprovalsQueue(queue);

    if (existingIdx !== -1) {
        songsCatalog[existingIdx].status = 'Approved';
        songsCatalog[existingIdx].upc = finalUPC;
        songsCatalog[existingIdx].isrc = finalISRC;
    } else {
        songsCatalog.unshift({
            id: targetSongObj.id,
            title: approvedSong.title,
            album: approvedSong.album,
            artist: approvedSong.mainArtistTrack,
            lyricist: approvedSong.lyricist,
            composer: approvedSong.composer,
            upc: finalUPC,
            isrc: finalISRC,
            status: 'Approved',
            takedownReason: '',
            takedownDate: '',
            takedownBy: '',
            uploadedDate: approvedSong.submittedDate,
            uploadedBy: approvedSong.label,
            ownerTier: 'label',
            parentLabel: approvedSong.label,
            coverUrl: approvedSong.coverUrl
        });
    }

    if (typeof saveSongsCatalog === 'function') {
        saveSongsCatalog(songsCatalog);
    } else {
        localStorage.setItem('swarFilmsSongsCatalogV3', JSON.stringify(songsCatalog));
    }

    viewingApprovalSongId = null;
    renderApprovalsPage(currentUser.role);
    alert(`"${approvedSong.title}" Approved!\n\n• Assigned Sequential ISRC: ${finalISRC}\n• UPC: ${finalUPC === '-' ? 'Blank (PDL se copy hokar aayega)' : finalUPC}\n• Ab ye gaana "Songs" section mein Approved dikhega.`);
}

function rejectAndRemoveFromQueue(songId) {
    const queue = getPendingApprovalsQueue();
    const songIndex = queue.findIndex(s => s.id === songId);
    if (songIndex === -1) return;

    const reason = prompt(`"${queue[songIndex].title}" ko Reject karne ka kaaran likhein:`);
    if (reason === null) return;

    const rejectedSong = queue[songIndex];
    queue.splice(songIndex, 1);
    savePendingApprovalsQueue(queue);

    const songsCatalog = typeof getSongsCatalog === 'function'
        ? getSongsCatalog()
        : JSON.parse(localStorage.getItem('swarFilmsSongsCatalogV3') || '[]');
    const updatedSongs = songsCatalog.filter(s =>
        !((s.title || '').toLowerCase() === (rejectedSong.title || '').toLowerCase() && s.status === 'Pending Approval')
    );
    localStorage.setItem('swarFilmsSongsCatalogV3', JSON.stringify(updatedSongs));

    viewingApprovalSongId = null;
    renderApprovalsPage(currentUser.role);
    alert(`"${rejectedSong.title}" Rejected & Removed from Approvals Queue.\nReason: ${reason || 'Metadata/Artwork issue'}`);
}
