// Swar Films - Approvals Queue (Clean Error-Free Version)
const DEFAULT_PENDING_APPROVALS = [
    {
        id: 'APR-101',
        songRefId: '',
        title: 'Datna Roj Ki Dawai Margi',
        album: 'Datna Roj Ki Dawai Margi',
        crbtCutName: 'Datna Roj Ki Dawai Margi',
        language: 'Haryanvi',
        albumType: 'Single',
        contentType: 'Audio',
        genre: 'Hindu Devotional',
        subGenre: 'Bhajan',
        mood: 'Spiritual',
        mainArtistAlbum: 'Pardeep Sisariya',
        mainArtistTrack: 'Pardeep Sisariya',
        featuringArtist: '-',
        composer: 'Pawan Saini',
        lyricist: 'Chhaju Ram',
        label: 'PBH Music',
        uploadedByEmail: 'pbhaudio05@gmail.com',
        isrc: '-',
        upc: '-',
        parentalAdvisory: 'Not Explicit',
        isInstrumental: 'No',
        goLiveDate: '2026-12-21',
        cLine: 'PBH Music',
        pLine: 'PBH Music',
        submittedDate: 'Dec 19, 2026',
        daysAgoText: '0 days ago',
        isOverdue: false,
        coverUrl: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=400&q=80'
    },
    {
        id: 'APR-102',
        songRefId: '',
        title: 'Bas Kaam Bataye Ja Se',
        album: 'Bas Kaam Bataye Ja Se',
        crbtCutName: 'Bas Kaam Bataye Ja Se',
        language: 'Haryanvi',
        albumType: 'Single',
        contentType: 'Audio',
        genre: 'Folk',
        subGenre: 'Lokgeet',
        mood: 'Peppy',
        mainArtistAlbum: 'Ajesh Kumar',
        mainArtistTrack: 'Ajesh Kumar',
        featuringArtist: '-',
        composer: 'Swar Films Studio',
        lyricist: 'Ajesh Kumar',
        label: 'Swar Films Originals',
        uploadedByEmail: 'originals@swarfilms.com',
        isrc: '-',
        upc: '-',
        parentalAdvisory: 'Not Explicit',
        isInstrumental: 'No',
        goLiveDate: '2026-12-24',
        cLine: 'Swar Films',
        pLine: 'Swar Films',
        submittedDate: 'Dec 19, 2026',
        daysAgoText: '0 days ago',
        isOverdue: false,
        coverUrl: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&w=400&q=80'
    }
];

function getPendingApprovalsQueue() {
    let queue = [];
    try {
        const saved = localStorage.getItem('swarFilmsPendingApprovalsV2');
        queue = saved ? JSON.parse(saved) : [...DEFAULT_PENDING_APPROVALS];
    } catch (err) {
        queue = [...DEFAULT_PENDING_APPROVALS];
    }

    // Auto-sync Pending Approval songs from Songs Catalog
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
                    crbtCutName: s.title,
                    language: 'Haryanvi',
                    albumType: 'Single',
                    contentType: 'Audio',
                    genre: 'Folk',
                    subGenre: 'Lokgeet',
                    mood: 'Romantic',
                    mainArtistAlbum: s.artist || '-',
                    mainArtistTrack: s.artist || '-',
                    featuringArtist: '-',
                    composer: s.composer || 'Swar Films Studio',
                    lyricist: s.lyricist || 'Traditional',
                    label: s.uploadedBy || 'Swar Films',
                    uploadedByEmail: 'sublabel@swarfilms.com',
                    isrc: s.isrc || '-',
                    upc: s.upc || '-',
                    parentalAdvisory: 'Not Explicit',
                    isInstrumental: 'No',
                    goLiveDate: '2026-12-25',
                    cLine: s.uploadedBy || 'Swar Films',
                    pLine: s.uploadedBy || 'Swar Films',
                    submittedDate: s.uploadedDate || 'Dec 19, 2026',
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
                        class="border border-gray-300 rounded-md px-3 py-1.5 w-56 focus:outline-none focus:border-amber-500">
                </div>
            </div>

            <div class="overflow-x-auto">
                <table class="w-full text-left border-collapse">
                    <thead>
                        <tr class="bg-[#f8f9fa] text-gray-700 text-[12px] font-bold border-b border-gray-200">
                            <th class="py-3 px-4 w-36"></th>
                            <th class="py-3 px-4">Song Details</th>
                            <th class="py-3 px-4">Artist</th>
                            <th class="py-3 px-4">Genre</th>
                            <th class="py-3 px-4">Uploaded By</th>
                            <th class="py-3 px-4">Submitted</th>
                            <th class="py-3 px-4">Actions</th>
                        </tr>
                    </thead>
                    <tbody class="divide-y divide-gray-100 text-[12px]">
                        ${paginatedRows.length === 0 ? `
                            <tr>
                                <td colspan="7" class="py-10 text-center text-gray-400">
                                    Abhi koi pending song approval ke liye nahi hai.
                                </td>
                            </tr>
                        ` : paginatedRows.map(song => `
                            <tr class="hover:bg-gray-50/70 transition align-top">
                                <td class="py-4 px-4">
                                    <img src="${song.coverUrl}" alt="${song.title}"
                                        class="w-28 h-28 object-cover rounded-md shadow-sm border border-gray-200 bg-gray-100">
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
                                        <button onclick="openApprovalSongDetailsModal('${song.id}')"
                                            class="bg-[#0dcaf0] hover:bg-[#0bacce] text-gray-900 px-3 py-2 text-xs font-semibold flex items-center gap-1 transition">
                                            <i class="fa-regular fa-eye"></i>
                                            <span>View</span>
                                        </button>

                                        <button onclick="approveAndMoveToSongs('${song.id}')"
                                            class="bg-[#198754] hover:bg-[#157347] text-white px-3 py-2 text-xs font-semibold flex items-center gap-1 transition">
                                            <i class="fa-solid fa-check"></i>
                                            <span>Approve</span>
                                        </button>

                                        <button onclick="rejectAndRemoveFromQueue('${song.id}')"
                                            class="bg-[#dc3545] hover:bg-[#bb2d3b] text-white px-3 py-2 text-xs font-semibold flex items-center gap-1 transition">
                                            <i class="fa-solid fa-xmark"></i>
                                            <span>Reject</span>
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>

            <div class="flex flex-wrap items-center justify-between gap-4 pt-4 mt-4 border-t border-gray-200 text-xs text-gray-600">
                <div>
                    Showing <span class="font-medium">${totalEntries === 0 ? 0 : startIndex + 1}</span> to <span class="font-medium">${endIndex}</span> of <span class="font-medium">${totalEntries}</span> ${totalEntries === 1 ? 'entry' : 'entries'}
                </div>

                <div class="inline-flex items-center rounded-md overflow-hidden border border-gray-200 select-none">
                    <button onclick="goToApprovalPage(1)" ${approvalCurrentPage === 1 ? 'disabled' : ''}
                        class="px-2.5 py-1.5 border-r border-gray-200 ${approvalCurrentPage === 1 ? 'bg-gray-100 text-gray-400 cursor-not-allowed' : 'bg-white text-gray-600 hover:bg-gray-50'}">
                        &laquo;
                    </button>
                    <button onclick="goToApprovalPage(${approvalCurrentPage - 1})" ${approvalCurrentPage === 1 ? 'disabled' : ''}
                        class="px-2.5 py-1.5 border-r border-gray-200 ${approvalCurrentPage === 1 ? 'bg-gray-100 text-gray-400 cursor-not-allowed' : 'bg-white text-gray-600 hover:bg-gray-50'}">
                        &lsaquo;
                    </button>
                    <button class="px-3 py-1.5 font-semibold bg-[#e5a93c] text-white">${approvalCurrentPage}</button>
                    <button onclick="goToApprovalPage(${approvalCurrentPage + 1})" ${approvalCurrentPage === totalPages ? 'disabled' : ''}
                        class="px-2.5 py-1.5 border-l border-gray-200 ${approvalCurrentPage === totalPages ? 'bg-gray-100 text-gray-400 cursor-not-allowed' : 'bg-white text-gray-600 hover:bg-gray-50'}">
                        &rsaquo;
                    </button>
                    <button onclick="goToApprovalPage(${totalPages})" ${approvalCurrentPage === totalPages ? 'disabled' : ''}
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
        ['ISRC', song.isrc],
        ['UPC/EAN', song.upc],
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
                    <button onclick="closeApprovalSongDetailsModal()" class="text-gray-400 hover:text-gray-700 text-xl">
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

    queue.splice(songIndex, 1);
    savePendingApprovalsQueue(queue);

    const songsCatalog = typeof getSongsCatalog === 'function'
        ? getSongsCatalog()
        : JSON.parse(localStorage.getItem('swarFilmsSongsCatalogV3') || '[]');

    const generatedUPC = approvedSong.upc && approvedSong.upc !== '-'
        ? approvedSong.upc
        : '890973429' + Math.floor(1000 + Math.random() * 9000);
    const generatedISRC = approvedSong.isrc && approvedSong.isrc !== '-'
        ? approvedSong.isrc
        : 'IN5SK260' + Math.floor(4000 + Math.random() * 5000);

    const existingIdx = songsCatalog.findIndex(s =>
        (approvedSong.songRefId && s.id === approvedSong.songRefId) ||
        ((s.title || '').toLowerCase() === (approvedSong.title || '').toLowerCase() && s.status === 'Pending Approval')
    );

    if (existingIdx !== -1) {
        songsCatalog[existingIdx].status = 'Approved';
        songsCatalog[existingIdx].upc = generatedUPC;
        songsCatalog[existingIdx].isrc = generatedISRC;
    } else {
        songsCatalog.unshift({
            id: 'SNG-' + Date.now(),
            title: approvedSong.title,
            album: approvedSong.album,
            artist: approvedSong.mainArtistTrack,
            lyricist: approvedSong.lyricist,
            composer: approvedSong.composer,
            upc: generatedUPC,
            isrc: generatedISRC,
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
    alert(`"${approvedSong.title}" Approved!\n\n• Approvals Queue se hata diya gaya hai.\n• Assigned ISRC: ${generatedISRC}\n• Ab ye gaana "Songs" section mein Approved dikhega.`);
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