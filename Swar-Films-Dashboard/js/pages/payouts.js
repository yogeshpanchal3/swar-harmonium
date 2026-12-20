// Swar Films - Payout Management (Exact "Generate Monthly Payout" Modal + Dynamic Per-Account Commission % + Fresh 0 State)
function getCommissionRatesList() {
    const saved = localStorage.getItem('swarFilmsCommissionRatesV2');
    let list = saved ? JSON.parse(saved) : [];

    const hierarchy = JSON.parse(localStorage.getItem('swarFilmsUsersV2') || '[]');
    const adminsOnly = JSON.parse(localStorage.getItem('swarFilmsAdminsOnly') || '[]');

    const allAccounts = [
        ...adminsOnly.map(a => ({ id: a.id, name: a.name, email: a.email, role: 'admin', adminParent: 'Swar Films', labelParent: '' })),
        ...hierarchy
    ];

    let changed = false;
    allAccounts.forEach(u => {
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

// White-labeled helper: Calculates exact Net Share % while presenting ONLY a single Platform Service Fee
function getMyDynamicRoyaltyBreakdown(role) {
    if (role === 'super_admin') {
        return {
            accountName: 'Swar Films',
            netSharePct: 100,
            totalCutPct: 0,
            breakdownText: 'Direct Platform Account'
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
        const myRec = findRateRecord('admin', myEmail) || findRateRecord('admin', myBrand);
        const totalCut = myRec ? Number(myRec.commissionPct) : 10;
        const net = Math.max(0, 100 - totalCut);
        return {
            accountName: myRec ? myRec.accountName : (currentUser.brand || 'Partner Account'),
            netSharePct: net,
            totalCutPct: totalCut,
            breakdownText: `Platform Service Fee: ${totalCut.toFixed(2)}% | Your Net Royalty Share: ${net.toFixed(2)}%`
        };
    }

    if (role === 'label') {
        const myRec = findRateRecord('label', myEmail) || findRateRecord('label', myBrand);
        const adminCut = myRec ? Number(myRec.commissionPct) : 10;
        const parentAdminRec = myRec && myRec.parentAdmin && myRec.parentAdmin !== 'Swar Films'
            ? findRateRecord('admin', myRec.parentAdmin)
            : null;
        const superAdminCut = parentAdminRec ? Number(parentAdminRec.commissionPct) : 0;
        const totalCut = superAdminCut + adminCut;
        const net = Math.max(0, 100 - totalCut);

        return {
            accountName: myRec ? myRec.accountName : (currentUser.brand || 'Label Account'),
            netSharePct: net,
            totalCutPct: totalCut,
            breakdownText: `Platform Service Fee: ${totalCut.toFixed(2)}% | Your Net Royalty Share: ${net.toFixed(2)}%`
        };
    }

    const myRec = findRateRecord('sub_label', myEmail) || findRateRecord('sub_label', myBrand);
    const labelCut = myRec ? Number(myRec.commissionPct) : 10;
    const parentLabelRec = myRec && myRec.parentLabel ? findRateRecord('label', myRec.parentLabel) : null;
    const adminCut = parentLabelRec ? Number(parentLabelRec.commissionPct) : 10;
    const parentAdminName = (parentLabelRec && parentLabelRec.parentAdmin) || (myRec && myRec.parentAdmin) || '';
    const parentAdminRec = parentAdminName && parentAdminName !== 'Swar Films' ? findRateRecord('admin', parentAdminName) : null;
    const superAdminCut = parentAdminRec ? Number(parentAdminRec.commissionPct) : 10;

    const totalCut = superAdminCut + adminCut + labelCut;
    const net = Math.max(0, 100 - totalCut);

    return {
        accountName: myRec ? myRec.accountName : (currentUser.brand || 'Partner Account'),
        netSharePct: net,
        totalCutPct: totalCut,
        breakdownText: `Platform Service Fee: ${totalCut.toFixed(2)}% | Your Net Royalty Share: ${net.toFixed(2)}%`
    };
}

function getPayoutBatchesList() {
    const saved = localStorage.getItem('swarFilmsPayoutBatchesV1');
    return saved ? JSON.parse(saved) : [];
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
    const paidTotalAmount = batches.filter(b => b.status === 'PAID').reduce((sum, b) => sum + (Number(b.netAmount) || 0), 0);

    let managedTier = '';
    let configSectionTitle = '';
    let configSectionSubtitle = '';

    if (currentRole === 'super_admin') {
        managedTier = 'admin';
        configSectionTitle = 'Individual Admin Commission Configuration (Super Admin Control)';
        configSectionSubtitle = 'Har Admin ke liye alag-alag commission % set karein (jaise kisi ka 5%, kisi ka 10%, kisi ka 15%)';
    } else if (currentRole === 'admin') {
        managedTier = 'label';
        configSectionTitle = 'Individual Label Commission Configuration';
        configSectionSubtitle = 'Apne niche ke har Label ke liye alag-alag commission % set karein (jaise 5%, 10%, 15%)';
    } else if (currentRole === 'label') {
        managedTier = 'sub_label';
        configSectionTitle = 'Individual Sub-Label Commission Configuration';
        configSectionSubtitle = 'Apne niche ke har Sub-Label ke liye alag-alag commission % set karein (jaise 10%, 15%, 20%)';
    }

    const managedAccounts = managedTier ? allRates.filter(r => r.tier === managedTier) : [];

    // Collect available periods from uploaded revenue entries + standard months
    const revLines = JSON.parse(localStorage.getItem('swarFilmsRevenueLinesV1') || '[]');
    const uploadedPeriods = [...new Set(revLines.map(r => r.period).filter(Boolean))];
    const defaultPeriods = ['Dec 2026', 'Nov 2026', 'Oct 2026', 'Sep 2026'];
    const periodOptions = [...new Set([...uploadedPeriods, ...defaultPeriods])];

    const html = `
        <!-- SINGLE-TIER WHITE-LABELED ROYALTY BANNER -->
        ${currentRole !== 'super_admin' ? `
            <div class="bg-gradient-to-r from-[#1e293b] to-[#334155] text-white rounded-xl p-5 shadow-sm flex flex-wrap items-center justify-between gap-4">
                <div class="flex items-center gap-3.5">
                    <div class="w-12 h-12 rounded-xl bg-amber-400/20 border border-amber-400/40 text-amber-300 flex items-center justify-center text-xl">
                        <i class="fa-solid fa-percent"></i>
                    </div>
                    <div>
                        <div class="text-[11px] uppercase tracking-wider text-slate-300 font-semibold">
                            Your Active Royalty Rate &bull; ${myRoyalty.accountName}
                        </div>
                        <div class="text-lg sm:text-xl font-bold text-white mt-0.5">
                            Your Net Royalty Share: <span class="text-emerald-400">${myRoyalty.netSharePct.toFixed(2)}%</span>
                            <span class="text-xs font-normal text-slate-300 ml-2">(Platform Fee: ${myRoyalty.totalCutPct.toFixed(2)}%)</span>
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

        <!-- INDIVIDUAL PER-ACCOUNT COMMISSION CONFIGURATION -->
        ${managedTier ? `
            <div class="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                <div class="flex flex-wrap items-center justify-between gap-2 mb-4">
                    <div>
                        <h3 class="text-base font-bold text-gray-800">${configSectionTitle}</h3>
                        <p class="text-xs text-gray-500 mt-0.5">${configSectionSubtitle}</p>
                    </div>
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
                            ${managedAccounts.length === 0 ? `
                                <tr>
                                    <td colspan="6" class="py-8 text-center text-gray-400">
                                        Abhi koi account add nahi kiya gaya hai (0 accounts).
                                    </td>
                                </tr>
                            ` : managedAccounts.map(acc => {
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
                        ${batches.length === 0 ? `
                            <tr>
                                <td colspan="9" class="py-12 text-center text-gray-400">
                                    Abhi koi monthly payout generate nahi kiya gaya hai (0 payouts).
                                </td>
                            </tr>
                        ` : batches.map(b => `
                            <tr class="hover:bg-gray-50/70 transition">
                                <td class="py-4 px-3 font-mono font-semibold text-[#d63384]">${b.id}</td>
                                <td class="py-4 px-3 text-gray-700 font-medium">${b.period}</td>
                                <td class="py-4 px-3">
                                    <span class="px-2.5 py-0.5 rounded text-[10px] font-bold bg-[#ffc107] text-gray-900">${b.type}</span>
                                </td>
                                <td class="py-4 px-3 text-gray-700">${b.usersCount}</td>
                                <td class="py-4 px-3 text-gray-700">${b.songsCount}</td>
                                <td class="py-4 px-3 font-bold text-[#10b981]">
                                    ₹${Number(b.netAmount).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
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

        <!-- EXACT SAME-TO-SAME "GENERATE MONTHLY PAYOUT" MODAL -->
        ${showGeneratePayoutModal ? `
            <div onclick="closeGeneratePayoutModal()" class="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
                <div onclick="event.stopPropagation()" class="bg-white rounded-xl shadow-2xl max-w-lg w-full overflow-hidden border border-gray-200">
                    <!-- Clean White Header -->
                    <div class="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
                        <h3 class="text-lg font-bold text-gray-700">Generate Monthly Payout</h3>
                        <button type="button" onclick="closeGeneratePayoutModal()" class="text-gray-400 hover:text-gray-700 text-xl">
                            <i class="fa-solid fa-xmark"></i>
                        </button>
                    </div>

                    <form onsubmit="submitNewPayoutBatch(event)" class="p-6 space-y-4 text-xs">
                        <div>
                            <label class="block font-semibold text-gray-600 mb-1.5">Payout Period</label>
                            <select id="genPay_period" required
                                class="w-full px-3.5 py-2.5 border-2 border-blue-300 rounded-lg bg-white text-gray-800 text-sm font-medium focus:outline-none focus:border-blue-500">
                                <option value="">Select Period</option>
                                ${periodOptions.map(p => `<option value="${p}">${p}</option>`).join('')}
                            </select>
                        </div>

                        <div>
                            <label class="block font-semibold text-gray-600 mb-1.5">Revenue Type</label>
                            <select id="genPay_type" required
                                class="w-full px-3.5 py-2.5 border border-gray-300 rounded-lg bg-white text-gray-800 text-sm font-medium focus:outline-none focus:border-blue-500">
                                <option value="All Types">All Types</option>
                                <option value="Other Platforms">Other Platforms (Song)</option>
                                <option value="YouTube">YouTube</option>
                                <option value="IPRS">IPRS</option>
                            </select>
                        </div>

                        <!-- Light Yellow Important Info Box -->
                        <div class="bg-[#fff3cd] border border-[#ffe69c] rounded-lg p-4 text-[#664d03] space-y-1.5 leading-relaxed">
                            <div class="font-bold flex items-center gap-1.5">
                                <i class="fa-solid fa-circle-info"></i>
                                <span>Important:</span>
                                <span class="font-normal">This will calculate user shares based on:</span>
                            </div>
                            <ul class="list-disc pl-6 space-y-1 text-[11px]">
                                <li>Revenue data for the selected period</li>
                                <li>Current share configuration</li>
                                <li>PAN verification status (TDS applicable if not verified)</li>
                            </ul>
                        </div>

                        <!-- Bottom Cancel & Golden Generate Payout Button -->
                        <div class="pt-2 flex items-center justify-end gap-2.5">
                            <button type="button" onclick="closeGeneratePayoutModal()"
                                class="px-5 py-2.5 rounded-lg bg-[#f8f9fa] hover:bg-gray-200 text-gray-800 font-bold text-sm transition">
                                Cancel
                            </button>
                            <button type="submit"
                                class="px-5 py-2.5 rounded-lg bg-[#e5a93c] hover:bg-[#d3972c] text-white font-bold text-sm inline-flex items-center gap-2 shadow-xs transition">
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
    const period = document.getElementById('genPay_period').value;
    const revType = document.getElementById('genPay_type').value;

    if (!period) {
        alert('Kripya pehle Payout Period select karein.');
        return;
    }

    // Auto-calculate net amount from uploaded Revenue entries for selected period & type
    const revLines = JSON.parse(localStorage.getItem('swarFilmsRevenueLinesV1') || '[]');
    const matchingLines = revLines.filter(r => {
        const periodMatch = (r.period || '').toLowerCase() === period.toLowerCase();
        const typeMatch = revType === 'All Types' || (r.type || '').toLowerCase() === revType.toLowerCase();
        return periodMatch && typeMatch;
    });

    const calculatedPool = matchingLines.reduce((sum, r) => sum + (Number(r.amount) || 0), 0);
    const uniqueRefs = new Set(matchingLines.map(r => r.ref).filter(Boolean)).size;

    const users = JSON.parse(localStorage.getItem('swarFilmsUsersV2') || '[]');
    const adminsOnly = JSON.parse(localStorage.getItem('swarFilmsAdminsOnly') || '[]');
    const totalActiveUsers = users.length + adminsOnly.length;

    const list = getPayoutBatchesList();
    const now = new Date();
    const genDate = now.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }) + ' ' + now.toTimeString().slice(0, 5);
    const seq = String(list.length + 1).padStart(3, '0');

    list.unshift({
        id: `PAY-${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${seq}`,
        period: period,
        type: revType === 'All Types' ? 'Song' : revType,
        usersCount: totalActiveUsers,
        songsCount: uniqueRefs,
        netAmount: Number(calculatedPool.toFixed(2)),
        status: 'OPEN',
        generatedDate: genDate,
        generatedBy: 'Swar Films'
    });

    savePayoutBatchesList(list);
    showGeneratePayoutModal = false;
    renderPayoutsPage(currentUser.role);
    alert(`✓ Monthly Payout Generated!\n\n• Period: ${period}\n• Revenue Type: ${revType}\n• Matched Revenue Entries: ${matchingLines.length}\n• Net Calculated Pool: ₹${calculatedPool.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`);
}

function viewPayoutBatchDetails(batchId) {
    const b = getPayoutBatchesList().find(x => x.id === batchId);
    if (!b) return;
    alert(`Payout Batch Summary\n\n• Reference: ${b.id}\n• Period: ${b.period}\n• Type: ${b.type}\n• Users: ${b.usersCount} | Songs: ${b.songsCount}\n• Net Distributable Amount: ₹${Number(b.netAmount).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}\n• Status: ${b.status}`);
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
