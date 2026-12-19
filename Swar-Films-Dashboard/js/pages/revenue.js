// Swar Films - Revenue Management (Exact Screenshot Layout + Working CSV Upload Modal + 25 Pagination)
function generateInitialRevenueData() {
    const sampleRows = [
        { ref: 'ISRC: IN5SK2601952', type: 'Song', platform: 'Youtube Music', period: 'Oct 2026', amount: 192.76 },
        { ref: 'ISRC: IN5SK2602323', type: 'Song', platform: 'Youtube Music', period: 'Oct 2026', amount: 2.32 },
        { ref: 'ISRC: IN5SK2601935', type: 'Song', platform: 'Youtube Music', period: 'Oct 2026', amount: 0.24 },
        { ref: 'ISRC: IN5SK2602460', type: 'Song', platform: 'Youtube Music', period: 'Oct 2026', amount: 3.31 },
        { ref: 'ISRC: INR8Z2600059', type: 'Song', platform: 'Youtube Music', period: 'Oct 2026', amount: 14.42 },
        { ref: 'ISRC: FR1OS2697542', type: 'Song', platform: 'Youtube Music', period: 'Oct 2026', amount: 3.64 },
        { ref: 'ISRC: FR1OS2697542', type: 'Song', platform: 'Youtube Music', period: 'Oct 2026', amount: 2.63 },
        { ref: 'ISRC: INR8Z2600059', type: 'Song', platform: 'Youtube Music', period: 'Oct 2026', amount: 9.35 },
        { ref: 'ISRC: IN5SK2602460', type: 'Song', platform: 'Youtube Music', period: 'Oct 2026', amount: 4.92 },
        { ref: 'ISRC: INR8Z2600059', type: 'Song', platform: 'Youtube Music', period: 'Oct 2026', amount: 2.24 },
        { ref: 'ISRC: FR1OS2697542', type: 'Song', platform: 'Youtube Music', period: 'Oct 2026', amount: 46.32 },
        { ref: 'ISRC: IN5SK2602323', type: 'Song', platform: 'Youtube Music', period: 'Oct 2026', amount: 61.62 },
        { ref: 'ISRC: FR59R2668699', type: 'Song', platform: 'Youtube Music', period: 'Oct 2026', amount: 3.40 },
        { ref: 'ISRC: IN5SK2601980', type: 'Song', platform: 'Youtube Music', period: 'Oct 2026', amount: 10.26 },
        { ref: 'ISRC: IN5SK2602867', type: 'Song', platform: 'Youtube Music', period: 'Oct 2026', amount: 1.13 },
        { ref: 'ISRC: IN5SK2602460', type: 'Song', platform: 'Youtube Music', period: 'Oct 2026', amount: 20.77 },
        { ref: 'ISRC: IN5SK2602139', type: 'Song', platform: 'Youtube Music', period: 'Oct 2026', amount: 2.89 }
    ];

    // 65 entries banayenge taaki 25 per page ke hisaab se Page 1, Page 2, Page 3 live dikhein
    const fullList = [];
    for (let i = 0; i < 65; i++) {
        const item = sampleRows[i % sampleRows.length];
        fullList.push({
            id: 'REV-' + (1000 + i),
            ref: item.ref,
            type: item.type,
            platform: item.platform,
            period: item.period,
            amount: item.amount,
            processedShort: 'Dec 04, 2026 06:11',
            processedFull: '12/4/2026, 6:11:18 AM'
        });
    }
    return fullList;
}

function getRevenueEntries() {
    const saved = localStorage.getItem('swarFilmsRevenueV1');
    if (!saved) {
        const initial = generateInitialRevenueData();
        localStorage.setItem('swarFilmsRevenueV1', JSON.stringify(initial));
        return initial;
    }
    return JSON.parse(saved);
}

function saveRevenueEntries(list) {
    localStorage.setItem('swarFilmsRevenueV1', JSON.stringify(list));
}

let revSearchTerm = '';
let revEntriesLimit = 25;
let revCurrentPage = 1;
let showUploadRevenueModal = false;

function renderRevenuePage() {
    const allEntries = getRevenueEntries();

    // Total Calculation (Base ₹/₹645,016.71 + live entries sum)
    const entriesSum = allEntries.reduce((acc, r) => acc + Number(r.amount || 0), 0);
    const displayTotalRevenue = 645016.71 + entriesSum;
    const uniqueSongsCount = 5622 + Math.max(0, allEntries.length - 65);
    const totalEntriesCount = 319860 + allEntries.length;

    // Top 10 Recent Entries
    const recentTen = allEntries.slice(0, 10);

    // Filtered History
    const filteredHistory = allEntries.filter(r => {
        const q = revSearchTerm.toLowerCase();
        return !q ||
            r.ref.toLowerCase().includes(q) ||
            r.type.toLowerCase().includes(q) ||
            r.platform.toLowerCase().includes(q) ||
            r.period.toLowerCase().includes(q) ||
            String(r.amount).includes(q);
    });

    // Pagination (25 per page)
    const totalHistoryEntries = filteredHistory.length;
    const totalPages = Math.max(1, Math.ceil(totalHistoryEntries / revEntriesLimit));
    if (revCurrentPage > totalPages) revCurrentPage = totalPages;
    if (revCurrentPage < 1) revCurrentPage = 1;

    const startIndex = (revCurrentPage - 1) * revEntriesLimit;
    const endIndex = Math.min(startIndex + revEntriesLimit, totalHistoryEntries);
    const paginatedHistory = filteredHistory.slice(startIndex, endIndex);

    const html = `
        <!-- 4 TOP KPI CARDS (Exact Screenshot Layout) -->
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <!-- Total Revenue -->
            <div class="bg-white rounded-xl p-5 shadow-sm border border-gray-100 flex items-center gap-4">
                <div class="w-10 h-10 rounded-lg bg-amber-100 text-amber-600 flex items-center justify-center text-base">
                    <i class="fa-solid fa-indian-rupee-sign"></i>
                </div>
                <div>
                    <div class="text-xs text-gray-500 font-medium">Total Revenue</div>
                    <div class="text-2xl font-bold text-gray-800 leading-tight mt-0.5">₹${displayTotalRevenue.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</div>
                </div>
            </div>

            <!-- Songs with Revenue -->
            <div class="bg-white rounded-xl p-5 shadow-sm border border-gray-100 flex items-center gap-4">
                <div class="w-10 h-10 rounded-lg bg-emerald-100 text-emerald-600 flex items-center justify-center text-base">
                    <i class="fa-solid fa-music"></i>
                </div>
                <div>
                    <div class="text-xs text-gray-500 font-medium">Songs with Revenue</div>
                    <div class="text-2xl font-bold text-gray-800 leading-tight mt-0.5">${uniqueSongsCount.toLocaleString('en-IN')}</div>
                </div>
            </div>

            <!-- Platforms -->
            <div class="bg-white rounded-xl p-5 shadow-sm border border-gray-100 flex items-center gap-4">
                <div class="w-10 h-10 rounded-lg bg-cyan-100 text-cyan-600 flex items-center justify-center text-base">
                    <i class="fa-solid fa-table-cells-large"></i>
                </div>
                <div>
                    <div class="text-xs text-gray-500 font-medium">Platforms</div>
                    <div class="text-2xl font-bold text-gray-800 leading-tight mt-0.5">19</div>
                </div>
            </div>

            <!-- Revenue Entries -->
            <div class="bg-white rounded-xl p-5 shadow-sm border border-gray-100 flex items-center gap-4">
                <div class="w-10 h-10 rounded-lg bg-yellow-100 text-yellow-600 flex items-center justify-center text-base">
                    <i class="fa-solid fa-file-invoice"></i>
                </div>
                <div>
                    <div class="text-xs text-gray-500 font-medium">Revenue Entries</div>
                    <div class="text-2xl font-bold text-gray-800 leading-tight mt-0.5">${totalEntriesCount.toLocaleString('en-IN')}</div>
                </div>
            </div>
        </div>

        <!-- TABLE 1: RECENT REVENUE ENTRIES (Exact Screenshot Card) -->
        <div class="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            <div class="px-5 py-4 border-b border-gray-100">
                <h2 class="text-base font-bold text-gray-800">Recent Revenue Entries</h2>
            </div>

            <div class="overflow-x-auto">
                <table class="w-full text-left border-collapse">
                    <thead>
                        <tr class="bg-[#f8f9fa] text-gray-700 text-[12px] font-bold border-b border-gray-200">
                            <th class="py-3 px-5">ISRC / Channel</th>
                            <th class="py-3 px-5">Type</th>
                            <th class="py-3 px-5">Platform</th>
                            <th class="py-3 px-5">Period</th>
                            <th class="py-3 px-5">Net Revenue</th>
                            <th class="py-3 px-5">Processed</th>
                        </tr>
                    </thead>
                    <tbody class="divide-y divide-gray-100 text-[12px]">
                        ${recentTen.map(row => `
                            <tr class="hover:bg-gray-50/70 transition">
                                <td class="py-2.5 px-5 text-gray-700 font-medium">\${row.ref}</td>
                                <td class="py-2.5 px-5">
                                    <span class="px-2.5 py-0.5 rounded text-[10px] font-semibold bg-[#fff3cd] text-[#b58105]">
                                        \${row.type}
                                    </span>
                                </td>
                                <td class="py-2.5 px-5">
                                    <span class="px-2.5 py-0.5 rounded text-[10px] font-semibold bg-[#e0e7ff] text-[#4f46e5]">
                                        \${row.platform}
                                    </span>
                                </td>
                                <td class="py-2.5 px-5 text-gray-700">\${row.period}</td>
                                <td class="py-2.5 px-5 font-bold text-[#10b981]">₹\${Number(row.amount).toFixed(2)}</td>
                                <td class="py-2.5 px-5 text-gray-600">\${row.processedShort}</td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
        </div>

        <!-- TABLE 2: REVENUE HISTORY (25 Entries Per Page + Alag Page 1 2 3 Pagination) -->
        <div class="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
            <div class="pb-4 mb-4 border-b border-gray-100">
                <h2 class="text-base font-bold text-gray-800">Revenue History</h2>
            </div>

            <!-- Entries Per Page & Search -->
            <div class="flex flex-wrap items-center justify-between gap-4 mb-5">
                <div class="flex flex-col text-xs text-gray-600">
                    <select onchange="changeRevenueLimit(this.value)" class="border border-gray-300 rounded-md px-3 py-1.5 w-20 bg-white font-medium text-gray-700 focus:outline-none mb-1">
                        <option value="25" ${revEntriesLimit == 25 ? 'selected' : ''}>25</option>
                        <option value="50" ${revEntriesLimit == 50 ? 'selected' : ''}>50</option>
                        <option value="100" ${revEntriesLimit == 100 ? 'selected' : ''}>100</option>
                    </select>
                    <span>entries per page</span>
                </div>

                <div class="flex flex-col text-xs">
                    <label class="text-gray-600 font-medium mb-1">Search:</label>
                    <input type="text" value="${revSearchTerm}" oninput="searchRevenueHistory(this.value)"
                        class="border border-gray-300 rounded-md px-3 py-1.5 w-56 focus:outline-none focus:border-amber-500">
                </div>
            </div>

            <!-- History Table -->
            <div class="overflow-x-auto">
                <table class="w-full text-left border-collapse">
                    <thead>
                        <tr class="bg-[#f8f9fa] text-gray-700 text-[12px] font-bold border-b border-gray-200">
                            <th class="py-3 px-4">ISRC / Channel</th>
                            <th class="py-3 px-4">Type</th>
                            <th class="py-3 px-4">Platform</th>
                            <th class="py-3 px-4">Period</th>
                            <th class="py-3 px-4">Net Revenue</th>
                            <th class="py-3 px-4">Processed</th>
                        </tr>
                    </thead>
                    <tbody class="divide-y divide-gray-100 text-[12px]">
                        ${paginatedHistory.length === 0 ? `
                            <tr>
                                <td colspan="6" class="py-8 text-center text-gray-400">Koi revenue entry nahi mili.</td>
                            </tr>
                        ` : paginatedHistory.map(row => `
                            <tr class="hover:bg-gray-50/70 transition">
                                <td class="py-3 px-4 text-gray-700 font-medium">\${row.ref}</td>
                                <td class="py-3 px-4">
                                    <span class="px-2.5 py-0.5 rounded text-[10px] font-semibold bg-[#fff3cd] text-[#b58105]">
                                        \${row.type}
                                    </span>
                                </td>
                                <td class="py-3 px-4">
                                    <span class="px-2.5 py-0.5 rounded text-[10px] font-semibold bg-[#e0e7ff] text-[#4f46e5]">
                                        \${row.platform}
                                    </span>
                                </td>
                                <td class="py-3 px-4 text-gray-700">\${row.period}</td>
                                <td class="py-3 px-4 font-bold text-[#10b981]">₹\${Number(row.amount).toFixed(2)}</td>
                                <td class="py-3 px-4 text-gray-600">\${row.processedFull}</td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>

            <!-- BOTTOM PAGINATION FOOTER (25 Per Page + 1 2 3...) -->
            <div class="flex flex-wrap items-center justify-between gap-4 pt-4 mt-4 border-t border-gray-200 text-xs text-gray-600">
                <div>
                    Showing <span class="font-medium">${totalHistoryEntries === 0 ? 0 : startIndex + 1}</span> to <span class="font-medium">${endIndex}</span> of <span class="font-medium">${totalHistoryEntries.toLocaleString('en-IN')}</span> entries
                </div>

                <div class="inline-flex items-center rounded-md overflow-hidden border border-gray-200 select-none">
                    <button onclick="goToRevenuePage(1)" ${revCurrentPage === 1 ? 'disabled' : ''}
                        class="px-2.5 py-1.5 border-r border-gray-200 ${revCurrentPage === 1 ? 'bg-gray-100 text-gray-400 cursor-not-allowed' : 'bg-white text-gray-600 hover:bg-gray-50'}">
                        &laquo;
                    </button>
                    <button onclick="goToRevenuePage(${revCurrentPage - 1})" ${revCurrentPage === 1 ? 'disabled' : ''}
                        class="px-2.5 py-1.5 border-r border-gray-200 ${revCurrentPage === 1 ? 'bg-gray-100 text-gray-400 cursor-not-allowed' : 'bg-white text-gray-600 hover:bg-gray-50'}">
                        &lsaquo;
                    </button>

                    ${buildRevenuePaginationButtons(revCurrentPage, totalPages)}

                    <button onclick="goToRevenuePage(${revCurrentPage + 1})" ${revCurrentPage === totalPages ? 'disabled' : ''}
                        class="px-2.5 py-1.5 border-l border-gray-200 ${revCurrentPage === totalPages ? 'bg-gray-100 text-gray-400 cursor-not-allowed' : 'bg-white text-gray-600 hover:bg-gray-50'}">
                        &rsaquo;
                    </button>
                    <button onclick="goToRevenuePage(${totalPages})" ${revCurrentPage === totalPages ? 'disabled' : ''}
                        class="px-2.5 py-1.5 border-l border-gray-200 ${revCurrentPage === totalPages ? 'bg-gray-100 text-gray-400 cursor-not-allowed' : 'bg-white text-gray-600 hover:bg-gray-50'}">
                        &raquo;
                    </button>
                </div>
            </div>
        </div>

        <!-- UPLOAD REVENUE FILE CENTERED MODAL (Exact Screenshot 2 Design & Format) -->
        ${showUploadRevenueModal ? `
            <div onclick="closeUploadRevenueModal()" class="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
                <div onclick="event.stopPropagation()" class="bg-white rounded-xl shadow-2xl max-w-lg w-full overflow-hidden border border-gray-200">
                    <!-- Modal Header -->
                    <div class="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
                        <h3 class="text-lg font-bold text-gray-800">Upload Revenue File</h3>
                        <button onclick="closeUploadRevenueModal()" class="text-gray-400 hover:text-gray-600 text-xl">
                            <i class="fa-solid fa-xmark"></i>
                        </button>
                    </div>

                    <!-- Modal Body -->
                    <form onsubmit="processUploadedRevenueCSV(event)" class="p-6 space-y-4">
                        <div>
                            <div class="flex items-center justify-between mb-1.5">
                                <label class="block text-xs font-semibold text-gray-700">Revenue File (CSV)</label>
                                <button type="button" onclick="downloadSampleRevenueCSV()" class="text-[11px] text-blue-600 hover:underline font-medium">
                                    <i class="fa-solid fa-download mr-1"></i>Download Sample CSV
                                </button>
                            </div>
                            <input type="file" id="revenueCsvFileInput" accept=".csv" required
                                class="w-full text-xs text-gray-600 file:mr-3 file:py-1.5 file:px-3 file:rounded file:border file:border-gray-300 file:text-xs file:font-semibold file:bg-gray-50 file:text-gray-700 hover:file:bg-gray-100 border border-gray-200 rounded-lg p-2">
                            <p class="text-[11px] text-gray-500 mt-1.5 flex items-center gap-1">
                                <i class="fa-regular fa-file-lines"></i> Drag &amp; drop or click to select file
                            </p>
                            <p class="text-[11px] text-gray-400">CSV files only</p>
                        </div>

                        <!-- Light Cyan Info Box (Exact 9 Columns Format) -->
                        <div class="bg-[#cff4fc] text-[#055160] px-4 py-3.5 rounded-lg text-xs leading-relaxed">
                            <div class="font-bold mb-1">CSV Format (9 columns):</div>
                            <div class="font-mono text-[11px]">
                                Month, Year, ISRC_No, Youtube_Email_id, YouTube_Channel_ID,<br>
                                WORKINTON_IPRS_ID, total_view_unit, Plateform_name, Net_Total
                            </div>
                        </div>

                        <!-- Grey Info Box (Auto-Detected Revenue Types) -->
                        <div class="bg-[#f1f3f5] text-gray-700 px-4 py-3.5 rounded-lg text-xs leading-relaxed">
                            <div class="font-bold mb-1">Revenue Types (Auto-Detected):</div>
                            <ul class="list-disc pl-5 space-y-0.5 text-[11px]">
                                <li><strong>Other Platforms:</strong> ISRC_No filled</li>
                                <li><strong>YouTube:</strong> Youtube_Email_id + Channel_ID filled</li>
                                <li><strong>IPRS:</strong> WORKINTON_IPRS_ID filled</li>
                            </ul>
                        </div>

                        <!-- Footer Buttons -->
                        <div class="pt-2 flex items-center justify-end gap-2.5">
                            <button type="button" onclick="closeUploadRevenueModal()"
                                class="px-4 py-2 rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-700 text-xs font-semibold transition">
                                Cancel
                            </button>
                            <button type="submit"
                                class="px-4 py-2 rounded-lg bg-[#e5a93c] hover:bg-[#d3972c] text-white text-xs font-semibold flex items-center gap-1.5 shadow-sm transition">
                                <i class="fa-solid fa-upload"></i>
                                <span>Upload Revenue</span>
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        ` : ''}
    `;

    document.getElementById('mainContent').innerHTML = html;
}

function buildRevenuePaginationButtons(current, total) {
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
            <button onclick="goToRevenuePage(${p})"
                class="px-3 py-1.5 font-semibold transition ${idx > 0 ? 'border-l border-gray-200' : ''} ${isActive ? 'bg-[#e5a93c] text-white' : 'bg-white text-gray-600 hover:bg-gray-50'}">
                ${p}
            </button>
        `;
    }).join('');
}

function goToRevenuePage(pageNum) {
    revCurrentPage = pageNum;
    renderRevenuePage();
}

function searchRevenueHistory(val) {
    revSearchTerm = val;
    revCurrentPage = 1;
    renderRevenuePage();
}

function changeRevenueLimit(val) {
    revEntriesLimit = Number(val);
    revCurrentPage = 1;
    renderRevenuePage();
}

function openUploadRevenueModal() {
    showUploadRevenueModal = true;
    renderRevenuePage();
}

function closeUploadRevenueModal() {
    showUploadRevenueModal = false;
    renderRevenuePage();
}

function downloadSampleRevenueCSV() {
    const sample = [
        'Month,Year,ISRC_No,Youtube_Email_id,YouTube_Channel_ID,WORKINTON_IPRS_ID,total_view_unit,Plateform_name,Net_Total',
        'Dec,2026,IN5SK2603934,,,,45200,Spotify,145.50',
        'Dec,2026,,swarfilms@gmail.com,UC99887766,,120500,YouTube Content ID,320.75',
        'Dec,2026,,,,IPRS-88421,1200,IPRS Royalty,88.00'
    ].join('\n');

    const blob = new Blob([sample], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Swar_Films_Sample_Revenue_Format.csv';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
}

function processUploadedRevenueCSV(e) {
    e.preventDefault();
    const fileInput = document.getElementById('revenueCsvFileInput');
    const file = fileInput.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = function (event) {
        const text = event.target.result;
        const lines = text.split(/\r?\n/).filter(line => line.trim() !== '');
        if (lines.length < 2) {
            alert('CSV file mein header ke baad kam se kam 1 data row honi chahiye.');
            return;
        }

        const list = getRevenueEntries();
        const now = new Date();
        const dateShort = now.toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' }) + ' ' + now.toTimeString().slice(0, 5);
        const dateFull = now.toLocaleString('en-US');
        let addedCount = 0;

        for (let i = 1; i < lines.length; i++) {
            const cols = lines[i].split(',').map(c => c.trim());
            if (cols.length < 9) continue;

            const [month, year, isrcNo, ytEmail, ytChannel, iprsId, units, platformName, netTotal] = cols;
            const amount = parseFloat(netTotal) || 0;

            let detectedType = 'Song';
            let refText = isrcNo ? `ISRC: ${isrcNo}` : 'ISRC: UNKNOWN';

            if (iprsId) {
                detectedType = 'IPRS';
                refText = `IPRS: ${iprsId}`;
            } else if (ytEmail || ytChannel) {
                detectedType = 'YouTube';
                refText = `Channel: ${ytChannel || ytEmail}`;
            }

            list.unshift({
                id: 'REV-' + Date.now() + '-' + i,
                ref: refText,
                type: detectedType,
                platform: platformName || 'Other Platforms',
                period: `${month || 'Dec'} ${year || '2026'}`,
                amount: amount,
                processedShort: dateShort,
                processedFull: dateFull
            });
            addedCount++;
        }

        saveRevenueEntries(list);
        showUploadRevenueModal = false;
        revCurrentPage = 1;
        renderRevenuePage();
        alert(`Successfully imported ${addedCount} revenue entries into Swar Films!`);
    };

    reader.readAsText(file);
}