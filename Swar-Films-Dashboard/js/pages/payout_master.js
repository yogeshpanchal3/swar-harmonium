// Swar Films - Payout Master (Clean Production State — Syncs Only With Real Hierarchy & Revenue)
let payoutMasterActiveTab = 'admin';
let payoutMasterPeriod = 'Dec 2026';

function getPayoutMasterRecords() {
    const saved = localStorage.getItem('swarFilmsPayoutMasterV2');
    let records = saved ? JSON.parse(saved) : [];

    // Sync real users added in Hierarchy (starts completely empty until you add Admins/Labels/Sub-Labels)
    const users = JSON.parse(localStorage.getItem('swarFilmsUsersV2') || '[]');
    const adminsOnly = JSON.parse(localStorage.getItem('swarFilmsAdminsOnly') || '[]');

    const allRealAccounts = [
        ...adminsOnly.map(a => ({ id: a.id, name: a.name, email: a.email, role: 'admin' })),
        ...users.map(u => ({ id: u.id, name: u.name, email: u.email, role: u.role }))
    ];

    let changed = false;
    allRealAccounts.forEach(acc => {
        const exists = records.some(r => r.email.toLowerCase() === acc.email.toLowerCase() && r.period === payoutMasterPeriod);
        if (!exists && (acc.role === 'admin' || acc.role === 'label' || acc.role === 'sub_label')) {
            records.push({
                id: 'PM-' + acc.id + '-' + payoutMasterPeriod.replace(/\s+/g, ''),
                period: payoutMasterPeriod,
                tier: acc.role,
                name: acc.name,
                email: acc.email,
                ownCommission: 0,
                downlineTotal: 0,
                grandTotal: 0,
                status: 'PENDING',
                paidDate: ''
            });
            changed = true;
        }
    });

    if (changed) {
        localStorage.setItem('swarFilmsPayoutMasterV2', JSON.stringify(records));
    }
    return records;
}

function savePayoutMasterRecords(list) {
    localStorage.setItem('swarFilmsPayoutMasterV2', JSON.stringify(list));
}

function switchPayoutMasterTab(tab) {
    payoutMasterActiveTab = tab;
    renderPayoutMasterPage(currentUser.role);
}

function changePayoutMasterPeriod(val) {
    payoutMasterPeriod = val;
    renderPayoutMasterPage(currentUser.role);
}

function renderPayoutMasterPage(currentRole) {
    const allRecords = getPayoutMasterRecords().filter(r => r.period === payoutMasterPeriod);

    const adminList = allRecords.filter(r => r.tier === 'admin');
    const labelList = allRecords.filter(r => r.tier === 'label');
    const subLabelList = allRecords.filter(r => r.tier === 'sub_label');

    const activeList = payoutMasterActiveTab === 'admin'
        ? adminList
        : payoutMasterActiveTab === 'label'
            ? labelList
            : subLabelList;

    const tierLabel = payoutMasterActiveTab === 'admin' ? 'Admin' : payoutMasterActiveTab === 'label' ? 'Label' : 'Sub-Label';

    const html = `
        <div class="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <!-- Header + Month Filter -->
            <div class="flex flex-wrap items-center justify-between gap-4 mb-5">
                <div>
                    <h3 class="text-base font-bold text-gray-800 flex items-center gap-2">
                        <i class="fa-solid fa-hand-holding-dollar text-gray-700"></i>
                        <span>Payout Master</span>
                    </h3>
                    <p class="text-xs text-gray-500 mt-0.5">Pay Admins, Labels &amp; Sub-Labels for ${payoutMasterPeriod}</p>
                </div>

                <select onchange="changePayoutMasterPeriod(this.value)"
                    class="border border-gray-300 rounded-lg px-3.5 py-2 text-xs font-semibold bg-white text-gray-700">
                    <option value="Dec 2026" ${payoutMasterPeriod === 'Dec 2026' ? 'selected' : ''}>Dec 2026</option>
                    <option value="Nov 2026" ${payoutMasterPeriod === 'Nov 2026' ? 'selected' : ''}>Nov 2026</option>
                    <option value="Jan 2027" ${payoutMasterPeriod === 'Jan 2027' ? 'selected' : ''}>Jan 2027</option>
                </select>
            </div>

            <!-- 3 Tier Tabs -->
            <div class="flex items-center gap-2 border-b border-gray-200 pb-3 mb-4 text-xs font-bold">
                <button onclick="switchPayoutMasterTab('admin')"
                    class="px-4 py-2 rounded-lg transition ${payoutMasterActiveTab === 'admin' ? 'bg-indigo-50 text-indigo-700 border border-indigo-200' : 'text-gray-600 hover:bg-gray-50'}">
                    <i class="fa-solid fa-user-shield mr-1.5"></i>Admins (${adminList.length})
                </button>
                <button onclick="switchPayoutMasterTab('label')"
                    class="px-4 py-2 rounded-lg transition ${payoutMasterActiveTab === 'label' ? 'bg-indigo-50 text-indigo-700 border border-indigo-200' : 'text-gray-600 hover:bg-gray-50'}">
                    <i class="fa-solid fa-record-vinyl mr-1.5"></i>Labels (${labelList.length})
                </button>
                <button onclick="switchPayoutMasterTab('sub_label')"
                    class="px-4 py-2 rounded-lg transition ${payoutMasterActiveTab === 'sub_label' ? 'bg-indigo-50 text-indigo-700 border border-indigo-200' : 'text-gray-600 hover:bg-gray-50'}">
                    <i class="fa-solid fa-users mr-1.5"></i>Sub-Labels (${subLabelList.length})
                </button>
            </div>

            <!-- Table -->
            <div class="overflow-x-auto">
                <table class="w-full text-left border-collapse text-xs">
                    <thead>
                        <tr class="border-b border-gray-200 text-gray-600 font-bold">
                            <th class="py-3.5 px-3">${tierLabel}</th>
                            <th class="py-3.5 px-3 text-right">Own Commission</th>
                            <th class="py-3.5 px-3 text-right">Downline Total</th>
                            <th class="py-3.5 px-3 text-right">Grand Total</th>
                            <th class="py-3.5 px-3 text-center">Status</th>
                            <th class="py-3.5 px-3 text-center">Action</th>
                        </tr>
                    </thead>
                    <tbody class="divide-y divide-gray-100">
                        ${activeList.length === 0 ? `
                            <tr>
                                <td colspan="6" class="py-12 text-center text-gray-400">
                                    Abhi koi ${tierLabel} account add nahi kiya gaya hai (0 records).
                                </td>
                            </tr>
                        ` : activeList.map(rec => `
                            <tr class="hover:bg-gray-50/70">
                                <td class="py-4 px-3">
                                    <div class="flex items-center gap-3">
                                        <div class="w-9 h-9 rounded-full bg-amber-500 text-white font-bold flex items-center justify-center">
                                            ${rec.name.charAt(0).toUpperCase()}
                                        </div>
                                        <div>
                                            <div class="font-bold text-gray-800">${rec.name}</div>
                                            <div class="text-[11px] text-gray-400">${rec.email}</div>
                                        </div>
                                    </div>
                                </td>
                                <td class="py-4 px-3 text-right font-medium text-gray-700">₹${Number(rec.ownCommission).toFixed(2)}</td>
                                <td class="py-4 px-3 text-right font-medium text-gray-700">₹${Number(rec.downlineTotal).toFixed(2)}</td>
                                <td class="py-4 px-3 text-right font-bold text-[#10b981] text-sm">₹${Number(rec.grandTotal).toFixed(2)}</td>
                                <td class="py-4 px-3 text-center">
                                    ${rec.status === 'PAID'
                                        ? `<span class="px-2.5 py-0.5 rounded text-[10px] font-bold bg-[#198754] text-white">PAID</span><div class="text-[10px] text-gray-400 mt-1">${rec.paidDate}</div>`
                                        : `<span class="px-2.5 py-0.5 rounded text-[10px] font-bold bg-[#ffc107] text-gray-900">PENDING</span>`}
                                </td>
                                <td class="py-4 px-3 text-center">
                                    ${Number(rec.grandTotal) <= 0
                                        ? `<span class="text-gray-400">No payout</span>`
                                        : rec.status === 'PAID'
                                            ? `<button onclick="alert('Paid on ${rec.paidDate}: ₹${rec.grandTotal}')" class="px-3 py-1.5 rounded border border-sky-300 text-sky-600 font-semibold"><i class="fa-regular fa-eye mr-1"></i>View</button>`
                                            : `<button onclick="confirmPayoutMasterPayment('${rec.id}')" class="px-3.5 py-1.5 rounded-lg bg-[#5e60ce] hover:bg-[#4ea8de] text-white font-semibold"><i class="fa-solid fa-paper-plane mr-1"></i>Pay Now</button>`}
                                </td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
        </div>
    `;

    document.getElementById('mainContent').innerHTML = html;
}

function confirmPayoutMasterPayment(recId) {
    const all = JSON.parse(localStorage.getItem('swarFilmsPayoutMasterV2') || '[]');
    const rec = all.find(r => r.id === recId);
    if (!rec) return;

    if (confirm(`Confirm payout of ₹${rec.grandTotal} to ${rec.name}?`)) {
        rec.status = 'PAID';
        rec.paidDate = new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
        savePayoutMasterRecords(all);
        renderPayoutMasterPage(currentUser.role);
    }
}
