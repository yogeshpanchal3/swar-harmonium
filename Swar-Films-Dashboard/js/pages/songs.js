// Swar Films - Songs Management (25 Entries Per Page + Takedown Reason Modal + Permanent Delete)
function generateInitialSongsCatalog() {
    const baseTracks = [
        {
            title: 'Jhandeyan Ne Raunka Lagaiyan Paunahariya',
            album: 'Jhandeyan Ne Raunka Lagaiyan Paunahariya',
            artist: 'Mamta',
            upc: '8909734289236',
            isrc: 'IN5SK2603934',
            uploadedDate: 'Dec 18, 2026',
            uploadedBy: 'JB Music',
            coverUrl: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=300&q=80'
        },
        {
            title: 'Ho Ghar Wale Shak Karde Mainu Ram Japan Na Dinde',
            album: 'Ho Ghar Wale Shak Karde Mainu Ram Japan Na Dinde',
            artist: 'Mamta',
            upc: '8909734292939',
            isrc: 'IN5SK2603935',
            uploadedDate: 'Dec 18, 2026',
            uploadedBy: 'JB Music',
            coverUrl: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&w=300&q=80'
        },
        {
            title: 'Raati Sochdi Guran Da Naam japna Hari Da Naam Japna',
            album: 'Raati Sochdi Guran Da Naam japna Hari Da Naam Japna',
            artist: 'Mamta',
            upc: '8909734292946',
            isrc: 'IN5SK2603936',
            uploadedDate: 'Dec 18, 2026',
            uploadedBy: 'JB Music',
            coverUrl: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=300&q=80'
        },
        {
            title: 'Naye Saal Pe Scooty',
            album: 'Naye Saal Pe Scooty',
            artist: 'Sandeep Habri , Moni Hooda',
            upc: '8909734246239',
            isrc: 'IN5SK2603919',
            uploadedDate: 'Dec 15, 2026',
            uploadedBy: 'Sandeep Habri Official',
            coverUrl: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=300&q=80'
        },
        {
            title: 'Bahu Falane Ki',
            album: 'Bahu Falane Ki',
            artist: 'Sharwan Balambiya, Payal Barman',
            upc: '8909734241340',
            isrc: 'INR8Z2600088',
            uploadedDate: 'Dec 15, 2026',
            uploadedBy: 'Bhajan Villa',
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
            coverUrl: 'https://images.unsplash.com/photo-1511379938547-c1f69419868d?auto=format&fit=crop&w=300&q=80'
        },
        {
            title: 'Jhanjar',
            album: 'Jhanjar',
            artist: 'Ajesh Kumar',
            upc: '8909734292960',
            isrc: 'IN5SK2603938',
            uploadedDate: 'Dec 12, 2026',
            uploadedBy: 'Swar Films Originals',
            coverUrl: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?auto=format&fit=crop&w=300&q=80'
        }
    ];

    const fullList = [];
    for (let i = 0; i < 65; i++) {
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
            takedownReason: '',
            takedownDate: '',
            takedownBy: '',
            uploadedDate: template.uploadedDate,
            uploadedBy: template.uploadedBy,
            coverUrl: template.coverUrl
        });
    }
    return fullList;
}

function getSongsCatalog() {
    const saved = localStorage.getItem('swarFilmsSongsCatalogV2');
    if (!saved) {
        const initial = generateInitialSongsCatalog();
        localStorage.setItem('swarFilmsSongsCatalogV2', JSON.stringify(initial));
        return initial;
    }
    return JSON.parse(saved);
}

function saveSongsCatalog(list) {
    localStorage.setItem('swarFilmsSongsCatalogV2', JSON.stringify(list));
}

let songsSearchQuery = '';
let songsEntriesLimit = 25;
let songsCurrentPage = 1;
let selectedSongIds = [];
let openActionMenuSongId = null;
let showUploadSongBox = false;
let takedownModalSongId = null;
let viewDetailsModalSongId = null;

function renderSongsPage(currentRole) {
    const allSongs = getSongsCatalog();

    // Search Filter
    const searchedSongs = allSongs.filter(s => {
        const q = songsSearchQuery.toLowerCase();
        return !q ||
            s.title.toLowerCase().includes(q) ||
            s.artist.toLowerCase().includes(q) ||
            s.upc.includes(q) ||
            s.isrc.toLowerCase().includes(q) ||
            s.uploadedBy.toLowerCase().includes(q) ||
            s.status.toLowerCase().includes(q);
    });

    // Pagination Calculations (25 songs per page)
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

    const html = `
        <!-- OPTIONAL UPLOAD NEW SONG FORM -->
        ${showUploadSongBox ? `
            <div class="bg-white rounded-xl p-5 shadow-md border border-emerald-300 mb-5">
                <div class="flex items-center justify-between mb-4 pb-2 border-b border-gray-100">
                    <h3 class="font-bold text-sm text-gray-800"><i class="fa-solid fa-cloud-arrow-up text-[#58a883] mr-1.5"></i> Upload New Release to Swar Films</h3>
                    <button onclick="toggleUploadSongForm()" class="text-gray-400 hover:text-gray-600"><i class="fa-solid fa-xmark"></i></button>
                </div>
                <form onsubmit="submitNewSongRelease(event)" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-xs">
                    <div>
                        <label class="block font-semibold text-gray-600 mb-1">Song Title</label>
                        <input type="text" id="upS_title" placeholder="e.g. Jhanjar" required class="w-full px-3 py-2 border rounded-md focus:outline-none focus:border-emerald-500">
                    </div>
                    <div>
                        <label class="block font-semibold text-gray-600 mb-1">Album / Movie Name</label>
                        <input type="text" id="upS_album" placeholder="Same as Song Title for Single" required class="w-full px-3 py-2 border rounded-md focus:outline-none focus:border-emerald-500">
                    </div>
                    <div>
                        <label class="block font-semibold text-gray-600 mb-1">Primary Artist (Singer)</label>
                        <input type="text" id="upS_artist" placeholder="e.g. Ajesh Kumar" required class="w-full px-3 py-2 border rounded-md focus:outline-none focus:border-emerald-500">
                    </div>
                    <div>
                        <label class="block font-semibold text-gray-600 mb-1">UPC Code (12-13 Digits)</label>
                        <input type="text" id="upS_upc" value="890973429${Math.floor(1000 + Math.random() * 9000)}" required class="w-full px-3 py-2 border rounded-md font-mono">
                    </div>
                    <div>
                        <label class="block font-semibold text-gray-600 mb-1">ISRC Code</label>
                        <input type="text" id="upS_isrc" value="IN5SK260${Math.floor(1000 + Math.random() * 9000)}" required class="w-full px-3 py-2 border rounded-md font-mono">
                    </div>
                    <div>
                        <label class="block font-semibold text-gray-600 mb-1">Cover Art URL (3000x3000 Square)</label>
                        <div class="flex gap-2">
                            <input type="url" id="upS_cover" value="https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=300&q=80" required class="w-full px-3 py-2 border rounded-md">
                            <button type="submit" class="bg-[#58a883] hover:bg-[#499370] text-white font-semibold px-4 py-2 rounded-md whitespace-nowrap">Submit</button>
                        </div>
                    </div>
                </form>
            </div>
        ` : ''}

        <!-- MAIN SONGS TABLE CARD -->
        <div class="bg-white rounded-xl shadow-sm border border-gray-100 p-5" onclick="closeSongDropdownOnOutsideClick(event)">
            <!-- Top Controls: Entries per page & Bulk Delete & Search -->
            <div class="flex flex-wrap items-center justify-between gap-4 mb-5">
                <div class="flex items-center gap-4">
                    <div class="flex flex-col text-xs text-gray-600">
                        <select onchange="changeSongsLimit(this.value)" class="border border-gray-300 rounded-md px-3 py-1.5 w-20 bg-white font-medium text-gray-700 focus:outline-none mb-1">
                            <option value="25" ${songsEntriesLimit == 25 ? 'selected' : ''}>25</option>
                            <option value="50" ${songsEntriesLimit == 50 ? 'selected' : ''}>50</option>
                            <option value="100" ${songsEntriesLimit == 100 ? 'selected' : ''}>100</option>
                        </select>
                        <span>entries per page</span>
                    </div>

                    ${selectedSongIds.length > 0 ? `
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

            <!-- Songs Table -->
            <div class="overflow-x-auto pb-28">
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
                                <td colspan="9" class="py-10 text-center text-gray-400">Koi song record nahi mila.</td>
                            </tr>
                        ` : paginatedSongs.map(song => `
                            <tr class="hover:bg-gray-50/70 transition align-top ${song.status === 'Takedown' ? 'bg-red-50/30' : ''}">
                                <!-- Row Checkbox -->
                                <td class="py-4 px-3">
                                    <input type="checkbox" ${selectedSongIds.includes(song.id) ? 'checked' : ''} onchange="toggleSingleSongSelect('${song.id}')"
                                        class="rounded border-gray-300 text-emerald-600 focus:ring-0 cursor-pointer">
                                </td>

                                <!-- Square Cover Art -->
                                <td class="py-3 px-3">
                                    <img src="${song.coverUrl}" alt="${song.title}"
                                        class="w-28 h-28 object-cover rounded-md shadow-sm border border-gray-200 bg-gray-100">
                                </td>

                                <!-- Song Details -->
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

                                <!-- Artist -->
                                <td class="py-4 px-3 text-gray-700 font-medium max-w-[140px]">
                                    ${song.artist}
                                </td>

                                <!-- UPC -->
                                <td class="py-4 px-3 text-gray-700 font-mono text-[12px]">
                                    ${song.upc}
                                </td>

                                <!-- ISRC -->
                                <td class="py-4 px-3 font-mono font-semibold text-[#d63384] text-[12px]">
                                    ${song.isrc}
                                </td>

                                <!-- Status Pill + View Reason Link -->
                                <td class="py-4 px-3">
                                    ${song.status === 'Approved'
                                        ? '<span class="px-2.5 py-1 rounded text-[11px] font-semibold bg-[#d1f2e4] text-[#198754]">Approved</span>'
                                        : `
                                            <div class="flex flex-col items-start gap-1">
                                                <span class="px-2.5 py-1 rounded text-[11px] font-bold bg-red-100 text-red-700">Takedown</span>
                                                <button onclick="openSongDetailsModal('${song.id}')" class="text-[10px] font-semibold text-red-600 underline hover:text-red-800">
                                                    View Reason
                                                </button>
                                            </div>
                                        `}
                                </td>

                                <!-- Uploaded Date + Label -->
                                <td class="py-4 px-3">
                                    <div class="text-gray-700 font-medium">${song.uploadedDate}</div>
                                    <div class="text-[11px] text-gray-400 mt-0.5">by ${song.uploadedBy}</div>
                                </td>

                                <!-- Actions 3-Dots Dropdown Menu -->
                                <td class="py-4 px-3 relative">
                                    <button onclick="toggleSongDropdown(event, '${song.id}')"
                                        class="w-7 h-8 rounded border ${openActionMenuSongId === song.id ? 'border-gray-800 bg-gray-100' : 'border-transparent hover:border-gray-300'} flex items-center justify-center text-gray-700 transition">
                                        <i class="fa-solid fa-ellipsis-vertical"></i>
                                    </button>

                                    ${openActionMenuSongId === song.id ? `
                                        <div onclick="event.stopPropagation()"
                                            class="absolute right-6 top-12 w-48 bg-white rounded-lg shadow-xl border border-gray-200 py-1.5 z-30 text-[12px] font-medium text-gray-700">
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

                                            <button onclick="exportSingleSongExcel('${song.id}', 'PDL')"
                                                class="w-full px-3.5 py-2 text-left hover:bg-gray-50 flex items-center gap-2.5">
                                                <i class="fa-regular fa-file-lines w-4 text-gray-500"></i>
                                                <span>Export to PDL</span>
                                            </button>

                                            ${song.status === 'Approved' ? `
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
                                            `}

                                            <button onclick="previewSongAudio('${song.id}')"
                                                class="w-full px-3.5 py-2 text-left hover:bg-gray-50 flex items-center gap-2.5">
                                                <i class="fa-solid fa-play w-4 text-gray-500"></i>
                                                <span>Preview</span>
                                            </button>

                                            <div class="border-t border-gray-100 my-1"></div>

                                            <button onclick="permanentDeleteSong('${song.id}')"
                                                class="w-full px-3.5 py-2 text-left hover:bg-red-50 text-[#dc3545] font-semibold flex items-center gap-2.5">
                                                <i class="fa-solid fa-trash-can w-4"></i>
                                                <span>Delete Permanently</span>
                                            </button>
                                        </div>
                                    ` : ''}
                                </td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>

            <!-- BOTTOM PAGINATION FOOTER -->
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

        <!-- 1. TAKEDOWN REASON POPUP MODAL -->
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
                            <div class="text-[11px] mt-0.5">ISRC: <span class="font-mono font-bold">${takedownTargetSong.isrc}</span> • Label: ${takedownTargetSong.uploadedBy}</div>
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
                            <label class="block font-bold text-gray-700 mb-1">Takedown Reason (Ye reason baad mein bhi dikhega) *</label>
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

        <!-- 2. SONG VIEW DETAILS MODAL (Shows Saved Takedown Reason Permanently) -->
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
                                <div class="mt-2">
                                    ${detailsTargetSong.status === 'Approved'
                                        ? '<span class="px-2.5 py-1 rounded text-[11px] font-bold bg-[#d1f2e4] text-[#198754]">Status: Approved (Live)</span>'
                                        : '<span class="px-2.5 py-1 rounded text-[11px] font-bold bg-red-100 text-red-700">Status: Takedown</span>'}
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
                            <div><span class="text-gray-500">Label:</span> <strong>${detailsTargetSong.uploadedBy}</strong></div>
                            <div><span class="text-gray-500">Uploaded Date:</span> <strong>${detailsTargetSong.uploadedDate}</strong></div>
                        </div>

                        <div class="pt-2 flex justify-between items-center">
                            <button onclick="permanentDeleteSong('${detailsTargetSong.id}')"
                                class="px-3.5 py-2 rounded-lg bg-red-50 hover:bg-red-100 text-red-600 font-semibold flex items-center gap-1.5">
                                <i class="fa-solid fa-trash-can"></i>
                                <span>Delete Permanently</span>
                            </button>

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
        ['Song Title', 'Album', 'Artist', 'UPC', 'ISRC', 'Status', 'Takedown Reason', 'Uploaded Date', 'Label'].join(','),
        ...toExport.map(s => [
            `"${s.title}"`, `"${s.album}"`, `"${s.artist}"`, s.upc, s.isrc, s.status, `"${s.takedownReason || ''}"`, `"${s.uploadedDate}"`, `"${s.uploadedBy}"`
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

    list.unshift({
        id: 'SNG-' + (100 + list.length + 1),
        title: document.getElementById('upS_title').value.trim(),
        album: document.getElementById('upS_album').value.trim(),
        artist: document.getElementById('upS_artist').value.trim(),
        lyricist: 'Swar Films Writer',
        composer: 'Swar Films Music',
        upc: document.getElementById('upS_upc').value.trim(),
        isrc: document.getElementById('upS_isrc').value.trim(),
        status: 'Approved',
        takedownReason: '',
        takedownDate: '',
        takedownBy: '',
        uploadedDate: today,
        uploadedBy: 'Swar Films',
        coverUrl: document.getElementById('upS_cover').value.trim()
    });

    saveSongsCatalog(list);
    showUploadSongBox = false;
    songsCurrentPage = 1;
    renderSongsPage(currentUser.role);
}

// TAKEDOWN MODAL & PERMANENT REASON STORAGE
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

// PERMANENT DELETE SONG FROM DASHBOARD
function permanentDeleteSong(songId) {
    openActionMenuSongId = null;
    const list = getSongsCatalog();
    const song = list.find(s => s.id === songId);
    if (!song) return;

    if (confirm(`WARNING: Kya aap "${song.title}" (${song.isrc}) ko dashboard se PERMANENTLY DELETE karna chahte hain?\nYe wapas recover nahi hoga!`)) {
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

    const csv = `Format,Song Title,Artist,UPC,ISRC,Label,Status,Takedown Reason\n${formatType},"${s.title}","${s.artist}",${s.upc},${s.isrc},"${s.uploadedBy}",${s.status},"${s.takedownReason || ''}"`;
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