// Swar Films - Revenue Management (Exact 9-Column CSV Uploader + Auto-Detection + Fresh 0 State)
let showUploadRevenueModal = false;
let selectedRevenueCsvFile = null;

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
    const uniqueSongs = new Set(lines.map(l => l.ref).filter(Boolean)).size;
    const uniquePlatforms = new Set(lines.map(l => l.platform).filter(Boolean)).size;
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
                    <div class="text-2xl font-bold text-gray-800 mt-0.5">${uniqueSongs.toLocaleString('en-IN')}</div>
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
            </div>

            <div class="overflow-x-auto">
                <table class="w-full text-left border-collapse text-xs">
                    <thead>
                        <tr class="border-b border-gray-200 text-gray-600 font-bold">
                            <th class="py-3.5 px-3">ISRC / Channel</th>
                            <th class="py-3.5 px-3">Type</th>
                            <th class="py-3.5 px-3">Platform</th>
                            <th class="py-3.5 px-3">Period</th>
                            <th class="py-3.5 px-3">Views / Units</th>
                            <th class="py-3.5 px-3">Net Revenue</th>
                            <th class="py-3.5 px-3">Processed</th>
                        </tr>
                    </thead>
                    <tbody class="divide-y divide-gray-100">
                        ${lines.length === 0 ? `
                            <tr>
                                <td colspan="7" class="py-12 text-center text-gray-400">
                                    Abhi koi revenue file upload nahi ki gayi hai (₹0.00). Upar "Upload Revenue File" button se 9-column CSV upload karein.
                                </td>
                            </tr>
                        ` : lines.slice(0, 100).map(row => `
                            <tr class="hover:bg-gray-50/70">
                                <td class="py-3.5 px-3 font-mono font-bold text-[#d63384]">${row.ref}</td>
                                <td class="py-3.5 px-3">
                                    <span class="px-2.5 py-0.5 rounded text-[10px] font-bold ${row.type === 'YouTube' ? 'bg-red-100 text-red-700' : row.type === 'IPRS' ? 'bg-purple-100 text-purple-700' : 'bg-amber-100 text-amber-800'}">
                                        ${row.type}
                                    </span>
                                </td>
                                <td class="py-3.5 px-3">
                                    <span class="px-2.5 py-0.5 rounded text-[10px] font-bold bg-blue-50 text-blue-700">${row.platform}</span>
                                </td>
                                <td class="py-3.5 px-3 text-gray-700 font-medium">${row.period}</td>
                                <td class="py-3.5 px-3 text-gray-600">${Number(row.views || 0).toLocaleString('en-IN')}</td>
                                <td class="py-3.5 px-3 font-bold text-[#10b981]">₹${Number(row.amount).toFixed(2)}</td>
                                <td class="py-3.5 px-3 text-gray-500">${row.processedShort}</td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
        </div>

        <!-- REVENUE HISTORY (UPLOADED CSV BATCHES) -->
        <div class="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <h3 class="text-base font-bold text-gray-800 mb-4">Revenue History</h3>
            <div class="overflow-x-auto">
                <table class="w-full text-left border-collapse text-xs">
                    <thead>
                        <tr class="border-b border-gray-200 text-gray-600 font-bold">
                            <th class="py-3 px-3">File Name</th>
                            <th class="py-3 px-3">Period</th>
                            <th class="py-3 px-3">Rows Processed</th>
                            <th class="py-3 px-3">Total Net Revenue</th>
                            <th class="py-3 px-3">Uploaded Date</th>
                            <th class="py-3 px-3">Status</th>
                        </tr>
                    </thead>
                    <tbody class="divide-y divide-gray-100">
                        ${uploads.length === 0 ? `
                            <tr>
                                <td colspan="6" class="py-8 text-center text-gray-400">No CSV files uploaded yet.</td>
                            </tr>
                        ` : uploads.map(u => `
                            <tr class="hover:bg-gray-50/70">
                                <td class="py-3.5 px-3 font-semibold text-gray-800"><i class="fa-regular fa-file-excel text-emerald-600 mr-1.5"></i>${u.fileName}</td>
                                <td class="py-3.5 px-3 text-gray-700">${u.period}</td>
                                <td class="py-3.5 px-3 text-gray-700">${u.songsCount}</td>
                                <td class="py-3.5 px-3 font-bold text-[#10b981]">₹${Number(u.totalAmount).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
                                <td class="py-3.5 px-3 text-gray-500">${u.uploadedDate}</td>
                                <td class="py-3.5 px-3"><span class="px-2.5 py-0.5 rounded text-[10px] font-bold bg-[#198754] text-white">PROCESSED</span></td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
        </div>

        <!-- EXACT SAME-TO-SAME "UPLOAD REVENUE FILE" MODAL -->
        ${showUploadRevenueModal ? `
            <div onclick="closeUploadRevenueModal()" class="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
                <div onclick="event.stopPropagation()" class="bg-white rounded-xl shadow-2xl max-w-lg w-full overflow-hidden border border-gray-200">
                    <!-- Clean White Header -->
                    <div class="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
                        <h3 class="text-lg font-bold text-gray-700">Upload Revenue File</h3>
                        <button type="button" onclick="closeUploadRevenueModal()" class="text-gray-400 hover:text-gray-700 text-xl">
                            <i class="fa-solid fa-xmark"></i>
                        </button>
                    </div>

                    <form onsubmit="processUploadedRevenueCsv(event)" class="p-6 space-y-4 text-xs">
                        <!-- File Input + Drag & Drop Area -->
                        <div ondragover="event.preventDefault()" ondrop="handleRevenueCsvDrop(event)"
                            class="space-y-1.5">
                            <div class="flex items-center justify-between">
                                <label class="block font-semibold text-gray-600">Revenue File (CSV)</label>
                                <button type="button" onclick="downloadSampleRevenueCsv()" class="text-[11px] text-blue-600 hover:underline font-semibold">
                                    <i class="fa-solid fa-download mr-1"></i>Download Sample CSV
                                </button>
                            </div>
                            <input type="file" id="rev_csvFileInput" accept=".csv,text/csv" required onchange="onRevenueCsvFileSelected(this)"
                                class="w-full text-xs text-gray-600 file:mr-3 file:py-1.5 file:px-3 file:rounded file:border file:border-gray-400 file:text-xs file:font-medium file:bg-gray-100 file:text-gray-800 hover:file:bg-gray-200">
                            <div class="flex items-center gap-1.5 text-gray-500 pt-1">
                                <i class="fa-regular fa-file-lines"></i>
                                <span id="rev_fileSelectedLabel">${selectedRevenueCsvFile ? selectedRevenueCsvFile.name : 'Drag & drop or click to select file'}</span>
                            </div>
                            <p class="text-[11px] text-gray-400">CSV files only</p>
                        </div>

                        <!-- Light Blue Info Box: CSV Format (9 columns) -->
                        <div class="bg-[#d8f3fc] rounded-lg p-4 text-[#0c5460] space-y-1.5 leading-relaxed">
                            <div class="font-bold">CSV Format (9 columns):</div>
                            <div class="font-medium text-[11px]">
                                Month, Year, ISRC_No, Youtube_Email_id, YouTube_Channel_ID,<br>
                                WORKINTON_IPRS_ID, total_view_unit, Plateform_name, Net_Total
                            </div>
                        </div>

                        <!-- Light Grey Box: Revenue Types (Auto-Detected) -->
                        <div class="bg-[#e9ecef] rounded-lg p-4 text-gray-700 space-y-1.5 leading-relaxed">
                            <div class="font-bold text-gray-800">Revenue Types (Auto-Detected):</div>
                            <ul class="list-disc pl-5 space-y-1 text-[11px]">
                                <li><strong>Other Platforms:</strong> ISRC_No filled</li>
                                <li><strong>YouTube:</strong> Youtube_Email_id + Channel_ID filled</li>
                                <li><strong>IPRS:</strong> WORKINTON_IPRS_ID filled</li>
                            </ul>
                        </div>

                        <!-- Bottom Buttons: Cancel & Gold Upload Revenue -->
                        <div class="pt-2 flex items-center justify-end gap-2.5">
                            <button type="button" onclick="closeUploadRevenueModal()"
                                class="px-5 py-2.5 rounded-lg bg-[#f8f9fa] hover:bg-gray-200 text-gray-800 font-bold text-sm transition">
                                Cancel
                            </button>
                            <button type="submit"
                                class="px-5 py-2.5 rounded-lg bg-[#e5a93c] hover:bg-[#d3972c] text-white font-bold text-sm inline-flex items-center gap-2 shadow-xs transition">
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

function openUploadRevenueModal() {
    selectedRevenueCsvFile = null;
    showUploadRevenueModal = true;
    renderRevenuePage(currentUser.role);
}

function closeUploadRevenueModal() {
    selectedRevenueCsvFile = null;
    showUploadRevenueModal = false;
    renderRevenuePage(currentUser.role);
}

function onRevenueCsvFileSelected(input) {
    if (input.files && input.files[0]) {
        selectedRevenueCsvFile = input.files[0];
        const lbl = document.getElementById('rev_fileSelectedLabel');
        if (lbl) lbl.innerText = `Selected: ${selectedRevenueCsvFile.name}`;
    }
}

function handleRevenueCsvDrop(e) {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
        const file = e.dataTransfer.files[0];
        if (!file.name.toLowerCase().endsWith('.csv')) {
            alert('Sirf .CSV file hi upload karein!');
            return;
        }
        selectedRevenueCsvFile = file;
        const input = document.getElementById('rev_csvFileInput');
        if (input) {
            const dt = new DataTransfer();
            dt.items.add(file);
            input.files = dt.files;
        }
        const lbl = document.getElementById('rev_fileSelectedLabel');
        if (lbl) lbl.innerText = `Selected: ${file.name}`;
    }
}

function downloadSampleRevenueCsv() {
    const csvContent = [
        'Month,Year,ISRC_No,Youtube_Email_id,YouTube_Channel_ID,WORKINTON_IPRS_ID,total_view_unit,Plateform_name,Net_Total',
        'Dec,2026,IN5SK2603934,,,,125400,Spotify,1850.50',
        'Dec,2026,,creator@gmail.com,UC9x8y7z6w5v4u3t2s1r,,450200,YouTube,3420.75',
        'Dec,2026,,,,IPRS-998811,10000,IPRS,640.00'
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Swar_Films_9_Column_Revenue_Template.csv';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

function processUploadedRevenueCsv(e) {
    e.preventDefault();
    const input = document.getElementById('rev_csvFileInput');
    const file = selectedRevenueCsvFile || (input && input.files && input.files[0]);
    if (!file) {
        alert('Kripya pehle ek CSV file select karein.');
        return;
    }

    const reader = new FileReader();
    reader.onload = function (ev) {
        const text = String(ev.target.result || '').trim();
        const rawRows = text.split(/\r?\n/).filter(r => r.trim().length > 0);
        if (rawRows.length < 2) {
            alert('CSV file mein header ke saath kam se kam 1 data row honi chahiye.');
            return;
        }

        const nowShort = new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
        const existingLines = getRevenueLineEntries();
        const existingUploads = getRevenueUploadsList();

        let batchTotalAmount = 0;
        let batchRowsCount = 0;
        let batchPeriod = 'Dec 2026';

        // Parse 9 columns:
        // 0: Month, 1: Year, 2: ISRC_No, 3: Youtube_Email_id, 4: YouTube_Channel_ID,
        // 5: WORKINTON_IPRS_ID, 6: total_view_unit, 7: Plateform_name, 8: Net_Total
        for (let i = 1; i < rawRows.length; i++) {
            const cols = rawRows[i].split(',').map(c => c.replace(/^"|"$/g, '').trim());
            if (cols.length < 9) continue;

            const month = cols[0] || 'Dec';
            const year = cols[1] || '2026';
            const isrcNo = cols[2] || '';
            const ytEmail = cols[3] || '';
            const ytChannel = cols[4] || '';
            const iprsId = cols[5] || '';
            const viewUnits = parseFloat(cols[6]) || 0;
            const platformName = cols[7] || 'Other Platform';
            const netTotal = parseFloat(cols[8]) || 0;

            // Auto-Detect Revenue Type per exact rules
            let detectedType = 'Other Platforms';
            let refIdentifier = isrcNo || '-';

            if (iprsId) {
                detectedType = 'IPRS';
                refIdentifier = iprsId;
            } else if (ytEmail && ytChannel) {
                detectedType = 'YouTube';
                refIdentifier = `${ytChannel} (${ytEmail})`;
            } else if (isrcNo) {
                detectedType = 'Other Platforms';
                refIdentifier = isrcNo;
            }

            batchPeriod = `${month} ${year}`;
            batchTotalAmount += netTotal;
            batchRowsCount++;

            existingLines.unshift({
                ref: refIdentifier,
                type: detectedType,
                platform: platformName,
                period: batchPeriod,
                views: viewUnits,
                amount: netTotal,
                processedShort: nowShort
            });
        }

        if (batchRowsCount === 0) {
            alert('CSV format match nahi hua! Kripya exact 9 columns (Month, Year, ISRC_No, Youtube_Email_id, YouTube_Channel_ID, WORKINTON_IPRS_ID, total_view_unit, Plateform_name, Net_Total) check karein.');
            return;
        }

        existingUploads.unshift({
            id: 'REV-' + Date.now(),
            fileName: file.name,
            period: batchPeriod,
            songsCount: batchRowsCount,
            totalAmount: Number(batchTotalAmount.toFixed(2)),
            uploadedDate: nowShort,
            status: 'PENDING',
            paidDate: '-'
        });

        saveRevenueLineEntries(existingLines);
        saveRevenueUploadsList(existingUploads);

        selectedRevenueCsvFile = null;
        showUploadRevenueModal = false;
        renderRevenuePage(currentUser.role);
        alert(`✓ CSV Successfully Processed!\n\n• File: ${file.name}\n• Total Rows: ${batchRowsCount}\n• Total Net Revenue: ₹${batchTotalAmount.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`);
    };
    reader.readAsText(file);
}
