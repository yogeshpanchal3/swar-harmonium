// Swar Films - Live Production Overview Dashboard (Starts at 0 & Syncs Real-Time with Hierarchy, Songs, Approvals, ISRC & Revenue)
let overviewTimeframe = 'Lifetime';

function setOverviewTimeframe(tf) {
    overviewTimeframe = tf;
    renderOverviewPage(currentUser.role);
}

function renderDashboardHeaderControls(role) {
    const slot = document.getElementById('headerRightSlot');
    if (!slot) return;

    const liveMetrics = computeLiveDashboardMetrics(role);

    slot.innerHTML = `
        <div class="flex flex-wrap items-center gap-2.5">
            <div class="inline-flex rounded-lg bg-white border border-gray-200 p-1 text-xs font-semibold shadow-2xs">
                ${['Lifetime', 'Yearly', 'Monthly'].map(tf => `
                    <button onclick="setOverviewTimeframe('${tf}')"
                        class="px-3 py-1.5 rounded-md transition ${overviewTimeframe === tf ? 'bg-[#d96b52] text-white shadow-2xs' : 'text-gray-600 hover:text-gray-900'}">
                        ${tf}
                    </button>
                `).join('')}
            </div>

            <button onclick="navigateTo('my_earnings')"
                class="bg-[#198754] hover:bg-[#157347] text-white px-4 py-2 rounded-lg text-xs font-bold flex items-center gap-2 shadow-xs transition">
                <i class="fa-solid fa-wallet"></i>
                <span>My Net Earnings (${overviewTimeframe}): ₹${liveMetrics.myNetEarnings.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
            </button>
        </div>
    `;
}

function computeLiveDashboardMetrics(role) {
    const users = JSON.parse(localStorage.getItem('swarFilmsUsersV2') || '[]');
    const adminsOnly = JSON.parse(localStorage.getItem('swarFilmsAdminsOnly') || '[]');
    const songs = JSON.parse(localStorage.getItem('swarFilmsSongsCatalogV3') || '[]');
    const approvals = JSON.parse(localStorage.getItem('swarFilmsPendingApprovalsV2') || '[]');
    const isrcPools = JSON.parse(localStorage.getItem('swarFilmsIsrcPoolsV1') || '[]');
    const revenueUploads = JSON.parse(localStorage.getItem('swarFilmsRevenueUploadsV1') || '[]');
    const payouts = JSON.parse(localStorage.getItem('swarFilmsPayoutBatchesV1') || '[]');

    const totalAdmins = users.filter(u => u.role === 'admin').length + adminsOnly.length;
    const totalLabels = users.filter(u => u.role === 'label').length;
    const totalSubLabels = users.filter(u => u.role === 'sub_label').length;
    const totalSongs = songs.length;
    const pendingApprovals = approvals.length;

    const isrcAvailable = isrcPools.reduce((sum, p) => sum + Math.max(0, (Number(p.total) || 0) - (Number(p.used) || 0)), 0);

    const grossRevenue = revenueUploads.reduce((sum, r) => sum + (Number(r.totalAmount) || 0), 0);
    const paidOutTotal = payouts.filter(p => p.status === 'PAID').reduce((sum, p) => sum + (Number(p.netAmount) || 0), 0);

    let netSharePct = 100;
    if (role !== 'super_admin' && typeof getMyDynamicRoyaltyBreakdown === 'function') {
        netSharePct = getMyDynamicRoyaltyBreakdown(role).netSharePct;
    }

    const myNetEarnings = Number(((grossRevenue * netSharePct) / 100).toFixed(2));

    return {
        totalAdmins,
        totalLabels,
        totalSubLabels,
        totalSongs,
        pendingApprovals,
        companyRevenue: grossRevenue,
        myNetEarnings,
        myGrossEarnings: grossRevenue,
        isrcAvailable,
        paidOutTotal
    };
}

function renderOverviewPage(currentRole) {
    const m = computeLiveDashboardMetrics(currentRole);
    const brandName = currentUser.brand || 'Swar Films';

    const html = `
        <!-- WELCOME BANNER -->
        <div class="bg-[#fffbeb] border border-[#fde68a] rounded-xl px-5 py-3.5 flex flex-wrap items-center justify-between gap-2 text-xs text-amber-900 shadow-2xs">
            <div class="flex items-center gap-2">
                <i class="fa-solid fa-bullhorn text-amber-500"></i>
                <span>Welcome to <strong>${brandName}</strong>, Swar Films is an Indian music distribution company created to support artists in the digital age.</span>
            </div>
            <span class="px-2.5 py-1 rounded bg-amber-100 text-amber-800 font-semibold text-[11px]">Viewing: ${overviewTimeframe}</span>
        </div>

        <!-- ROW 1: 4 HIERARCHY & CATALOG KPI CARDS -->
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <div onclick="navigateTo('admins')" class="cursor-pointer bg-white rounded-xl p-5 shadow-sm border border-gray-100 flex items-center justify-between hover:shadow transition">
                <div>
                    <div class="text-[11px] font-bold uppercase tracking-wider text-amber-500">TOTAL ADMINS</div>
                    <div class="text-3xl font-bold text-gray-800 mt-1.5">${m.totalAdmins.toLocaleString('en-IN')}</div>
                </div>
                <div class="w-11 h-11 rounded-xl bg-gray-100 text-gray-400 flex items-center justify-center text-xl">
                    <i class="fa-solid fa-user-shield"></i>
                </div>
            </div>

            <div onclick="navigateTo('hierarchy')" class="cursor-pointer bg-white rounded-xl p-5 shadow-sm border border-gray-100 flex items-center justify-between hover:shadow transition">
                <div>
                    <div class="text-[11px] font-bold uppercase tracking-wider text-emerald-600">TOTAL LABELS</div>
                    <div class="text-3xl font-bold text-gray-800 mt-1.5">${m.totalLabels.toLocaleString('en-IN')}</div>
                </div>
                <div class="w-11 h-11 rounded-xl bg-gray-100 text-gray-400 flex items-center justify-center text-xl">
                    <i class="fa-solid fa-user-tie"></i>
                </div>
            </div>

            <div onclick="navigateTo('hierarchy')" class="cursor-pointer bg-white rounded-xl p-5 shadow-sm border border-gray-100 flex items-center justify-between hover:shadow transition">
                <div>
                    <div class="text-[11px] font-bold uppercase tracking-wider text-sky-600">TOTAL SUB-LABELS</div>
                    <div class="text-3xl font-bold text-gray-800 mt-1.5">${m.totalSubLabels.toLocaleString('en-IN')}</div>
                </div>
                <div class="w-11 h-11 rounded-xl bg-gray-100 text-gray-400 flex items-center justify-center text-xl">
                    <i class="fa-solid fa-users"></i>
                </div>
            </div>

            <div onclick="navigateTo('songs')" class="cursor-pointer bg-white rounded-xl p-5 shadow-sm border border-gray-100 flex items-center justify-between hover:shadow transition">
                <div>
                    <div class="text-[11px] font-bold uppercase tracking-wider text-orange-500">TOTAL SONGS</div>
                    <div class="text-3xl font-bold text-gray-800 mt-1.5">${m.totalSongs.toLocaleString('en-IN')}</div>
                </div>
                <div class="w-11 h-11 rounded-xl bg-gray-100 text-gray-400 flex items-center justify-center text-xl">
                    <i class="fa-solid fa-music"></i>
                </div>
            </div>
        </div>

        <!-- ROW 2: 4 APPROVALS, REVENUE, NET & ISRC KPI CARDS -->
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <div onclick="navigateTo('approvals')" class="cursor-pointer bg-white rounded-xl p-5 shadow-sm border border-gray-100 flex items-center justify-between hover:shadow transition">
                <div>
                    <div class="text-[11px] font-bold uppercase tracking-wider text-red-500">PENDING APPROVALS</div>
                    <div class="text-3xl font-bold text-gray-800 mt-1.5">${m.pendingApprovals.toLocaleString('en-IN')}</div>
                </div>
                <div class="w-11 h-11 rounded-xl bg-gray-100 text-gray-400 flex items-center justify-center text-xl">
                    <i class="fa-solid fa-clock"></i>
                </div>
            </div>

            <div onclick="navigateTo('revenue')" class="cursor-pointer bg-white rounded-xl p-5 shadow-sm border border-gray-100 flex items-center justify-between hover:shadow transition">
                <div>
                    <div class="text-[11px] font-bold uppercase tracking-wider text-amber-600">COMPANY REVENUE (${overviewTimeframe.toUpperCase()})</div>
                    <div class="text-2xl sm:text-3xl font-bold text-gray-800 mt-1.5">
                        ₹${m.companyRevenue.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </div>
                </div>
                <div class="w-11 h-11 rounded-xl bg-gray-100 text-gray-400 flex items-center justify-center text-xl">
                    <i class="fa-solid fa-building"></i>
                </div>
            </div>

            <div onclick="navigateTo('my_earnings')" class="cursor-pointer bg-white rounded-xl p-5 shadow-sm border border-gray-100 flex items-center justify-between hover:shadow transition">
                <div>
                    <div class="text-[11px] font-bold uppercase tracking-wider text-emerald-600">MY ${overviewTimeframe.toUpperCase()} NET</div>
                    <div class="text-2xl sm:text-3xl font-bold text-gray-800 mt-1.5">
                        ₹${m.myNetEarnings.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </div>
                    <div class="text-[11px] text-gray-400 mt-1">
                        Gross: ₹${m.myGrossEarnings.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </div>
                </div>
                <div class="w-11 h-11 rounded-xl bg-gray-100 text-gray-400 flex items-center justify-center text-xl">
                    <i class="fa-solid fa-wallet"></i>
                </div>
            </div>

            <div onclick="navigateTo('isrc')" class="cursor-pointer bg-white rounded-xl p-5 shadow-sm border border-gray-100 flex items-center justify-between hover:shadow transition">
                <div>
                    <div class="text-[11px] font-bold uppercase tracking-wider text-teal-600">ISRC AVAILABLE</div>
                    <div class="text-3xl font-bold text-gray-800 mt-1.5">${m.isrcAvailable.toLocaleString('en-IN')}</div>
                </div>
                <div class="w-11 h-11 rounded-xl bg-gray-100 text-gray-400 flex items-center justify-center text-xl">
                    <i class="fa-solid fa-barcode"></i>
                </div>
            </div>
        </div>

        <!-- ROW 3: CHARTS (Clean Zero-State Ready) -->
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div class="lg:col-span-2 bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                <div class="flex items-center justify-between mb-4">
                    <h3 class="text-sm font-bold text-amber-600 flex items-center gap-2">
                        <i class="fa-solid fa-chart-column"></i>
                        <span>Company Revenue Trend (Last 6 Months)</span>
                    </h3>
                    <span class="text-[11px] text-gray-400">Company Revenue (₹)</span>
                </div>

                <div class="h-64 flex flex-col justify-end border-b border-l border-gray-200 px-6 pb-2 relative">
                    ${m.companyRevenue === 0 ? `
                        <div class="absolute inset-0 flex flex-col items-center justify-center text-gray-400 text-xs">
                            <i class="fa-solid fa-chart-simple text-2xl mb-2 text-gray-300"></i>
                            <span>No revenue reports uploaded yet (₹0.00)</span>
                        </div>
                    ` : ''}
                    <div class="grid grid-cols-6 gap-4 items-end h-full pt-6">
                        ${['Jul 26', 'Aug 26', 'Sep 26', 'Oct 26', 'Nov 26', 'Dec 26'].map((mon, idx) => {
                            const barHeight = m.companyRevenue === 0 ? 0 : (idx === 5 ? 75 : 0);
                            return `
                                <div class="flex flex-col items-center h-full justify-end">
                                    <div class="w-10 bg-blue-500 rounded-t transition-all" style="height: ${barHeight}%;"></div>
                                </div>
                            `;
                        }).join('')}
                    </div>
                </div>
                <div class="grid grid-cols-6 gap-4 text-center text-[11px] text-gray-500 mt-2 px-6">
                    <span>Jul 26</span>
                    <span>Aug 26</span>
                    <span>Sep 26</span>
                    <span>Oct 26</span>
                    <span>Nov 26</span>
                    <span>Dec 26</span>
                </div>
            </div>

            <div class="bg-white rounded-xl p-6 shadow-sm border border-gray-100 flex flex-col justify-between">
                <div class="flex items-center justify-between mb-3">
                    <h3 class="text-sm font-bold text-amber-600 flex items-center gap-2">
                        <i class="fa-solid fa-chart-pie"></i>
                        <span>My Platform Income</span>
                    </h3>
                    <span class="text-[11px] text-gray-400">${overviewTimeframe}</span>
                </div>

                <div class="flex items-center justify-center gap-4 text-[11px] text-gray-600 mb-3">
                    <span class="flex items-center gap-1"><span class="w-2.5 h-2.5 rounded-xs bg-blue-600 inline-block"></span> Other Platforms</span>
                    <span class="flex items-center gap-1"><span class="w-2.5 h-2.5 rounded-xs bg-red-500 inline-block"></span> YouTube</span>
                    <span class="flex items-center gap-1"><span class="w-2.5 h-2.5 rounded-xs bg-amber-400 inline-block"></span> IPRS</span>
                </div>

                <div class="my-auto flex flex-col items-center justify-center py-4">
                    <div class="w-44 h-44 rounded-full border-[22px] ${m.companyRevenue === 0 ? 'border-gray-200' : 'border-blue-600'} flex items-center justify-center text-center">
                        <div>
                            <div class="text-[10px] text-gray-400 uppercase font-bold">Total</div>
                            <div class="text-sm font-bold text-gray-700">₹${m.myNetEarnings.toLocaleString('en-IN')}</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;

    document.getElementById('mainContent').innerHTML = html;
}
