// Swar Films - My Earnings & Payout Details (Exact Screenshot Layout + Live Filters + Royalty Slip + CSV Statement)
const ROLE_EARNINGS_DATA = {
    super_admin: [
        { id: 1, year: '2026', month: '10', period: '2026-10', platform: 'Other', totalRevenue: 118238.09, myGross: 2364.76, tds: 236.48, myNet: 2128.29, status: 'Credited', txnRef: 'SWAR-TXN-2610' },
        { id: 2, year: '2026', month: '09', period: '2026-09', platform: 'Other', totalRevenue: 121219.52, myGross: 2424.39, tds: 242.44, myNet: 2181.95, status: 'Credited', txnRef: 'SWAR-TXN-2609' },
        { id: 3, year: '2026', month: '08', period: '2026-08', platform: 'Other', totalRevenue: 95447.28, myGross: 1908.95, tds: 190.89, myNet: 1718.05, status: 'Credited', txnRef: 'SWAR-TXN-2608' },
        { id: 4, year: '2026', month: '07', period: '2026-07', platform: 'Other', totalRevenue: 83610.40, myGross: 1672.21, tds: 167.22, myNet: 1504.99, status: 'Credited', txnRef: 'SWAR-TXN-2607' },
        { id: 5, year: '2026', month: '06', period: '2026-06', platform: 'Other', totalRevenue: 64250.00, myGross: 1285.00, tds: 128.50, myNet: 1156.50, status: 'Credited', txnRef: 'SWAR-TXN-2606' },
        { id: 6, year: '2026', month: '05', period: '2026-05', platform: 'Other', totalRevenue: 48920.50, myGross: 978.41, tds: 97.84, myNet: 880.57, status: 'Credited', txnRef: 'SWAR-TXN-2605' },
        { id: 7, year: '2026', month: '04', period: '2026-04', platform: 'Other', totalRevenue: 36410.00, myGross: 728.20, tds: 72.82, myNet: 655.38, status: 'Credited', txnRef: 'SWAR-TXN-2604' },
        { id: 8, year: '2026', month: '03', period: '2026-03', platform: 'Other', totalRevenue: 29800.00, myGross: 596.00, tds: 59.60, myNet: 536.40, status: 'Credited', txnRef: 'SWAR-TXN-2603' },
        { id: 9, year: '2026', month: '02', period: '2026-02', platform: 'Other', totalRevenue: 21500.00, myGross: 430.00, tds: 43.00, myNet: 387.00, status: 'Credited', txnRef: 'SWAR-TXN-2602' },
        { id: 10, year: '2026', month: '01', period: '2026-01', platform: 'Other', totalRevenue: 16203.14, myGross: 324.06, tds: 32.41, myNet: 291.65, status: 'Credited', txnRef: 'SWAR-TXN-2601' },
        { id: 11, year: '2025', month: '12', period: '2025-12', platform: 'Other', totalRevenue: 9800.00, myGross: 196.00, tds: 19.60, myNet: 176.40, status: 'Credited', txnRef: 'SWAR-TXN-2512' }
    ],
    admin: [
        { id: 1, year: '2026', month: '10', period: '2026-10', platform: 'Other', totalRevenue: 68400.00, myGross: 8208.00, tds: 820.80, myNet: 7387.20, status: 'Credited', txnRef: 'ADM-TXN-2610' },
        { id: 2, year: '2026', month: '09', period: '2026-09', platform: 'YouTube', totalRevenue: 54200.00, myGross: 6504.00, tds: 650.40, myNet: 5853.60, status: 'Credited', txnRef: 'ADM-TXN-2609' },
        { id: 3, year: '2026', month: '08', period: '2026-08', platform: 'Other', totalRevenue: 49100.00, myGross: 5892.00, tds: 589.20, myNet: 5302.80, status: 'Credited', txnRef: 'ADM-TXN-2608' },
        { id: 4, year: '2026', month: '07', period: '2026-07', platform: 'IPRS', totalRevenue: 13720.00, myGross: 1646.40, tds: 164.64, myNet: 1481.76, status: 'Credited', txnRef: 'ADM-TXN-2607' }
    ],
    label: [
        { id: 1, year: '2026', month: '10', period: '2026-10', platform: 'Other', totalRevenue: 24500.00, myGross: 19600.00, tds: 1960.00, myNet: 17640.00, status: 'Credited', txnRef: 'LBL-TXN-2610' },
        { id: 2, year: '2026', month: '09', period: '2026-09', platform: 'YouTube', totalRevenue: 18900.00, myGross: 15120.00, tds: 1512.00, myNet: 13608.00, status: 'Credited', txnRef: 'LBL-TXN-2609' },
        { id: 3, year: '2026', month: '08', period: '2026-08', platform: 'Other', totalRevenue: 15400.00, myGross: 12320.00, tds: 1232.00, myNet: 11088.00, status: 'Credited', txnRef: 'LBL-TXN-2608' }
    ],
    sub_label: [
        { id: 1, year: '2026', month: '10', period: '2026-10', platform: 'Other', totalRevenue: 8200.00, myGross: 6150.00, tds: 615.00, myNet: 5535.00, status: 'Credited', txnRef: 'SUB-TXN-2610' },
        { id: 2, year: '2026', month: '09', period: '2026-09', platform: 'YouTube', totalRevenue: 6400.00, myGross: 4800.00, tds: 480.00, myNet: 4320.00, status: 'Credited', txnRef: 'SUB-TXN-2609' },
        { id: 3, year: '2026', month: '08', period: '2026-08', platform: 'Other', totalRevenue: 4850.00, myGross: 3637.50, tds: 363.75, myNet: 3273.75, status: 'Credited', txnRef: 'SUB-TXN-2608' }
    ]
};

let earnFilterYear = 'ALL';
let earnFilterMonth = 'ALL';
let earnFilterPlatform = 'ALL';
let earnSearchTerm = '';
let earnEntriesLimit = 25;
let selectedSlipRow = null;

function renderMyEarningsPage(currentRole) {
    const allRows = ROLE_EARNINGS_DATA[currentRole] || ROLE_EARNINGS_DATA.super_admin;

    // Apply Dropdown Filters + Search Box
    const filteredRows = allRows.filter(r => {
        const matchYear = earnFilterYear === 'ALL' || r.year === earnFilterYear;
        const matchMonth = earnFilterMonth === 'ALL' || r.month === earnFilterMonth;
        const matchPlat = earnFilterPlatform === 'ALL' || r.platform === earnFilterPlatform;
        const q = earnSearchTerm.toLowerCase();
        const matchSearch = !q ||
            r.period.toLowerCase().includes(q) ||
            r.platform.toLowerCase().includes(q) ||
            r.txnRef.toLowerCase().includes(q);
        return matchYear && matchMonth && matchPlat && matchSearch;
    });

    const displayedRows = filteredRows.slice(0, earnEntriesLimit);

    // Dynamic KPI Totals based on active filters
    const sumGross = filteredRows.reduce((acc, r) => acc + r.myGross, 0);
    const sumTDS = filteredRows.reduce((acc, r) => acc + r.tds, 0);
    const sumNet = filteredRows.reduce((acc, r) => acc + r.myNet, 0);
    const txnCount = filteredRows.length;

    // Lifetime Platform Breakdown (Unfiltered totals for the 3 Platform Cards)
    const lifetimeOther = allRows.filter(r => r.platform === 'Other').reduce((acc, r) => acc + r.myNet, 0);
    const lifetimeYT = allRows.filter(r => r.platform === 'YouTube').reduce((acc, r) => acc + r.myNet, 0);
    const lifetimeIPRS = allRows.filter(r => r.platform === 'IPRS').reduce((acc, r) => acc + r.myNet, 0);

    const html = `
        <!-- 1. FILTER BAR CARD (Year, Month, Platform, Apply — Exact Screenshot Design) -->
        <div class="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-end">
                <div>
                    <label class="block text-xs font-semibold text-gray-600 mb-1.5">Year</label>
                    <select id="earnSelYear" class="w-full px-3.5 py-2 border border-gray-300 rounded-lg text-xs font-medium text-gray-700 bg-white focus:outline-none focus:border-amber-500">
                        <option value="ALL" ${earnFilterYear === 'ALL' ? 'selected' : ''}>All Years</option>
                        <option value="2026" ${earnFilterYear === '2026' ? 'selected' : ''}>2026</option>
                        <option value="2025" ${earnFilterYear === '2025' ? 'selected' : ''}>2025</option>
                    </select>
                </div>

                <div>
                    <label class="block text-xs font-semibold text-gray-600 mb-1.5">Month</label>
                    <select id="earnSelMonth" class="w-full px-3.5 py-2 border border-gray-300 rounded-lg text-xs font-medium text-gray-700 bg-white focus:outline-none focus:border-amber-500">
                        <option value="ALL" ${earnFilterMonth === 'ALL' ? 'selected' : ''}>All Months</option>
                        <option value="10" ${earnFilterMonth === '10' ? 'selected' : ''}>October (10)</option>
                        <option value="09" ${earnFilterMonth === '09' ? 'selected' : ''}>September (09)</option>
                        <option value="08" ${earnFilterMonth === '08' ? 'selected' : ''}>August (08)</option>
                        <option value="07" ${earnFilterMonth === '07' ? 'selected' : ''}>July (07)</option>
                        <option value="06" ${earnFilterMonth === '06' ? 'selected' : ''}>June (06)</option>
                        <option value="05" ${earnFilterMonth === '05' ? 'selected' : ''}>May (05)</option>
                        <option value="04" ${earnFilterMonth === '04' ? 'selected' : ''}>April (04)</option>
                        <option value="03" ${earnFilterMonth === '03' ? 'selected' : ''}>March (03)</option>
                        <option value="02" ${earnFilterMonth === '02' ? 'selected' : ''}>February (02)</option>
                        <option value="01" ${earnFilterMonth === '01' ? 'selected' : ''}>January (01)</option>
                        <option value="12" ${earnFilterMonth === '12' ? 'selected' : ''}>December (12)</option>
                    </select>
                </div>

                <div>
                    <label class="block text-xs font-semibold text-gray-600 mb-1.5">Platform</label>
                    <select id="earnSelPlatform" class="w-full px-3.5 py-2 border border-gray-300 rounded-lg text-xs font-medium text-gray-700 bg-white focus:outline-none focus:border-amber-500">
                        <option value="ALL" ${earnFilterPlatform === 'ALL' ? 'selected' : ''}>All Platforms</option>
                        <option value="Other" ${earnFilterPlatform === 'Other' ? 'selected' : ''}>Other Platforms</option>
                        <option value="YouTube" ${earnFilterPlatform === 'YouTube' ? 'selected' : ''}>YouTube</option>
                        <option value="IPRS" ${earnFilterPlatform === 'IPRS' ? 'selected' : ''}>IPRS</option>
                    </select>
                </div>

                <div>
                    <button onclick="applyEarningsFilters()"
                        class="w-full py-2 px-4 rounded-lg bg-[#e5a93c] hover:bg-[#d3972c] text-white text-xs font-semibold flex items-center justify-center gap-1.5 shadow-xs transition">
                        <i class="fa-solid fa-filter"></i>
                        <span>Apply</span>
                    </button>
                </div>
            </div>
        </div>

        <!-- 2. 4 KPI SUMMARY CARDS (MY GROSS, TDS 10%, MY NET, TRANSACTIONS) -->
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <!-- MY GROSS -->
            <div class="bg-white rounded-xl p-5 shadow-sm border border-gray-100 border-l-4 border-l-amber-400">
                <div class="text-[11px] font-bold text-amber-500 uppercase tracking-wider">MY GROSS</div>
                <div class="text-2xl font-bold text-gray-800 mt-1.5">₹${sumGross.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</div>
            </div>

            <!-- TDS (10%) -->
            <div class="bg-white rounded-xl p-5 shadow-sm border border-gray-100 border-l-4 border-l-red-500">
                <div class="text-[11px] font-bold text-red-500 uppercase tracking-wider">TDS (10%)</div>
                <div class="text-2xl font-bold text-gray-800 mt-1.5">₹${sumTDS.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</div>
            </div>

            <!-- MY NET -->
            <div class="bg-white rounded-xl p-5 shadow-sm border border-gray-100 border-l-4 border-l-emerald-500">
                <div class="text-[11px] font-bold text-emerald-600 uppercase tracking-wider">MY NET</div>
                <div class="text-2xl font-bold text-gray-800 mt-1.5">₹${sumNet.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</div>
            </div>

            <!-- TRANSACTIONS -->
            <div class="bg-white rounded-xl p-5 shadow-sm border border-gray-100 border-l-4 border-l-cyan-500">
                <div class="text-[11px] font-bold text-cyan-600 uppercase tracking-wider">TRANSACTIONS</div>
                <div class="text-2xl font-bold text-gray-800 mt-1.5">${txnCount}</div>
            </div>
        </div>

        <!-- 3. PLATFORM-WISE NET EARNINGS (LIFETIME) SECTION -->
        <div class="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
            <div class="flex items-center gap-2 text-amber-500 font-bold text-sm mb-4 pb-3 border-b border-gray-100">
                <i class="fa-solid fa-chart-pie"></i>
                <span>Platform-wise Net Earnings (Lifetime)</span>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-3 gap-5">
                <!-- Other Platforms -->
                <div class="border border-gray-200 rounded-xl p-5 text-center hover:border-amber-300 transition">
                    <div class="text-2xl text-amber-500 mb-2">
                        <i class="fa-solid fa-globe"></i>
                    </div>
                    <div class="text-xs font-bold text-gray-700">Other Platforms</div>
                    <div class="text-xl font-bold text-[#10b981] mt-1">₹${lifetimeOther.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</div>
                </div>

                <!-- YouTube -->
                <div class="border border-gray-200 rounded-xl p-5 text-center hover:border-red-300 transition">
                    <div class="text-2xl text-red-600 mb-2">
                        <i class="fa-brands fa-youtube"></i>
                    </div>
                    <div class="text-xs font-bold text-gray-700">YouTube</div>
                    <div class="text-xl font-bold text-[#10b981] mt-1">₹${lifetimeYT.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</div>
                </div>

                <!-- IPRS -->
                <div class="border border-gray-200 rounded-xl p-5 text-center hover:border-yellow-300 transition">
                    <div class="text-2xl text-amber-400 mb-2">
                        <i class="fa-solid fa-copyright"></i>
                    </div>
                    <div class="text-xs font-bold text-gray-700">IPRS</div>
                    <div class="text-xl font-bold text-[#10b981] mt-1">₹${lifetimeIPRS.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</div>
                </div>
            </div>
        </div>

        <!-- 4. PAYOUT DETAILS BY PERIOD TABLE -->
        <div class="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
            <div class="flex flex-wrap items-center justify-between gap-2 pb-4 mb-4 border-b border-gray-100">
                <h2 class="text-sm font-bold text-amber-500">Payout Details by Period</h2>
                ${(earnFilterYear !== 'ALL' || earnFilterMonth !== 'ALL' || earnFilterPlatform !== 'ALL') ? `
                    <button onclick="resetEarningsFilters()" class="text-xs bg-gray-100 hover:bg-gray-200 px-3 py-1 rounded-md font-semibold text-gray-700">
                        Reset Filters <i class="fa-solid fa-xmark ml-1"></i>
                    </button>
                ` : ''}
            </div>

            <!-- Show Entries & Search -->
            <div class="flex flex-wrap items-center justify-between gap-4 mb-4">
                <div class="flex items-center gap-2 text-xs text-gray-600">
                    <span>Show</span>
                    <select onchange="changeEarningsLimit(this.value)" class="border border-gray-300 rounded-md px-2.5 py-1.5 bg-white font-medium text-gray-700 focus:outline-none">
                        <option value="25" ${earnEntriesLimit == 25 ? 'selected' : ''}>25</option>
                        <option value="50" ${earnEntriesLimit == 50 ? 'selected' : ''}>50</option>
                        <option value="100" ${earnEntriesLimit == 100 ? 'selected' : ''}>100</option>
                    </select>
                    <span>entries</span>
                </div>

                <div class="flex items-center gap-2 text-xs">
                    <label class="text-gray-600 font-medium">Search:</label>
                    <input type="text" value="${earnSearchTerm}" oninput="searchEarningsTable(this.value)"
                        class="border border-gray-300 rounded-md px-3 py-1.5 w-52 focus:outline-none focus:border-amber-500">
                </div>
            </div>

            <!-- Table -->
            <div class="overflow-x-auto">
                <table class="w-full text-left border-collapse">
                    <thead>
                        <tr class="bg-[#f8f9fa] text-gray-700 text-[12px] font-bold border-b border-gray-200">
                            <th class="py-3 px-4">#</th>
                            <th class="py-3 px-4">Period</th>
                            <th class="py-3 px-4">Platform</th>
                            <th class="py-3 px-4 text-right">Total Revenue</th>
                            <th class="py-3 px-4 text-right">My Gross</th>
                            <th class="py-3 px-4 text-right">TDS</th>
                            <th class="py-3 px-4 text-right">My Net</th>
                            <th class="py-3 px-4 text-center">Royalty Slip</th>
                        </tr>
                    </thead>
                    <tbody class="divide-y divide-gray-100 text-[12px]">
                        ${displayedRows.length === 0 ? `
                            <tr>
                                <td colspan="8" class="py-8 text-center text-gray-400">Selected filter mein koi earnings record nahi mila.</td>
                            </tr>
                        ` : displayedRows.map((row, index) => `
                            <tr class="hover:bg-gray-50/70 transition">
                                <td class="py-3 px-4 text-gray-600 font-medium">${index + 1}</td>
                                <td class="py-3 px-4 font-bold text-gray-800">${row.period}</td>
                                <td class="py-3 px-4">
                                    ${getPlatformBadgeHTML(row.platform)}
                                </td>
                                <td class="py-3 px-4 text-right text-gray-700 font-medium">
                                    ₹${row.totalRevenue.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                                </td>
                                <td class="py-3 px-4 text-right text-gray-700 font-medium">
                                    ₹${row.myGross.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                                </td>
                                <td class="py-3 px-4 text-right text-red-500 font-medium">
                                    ₹${row.tds.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                                </td>
                                <td class="py-3 px-4 text-right font-bold text-[#10b981]">
                                    ₹${row.myNet.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                                </td>
                                <td class="py-3 px-4 text-center">
                                    <button onclick="openRoyaltySlipModal(${row.id})" title="View Monthly Royalty & TDS Slip"
                                        class="px-2.5 py-1 rounded border border-gray-300 hover:border-amber-500 text-gray-600 hover:text-amber-600 text-[11px] font-semibold inline-flex items-center gap-1 transition">
                                        <i class="fa-solid fa-file-invoice"></i>
                                        <span>Slip</span>
                                    </button>
                                </td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>

            <!-- Pagination Footer -->
            <div class="flex flex-wrap items-center justify-between gap-4 mt-4 pt-3 border-t border-gray-100 text-xs text-gray-600">
                <div>
                    Showing ${displayedRows.length > 0 ? 1 : 0} to ${displayedRows.length} of ${filteredRows.length} entries
                </div>

                <div class="inline-flex rounded-md overflow-hidden border border-gray-200">
                    <button class="px-3 py-1.5 bg-gray-100 text-gray-400 cursor-not-allowed">Previous</button>
                    <button class="px-3 py-1.5 bg-[#e5a93c] text-white font-semibold">1</button>
                    <button class="px-3 py-1.5 bg-gray-100 text-gray-400 cursor-not-allowed">Next</button>
                </div>
            </div>
        </div>

        <!-- BOTTOM COPYRIGHT BAR -->
        <div class="pt-6 pb-2 flex flex-wrap items-center justify-between text-xs text-gray-400 border-t border-gray-200/70">
            <div>&copy; 2026 Swar Films. All rights reserved.</div>
            <div>Version 1.0.0</div>
        </div>

        <!-- CENTERED ROYALTY & TDS SLIP MODAL -->
        ${selectedSlipRow ? renderRoyaltySlipModalHTML(selectedSlipRow, currentRole) : ''}
    `;

    document.getElementById('mainContent').innerHTML = html;
}

function getPlatformBadgeHTML(platform) {
    if (platform === 'YouTube') {
        return '<span class="px-2.5 py-0.5 rounded text-[10px] font-bold bg-red-500 text-white">YouTube</span>';
    }
    if (platform === 'IPRS') {
        return '<span class="px-2.5 py-0.5 rounded text-[10px] font-bold bg-blue-500 text-white">IPRS</span>';
    }
    return '<span class="px-2.5 py-0.5 rounded text-[10px] font-bold bg-[#e5a93c] text-white">Other</span>';
}

function renderRoyaltySlipModalHTML(row, role) {
    return `
        <div onclick="closeRoyaltySlipModal()" class="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
            <div onclick="event.stopPropagation()" class="bg-white rounded-xl shadow-2xl max-w-md w-full overflow-hidden border border-gray-200">
                <div class="bg-[#d96b52] px-6 py-4 flex items-center justify-between text-white">
                    <div class="font-bold text-base flex items-center gap-2">
                        <i class="fa-solid fa-file-invoice-dollar"></i>
                        <span>Swar Films — Royalty & TDS Slip</span>
                    </div>
                    <button onclick="closeRoyaltySlipModal()" class="text-white/80 hover:text-white text-lg">
                        <i class="fa-solid fa-xmark"></i>
                    </button>
                </div>

                <div class="p-6 space-y-3 text-xs">
                    <div class="flex justify-between py-1.5 border-b border-gray-100">
                        <span class="text-gray-500">Statement Ref:</span>
                        <span class="font-mono font-bold text-gray-800">${row.txnRef}</span>
                    </div>
                    <div class="flex justify-between py-1.5 border-b border-gray-100">
                        <span class="text-gray-500">Billing Period:</span>
                        <span class="font-bold text-gray-800">${row.period}</span>
                    </div>
                    <div class="flex justify-between py-1.5 border-b border-gray-100">
                        <span class="text-gray-500">Account Tier:</span>
                        <span class="font-bold uppercase text-[#d96b52]">${role.replace('_', ' ')}</span>
                    </div>
                    <div class="flex justify-between py-1.5 border-b border-gray-100">
                        <span class="text-gray-500">Platform Source:</span>
                        <span class="font-bold text-gray-800">${row.platform}</span>
                    </div>
                    <div class="flex justify-between py-1.5 border-b border-gray-100">
                        <span class="text-gray-500">Pool Total Revenue:</span>
                        <span class="font-semibold text-gray-700">₹${row.totalRevenue.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
                    </div>
                    <div class="flex justify-between py-1.5 border-b border-gray-100">
                        <span class="text-gray-500">My Gross Share:</span>
                        <span class="font-bold text-gray-800">₹${row.myGross.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
                    </div>
                    <div class="flex justify-between py-1.5 border-b border-gray-100">
                        <span class="text-gray-500">TDS Deducted (10%):</span>
                        <span class="font-bold text-red-500">- ₹${row.tds.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
                    </div>
                    <div class="flex justify-between py-2.5 px-3 bg-emerald-50 rounded-lg">
                        <span class="font-bold text-emerald-900 text-sm">Net Payable Credited:</span>
                        <span class="font-bold text-[#10b981] text-base">₹${row.myNet.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
                    </div>

                    <div class="pt-3 flex justify-end gap-2">
                        <button onclick="closeRoyaltySlipModal()" class="px-4 py-2 rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold">
                            Close
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;
}

function applyEarningsFilters() {
    earnFilterYear = document.getElementById('earnSelYear').value;
    earnFilterMonth = document.getElementById('earnSelMonth').value;
    earnFilterPlatform = document.getElementById('earnSelPlatform').value;
    renderMyEarningsPage(currentUser.role);
}

function resetEarningsFilters() {
    earnFilterYear = 'ALL';
    earnFilterMonth = 'ALL';
    earnFilterPlatform = 'ALL';
    earnSearchTerm = '';
    renderMyEarningsPage(currentUser.role);
}

function searchEarningsTable(val) {
    earnSearchTerm = val;
    renderMyEarningsPage(currentUser.role);
}

function changeEarningsLimit(val) {
    earnEntriesLimit = Number(val);
    renderMyEarningsPage(currentUser.role);
}

function openRoyaltySlipModal(rowId) {
    const allRows = ROLE_EARNINGS_DATA[currentUser.role] || ROLE_EARNINGS_DATA.super_admin;
    selectedSlipRow = allRows.find(r => r.id === rowId) || null;
    renderMyEarningsPage(currentUser.role);
}

function closeRoyaltySlipModal() {
    selectedSlipRow = null;
    renderMyEarningsPage(currentUser.role);
}

function exportMyEarningsStatementCSV() {
    const allRows = ROLE_EARNINGS_DATA[currentUser.role] || ROLE_EARNINGS_DATA.super_admin;
    const csv = [
        ['Ref', 'Period', 'Platform', 'Total Revenue', 'My Gross', 'TDS (10%)', 'My Net', 'Status'].join(','),
        ...allRows.map(r => [r.txnRef, r.period, r.platform, r.totalRevenue, r.myGross, r.tds, r.myNet, r.status].join(','))
    ].join('\n');

    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Swar_Films_My_Earnings_${currentUser.role}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
}