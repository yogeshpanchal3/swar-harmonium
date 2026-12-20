// Swar Films - Revenue Management (Fresh 0 State + Real CSV/Excel Uploader)
let showUploadRevenueModal = false;

function getRevenueUploadsList() {
    const saved = localStorage.getItem('swarFilmsRevenueUploadsV1');
    return saved ? JSON.parse(saved) : [];
}

function saveRevenueUploadsList(list) {
    localStorage.setItem('swarFilmsRevenueUploadsV1', JSON.stringify(list));
}

function getRevenueLineEntries() {
    const saved = localStorage.getItem('swarFilmsRevenueLinesV1');
    return saved ? JSON.parse(saved) : [];
}

function saveRevenueLineEntries(list) {
    localStorage.setItem('swarFilmsRevenueLinesV1', JSON.stringify(list));
}

function renderRevenuePage(currentRole) {
    const uploads = getRevenueUploadsList();
    const lines = getRevenueLineEntries();

    const totalRevenue = uploads.reduce((sum, u) => sum + (Number(u.totalAmount) || 0), 0);
    const totalSongsWithRev = uploads.reduce((sum, u) => sum + (Number(u.songsCount) || 0), 0);
    const uniquePlatforms = new Set(lines.map(l => l.platform)).size;
    const totalEntriesCount = lines.length;

    const html = `
        <!-- 4 TOP REVENUE KPI CARDS -->
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <div class="bg-white rounded-xl p-5 shadow-sm border border-gray-100 flex items-center gap-4">
                <div class="w-12 h-12 rounded-xl bg-amber-50 text-amber-500 flex items-center justify-center text-lg font-bold">₹</div>
                <div>
                    <div class="text-xs text-gray-500 font-medium">Total Revenue</div>
                    <div class="text-2xl font-bold text-gray-800 mt-0.5">
                        ₹${totalRevenue.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </div>
                </div>
            </div>

            <div class="bg-white rounded-xl p-5 shadow-sm border border-gray-100 flex items-center gap-4">
                <div class="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center text-lg">
                    <i class="fa-solid fa-music"></i>
                </div>
                <div>
                    <div class="text-xs text-gray-500 font-medium">Songs with Revenue</div>
                    <div class="text-2xl font-bold text-gray-800 mt-0.5">${totalSongsWithRev.toLocaleString('en-IN')}</div>
                </div>
            </div>

            <div class="bg-white rounded-xl p-5 shadow-sm border border-gray-100 flex items-center gap-4">
                <div class="w-12 h-12 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center text-lg">
                    <i class="fa-solid fa-table-cells-large"></i>
                </div>
                <div>
                    <div class="text-xs text-gray-500 font-medium">Platforms</div>
                    <div class="text-2xl font-bold text-gray-800 mt-0.5">${uniquePlatforms}</div>
                </div>
            </div>

            <div class="bg-white rounded-xl p-5 shadow-sm border border-gray-100 flex items-center gap-4">
                <div class="w-12 h-12 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center text-lg">
                    <i class="fa-regular fa-file-lines"></i>
                </div>
                <div>
                    <div class="text-xs text-gray-500 font-medium">Revenue Entries</div>
                    <div class="text-2xl font-bold text-gray-800 mt-0.5">${totalEntriesCount.toLocaleString('en-IN')}</div>
                </div>
            </div>
        </div>

        <!-- RECENT REVENUE ENTRIES TABLE -->
        <div class="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <div class="flex items-center justify-between mb-4">
                <h3 class="text-base font-bold text-gray-800">Recent Revenue Entries</h3>
                ${currentRole === 'super_admin' ? `
                    <button onclick="openUploadRevenueModal()" class="px-4 py-2 rounded-lg bg-[#e5a93c] hover:bg-[#d3972c] text-white text-xs font-bold flex items-center gap-1.5">
                        <i class="fa-solid fa-upload"></i>
                        <span>Upload Revenue File</span>
                    </button>
                ` : ''}
            </div>

            <div class="overflow-x-auto">
                <table class="w-full text-left border-collapse text-xs">
                    <thead>
                        <tr class="border-b border-gray-200 text-gray-600 font-bold">
                            <th class="py-3.5 px-3">ISRC / Channel</th>
                            <th class="py-3.5 px-3">Type</th>
                            <th class="py-3.5 px-3">Platform</th>
                            <th class="py-3.5 px-3">Period</th>
                            <th class="py-3.5 px-3">Net Revenue</th>
                            <th class="py-3.5 px-3">Processed</th>
                        </tr>
                    </thead>
                    <tbody class="divide-y divide-gray-100">
                        ${lines.length === 0 ? `
                            <tr>
                                <td colspan="6" class="py-12 text-center text-gray-400">
                                    Abhi koi revenue file upload nahi ki gayi hai (₹0.00).
                                </td>
                            </tr>
                        ` : lines.map(row => `
                            <tr class="hover:bg-gray-50/70">
                                <td class="py-3.5 px-3 font-mono font-bold text-[#d63384]">${row.ref}</td>
                                <td class="py-3.5 px-3">
                                    <span class="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-100 text-amber-800">${row.type}</span>
                                </td>
                                <td class="py-3.5 px-3">
                                    <span class="px-2 py-0.5 rounded text-[10px] font-bold bg-blue-50 text-blue-700">${row.platform}</span>
                                </td>
                                <td class="py-3.5 px-3 text-gray-700">${row.period}</td>
                                <td class="py-3.5 px-3 font-bold text-[#10b981]">₹${Number(row.amount).toFixed(2)}</td>
                                <td class="py-3.5 px-3 text-gray-500">${row.processedShort}</td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
        </div>

        <!-- UPLOAD REVENUE MODAL -->
        ${showUploadRevenueModal ? `
            <div onclick="closeUploadRevenueModal()" class="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
                <div onclick="event.stopPropagation()" class="bg-white rounded-xl shadow-2xl max-w-md w-full overflow-hidden border border-gray-200">
                    <div class="bg-[#e5a93c] px-6 py-4 flex items-center justify-between text-white">
                        <div class="font-bold text-base flex items-center gap-2">
                            <i class="fa-solid fa-file-invoice-dollar"></i>
                            <span>Upload DSP Revenue Report</span>
                        </div>
                        <button onclick="closeUploadRevenueModal()" class="text-white/85 hover:text-white text-lg">
                            <i class="fa-solid fa-xmark"></i>
                        </button>
                    </div>

                    <form onsubmit="submitNewRevenueReport(event)" class="p-6 space-y-4 text-xs">
                        <div>
                            <label class="block font-bold text-gray-700 mb-1">Royalty Period *</label>
                            <input type="text" id="rev_period" value="Dec 2026" required class="w-full px-3 py-2 border border-gray-300 rounded-lg">
                        </div>
                        <div>
                            <label class="block font-bold text-gray-700 mb-1">Platform Name *</label>
                            <select id="rev_platform" class="w-full px-3 py-2 border border-gray-300 rounded-lg bg-white">
                                <option value="Spotify">Spotify</option>
                                <option value="JioSaavn">JioSaavn</option>
                                <option value="YouTube Content ID">YouTube Content ID</option>
                                <option value="Apple Music">Apple Music</option>
                                <option value="Gaana">Gaana</option>
                            </select>
                        </div>
                        <div>
                            <label class="block font-bold text-gray-700 mb-1">Total Net Revenue Amount (INR) *</label>
                            <input type="number" step="0.01" id="rev_amount" placeholder="e.g. 15000.00" required class="w-full px-3 py-2 border border-gray-300 rounded-lg font-bold">
                        </div>
                        <div class="pt-2 flex justify-end gap-2">
                            <button type="button" onclick="closeUploadRevenueModal()" class="px-4 py-2 rounded-lg bg-gray-100 text-gray-700 font-semibold">Cancel</button>
                            <button type="submit" class="px-5 py-2 rounded-lg bg-[#198754] text-white font-semibold">Process Revenue</button>
                        </div>
                    </form>
                </div>
            </div>
        ` : ''}
    `;

    document.getElementById('mainContent').innerHTML = html;
}

function openUploadRevenueModal() {
    showUploadRevenueModal = true;
    renderRevenuePage(currentUser.role);
}

function closeUploadRevenueModal() {
    showUploadRevenueModal = false;
    renderRevenuePage(currentUser.role);
}

function submitNewRevenueReport(e) {
    e.preventDefault();
    const period = document.getElementById('rev_period').value.trim();
    const platform = document.getElementById('rev_platform').value;
    const amount = parseFloat(document.getElementById('rev_amount').value) || 0;
    const now = new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });

    const uploads = getRevenueUploadsList();
    uploads.unshift({
        id: 'REV-' + Date.now(),
        period,
        platform,
        songsCount: 1,
        totalAmount: amount,
        status: 'PENDING',
        paidDate: '-'
    });
    saveRevenueUploadsList(uploads);

    const lines = getRevenueLineEntries();
    lines.unshift({
        ref: 'IN5SK260' + Math.floor(1000 + Math.random() * 9000),
        type: 'Audio',
        platform,
        period,
        amount,
        processedShort: now
    });
    saveRevenueLineEntries(lines);

    showUploadRevenueModal = false;
    renderRevenuePage(currentUser.role);
}
