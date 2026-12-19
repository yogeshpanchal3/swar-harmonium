// Swar Films - Payout Management (Clean Tier-Wise Individual Commission % + Generate Payout Modal)
const DEFAULT_TIER_COMMISSIONS = [
    // Super Admin sets individual % for each Admin (10%, 15%, 20% etc.)
    { id: 'COM-101', targetRole: 'admin', parentRole: 'super_admin', name: 'Swar Haryana Division', email: 'haryana@swarfilms.com', commissionPct: 10.00, netSharePct: 90.00 },
    { id: 'COM-102', targetRole: 'admin', parentRole: 'super_admin', name: 'Raj Cine Vision Production', email: 'rajcinevision@swarfilms.com', commissionPct: 15.00, netSharePct: 85.00 },
    { id: 'COM-103', targetRole: 'admin', parentRole: 'super_admin', name: 'Desi Folk Network', email: 'desifolk@swarfilms.com', commissionPct: 20.00, netSharePct: 80.00 },

    // Admin sets individual % for each Label
    { id: 'COM-201', targetRole: 'label', parentRole: 'admin', name: 'Swar Films Originals', email: 'originals@swarfilms.com', commissionPct: 15.00, netSharePct: 85.00 },
    { id: 'COM-202', targetRole: 'label', parentRole: 'admin', name: 'YK Music Group', email: 'yogipradeep5@gmail.com', commissionPct: 20.00, netSharePct: 80.00 },
    { id: 'COM-203', targetRole: 'label', parentRole: 'admin', name: 'Aby Production', email: 'yogeshpanchalofficial@gmail.com', commissionPct: 18.00, netSharePct: 82.00 },

    // Label sets individual % for each Sub-Label
    { id: 'COM-301', targetRole: 'sub_label', parentRole: 'label', name: 'Yuraj Pandat', email: 'yurajpandat0052@gmail.com', commissionPct: 25.00, netSharePct: 75.00 },
    { id: 'COM-302', targetRole: 'sub_label', parentRole: 'label', name: 'Kushal Yadav Official', email: 'yadavkushu223@gmail.com', commissionPct: 30.00, netSharePct: 70.00 },
    { id: 'COM-303', targetRole: 'sub_label', parentRole: 'label', name: 'Rohtak Music Hub', email: 'rohtakhub@swarfilms.com', commissionPct: 20.00, netSharePct: 80.00 }
];

const DEFAULT_PAYOUT_HISTORY = [
    {
        id: 'PAY-2026-10-010',
        period: 'Oct 2026',
        type: 'Song',
        users: 231,
        songs: 1420,
        netAmount: 86085.92,
        status: 'OPEN',
        stateBucket: 'Draft',
        generatedDate: '04 Dec 2026 06:12',
        generatedBy: 'Swar Films'
    },
    {
        id: 'PAY-2026-09-009',
        period: 'Sep 2026',
        type: 'Song',
        users: 228,
        songs: 1385,
        netAmount: 88639.79,
        status: 'OPEN',
        stateBucket: 'Draft',
        generatedDate: '04 Nov 2026 01:00',
        generatedBy: 'Swar Films'
    },
    {
        id: 'PAY-2026-08-008',
        period: 'Aug 2026',
        type: 'All Types',
        users: 215,
        songs: 1290,
        netAmount: 74210.50,
        status: 'OPEN',
        stateBucket: 'Draft',
        generatedDate: '05 Oct 2026 11:30',
        generatedBy: 'Swar Films'
    }
];

function getTierCommissions() {
    const saved = localStorage.getItem('swarFilmsTierCommissionsV1');
    if (!saved) {
        localStorage.setItem('swarFilmsTierCommissionsV1', JSON.stringify(DEFAULT_TIER_COMMISSIONS));
        return DEFAULT_TIER_COMMISSIONS;
    }
    return JSON.parse(saved);
}

function saveTierCommissions(list) {
    localStorage.setItem('swarFilmsTierCommissionsV1', JSON.stringify(list));
}

function getPayoutHistory() {
    const saved = localStorage.getItem('swarFilmsPayoutHistoryV1');
    if (!saved) {
        localStorage.setItem('swarFilmsPayoutHistoryV1', JSON.stringify(DEFAULT_PAYOUT_HISTORY));
        return DEFAULT_PAYOUT_HISTORY;
    }
    return JSON.parse(saved);
}

function savePayoutHistory(list) {
    localStorage.setItem('swarFilmsPayoutHistoryV1', JSON.stringify(list));
}

let showGeneratePayoutModal = false;

function renderPayoutsPage(currentRole) {
    const commissions = getTierCommissions();
    const history = getPayoutHistory();

    const totalPayouts = history.length;
    const draftCount = history.filter(h => h.stateBucket === 'Draft').length;
    const readyCount = history.filter(h => h.stateBucket === 'Ready').length;
    const frozenCount = history.filter(h => h.stateBucket === 'Frozen').length;
    const paidCount = history.filter(h => h.stateBucket === 'Paid').length;
    const paidTotalAmount = history
        .filter(h => h.stateBucket === 'Paid')
        .reduce((sum, h) => sum + Number(h.netAmount || 0), 0);

    // Determine which child accounts the currently logged-in role can set commission % for
    let managedChildTitle = '';
    let managedChildSubtitle = '';
    let childList = [];

    if (currentRole === 'super_admin') {
        managedChildTitle = 'Individual Admin Commission Configuration (Super Admin Control)';
        managedChildSubtitle = 'Har Admin ke liye alag-alag commission % set karein (jaise 10%, 15%, 20%)';
        childList = commissions.filter(c => c.targetRole === 'admin');
    } else if (currentRole === 'admin') {
        managedChildTitle = 'Label Commission Configuration (Admin Control)';
        managedChildSubtitle = 'Apne niche ke har Label ka commission % set karein';
        childList = commissions.filter(c => c.targetRole === 'label');
    } else if (currentRole === 'label') {
        managedChildTitle = 'Sub-Label Commission Configuration (Label Control)';
        managedChildSubtitle = 'Apne niche ke har Sub-Label ka commission % set karein';
        childList = commissions.filter(c => c.targetRole === 'sub_label');
    }

    const html = `
        <!-- 6 TOP KPI CARDS -->
        <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            <div class="bg-white rounded-xl p-5 shadow-sm border border-gray-100 text-center">
                <div class="text-2xl font-bold text-gray-800">${totalPayouts}</div>
                <div class="text-xs text-gray-500 mt-1">Total Payouts</div>
            </div>

            <div class="bg-white rounded-xl p-5 shadow-sm border border-gray-100 text-center">
                <div class="text-2xl font-bold text-gray-700">${draftCount}</div>
                <div class="text-xs text-gray-500 mt-1">Draft</div>
            </div>

            <div class="bg-white rounded-xl p-5 shadow-sm border border-gray-100 text-center">
                <div class="text-2xl font-bold text-[#10b981]">${readyCount}</div>
                <div class="text-xs text-gray-500 mt-1">Ready</div>
            </div>

            <div class="bg-white rounded-xl p-5 shadow-sm border border-gray-100 text-center">
                <div class="text-2xl font-bold text-[#e5a93c]">${frozenCount}</div>
                <div class="text-xs text-gray-500 mt-1">Frozen</div>
            </div>

            <div class="bg-white rounded-xl p-5 shadow-sm border border-gray-100 text-center">
                <div class="text-2xl font-bold text-[#0dcaf0]">${paidCount}</div>
                <div class="text-xs text-gray-500 mt-1">Paid</div>
            </div>

            <div class="bg-[#dfa338] rounded-xl p-5 shadow-sm text-center text-white">
                <div class="text-2xl font-bold">₹${paidTotalAmount.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</div>
                <div class="text-xs text-white/90 mt-1">Total Amount</div>
            </div>
        </div>

        <!-- TIER-WISE INDIVIDUAL COMMISSION TABLE (Super Admin -> Admin %, Admin -> Label %, Label -> Sub-Label %) -->
        ${childList.length > 0 ? `
            <div class="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                <div class="px-5 py-4 border-b border-gray-100 flex flex-wrap items-center justify-between gap-2">
                    <div>
                        <h2 class="text-base font-bold text-gray-800">${managedChildTitle}</h2>
                        <p class="text-xs text-gray-500 mt-0.5">${managedChildSubtitle}</p>
                    </div>
                    <span class="px-3 py-1 rounded-full text-[11px] font-semibold bg-amber-100 text-amber-800">
                        Role: ${currentRole.replace('_', ' ').toUpperCase()}
                    </span>
                </div>

                <div class="overflow-x-auto">
                    <table class="w-full text-left border-collapse">
                        <thead>
                            <tr class="bg-[#f8f9fa] text-gray-700 text-[12px] font-bold border-b border-gray-200">
                                <th class="py-3 px-5">Account Name</th>
                                <th class="py-3 px-5">Email</th>
                                <th class="py-3 px-5">Tier</th>
                                <th class="py-3 px-5">Commission / Fee (%)</th>
                                <th class="py-3 px-5">Net Royalty Share (%)</th>
                                <th class="py-3 px-5 text-right">Action</th>
                            </tr>
                        </thead>
                        <tbody class="divide-y divide-gray-100 text-[12px]">
                            ${childList.map(acc => `
                                <tr class="hover:bg-gray-50/70 transition">
                                    <td class="py-3 px-5 font-bold text-gray-800">${acc.name}</td>
                                    <td class="py-3 px-5 text-gray-600">${acc.email}</td>
                                    <td class="py-3 px-5">
                                        <span class="px-2.5 py-0.5 rounded text-[10px] font-bold bg-[#e5a93c] text-white uppercase">
                                            ${acc.targetRole.replace('_', '-')}
                                        </span>
                                    </td>
                                    <td class="py-3 px-5 font-bold text-[#d63384] text-sm">${acc.commissionPct.toFixed(2)}%</td>
                                    <td class="py-3 px-5 font-bold text-[#10b981] text-sm">${acc.netSharePct.toFixed(2)}%</td>
                                    <td class="py-3 px-5 text-right">
                                        <button onclick="editIndividualCommission('${acc.id}')"
                                            class="bg-[#e5a93c] hover:bg-[#d3972c] text-white px-3 py-1.5 rounded text-xs font-semibold inline-flex items-center gap-1.5 transition">
                                            <i class="fa-solid fa-pen-to-square"></i>
                                            <span>Set Commission %</span>
                                        </button>
                                    </td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                </div>
            </div>
        ` : ''}

        <!-- PAYOUT HISTORY TABLE -->
        <div class="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            <div class="px-5 py-4 border-b border-gray-100">
                <h2 class="text-base font-bold text-gray-800">Payout History</h2>
            </div>

            <div class="overflow-x-auto">
                <table class="w-full text-left border-collapse">
                    <thead>
                        <tr class="bg-[#f8f9fa] text-gray-700 text-[12px] font-bold border-b border-gray-200">
                            <th class="py-3 px-5">Reference</th>
                            <th class="py-3 px-5">Period</th>
                            <th class="py-3 px-5">Type</th>
                            <th class="py-3 px-5">Users</th>
                            <th class="py-3 px-5">Songs</th>
                            <th class="py-3 px-5">Net Amount</th>
                            <th class="py-3 px-5">Status</th>
                            <th class="py-3 px-5">Generated</th>
                            <th class="py-3 px-5">Actions</th>
                        </tr>
                    </thead>
                    <tbody class="divide-y divide-gray-100 text-[12px]">
                        ${history.map(row => `
                            <tr class="hover:bg-gray-50/70 transition">
                                <td class="py-3.5 px-5 font-mono font-semibold text-[#d63384]">${row.id}</td>
                                <td class="py-3.5 px-5 text-gray-700 font-medium">${row.period}</td>
                                <td class="py-3.5 px-5">
                                    <span class="px-2.5 py-0.5 rounded text-[10px] font-semibold bg-[#fff3cd] text-[#b58105]">
                                        ${row.type}
                                    </span>
                                </td>
                                <td class="py-3.5 px-5 text-gray-700">${row.users}</td>
                                <td class="py-3.5 px-5 text-gray-700">${row.songs}</td>
                                <td class="py-3.5 px-5 font-bold text-[#10b981]">₹${Number(row.netAmount).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
                                <td class="py-3.5 px-5">
                                    <span class="px-2.5 py-0.5 rounded text-[10px] font-bold bg-[#6c757d] text-white">
                                        ${row.status}
                                    </span>
                                </td>
                                <td class="py-3.5 px-5">
                                    <div class="text-gray-700">${row.generatedDate}</div>
                                    <div class="text-[11px] text-gray-400">by ${row.generatedBy}</div>
                                </td>
                                <td class="py-3.5 px-5">
                                    <div class="inline-flex rounded-md overflow-hidden shadow-xs">
                                        <button onclick="viewPayoutBatchDetails('${row.id}')" title="View Payout Statement"
                                            class="bg-[#0dcaf0] hover:bg-[#0bacce] text-gray-900 px-3 py-2 text-xs transition">
                                            <i class="fa-solid fa-eye"></i>
                                        </button>
                                        <button onclick="downloadPayoutBatchCSV('${row.id}')" title="Download Payout Sheet"
                                            class="bg-[#6c757d] hover:bg-[#5c636a] text-white px-3 py-2 text-xs transition">
                                            <i class="fa-solid fa-download"></i>
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
        </div>

        <!-- GENERATE MONTHLY PAYOUT CENTERED MODAL -->
        ${showGeneratePayoutModal ? `
            <div onclick="closeGeneratePayoutModal()" class="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
                <div onclick="event.stopPropagation()" class="bg-white rounded-xl shadow-2xl max-w-md w-full overflow-hidden border border-gray-200">
                    <div class="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
                        <h3 class="text-lg font-bold text-gray-800">Generate Monthly Payout</h3>
                        <button onclick="closeGeneratePayoutModal()" class="text-gray-400 hover:text-gray-600 text-xl">
                            <i class="fa-solid fa-xmark"></i>
                        </button>
                    </div>

                    <form onsubmit="submitGenerateMonthlyPayout(event)" class="p-6 space-y-4">
                        <div>
                            <label class="block text-xs font-semibold text-gray-700 mb-1.5">Payout Period</label>
                            <select id="genPay_period" required class="w-full px-3.5 py-2.5 border-2 border-blue-400 rounded-lg text-sm bg-white focus:outline-none">
                                <option value="">Select Period</option>
                                <option value="Dec 2026">Dec 2026</option>
                                <option value="Nov 2026">Nov 2026</option>
                                <option value="Oct 2026">Oct 2026</option>
                                <option value="Sep 2026">Sep 2026</option>
                            </select>
                        </div>

                        <div>
                            <label class="block text-xs font-semibold text-gray-700 mb-1.5">Revenue Type</label>
                            <select id="genPay_type" class="w-full px-3.5 py-2.5 border border-gray-300 rounded-lg text-sm bg-white focus:outline-none">
                                <option value="All Types">All Types</option>
                                <option value="Song">Song (Other Platforms)</option>
                                <option value="YouTube">YouTube</option>
                                <option value="IPRS">IPRS</option>
                            </select>
                        </div>

                        <div class="bg-[#fff3cd] border border-[#ffe69c] text-[#664d03] px-4 py-3.5 rounded-lg text-xs leading-relaxed">
                            <div class="font-bold mb-1 flex items-center gap-1.5">
                                <i class="fa-solid fa-circle-exclamation"></i>
                                <span>Important: This will calculate shares based on:</span>
                            </div>
                            <ul class="list-disc pl-5 space-y-0.5 text-[11px]">
                                <li>Revenue data for the selected period</li>
                                <li>Individual Admin / Label / Sub-Label commission %</li>
                                <li>PAN verification status (TDS applicable if not verified)</li>
                            </ul>
                        </div>

                        <div class="pt-2 flex items-center justify-end gap-2.5">
                            <button type="button" onclick="closeGeneratePayoutModal()"
                                class="px-4 py-2 rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-700 text-xs font-semibold transition">
                                Cancel
                            </button>
                            <button type="submit"
                                class="px-4 py-2 rounded-lg bg-[#e5a93c] hover:bg-[#d3972c] text-white text-xs font-semibold flex items-center gap-1.5 shadow-sm transition">
                                <i class="fa-solid fa-calculator"></i>
                                <span>Generate Payout</span>
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        ` : ''}
    `;

    document.getElementById('mainContent').innerHTML = html;
}

function editIndividualCommission(commId) {
    const list = getTierCommissions();
    const item = list.find(c => c.id === commId);
    if (!item) return;

    const newPct = prompt(`"${item.name}" ke liye Commission % likhein (jaise 10, 15, ya 20):`, item.commissionPct);
    if (newPct === null) return;

    const parsed = parseFloat(newPct);
    if (!isNaN(parsed) && parsed >= 0 && parsed <= 100) {
        item.commissionPct = parsed;
        item.netSharePct = Math.max(0, 100 - parsed);
        saveTierCommissions(list);
        renderPayoutsPage(currentUser.role);
    } else {
        alert('Kripya 0 se 100 ke beech sahi percentage daalein.');
    }
}

function openGeneratePayoutModal() {
    showGeneratePayoutModal = true;
    renderPayoutsPage(currentUser.role);
}

function closeGeneratePayoutModal() {
    showGeneratePayoutModal = false;
    renderPayoutsPage(currentUser.role);
}

function submitGenerateMonthlyPayout(e) {
    e.preventDefault();
    const period = document.getElementById('genPay_period').value;
    const revType = document.getElementById('genPay_type').value;
    if (!period) {
        alert('Kripya Payout Period select karein.');
        return;
    }

    const history = getPayoutHistory();
    const now = new Date();
    const genDate = now.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }) + ' ' + now.toTimeString().slice(0, 5);
    const nextNum = String(history.length + 1).padStart(3, '0');

    const newBatch = {
        id: `PAY-2026-12-${nextNum}`,
        period: period,
        type: revType,
        users: 242,
        songs: 1510,
        netAmount: 94520.40,
        status: 'OPEN',
        stateBucket: 'Draft',
        generatedDate: genDate,
        generatedBy: 'Swar Films'
    };

    history.unshift(newBatch);
    savePayoutHistory(history);
    showGeneratePayoutModal = false;
    renderPayoutsPage(currentUser.role);
    alert(`Monthly Payout (${newBatch.id}) for ${period} successfully generated!`);
}

function viewPayoutBatchDetails(payId) {
    const row = getPayoutHistory().find(h => h.id === payId);
    if (!row) return;
    alert(`Payout Batch Summary — ${row.id}\n\n• Period: ${row.period}\n• Revenue Type: ${row.type}\n• Total Accounts: ${row.users}\n• Net Payable Amount: ₹${row.netAmount.toLocaleString('en-IN')}\n• Status: ${row.status}`);
}

function downloadPayoutBatchCSV(payId) {
    const row = getPayoutHistory().find(h => h.id === payId);
    if (!row) return;
    const csv = `Reference,Period,Type,Accounts,Songs,Net Amount,Status,Generated Date\n${row.id},"${row.period}","${row.type}",${row.users},${row.songs},${row.netAmount},${row.status},"${row.generatedDate}"`;
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${row.id}_Payout_Sheet.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
}