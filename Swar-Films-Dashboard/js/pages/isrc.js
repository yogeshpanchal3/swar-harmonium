// Swar Films - ISRC Management (Exact Screenshot Layout + Working Add ISRC Range Modal + 25 Pagination)
function generateInitialISRCPool() {
    const sampleAssignments = [
        { song: 'Gaura Ferdi Hai Mala Tere Naam Di', artist: 'JB Music', dateShort: 'Dec 19, 2026 00:06', dateFull: '12/19/2026, 12:06:21 AM' },
        { song: 'Jadon Nachde Ne Bhole Baba Mere Jatan Nu Khalar Dinde Ne', artist: 'JB Music', dateShort: 'Dec 19, 2026 00:06', dateFull: '12/19/2026, 12:06:19 AM' },
        { song: 'Dungi Dungi Nadiyan Purana Paya Beda Kise Na Phadiyo Meri Baah', artist: 'JB Music', dateShort: 'Dec 19, 2026 00:06', dateFull: '12/19/2026, 12:06:16 AM' },
        { song: 'Nandi Pe Hoke Sawar Bhole Baba Aa Jana', artist: 'JB Music', dateShort: 'Dec 19, 2026 00:06', dateFull: '12/19/2026, 12:06:14 AM' },
        { song: 'Raati Sochdi Guran Da Naam japna Hari Da Naam Japna', artist: 'JB Music', dateShort: 'Dec 19, 2026 00:06', dateFull: '12/19/2026, 12:06:11 AM' },
        { song: 'Ho Ghar Wale Shak Karde Mainu Ram Japan Na Dinde', artist: 'JB Music', dateShort: 'Dec 19, 2026 00:06', dateFull: '12/19/2026, 12:06:08 AM' },
        { song: 'Jhandeyan Ne Raunka Lagaiyan Paunahariya', artist: 'JB Music', dateShort: 'Dec 19, 2026 00:06', dateFull: '12/19/2026, 12:06:05 AM' },
        { song: 'Soulmate', artist: 'Biddu Tyole Ala', dateShort: 'Dec 18, 2026 07:46', dateFull: '12/18/2026, 7:46:38 AM' },
        { song: 'Tu Aaja Jot Pe Kali Ri', artist: 'Naresh vidharthi official', dateShort: 'Dec 18, 2026 05:08', dateFull: '12/18/2026, 5:08:57 AM' },
        { song: 'Maa Kaali Chali', artist: 'Naresh vidharthi official', dateShort: 'Dec 18, 2026 05:08', dateFull: '12/18/2026, 5:08:55 AM' },
        { song: 'Pyar Baraber Ka', artist: 'Ajesh Kumar Official', dateShort: 'Dec 18, 2026 03:24', dateFull: '12/18/2026, 3:24:31 AM' },
        { song: 'Mohtarma', artist: 'Ajesh Kumar Official', dateShort: 'Dec 18, 2026 03:24', dateFull: '12/18/2026, 3:24:28 AM' },
        { song: 'Maang', artist: 'Ajesh Kumar Official', dateShort: 'Dec 18, 2026 03:24', dateFull: '12/18/2026, 3:24:24 AM' },
        { song: 'Manne Kalka Kahya kre', artist: 'Renu Panchal Official', dateShort: 'Dec 17, 2026 22:12', dateFull: '12/17/2026, 10:12:18 PM' },
        { song: 'Soch', artist: 'Nytgenmusic', dateShort: 'Dec 17, 2026 22:12', dateFull: '12/17/2026, 10:12:16 PM' }
    ];

    const pool = [];

    // 15 Available codes sabse upar taaki user turant Assign/Reserve test kar sake
    for (let a = 5015; a >= 5001; a--) {
        const numStr = String(a).padStart(5, '0');
        pool.push({
            id: 'ISRC-AV-' + a,
            compactCode: `IN5SK26${numStr}`,
            hyphenCode: `IN5SK-26-${numStr}`,
            status: 'Available',
            song: '',
            artist: '',
            assignedTo: '',
            assignedDateShort: '',
            assignedDateFull: ''
        });
    }

    // 60 Assigned codes (3940 down to 3881) taaki 25 per page par Page 1, 2, 3 live dikhein
    for (let i = 0; i < 60; i++) {
        const codeNum = 3940 - i;
        const numStr = String(codeNum).padStart(5, '0');
        const info = sampleAssignments[i % sampleAssignments.length];
        pool.push({
            id: 'ISRC-AS-' + codeNum,
            compactCode: `IN5SK26${numStr}`,
            hyphenCode: `IN5SK-26-${numStr}`,
            status: 'Assigned',
            song: info.song,
            artist: info.artist,
            assignedTo: `${info.song} (${info.artist})`,
            assignedDateShort: info.dateShort,
            assignedDateFull: info.dateFull
        });
    }

    return pool;
}

function getISRCList() {
    const saved = localStorage.getItem('swarFilmsISRCPool');
    if (!saved) {
        const initial = generateInitialISRCPool();
        localStorage.setItem('swarFilmsISRCPool', JSON.stringify(initial));
        return initial;
    }
    return JSON.parse(saved);
}

function saveISRCList(list) {
    localStorage.setItem('swarFilmsISRCPool', JSON.stringify(list));
}

let isrcSearchTerm = '';
let isrcEntriesLimit = 25;
let isrcCurrentPage = 1;
let isrcStatusFilter = 'ALL';
let showAddISRCModal = false;

function renderISRCPage() {
    const allCodes = getISRCList();

    const totalCount = allCodes.length;
    const availableCount = allCodes.filter(c => c.status === 'Available').length;
    const assignedCount = allCodes.filter(c => c.status === 'Assigned').length;
    const reservedCount = allCodes.filter(c => c.status === 'Reserved').length;

    // Top Table: Latest 10 Assigned ISRCs
    const recentAssigned = allCodes.filter(c => c.status === 'Assigned').slice(0, 10);

    // Bottom Table: Filtered Pool
    const filteredPool = allCodes.filter(c => {
        const matchesStatus = isrcStatusFilter === 'ALL' || c.status === isrcStatusFilter;
        const q = isrcSearchTerm.toLowerCase();
        const matchesSearch = !q ||
            c.hyphenCode.toLowerCase().includes(q) ||
            c.compactCode.toLowerCase().includes(q) ||
            c.assignedTo.toLowerCase().includes(q) ||
            c.status.toLowerCase().includes(q);
        return matchesStatus && matchesSearch;
    });

    // Pagination (25 per page)
    const totalPoolEntries = filteredPool.length;
    const totalPages = Math.max(1, Math.ceil(totalPoolEntries / isrcEntriesLimit));
    if (isrcCurrentPage > totalPages) isrcCurrentPage = totalPages;
    if (isrcCurrentPage < 1) isrcCurrentPage = 1;

    const startIndex = (isrcCurrentPage - 1) * isrcEntriesLimit;
    const endIndex = Math.min(startIndex + isrcEntriesLimit, totalPoolEntries);
    const paginatedPool = filteredPool.slice(startIndex, endIndex);

    const html = `
        <!-- 4 TOP KPI CARDS (Exact Screenshot Layout) -->
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <!-- Total ISRC Codes -->
            <div onclick="setISRCStatusFilter('ALL')" class="cursor-pointer bg-white rounded-xl p-5 shadow-sm border ${isrcStatusFilter === 'ALL' ? 'border-amber-400 ring-1 ring-amber-300' : 'border-gray-100'} flex items-center gap-4 hover:shadow transition">
                <div class="w-10 h-10 rounded-lg bg-amber-100 text-amber-600 flex items-center justify-center text-base">
                    <i class="fa-solid fa-database"></i>
                </div>
                <div>
                    <div class="text-xs text-gray-500 font-medium">Total ISRC Codes</div>
                    <div class="text-2xl font-bold text-gray-800 leading-tight mt-0.5">${totalCount.toLocaleString('en-IN')}</div>
                </div>
            </div>

            <!-- Available -->
            <div onclick="setISRCStatusFilter('Available')" class="cursor-pointer bg-white rounded-xl p-5 shadow-sm border ${isrcStatusFilter === 'Available' ? 'border-emerald-400 ring-1 ring-emerald-300' : 'border-gray-100'} flex items-center gap-4 hover:shadow transition">
                <div class="w-10 h-10 rounded-lg bg-emerald-100 text-emerald-600 flex items-center justify-center text-base">
                    <i class="fa-solid fa-square-check"></i>
                </div>
                <div>
                    <div class="text-xs text-gray-500 font-medium">Available</div>
                    <div class="text-2xl font-bold text-gray-800 leading-tight mt-0.5">${availableCount.toLocaleString('en-IN')}</div>
                </div>
            </div>

            <!-- Assigned -->
            <div onclick="setISRCStatusFilter('Assigned')" class="cursor-pointer bg-white rounded-xl p-5 shadow-sm border ${isrcStatusFilter === 'Assigned' ? 'border-cyan-400 ring-1 ring-cyan-300' : 'border-gray-100'} flex items-center gap-4 hover:shadow transition">
                <div class="w-10 h-10 rounded-lg bg-cyan-100 text-cyan-600 flex items-center justify-center text-base">
                    <i class="fa-solid fa-link"></i>
                </div>
                <div>
                    <div class="text-xs text-gray-500 font-medium">Assigned</div>
                    <div class="text-2xl font-bold text-gray-800 leading-tight mt-0.5">${assignedCount.toLocaleString('en-IN')}</div>
                </div>
            </div>

            <!-- Reserved -->
            <div onclick="setISRCStatusFilter('Reserved')" class="cursor-pointer bg-white rounded-xl p-5 shadow-sm border ${isrcStatusFilter === 'Reserved' ? 'border-yellow-400 ring-1 ring-yellow-300' : 'border-gray-100'} flex items-center gap-4 hover:shadow transition">
                <div class="w-10 h-10 rounded-lg bg-yellow-100 text-yellow-600 flex items-center justify-center text-base">
                    <i class="fa-solid fa-lock"></i>
                </div>
                <div>
                    <div class="text-xs text-gray-500 font-medium">Reserved</div>
                    <div class="text-2xl font-bold text-gray-800 leading-tight mt-0.5">${reservedCount.toLocaleString('en-IN')}</div>
                </div>
            </div>
        </div>

        <!-- TABLE 1: RECENT ISRC ASSIGNMENTS (Exact Screenshot Card) -->
        <div class="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            <div class="px-5 py-4 border-b border-gray-100">
                <h2 class="text-base font-bold text-gray-800">Recent ISRC Assignments</h2>
            </div>

            <div class="overflow-x-auto">
                <table class="w-full text-left border-collapse">
                    <thead>
                        <tr class="bg-[#f8f9fa] text-gray-700 text-[12px] font-bold border-b border-gray-200">
                            <th class="py-3 px-5">ISRC Code</th>
                            <th class="py-3 px-5">Song</th>
                            <th class="py-3 px-5">Artist</th>
                            <th class="py-3 px-5">Assigned Date</th>
                        </tr>
                    </thead>
                    <tbody class="divide-y divide-gray-100 text-[12px]">
                        ${recentAssigned.map(item => `
                            <tr class="hover:bg-gray-50/70 transition">
                                <td class="py-2.5 px-5 font-mono font-semibold text-[#d63384] text-[11px]">${item.compactCode}</td>
                                <td class="py-2.5 px-5 text-gray-700 font-medium">${item.song}</td>
                                <td class="py-2.5 px-5 text-gray-700">${item.artist}</td>
                                <td class="py-2.5 px-5 text-gray-600">${item.assignedDateShort}</td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
        </div>

        <!-- TABLE 2: ISRC POOL MANAGEMENT (25 Entries Per Page + 1-2-3 Pagination) -->
        <div class="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
            <div class="pb-4 mb-4 border-b border-gray-100 flex flex-wrap items-center justify-between gap-2">
                <h2 class="text-base font-bold text-gray-800">ISRC Pool Management</h2>
                ${isrcStatusFilter !== 'ALL' ? `
                    <button onclick="setISRCStatusFilter('ALL')" class="text-xs bg-gray-100 hover:bg-gray-200 px-3 py-1 rounded-md font-semibold text-gray-700">
                        Filter: ${isrcStatusFilter} <i class="fa-solid fa-xmark ml-1"></i>
                    </button>
                ` : ''}
            </div>

            <!-- Entries Per Page & Search -->
            <div class="flex flex-wrap items-center justify-between gap-4 mb-5">
                <div class="flex flex-col text-xs text-gray-600">
                    <select onchange="changeISRCLimit(this.value)" class="border border-gray-300 rounded-md px-3 py-1.5 w-20 bg-white font-medium text-gray-700 focus:outline-none mb-1">
                        <option value="25" ${isrcEntriesLimit == 25 ? 'selected' : ''}>25</option>
                        <option value="50" ${isrcEntriesLimit == 50 ? 'selected' : ''}>50</option>
                        <option value="100" ${isrcEntriesLimit == 100 ? 'selected' : ''}>100</option>
                    </select>
                    <span>entries per page</span>
                </div>

                <div class="flex flex-col text-xs">
                    <label class="text-gray-600 font-medium mb-1">Search:</label>
                    <input type="text" value="${isrcSearchTerm}" oninput="searchISRCPool(this.value)"
                        class="border border-gray-300 rounded-md px-3 py-1.5 w-56 focus:outline-none focus:border-amber-500">
                </div>
            </div>

            <!-- Pool Table -->
            <div class="overflow-x-auto">
                <table class="w-full text-left border-collapse">
                    <thead>
                        <tr class="bg-[#f8f9fa] text-gray-700 text-[12px] font-bold border-b border-gray-200">
                            <th class="py-3 px-4">ISRC Code</th>
                            <th class="py-3 px-4">Status</th>
                            <th class="py-3 px-4">Assigned To</th>
                            <th class="py-3 px-4">Assigned Date</th>
                            <th class="py-3 px-4 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody class="divide-y divide-gray-100 text-[12px]">
                        ${paginatedPool.length === 0 ? `
                            <tr>
                                <td colspan="5" class="py-8 text-center text-gray-400">Koi ISRC code nahi mila.</td>
                            </tr>
                        ` : paginatedPool.map(row => `
                            <tr class="hover:bg-gray-50/70 transition">
                                <td class="py-3 px-4 font-mono text-gray-700 font-medium">${row.hyphenCode}</td>
                                <td class="py-3 px-4">
                                    ${getISRCStatusPill(row.status)}
                                </td>
                                <td class="py-3 px-4 text-gray-700">
                                    ${row.assignedTo || '<span class="text-gray-400">—</span>'}
                                </td>
                                <td class="py-3 px-4 text-gray-600">
                                    ${row.assignedDateFull || '<span class="text-gray-400">—</span>'}
                                </td>
                                <td class="py-3 px-4 text-right space-x-1">
                                    ${row.status === 'Available' ? `
                                        <button onclick="assignISRCManual('${row.id}')" class="px-2.5 py-1 rounded bg-emerald-500 hover:bg-emerald-600 text-white text-[11px] font-semibold transition">
                                            Assign
                                        </button>
                                        <button onclick="toggleReserveISRC('${row.id}')" class="px-2.5 py-1 rounded bg-amber-500 hover:bg-amber-600 text-white text-[11px] font-semibold transition">
                                            Reserve
                                        </button>
                                    ` : row.status === 'Reserved' ? `
                                        <button onclick="toggleReserveISRC('${row.id}')" class="px-2.5 py-1 rounded bg-gray-600 hover:bg-gray-700 text-white text-[11px] font-semibold transition">
                                            Unreserve
                                        </button>
                                    ` : `
                                        <span class="text-[11px] text-gray-400">Locked</span>
                                    `}
                                </td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>

            <!-- BOTTOM PAGINATION FOOTER (25 Per Page + 1 2 3...) -->
            <div class="flex flex-wrap items-center justify-between gap-4 pt-4 mt-4 border-t border-gray-200 text-xs text-gray-600">
                <div>
                    Showing <span class="font-medium">${totalPoolEntries === 0 ? 0 : startIndex + 1}</span> to <span class="font-medium">${endIndex}</span> of <span class="font-medium">${totalPoolEntries.toLocaleString('en-IN')}</span> entries
                </div>

                <div class="inline-flex items-center rounded-md overflow-hidden border border-gray-200 select-none">
                    <button onclick="goToISRCPage(1)" ${isrcCurrentPage === 1 ? 'disabled' : ''}
                        class="px-2.5 py-1.5 border-r border-gray-200 ${isrcCurrentPage === 1 ? 'bg-gray-100 text-gray-400 cursor-not-allowed' : 'bg-white text-gray-600 hover:bg-gray-50'}">
                        &laquo;
                    </button>
                    <button onclick="goToISRCPage(${isrcCurrentPage - 1})" ${isrcCurrentPage === 1 ? 'disabled' : ''}
                        class="px-2.5 py-1.5 border-r border-gray-200 ${isrcCurrentPage === 1 ? 'bg-gray-100 text-gray-400 cursor-not-allowed' : 'bg-white text-gray-600 hover:bg-gray-50'}">
                        &lsaquo;
                    </button>

                    ${buildISRCPaginationButtons(isrcCurrentPage, totalPages)}

                    <button onclick="goToISRCPage(${isrcCurrentPage + 1})" ${isrcCurrentPage === totalPages ? 'disabled' : ''}
                        class="px-2.5 py-1.5 border-l border-gray-200 ${isrcCurrentPage === totalPages ? 'bg-gray-100 text-gray-400 cursor-not-allowed' : 'bg-white text-gray-600 hover:bg-gray-50'}">
                        &rsaquo;
                    </button>
                    <button onclick="goToISRCPage(${totalPages})" ${isrcCurrentPage === totalPages ? 'disabled' : ''}
                        class="px-2.5 py-1.5 border-l border-gray-200 ${isrcCurrentPage === totalPages ? 'bg-gray-100 text-gray-400 cursor-not-allowed' : 'bg-white text-gray-600 hover:bg-gray-50'}">
                        &raquo;
                    </button>
                </div>
            </div>
        </div>

        <!-- ADD ISRC RANGE MODAL POPUP (Exact Screenshot 3 Layout & Colors) -->
        ${showAddISRCModal ? `
            <div onclick="closeAddISRCModal()" class="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
                <div onclick="event.stopPropagation()" class="bg-white rounded-xl shadow-2xl max-w-md w-full overflow-hidden animate-fadeIn">
                    <!-- Modal Header -->
                    <div class="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
                        <h3 class="text-lg font-bold text-gray-800">Add ISRC Range</h3>
                        <button onclick="closeAddISRCModal()" class="text-gray-400 hover:text-gray-600 text-lg">
                            <i class="fa-solid fa-xmark"></i>
                        </button>
                    </div>

                    <!-- Modal Form -->
                    <form onsubmit="submitAddISRCRange(event)" class="p-6 space-y-4">
                        <div>
                            <label class="block text-xs font-semibold text-gray-700 mb-1">ISRC Prefix</label>
                            <input type="text" id="isrcPrefixInput" maxlength="5" placeholder="e.g., INA1X" required
                                class="w-full px-3.5 py-2.5 border border-gray-300 rounded-lg text-sm uppercase font-mono focus:outline-none focus:border-amber-500">
                            <p class="text-[11px] text-gray-500 mt-1">2 country code letters + 3 registrant code characters</p>
                        </div>

                        <div>
                            <label class="block text-xs font-semibold text-gray-700 mb-1">Year</label>
                            <input type="text" id="isrcYearInput" maxlength="2" value="26" required
                                class="w-full px-3.5 py-2.5 border border-gray-300 rounded-lg text-sm font-mono focus:outline-none focus:border-amber-500">
                            <p class="text-[11px] text-gray-500 mt-1">2-digit year code</p>
                        </div>

                        <div class="grid grid-cols-2 gap-4">
                            <div>
                                <label class="block text-xs font-semibold text-gray-700 mb-1">Start Number</label>
                                <input type="number" id="isrcStartInput" value="05001" min="1" max="99999" required
                                    class="w-full px-3.5 py-2.5 border border-gray-300 rounded-lg text-sm font-mono focus:outline-none focus:border-amber-500">
                            </div>
                            <div>
                                <label class="block text-xs font-semibold text-gray-700 mb-1">End Number</label>
                                <input type="number" id="isrcEndInput" value="05050" min="1" max="99999" required
                                    class="w-full px-3.5 py-2.5 border border-gray-300 rounded-lg text-sm font-mono focus:outline-none focus:border-amber-500">
                            </div>
                        </div>

                        <!-- Light Cyan Info Box (Exact Screenshot Match) -->
                        <div class="bg-[#cff4fc] text-[#055160] px-4 py-3 rounded-lg text-xs font-medium">
                            This will generate ISRC codes in the format: <span class="font-mono font-bold">PREFIX-YY-NNNNN</span>
                        </div>

                        <!-- Footer Buttons -->
                        <div class="pt-2 flex items-center justify-end gap-2.5">
                            <button type="button" onclick="closeAddISRCModal()"
                                class="px-4 py-2 rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-700 text-xs font-semibold transition">
                                Cancel
                            </button>
                            <button type="submit"
                                class="px-4 py-2 rounded-lg bg-[#e5a93c] hover:bg-[#d3972c] text-white text-xs font-semibold shadow-sm transition">
                                Add ISRC Range
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        ` : ''}
    `;

    document.getElementById('mainContent').innerHTML = html;
}

function getISRCStatusPill(status) {
    if (status === 'Available') {
        return '<span class="px-2.5 py-0.5 rounded text-[11px] font-semibold bg-[#d1f2e4] text-[#198754]">Available</span>';
    }
    if (status === 'Reserved') {
        return '<span class="px-2.5 py-0.5 rounded text-[11px] font-semibold bg-amber-100 text-amber-800">Reserved</span>';
    }
    return ''; // Screenshot mein Assigned rows ka status blank/clean hai
}

function buildISRCPaginationButtons(current, total) {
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
            <button onclick="goToISRCPage(${p})"
                class="px-3 py-1.5 font-semibold transition ${idx > 0 ? 'border-l border-gray-200' : ''} ${isActive ? 'bg-[#e5a93c] text-white' : 'bg-white text-gray-600 hover:bg-gray-50'}">
                ${p}
            </button>
        `;
    }).join('');
}

function goToISRCPage(pageNum) {
    isrcCurrentPage = pageNum;
    renderISRCPage();
}

function setISRCStatusFilter(status) {
    isrcStatusFilter = status;
    isrcCurrentPage = 1;
    renderISRCPage();
}

function searchISRCPool(val) {
    isrcSearchTerm = val;
    isrcCurrentPage = 1;
    renderISRCPage();
}

function changeISRCLimit(val) {
    isrcEntriesLimit = Number(val);
    isrcCurrentPage = 1;
    renderISRCPage();
}

function openAddISRCModal() {
    showAddISRCModal = true;
    renderISRCPage();
}

function closeAddISRCModal() {
    showAddISRCModal = false;
    renderISRCPage();
}

// Working Add ISRC Range Generator
function submitAddISRCRange(e) {
    e.preventDefault();
    const prefix = document.getElementById('isrcPrefixInput').value.trim().toUpperCase();
    const year = document.getElementById('isrcYearInput').value.trim().padStart(2, '0');
    const startNum = parseInt(document.getElementById('isrcStartInput').value, 10);
    const endNum = parseInt(document.getElementById('isrcEndInput').value, 10);

    if (prefix.length !== 5) {
        alert('ISRC Prefix 5 characters ka hona chahiye (jaise INA1X ya IN5SK).');
        return;
    }
    if (endNum < startNum) {
        alert('End Number, Start Number se bada ya barabar hona chahiye.');
        return;
    }
    if (endNum - startNum > 2000) {
        alert('Ek baar mein maximum 2,000 ISRC codes generate karein.');
        return;
    }

    const list = getISRCList();
    const existingSet = new Set(list.map(item => item.hyphenCode));
    let addedCount = 0;

    for (let n = endNum; n >= startNum; n--) {
        const padded = String(n).padStart(5, '0');
        const hyphenCode = `${prefix}-${year}-${padded}`;
        if (!existingSet.has(hyphenCode)) {
            list.unshift({
                id: 'ISRC-' + Date.now() + '-' + n,
                compactCode: `${prefix}${year}${padded}`,
                hyphenCode: hyphenCode,
                status: 'Available',
                song: '',
                artist: '',
                assignedTo: '',
                assignedDateShort: '',
                assignedDateFull: ''
            });
            addedCount++;
        }
    }

    saveISRCList(list);
    showAddISRCModal = false;
    isrcCurrentPage = 1;
    renderISRCPage();
    alert(`Successfully generated ${addedCount} new ISRC codes (${prefix}-${year}-${String(startNum).padStart(5, '0')} to ${String(endNum).padStart(5, '0')})!`);
}

// Working Row Actions: Assign & Reserve
function assignISRCManual(isrcId) {
    const list = getISRCList();
    const item = list.find(c => c.id === isrcId);
    if (!item) return;

    const songName = prompt(`ISRC ${item.hyphenCode} kis Song ko assign karna hai?`, 'Naya Haryanvi Geet');
    if (!songName || !songName.trim()) return;

    const artistName = prompt('Artist / Label ka naam likhein:', 'Swar Films Originals');
    if (!artistName || !artistName.trim()) return;

    const now = new Date();
    const dateShort = now.toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' }) + ' ' +
        now.toTimeString().slice(0, 5);
    const dateFull = now.toLocaleString('en-US');

    item.status = 'Assigned';
    item.song = songName.trim();
    item.artist = artistName.trim();
    item.assignedTo = `${songName.trim()} (${artistName.trim()})`;
    item.assignedDateShort = dateShort;
    item.assignedDateFull = dateFull;

    saveISRCList(list);
    renderISRCPage();
}

function toggleReserveISRC(isrcId) {
    const list = getISRCList();
    const item = list.find(c => c.id === isrcId);
    if (!item) return;

    item.status = item.status === 'Reserved' ? 'Available' : 'Reserved';
    saveISRCList(list);
    renderISRCPage();
}