// Swar Films - ISRC Management Pool & Sequential Auto-Assignment Engine
function getIsrcPoolStore() {
    const saved = localStorage.getItem('swarFilmsIsrcPoolV2');
    return saved ? JSON.parse(saved) : [];
}

function saveIsrcPoolStore(pool) {
    localStorage.setItem('swarFilmsIsrcPoolV2', JSON.stringify(pool));
}

function normalizeCleanIsrc(code) {
    return String(code || '').replace(/[^a-zA-Z0-9]/g, '').toUpperCase();
}

function formatDashedIsrc(code) {
    const clean = normalizeCleanIsrc(code);
    if (clean.length === 12) {
        return `${clean.slice(0, 5)}-${clean.slice(5, 7)}-${clean.slice(7)}`;
    }
    return clean;
}

// Allocate the next lowest sequential Available ISRC from Pool (never duplicates across songs)
function allocateNextAvailableIsrcFromPool(songObj) {
    const pool = getIsrcPoolStore();
    const allSongs = JSON.parse(localStorage.getItem('swarFilmsSongsCatalogV3') || '[]');
    const usedCleanSet = new Set(
        allSongs
            .map(s => normalizeCleanIsrc(s.isrc))
            .filter(c => c && c !== '-')
    );

    const now = new Date();
    const pad2 = n => String(n).padStart(2, '0');
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const shortDate = `${months[now.getMonth()]} ${pad2(now.getDate())}, ${now.getFullYear()} ${pad2(now.getHours())}:${pad2(now.getMinutes())}`;
    const fullDate = now.toLocaleString('en-US');

    // Find first Available entry in ascending order that is not already used on any song
    let targetEntry = pool.find(item =>
        item.status === 'Available' && !usedCleanSet.has(normalizeCleanIsrc(item.cleanCode || item.code))
    );

    if (!targetEntry) {
        return null; // No available ISRC left in pool
    }

    const assignedClean = normalizeCleanIsrc(targetEntry.cleanCode || targetEntry.code);
    targetEntry.cleanCode = assignedClean;
    targetEntry.code = assignedClean;
    targetEntry.status = 'Assigned';
    targetEntry.songTitle = songObj.title || '';
    targetEntry.artistName = songObj.artist || '';
    targetEntry.songId = songObj.id || '';
    targetEntry.assignedDateShort = shortDate;
    targetEntry.assignedDateFull = fullDate;

    saveIsrcPoolStore(pool);
    return assignedClean;
}

// Sync manually entered ISRC into pool if it exists there
function markManualIsrcAsAssignedInPool(manualIsrc, songObj) {
    const clean = normalizeCleanIsrc(manualIsrc);
    if (!clean) return;
    const pool = getIsrcPoolStore();
    const now = new Date();
    const pad2 = n => String(n).padStart(2, '0');
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const shortDate = `${months[now.getMonth()]} ${pad2(now.getDate())}, ${now.getFullYear()} ${pad2(now.getHours())}:${pad2(now.getMinutes())}`;
    const fullDate = now.toLocaleString('en-US');

    const existing = pool.find(item => normalizeCleanIsrc(item.cleanCode || item.code) === clean);
    if (existing) {
        existing.status = 'Assigned';
        existing.songTitle = songObj.title || '';
        existing.artistName = songObj.artist || '';
        existing.songId = songObj.id || '';
        existing.assignedDateShort = shortDate;
        existing.assignedDateFull = fullDate;
        saveIsrcPoolStore(pool);
    }
}

let isrcPoolSearchQuery = '';
let isrcPoolLimit = 25;
let isrcPoolPage = 1;
let showAddIsrcRangeModal = false;

function renderIsrcPage(currentRole) {
    // Inject "+ Add ISRC Range" button into top header slot
    setTimeout(() => {
        const headerSlot = document.getElementById('headerRightSlot');
        if (headerSlot) {
            headerSlot.innerHTML = `
                <button onclick="openAddIsrcRangeModal()"
                    class="px-4 py-2 rounded-lg bg-[#e5a93c] hover:bg-[#d4982b] text-white text-xs font-bold flex items-center gap-1.5 shadow-sm transition cursor-pointer">
                    <i class="fa-solid fa-plus"></i>
                    <span>Add ISRC Range</span>
                </button>
            `;
        }
    }, 0);

    const pool = getIsrcPoolStore();
    const totalCount = pool.length;
    const availableCount = pool.filter(x => x.status === 'Available').length;
    const assignedCount = pool.filter(x => x.status === 'Assigned').length;
    const reservedCount = pool.filter(x => x.status === 'Reserved').length;

    // Recent ISRC Assignments (latest assigned first)
    const recentAssignments = pool
        .filter(x => x.status === 'Assigned')
        .slice()
        .reverse()
        .slice(0, 10);

    // Filtered Pool List
    const q = isrcPoolSearchQuery.toLowerCase();
    const filteredPool = pool.filter(item => {
        if (!q) return true;
        return (item.code || '').toLowerCase().includes(q) ||
            formatDashedIsrc(item.code).toLowerCase().includes(q) ||
            (item.songTitle || '').toLowerCase().includes(q) ||
            (item.artistName || '').toLowerCase().includes(q) ||
            (item.status || '').toLowerCase().includes(q);
    });

    const totalPoolEntries = filteredPool.length;
    const totalPoolPages = Math.max(1, Math.ceil(totalPoolEntries / isrcPoolLimit));
    if (isrcPoolPage > totalPoolPages) isrcPoolPage = totalPoolPages;
    if (isrcPoolPage < 1) isrcPoolPage = 1;

    const startIdx = (isrcPoolPage - 1) * isrcPoolLimit;
    const endIdx = Math.min(startIdx + isrcPoolLimit, totalPoolEntries);
    const paginatedPool = filteredPool.slice(startIdx, endIdx);

    const html = `
        <!-- TOP 4 STAT CARDS -->
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <div class="bg-white rounded-xl shadow-xs border border-gray-100 p-5 flex items-center gap-4">
                <div class="w-11 h-11 rounded-lg bg-amber-50 text-[#e5a93c] flex items-center justify-center text-lg">
                    <i class="fa-solid fa-layer-group"></i>
                </div>
                <div>
                    <div class="text-xs font-semibold text-gray-500">Total ISRC Codes</div>
                    <div class="text-2xl font-bold text-gray-800 mt-0.5">${totalCount.toLocaleString('en-IN')}</div>
                </div>
            </div>

            <div class="bg-white rounded-xl shadow-xs border border-gray-100 p-5 flex items-center gap-4">
                <div class="w-11 h-11 rounded-lg bg-emerald-50 text-[#198754] flex items-center justify-center text-lg">
                    <i class="fa-solid fa-square-check"></i>
                </div>
                <div>
                    <div class="text-xs font-semibold text-gray-500">Available</div>
                    <div class="text-2xl font-bold text-gray-800 mt-0.5">${availableCount.toLocaleString('en-IN')}</div>
                </div>
            </div>

            <div class="bg-white rounded-xl shadow-xs border border-gray-100 p-5 flex items-center gap-4">
                <div class="w-11 h-11 rounded-lg bg-cyan-50 text-[#0dcaf0] flex items-center justify-center text-lg">
                    <i class="fa-solid fa-link"></i>
                </div>
                <div>
                    <div class="text-xs font-semibold text-gray-500">Assigned</div>
                    <div class="text-2xl font-bold text-gray-800 mt-0.5">${assignedCount.toLocaleString('en-IN')}</div>
                </div>
            </div>

            <div class="bg-white rounded-xl shadow-xs border border-gray-100 p-5 flex items-center gap-4">
                <div class="w-11 h-11 rounded-lg bg-yellow-50 text-amber-600 flex items-center justify-center text-lg">
                    <i class="fa-solid fa-lock"></i>
                </div>
                <div>
                    <div class="text-xs font-semibold text-gray-500">Reserved</div>
                    <div class="text-2xl font-bold text-gray-800 mt-0.5">${reservedCount.toLocaleString('en-IN')}</div>
                </div>
            </div>
        </div>

        <!-- RECENT ISRC ASSIGNMENTS -->
        <div class="bg-white rounded-xl shadow-xs border border-gray-100 overflow-hidden">
            <div class="px-5 py-3.5 border-b border-gray-100 font-bold text-sm text-gray-800">
                Recent ISRC Assignments
            </div>
            <div class="overflow-x-auto">
                <table class="w-full text-left border-collapse text-xs">
                    <thead>
                        <tr class="bg-[#f8f9fa] text-gray-600 font-bold border-b border-gray-200">
                            <th class="py-3 px-4">ISRC Code</th>
                            <th class="py-3 px-4">Song</th>
                            <th class="py-3 px-4">Artist</th>
                            <th class="py-3 px-4">Assigned Date</th>
                        </tr>
                    </thead>
                    <tbody class="divide-y divide-gray-100">
                        ${recentAssignments.length === 0 ? `
                            <tr>
                                <td colspan="4" class="py-6 text-center text-gray-400">
                                    Abhi tak koi ISRC assign nahi hua hai. Song Approve hote hi yahan dikhega.
                                </td>
                            </tr>
                        ` : recentAssignments.map(item => `
                            <tr class="hover:bg-gray-50">
                                <td class="py-2.5 px-4 font-mono font-semibold text-[#d63384]">${normalizeCleanIsrc(item.code)}</td>
                                <td class="py-2.5 px-4 font-medium text-gray-800">${item.songTitle || '-'}</td>
                                <td class="py-2.5 px-4 text-gray-600">${item.artistName || '-'}</td>
                                <td class="py-2.5 px-4 text-gray-600">${item.assignedDateShort || '-'}</td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
        </div>

        <!-- ISRC POOL MANAGEMENT -->
        <div class="bg-white rounded-xl shadow-xs border border-gray-100 overflow-hidden">
            <div class="px-5 py-3.5 border-b border-gray-100 flex items-center justify-between">
                <span class="font-bold text-sm text-gray-800">ISRC Pool Management</span>
                ${totalCount > 0 ? `
                    <button onclick="clearUnusedAvailableIsrcs()" class="text-[11px] font-semibold text-red-600 hover:underline">
                        Delete All Unused ISRCs
                    </button>
                ` : ''}
            </div>

            <div class="p-5">
                <div class="flex flex-wrap items-end justify-between gap-4 mb-4 text-xs">
                    <div class="flex flex-col text-gray-600">
                        <select onchange="changeIsrcPoolLimit(this.value)" class="border border-gray-300 rounded-md px-3 py-1.5 w-20 bg-white font-medium text-gray-700 mb-1">
                            <option value="25" ${isrcPoolLimit == 25 ? 'selected' : ''}>25</option>
                            <option value="50" ${isrcPoolLimit == 50 ? 'selected' : ''}>50</option>
                            <option value="100" ${isrcPoolLimit == 100 ? 'selected' : ''}>100</option>
                        </select>
                        <span>entries per page</span>
                    </div>

                    <div class="flex flex-col">
                        <label class="text-gray-600 font-medium mb-1">Search:</label>
                        <input type="text" value="${isrcPoolSearchQuery}" oninput="searchIsrcPool(this.value)"
                            placeholder="ISRC, Song, Artist..."
                            class="border border-gray-300 rounded-md px-3 py-1.5 w-56 focus:outline-none focus:border-amber-500">
                    </div>
                </div>

                <div class="overflow-x-auto">
                    <table class="w-full text-left border-collapse text-xs">
                        <thead>
                            <tr class="bg-[#f8f9fa] text-gray-700 font-bold border-b border-gray-200">
                                <th class="py-3 px-4">ISRC Code</th>
                                <th class="py-3 px-4">Status</th>
                                <th class="py-3 px-4">Assigned To</th>
                                <th class="py-3 px-4">Assigned Date</th>
                                <th class="py-3 px-4">Actions</th>
                            </tr>
                        </thead>
                        <tbody class="divide-y divide-gray-100">
                            ${paginatedPool.length === 0 ? `
                                <tr>
                                    <td colspan="5" class="py-8 text-center text-gray-400">
                                        ISRC Pool khali hai. Upar <strong>"+ Add ISRC Range"</strong> par click karke apni ISRC series (jaise IN5SK, Year 26, Start 00001, End 00100) add karein.
                                    </td>
                                </tr>
                            ` : paginatedPool.map(item => `
                                <tr class="hover:bg-gray-50">
                                    <td class="py-2.5 px-4 font-mono font-semibold text-gray-800">${formatDashedIsrc(item.code)}</td>
                                    <td class="py-2.5 px-4">
                                        ${item.status === 'Available'
                                            ? '<span class="px-2.5 py-0.5 rounded text-[11px] font-semibold bg-emerald-100 text-emerald-700">Available</span>'
                                            : '<span class="px-2.5 py-0.5 rounded text-[11px] font-semibold bg-blue-100 text-blue-700">Assigned</span>'}
                                    </td>
                                    <td class="py-2.5 px-4 text-gray-700">
                                        ${item.status === 'Assigned'
                                            ? `${item.songTitle} <span class="text-gray-500">(${item.artistName})</span>`
                                            : '<span class="text-gray-400">-</span>'}
                                    </td>
                                    <td class="py-2.5 px-4 text-gray-600">
                                        ${item.status === 'Assigned' ? (item.assignedDateFull || '-') : '-'}
                                    </td>
                                    <td class="py-2.5 px-4">
                                        ${item.status === 'Available' ? `
                                            <button onclick="deleteSinglePoolIsrc('${item.code}')"
                                                class="text-red-600 hover:text-red-800 font-semibold text-[11px]">
                                                Delete
                                            </button>
                                        ` : '<span class="text-gray-400 text-[11px]">Locked</span>'}
                                    </td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                </div>

                <div class="flex flex-wrap items-center justify-between gap-4 pt-4 mt-2 border-t border-gray-100 text-xs text-gray-600">
                    <div>
                        Showing <span class="font-medium">${totalPoolEntries === 0 ? 0 : startIdx + 1}</span> to <span class="font-medium">${endIdx}</span> of <span class="font-medium">${totalPoolEntries.toLocaleString('en-IN')}</span> entries
                    </div>
                    <div class="inline-flex items-center rounded-md overflow-hidden border border-gray-200">
                        <button onclick="goToIsrcPoolPage(${isrcPoolPage - 1})" ${isrcPoolPage === 1 ? 'disabled' : ''}
                            class="px-3 py-1.5 ${isrcPoolPage === 1 ? 'bg-gray-100 text-gray-400 cursor-not-allowed' : 'bg-white hover:bg-gray-50'}">
                            &lsaquo; Prev
                        </button>
                        <span class="px-3 py-1.5 bg-[#e5a93c] text-white font-bold">${isrcPoolPage} / ${totalPoolPages}</span>
                        <button onclick="goToIsrcPoolPage(${isrcPoolPage + 1})" ${isrcPoolPage === totalPoolPages ? 'disabled' : ''}
                            class="px-3 py-1.5 ${isrcPoolPage === totalPoolPages ? 'bg-gray-100 text-gray-400 cursor-not-allowed' : 'bg-white hover:bg-gray-50'}">
                            Next &rsaquo;
                        </button>
                    </div>
                </div>
            </div>
        </div>

        <!-- ADD ISRC RANGE MODAL (Exact Match to Screenshot 3) -->
        ${showAddIsrcRangeModal ? `
            <div class="fixed inset-0 bg-black/55 z-50 flex items-center justify-center p-4">
                <div class="bg-white rounded-xl shadow-2xl max-w-md w-full overflow-hidden border border-gray-200">
                    <div class="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
                        <h3 class="text-lg font-bold text-gray-800">Add ISRC Range</h3>
                        <button onclick="closeAddIsrcRangeModal()" class="text-gray-400 hover:text-gray-700 text-xl">
                            <i class="fa-solid fa-xmark"></i>
                        </button>
                    </div>

                    <form onsubmit="submitAddIsrcRangeForm(event)" class="p-6 space-y-4 text-xs">
                        <div>
                            <label class="block font-semibold text-gray-700 mb-1">ISRC Prefix</label>
                            <input type="text" id="isrcRng_prefix" required maxlength="5" placeholder="e.g., IN5SK"
                                oninput="this.value = this.value.toUpperCase().replace(/[^A-Z0-9]/g, '')"
                                class="w-full px-3.5 py-2.5 border border-gray-300 rounded-lg font-mono uppercase focus:outline-none focus:border-amber-500">
                            <p class="text-[11px] text-gray-500 mt-1">2 country code letters + 3 registrant code characters</p>
                        </div>

                        <div>
                            <label class="block font-semibold text-gray-700 mb-1">Year</label>
                            <input type="text" id="isrcRng_year" required maxlength="2" value="26"
                                oninput="this.value = this.value.replace(/[^0-9]/g, '')"
                                class="w-full px-3.5 py-2.5 border border-gray-300 rounded-lg font-mono focus:outline-none focus:border-amber-500">
                            <p class="text-[11px] text-gray-500 mt-1">2-digit year code</p>
                        </div>

                        <div class="grid grid-cols-2 gap-4">
                            <div>
                                <label class="block font-semibold text-gray-700 mb-1">Start Number</label>
                                <input type="text" id="isrcRng_start" required maxlength="5" placeholder="00001"
                                    oninput="this.value = this.value.replace(/[^0-9]/g, '')"
                                    class="w-full px-3.5 py-2.5 border border-gray-300 rounded-lg font-mono focus:outline-none focus:border-amber-500">
                            </div>

                            <div>
                                <label class="block font-semibold text-gray-700 mb-1">End Number</label>
                                <input type="text" id="isrcRng_end" required maxlength="5" placeholder="00100"
                                    oninput="this.value = this.value.replace(/[^0-9]/g, '')"
                                    class="w-full px-3.5 py-2.5 border border-gray-300 rounded-lg font-mono focus:outline-none focus:border-amber-500">
                            </div>
                        </div>

                        <div class="bg-[#d6f3fa] text-[#0c5460] px-4 py-3 rounded-lg text-[11px] font-medium">
                            This will generate ISRC codes in the format: PREFIX-YY-NNNNN (Saved on songs as PREFIXYYNNNNN)
                        </div>

                        <div class="pt-2 flex justify-end gap-2.5">
                            <button type="button" onclick="closeAddIsrcRangeModal()"
                                class="px-4 py-2 rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold">
                                Cancel
                            </button>
                            <button type="submit"
                                class="px-5 py-2 rounded-lg bg-[#e5a93c] hover:bg-[#d4982b] text-white font-bold shadow-xs">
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

function openAddIsrcRangeModal() {
    showAddIsrcRangeModal = true;
    renderIsrcPage(currentUser.role);
}

function closeAddIsrcRangeModal() {
    showAddIsrcRangeModal = false;
    renderIsrcPage(currentUser.role);
}

function submitAddIsrcRangeForm(e) {
    e.preventDefault();
    const prefix = document.getElementById('isrcRng_prefix').value.trim().toUpperCase();
    const year = document.getElementById('isrcRng_year').value.trim().padStart(2, '0');
    const startStr = document.getElementById('isrcRng_start').value.trim();
    const endStr = document.getElementById('isrcRng_end').value.trim();

    if (prefix.length !== 5) {
        alert('ISRC Prefix 5 characters ka hona chahiye (jaise IN5SK).');
        return;
    }

    const startNum = parseInt(startStr, 10);
    const endNum = parseInt(endStr, 10);

    if (isNaN(startNum) || isNaN(endNum) || startNum < 1 || endNum < startNum) {
        alert('Start Number aur End Number sahi daalein (Start <= End).');
        return;
    }

    if ((endNum - startNum + 1) > 5000) {
        alert('Ek baar mein maximum 5,000 ISRC codes add kar sakte hain.');
        return;
    }

    const pool = getIsrcPoolStore();
    const existingSet = new Set(pool.map(x => normalizeCleanIsrc(x.cleanCode || x.code)));
    const allSongs = JSON.parse(localStorage.getItem('swarFilmsSongsCatalogV3') || '[]');
    const songByIsrcMap = {};
    allSongs.forEach(s => {
        const c = normalizeCleanIsrc(s.isrc);
        if (c && c !== '-') songByIsrcMap[c] = s;
    });

    let addedCount = 0;
    for (let num = startNum; num <= endNum; num++) {
        const serial5 = String(num).padStart(5, '0');
        const cleanCode = `${prefix}${year}${serial5}`;
        if (existingSet.has(cleanCode)) continue;

        const alreadyUsedSong = songByIsrcMap[cleanCode];
        pool.push({
            code: cleanCode,
            cleanCode: cleanCode,
            seqNum: num,
            status: alreadyUsedSong ? 'Assigned' : 'Available',
            songTitle: alreadyUsedSong ? alreadyUsedSong.title : '',
            artistName: alreadyUsedSong ? alreadyUsedSong.artist : '',
            songId: alreadyUsedSong ? alreadyUsedSong.id : '',
            assignedDateShort: alreadyUsedSong ? (alreadyUsedSong.uploadedDate || '') : '',
            assignedDateFull: alreadyUsedSong ? (alreadyUsedSong.uploadedDate || '') : ''
        });
        existingSet.add(cleanCode);
        addedCount++;
    }

    // Keep pool sorted ascending so 00001 is always picked before 00002
    pool.sort((a, b) => normalizeCleanIsrc(a.code).localeCompare(normalizeCleanIsrc(b.code)));
    saveIsrcPoolStore(pool);

    showAddIsrcRangeModal = false;
    renderIsrcPage(currentUser.role);
    alert(`✓ ${addedCount} naye ISRC codes (${prefix}${year}${String(startNum).padStart(5, '0')} se ${prefix}${year}${String(endNum).padStart(5, '0')}) Pool mein add ho gaye hain!`);
}

function searchIsrcPool(val) {
    isrcPoolSearchQuery = val;
    isrcPoolPage = 1;
    renderIsrcPage(currentUser.role);
}

function changeIsrcPoolLimit(val) {
    isrcPoolLimit = Number(val);
    isrcPoolPage = 1;
    renderIsrcPage(currentUser.role);
}

function goToIsrcPoolPage(p) {
    isrcPoolPage = p;
    renderIsrcPage(currentUser.role);
}

function deleteSinglePoolIsrc(code) {
    if (!confirm(`Kya aap ISRC "${formatDashedIsrc(code)}" ko pool se delete karna chahte hain?`)) return;
    const pool = getIsrcPoolStore().filter(x => normalizeCleanIsrc(x.code) !== normalizeCleanIsrc(code));
    saveIsrcPoolStore(pool);
    renderIsrcPage(currentUser.role);
}

function clearUnusedAvailableIsrcs() {
    if (!confirm('Kya aap saare unused (Available) ISRC codes pool se hatana chahte hain? Assigned ISRCs safe rahenge.')) return;
    const pool = getIsrcPoolStore().filter(x => x.status !== 'Available');
    saveIsrcPoolStore(pool);
    renderIsrcPage(currentUser.role);
}
