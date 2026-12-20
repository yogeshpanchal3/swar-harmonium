// Swar Films - Payout Management (Dynamic Per-Account Commission % across Super Admin -> Admin -> Label -> Sub-Label)
const DEFAULT_COMMISSION_RATES = [
    // Super Admin -> Individual Admins (Har Admin ka alag %)
    { id: 'COM-101', tier: 'admin', accountName: 'Swar Haryana Division', email: 'haryana@swarfilms.com', parentAdmin: 'Swar Films', parentLabel: '', commissionPct: 5 },
    { id: 'COM-102', tier: 'admin', accountName: 'Raj Cine Vision Production', email: 'rajcinevision@swarfilms.com', parentAdmin: 'Swar Films', parentLabel: '', commissionPct: 10 },
    { id: 'COM-103', tier: 'admin', accountName: 'Desi Folk Network', email: 'desifolk@swarfilms.com', parentAdmin: 'Swar Films', parentLabel: '', commissionPct: 15 },

    // Admin -> Individual Labels (Har Label ka alag %)
    { id: 'COM-201', tier: 'label', accountName: 'Swar Films Originals', email: 'originals@swarfilms.com', parentAdmin: 'Raj Cine Vision Production', parentLabel: '', commissionPct: 10 },
    { id: 'COM-202', tier: 'label', accountName: 'YK Music Group', email: 'yogipradeep5@gmail.com', parentAdmin: 'Swar Films', parentLabel: '', commissionPct: 5 },
    { id: 'COM-203', tier: 'label', accountName: 'Aby Production', email: 'yogeshpanchalofficial@gmail.com', parentAdmin: 'Swar Films', parentLabel: '', commissionPct: 15 },

    // Label -> Individual Sub-Labels (Har Sub-Label ka alag %)
    { id: 'COM-301', tier: 'sub_label', accountName: 'Yuraj Pandat', email: 'yurajpandat0052@gmail.com', parentAdmin: 'Raj Cine Vision Production', parentLabel: 'Swar Films Originals', commissionPct: 5 },
    { id: 'COM-302', tier: 'sub_label', accountName: 'Kushal Yadav Official', email: 'yadavkushu223@gmail.com', parentAdmin: 'Raj Cine Vision Production', parentLabel: 'Swar Films Originals', commissionPct: 15 },
    { id: 'COM-303', tier: 'sub_label', accountName: 'Rohtak Folk Studio', email: 'rohtakfolk@gmail.com', parentAdmin: 'Raj Cine Vision Production', parentLabel: 'YK Music Group', commissionPct: 20 }
];

function getCommissionRatesList() {
    const saved = localStorage.getItem('swarFilmsCommissionRatesV2');
    let list = saved ? JSON.parse(saved) : [...DEFAULT_COMMISSION_RATES];

    // Auto-sync any new Admin / Label / Sub-Label added in Hierarchy
    const hierarchy = JSON.parse(localStorage.getItem('swarFilmsUsersV2') || '[]');
    let changed = !saved;

    hierarchy.forEach(u => {
        const exists = list.some(c => c.email.toLowerCase() === u.email.toLowerCase() || c.accountName.toLowerCase() === u.name.toLowerCase());
        if (!exists && (u.role === 'admin' || u.role === 'label' || u.role === 'sub_label')) {
            list.push({
                id: 'COM-' + u.id,
                tier: u.role,
                accountName: u.name,
                email: u.email,
                parentAdmin: u.adminParent || 'Swar Films',
                parentLabel: u.labelParent || 'Swar Films Originals',
                commissionPct: 10
            });
            changed = true;
        }
    });

    if (changed) {
        localStorage.setItem('swarFilmsCommissionRatesV2', JSON.stringify(list));
    }
    return list;
}

function saveCommissionRatesList(list) {
    localStorage.setItem('swarFilmsCommissionRatesV2', JSON.stringify(list));
}

// Helper: Calculate exact dynamic Royalty Share % for the currently logged-in Admin, Label, or Sub-Label
function getMyDynamicRoyaltyBreakdown(role) {
    if (role === 'super_admin') {
        return {
            accountName: 'Swar Films (Owner)',
            netSharePct: 100,
            totalCutPct: 0,
            breakdownText: 'Platform Owner — Collects configured commission from all Admins & Direct Labels'
        };
    }

    const rates = getCommissionRatesList();
    const myEmail = (currentUser.email || '').toLowerCase();
    const myBrand = (currentUser.brand || '').toLowerCase();

    const findRateRecord = (tier, nameOrEmail) => {
        const q = (nameOrEmail || '').toLowerCase();
        return rates.find(r => r.tier === tier && (r.email.toLowerCase() === q || r.accountName.toLowerCase() === q));
    };

    if (role === 'admin') {
        const myRec = findRateRecord('admin', myEmail) || findRateRecord('admin', myBrand) || rates.find(r => r.tier === 'admin');
        const superAdminCut = myRec ? Number(myRec.commissionPct) : 10;
        const net = Math.max(0, 100 - superAdminCut);
        return {
            accountName: myRec ? myRec.accountName : (currentUser.brand || 'Admin'),
            netSharePct: net,
            totalCutPct: superAdminCut,
            breakdownText: `Super Admin Fee: ${superAdminCut.toFixed(2)}% | Your Admin Net Share: ${net.toFixed(2)}%`
        };
    }

    if (role === 'label') {
        const myRec = findRateRecord('label', myEmail) || findRateRecord('label', myBrand) || rates.find(r => r.tier === 'label');
        const adminCut = myRec ? Number(myRec.commissionPct) : 10;
        const parentAdminRec = myRec && myRec.parentAdmin && myRec.parentAdmin !== 'Swar Films'
            ? findRateRecord('admin', myRec.parentAdmin)
            : null;
        const superAdminCut = parentAdminRec ? Number(parentAdminRec.commissionPct) : 0;
        const totalCut = superAdminCut + adminCut;
        const net = Math.max(0, 100 - totalCut);

        const parts = [];
        if (superAdminCut > 0) parts.push(`Super Admin: ${superAdminCut}%`);
        parts.push(`Admin Fee: ${adminCut}%`);

        return {
            accountName: myRec ? myRec.accountName : (currentUser.brand || 'Label'),
            netSharePct: net,
            totalCutPct: totalCut,
            breakdownText: `${parts.join(' + ')} = ${totalCut.toFixed(2)}% Total Deduction | Your Label Net Share: ${net.toFixed(2)}%`
        };
    }

    // Sub-Label: Combines its specific Label's %, its specific Admin's %, and Super Admin's %
    const myRec = findRateRecord('sub_label', myEmail) || findRateRecord('sub_label', myBrand) || rates.find(r => r.tier === 'sub_label');
    const labelCut = myRec ? Number(myRec.commissionPct) : 10;

    const parentLabelRec = myRec && myRec.parentLabel ? findRateRecord('label', myRec.parentLabel) : null;
    const adminCut = parentLabelRec ? Number(parentLabelRec.commissionPct) : 10;

    const parentAdminName = (parentLabelRec && parentLabelRec.parentAdmin) || (myRec && myRec.parentAdmin) || '';
    const parentAdminRec = parentAdminName && parentAdminName !== 'Swar Films' ? findRateRecord('admin', parentAdminName) : null;
    const superAdminCut = parentAdminRec ? Number(parentAdminRec.commissionPct) : 10;

    const totalCut = superAdminCut + adminCut + labelCut;
    const net = Math.max(0, 100 - totalCut);

    return {
        accountName: myRec ? myRec.accountName : (currentUser.brand || 'Sub-Label'),
        netSharePct: net,
        totalCutPct: totalCut,
        breakdownText: `Super Admin (${superAdminCut}%) + Admin (${adminCut}%) + Label (${labelCut}%) = ${totalCut.toFixed(2)}% Deduction`
    };
}

const DEFAULT_PAYOUT_BATCHES = [
    {
        id: 'PAY-2026-10-010',
        period: 'Oct 2026',
        type: 'Song',
        usersCount: 231,
        songsCount: 1420,
        netAmount: 86085.92,
        status: 'OPEN',
        generatedDate: '04 Dec 2026 06:12',
        generatedBy: 'Swar Films'
    },
    {
        id: 'PAY-2026-09-009',
        period: 'Sep 2026',
        type: 'Song',
        usersCount: 228,
        songsCount: 1385,
        netAmount: 88639.79,
        status: 'OPEN',
        generatedDate: '04 Nov 2026 01:00',
        generatedBy: 'Swar Films'
    },
    {
        id: 'PAY-2026-08-008',
        period: 'Aug 2026',
        type: 'Song',
        usersCount: 215,
        songsCount: 1290,
        netAmount: 74910.45,
        status: 'PAID',
        generatedDate: '05 Oct 2026 11:30',
        generatedBy: 'Swar Films'
    }
];

function getPayoutBatchesList() {
    const saved = localStorage.getItem('swarFilmsPayoutBatchesV1');
    if (!saved) {
        localStorage.setItem('swarFilmsPayoutBatchesV1', JSON.stringify(DEFAULT_PAYOUT_BATCHES));
        return DEFAULT_PAYOUT_BATCHES;
    }
    return JSON.parse(saved);
}

function savePayoutBatchesList(list) {
    localStorage.setItem('swarFilmsPayoutBatchesV1', JSON.stringify(list));
}

let showGeneratePayoutModal = false;

function renderPayoutsPage(currentRole) {
    const batches = getPayoutBatchesList();
    const allRates = getCommissionRatesList();
    const myRoyalty = getMyDynamicRoyaltyBreakdown(currentRole);

    const totalPayouts = batches.length;
    const draftCount = batches.filter(b => b.status === 'OPEN' || b.status === 'DRAFT').length;
    const readyCount = batches.filter(b => b.status === 'READY').length;
    const frozenCount = batches.filter(b => b.status === 'FROZEN').length;
    const paidCount = batches.filter(b => b.status === 'PAID').length;
    const paidTotalAmount = batches.filter(b => b.status === 'PAID').reduce((sum, b) => sum + b.netAmount, 0);

    // Individual Downline Commission Table per Role
    let managedTier = '';
    let configSectionTitle = '';
    let configSectionSubtitle = '';

    if (currentRole === 'super_admin') {
        managedTier = 'admin';
        configSectionTitle = 'Individual Admin Commission Configuration (Super Admin Control)';
        configSectionSubtitle = 'Har Admin ke liye alag-alag commission % set karein (jaise kisi ka 5%, kisi ka 10%, kisi ka 15%)';
    } else if (currentRole === 'admin') {
        managedTier = 'label';
        configSectionTitle = 'Individual Label Commission Configuration (Admin Control)';
        configSectionSubtitle = 'Apne niche ke har Label ke liye alag-alag commission % set karein (jaise 5%, 10%, 15%)';
    } else if (currentRole === 'label') {
        managedTier = 'sub_label';
        configSectionTitle = 'Individual Sub-Label Commission Configuration (Label Control)';
        configSectionSubtitle = 'Apne niche ke har Sub-Label ke liye alag-alag commission % set karein (jaise 10%, 15%, 20%)';
    }

    const managedAccounts = managedTier ? allRates.filter(r => r.tier === managedTier) : [];

    const html = `
        <!-- MY ACTIVE ROYALTY SHARE % BANNER (Visible to Admin, Label & Sub-Label so they know their exact %) -->
        ${currentRole !== 'super_admin' ? `
            <div class="bg-gradient-to-r from-[#1e293b] to-[#334155] text-white rounded-xl p-5 shadow-sm flex flex-wrap items-center justify-between gap-4">
                <div class="flex items-center gap-3.5">
                    <div class="w-12 h-12 rounded-xl bg-amber-400/20 border border-amber-400/40 text-amber-300 flex items-center justify-center text-xl">
                        <i class="fa-solid fa-percent"></i>
                    </div>
                    <div>
                        <div class="text-[11px] uppercase tracking-wider text-slate-300 font-semibold">
                            Your Active Royalty Rate &bull; ${myRoyalty.accountName} (${currentRole.replace('_', '-').toUpperCase()})
                        </div>
                        <div class="text-lg sm:text-xl font-bold text-white mt-0.5">
                            Your Net Royalty Share: <span class="text-emerald-400">${myRoyalty.netSharePct.toFixed(2)}%</span>
                            <span class="text-xs font-normal text-slate-300 ml-2">(Total Upline Fee: ${myRoyalty.totalCutPct.toFixed(2)}%)</span>
                        </div>
                        <div class="text-[11px] text-amber-200/90 mt-1">${myRoyalty.breakdownText}</div>
                    </div>
                </div>
            </div>
        ` : ''}

        <!-- 6 TOP KPI CARDS -->
        <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            <div class="bg-white rounded-xl p-5 shadow-sm border border-gray-100 text-center">
                <div class="text-2xl font-bold text-gray-800">${totalPayouts}</div>
                <div class="text-xs text-gray-500 mt-1 font-medium">Total Payouts</div>
            </div>
            <div class="bg-white rounded-xl p-5 shadow-sm border border-gray-100 text-center">
                <div class="text-2xl font-bold text-gray-800">${draftCount}</div>
                <div class="text-xs text-gray-500 mt-1 font-medium">Draft</div>
            </div>
            <div class="bg-white rounded-xl p-5 shadow-sm border border-gray-100 text-center">
                <div class="text-2xl font-bold text-[#10b981]">${readyCount}</div>
                <div class="text-xs text-gray-500 mt-1 font-medium">Ready</div>
            </div>
            <div class="bg-white rounded-xl p-5 shadow-sm border border-gray-100 text-center">
                <div class="text-2xl font-bold text-[#e5a93c]">${frozenCount}</div>
                <div class="text-xs text-gray-500 mt-1 font-medium">Frozen</div>
            </div>
            <div class="bg-white rounded-xl p-5 shadow-sm border border-gray-100 text-center">
                <div class="text-2xl font-bold text-[#0dcaf0]">${paidCount}</div>
                <div class="text-xs text-gray-500 mt-1 font-medium">Paid</div>
            </div>
            <div class="rounded-xl p-5 shadow-sm text-center text-white" style="background: linear-gradient(135deg, #e5a93c 0%, #d4942a 100%);">
                <div class="text-2xl font-bold">₹${paidTotalAmount.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</div>
                <div class="text-xs text-white/90 mt-1 font-medium">Total Amount</div>
            </div>
        </div>

        <!-- INDIVIDUAL PER-ACCOUNT COMMISSION CONFIGURATION (Super Admin -> Admins, Admin -> Labels, Label -> Sub-Labels) -->
        ${managedTier ? `
            <div class="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                <div class="flex flex-wrap items-center justify-between gap-2 mb-4">
                    <div>
                        <h3 class="text-base font-bold text-gray-800">${configSectionTitle}</h3>
                        <p class="text-xs text-gray-500 mt-0.5">${configSectionSubtitle}</p>
                    </div>
                    <span class="px-3 py-1 rounded-full text-[11px] font-bold bg-amber-100 text-amber-800">
                        Role: ${currentRole.replace('_', ' ').toUpperCase()}
                    </span>
                </div>

                <div class="overflow-x-auto">
                    <table class="w-full text-left border-collapse text-xs">
                        <thead>
                            <tr class="border-b border-gray-200 text-gray-600 font-bold">
                                <th class="py-3 px-3">Account Name</th>
                                <th class="py-3 px-3">Email</th>
                                <th class="py-3 px-3">Tier</th>
                                <th class="py-3 px-3 text-right">Your Commission / Fee (%)</th>
                                <th class="py-3 px-3 text-right">Account Net Share (%)</th>
                                <th class="py-3 px-3 text-right">Action</th>
                            </tr>
                        </thead>
                        <tbody class="divide-y divide-gray-100">
                            ${managedAccounts.map(acc => {
                                const netShare = Math.max(0, 100 - Number(acc.commissionPct));
                                return `
                                    <tr class="hover:bg-gray-50/70">
                                        <td class="py-3.5 px-3 font-bold text-gray-800">${acc.accountName}</td>
                                        <td class="py-3.5 px-3 text-gray-500">${acc.email}</td>
                                        <td class="py-3.5 px-3">
                                            <span class="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-100 text-amber-800 uppercase">
                                                ${acc.tier.replace('_', '-')}
                                            </span>
                                        </td>
                                        <td class="py-3.5 px-3 text-right font-bold text-[#d63384] text-sm">
                                            ${Number(acc.commissionPct).toFixed(2)}%
                                        </td>
                                        <td class="py-3.5 px-3 text-right font-bold text-[#10b981] text-sm">
                                            ${netShare.toFixed(2)}%
                                        </td>
                                        <td class="py-3.5 px-3 text-right">
                                            <button onclick="editIndividualCommissionPct('${acc.id}')"
                                                class="px-3.5 py-1.5 rounded-md bg-[#e5a93c] hover:bg-[#d3972c] text-white font-semibold inline-flex items-center gap-1.5 transition">
                                                <i class="fa-solid fa-pen-to-square"></i>
                                                <span>Set Commission %</span>
                                            </button>
                                        </td>
                                    </tr>
                                `;
                            }).join('')}
                        </tbody>
                    </table>
                </div>
            </div>
        ` : ''}

        <!-- PAYOUT HISTORY TABLE -->
        <div class="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <h3 class="text-base font-bold text-gray-800 mb-4">Payout History</h3>

            <div class="overflow-x-auto">
                <table class="w-full text-left border-collapse">
                    <thead>
                        <tr class="border-b border-gray-200 text-gray-700 text-[12px] font-bold">
                            <th class="py-3.5 px-3">Reference</th>
                            <th class="py-3.5 px-3">Period</th>
                            <th class="py-3.5 px-3">Type</th>
                            <th class="py-3.5 px-3">Users</th>
                            <th class="py-3.5 px-3">Songs</th>
                            <th class="py-3.5 px-3">Net Amount</th>
                            <th class="py-3.5 px-3">Status</th>
                            <th class="py-3.5 px-3">Generated</th>
                            <th class="py-3.5 px-3">Actions</th>
                        </tr>
                    </thead>
                    <tbody class="divide-y divide-gray-100 text-[12px]">
                        ${batches.map(b => `
                            <tr class="hover:bg-gray-50/70 transition">
                                <td class="py-4 px-3 font-mono font-semibold text-[#d63384]">${b.id}</td>
                                <td class="py-4 px-3 text-gray-700 font-medium">${b.period}</td>
                                <td class="py-4 px-3">
                                    <span class="px-2.5 py-0.5 rounded text-[10px] font-bold bg-[#ffc107] text-gray-900">${b.type}</span>
                                </td>
                                <td class="py-4 px-3 text-gray-700">${b.usersCount}</td>
                                <td class="py-4 px-3 text-gray-700">${b.songsCount}</td>
                                <td class="py-4 px-3 font-bold text-[#10b981]">
                                    ₹${b.netAmount.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                                </td>
                                <td class="py-4 px-3">
                                    <span class="px-2.5 py-0.5 rounded text-[10px] font-bold ${b.status === 'PAID' ? 'bg-[#198754] text-white' : 'bg-[#6c757d] text-white'}">
                                        ${b.status}
                                    </span>
                                </td>
                                <td class="py-4 px-3 text-gray-600 leading-tight">
                                    <div>${b.generatedDate}</div>
                                    <div class="text-[11px] text-gray-400">by ${b.generatedBy}</div>
                                </td>
                                <td class="py-4 px-3">
                                    <div class="inline-flex rounded-md overflow-hidden shadow-2xs">
                                        <button onclick="viewPayoutBatchDetails('${b.id}')" title="View Payout Details"
                                            class="bg-[#0dcaf0] hover:bg-[#0bacce] text-gray-900 px-3 py-2 text-xs transition">
                                            <i class="fa-regular fa-eye"></i>
                                        </button>
                                        <button onclick="downloadPayoutBatchCSV('${b.id}')" title="Download Payout Sheet"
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

        <!-- GENERATE PAYOUT MODAL (Super Admin Only) -->
        ${showGeneratePayoutModal ? `
            <div onclick="closeGeneratePayoutModal()" class="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
                <div onclick="event.stopPropagation()" class="bg-white rounded-xl shadow-2xl max-w-md w-full overflow-hidden border border-gray-200">
                    <div class="bg-[#1e62d0] px-6 py-4 flex items-center justify-between text-white">
                        <div class="font-bold text-base flex items-center gap-2">
                            <i class="fa-solid fa-calculator"></i>
                            <span>Generate Monthly Payout</span>
                        </div>
                        <button onclick="closeGeneratePayoutModal()" class="text-white/85 hover:text-white text-lg">
                            <i class="fa-solid fa-xmark"></i>
                        </button>
                    </div>

                    <form onsubmit="submitNewPayoutBatch(event)" class="p-6 space-y-4 text-xs">
                        <div>
                            <label class="block font-bold text-gray-700 mb-1">Royalty Period *</label>
                            <select id="genPay_period" required class="w-full px-3 py-2 border border-gray-300 rounded-lg bg-white font-medium">
                                <option value="Nov 2026">Nov 2026</option>
                                <option value="Dec 2026">Dec 2026</option>
                                <option value="Jan 2027">Jan 2027</option>
                            </select>
                        </div>
                        <div>
                            <label class="block font-bold text-gray-700 mb-1">Payout Type *</label>
                            <select id="genPay_type" required class="w-full px-3 py-2 border border-gray-300 rounded-lg bg-white font-medium">
                                <option value="Song">Song Royalty</option>
                                <option value="YouTube Content ID">YouTube Content ID</option>
                            </select>
                        </div>
                        <div>
                            <label class="block font-bold text-gray-700 mb-1">Total Distributable Pool (INR) *</label>
                            <input type="number" step="0.01" id="genPay_amount" value="94250.00" required class="w-full px-3 py-2 border border-gray-300 rounded-lg font-bold">
                        </div>
                        <div class="pt-2 flex justify-end gap-2">
                            <button type="button" onclick="closeGeneratePayoutModal()" class="px-4 py-2 rounded-lg bg-gray-100 text-gray-700 font-semibold">Cancel</button>
                            <button type="submit" class="px-4 py-2 rounded-lg bg-[#1e62d0] text-white font-semibold">Generate Batch</button>
                        </div>
                    </form>
                </div>
            </div>
        ` : ''}
    `;

    document.getElementById('mainContent').innerHTML = html;
}

function editIndividualCommissionPct(rateId) {
    const list = getCommissionRatesList();
    const rec = list.find(r => r.id === rateId);
    if (!rec) return;

    const newVal = prompt(
        `"${rec.accountName}" (${rec.tier.replace('_', '-').toUpperCase()}) ke liye Commission / Fee % set karein (0 se 100):`,
        rec.commissionPct
    );
    if (newVal === null) return;

    const parsed = parseFloat(newVal);
    if (isNaN(parsed) || parsed < 0 || parsed > 100) {
        alert('Kripya 0 se 100 ke beech valid percentage number daalein.');
        return;
    }

    rec.commissionPct = parsed;
    saveCommissionRatesList(list);
    renderPayoutsPage(currentUser.role);
    alert(`✓ Updated!\n\nAccount: ${rec.accountName}\nYour Commission: ${parsed.toFixed(2)}%\nAccount Net Share: ${(100 - parsed).toFixed(2)}%`);
}

function openGeneratePayoutModal() {
    showGeneratePayoutModal = true;
    renderPayoutsPage(currentUser.role);
}

function closeGeneratePayoutModal() {
    showGeneratePayoutModal = false;
    renderPayoutsPage(currentUser.role);
}

function submitNewPayoutBatch(e) {
    e.preventDefault();
    const list = getPayoutBatchesList();
    const period = document.getElementById('genPay_period').value;
    const type = document.getElementById('genPay_type').value;
    const amt = parseFloat(document.getElementById('genPay_amount').value) || 50000;
    const now = new Date();
    const genDate = now.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }) + ' ' + now.toTimeString().slice(0, 5);

    list.unshift({
        id: 'PAY-2026-' + String(11 + list.length).padStart(2, '0') + '-' + String(11 + list.length).padStart(3, '0'),
        period,
        type,
        usersCount: 245,
        songsCount: 1510,
        netAmount: amt,
        status: 'OPEN',
        generatedDate: genDate,
        generatedBy: 'Swar Films'
    });

    savePayoutBatchesList(list);
    showGeneratePayoutModal = false;
    renderPayoutsPage(currentUser.role);
}

function viewPayoutBatchDetails(batchId) {
    const b = getPayoutBatchesList().find(x => x.id === batchId);
    if (!b) return;
    alert(`Payout Batch Summary\n\n• Reference: ${b.id}\n• Period: ${b.period}\n• Net Distributable Amount: ₹${b.netAmount.toLocaleString('en-IN')}\n• Status: ${b.status}`);
}

function downloadPayoutBatchCSV(batchId) {
    const b = getPayoutBatchesList().find(x => x.id === batchId);
    if (!b) return;
    const csv = `Reference,Period,Type,Users,Songs,Net Amount,Status\n${b.id},"${b.period}",${b.type},${b.usersCount},${b.songsCount},${b.netAmount},${b.status}`;
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${b.id}_Payout_Sheet.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}
