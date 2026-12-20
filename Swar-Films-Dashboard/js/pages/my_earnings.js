// Swar Films - My Earnings & Payout Details (Starts at ₹0.00 & Syncs Live With Uploaded Revenue)
function renderMyEarningsPage(currentRole) {
    const revenueUploads = JSON.parse(localStorage.getItem('swarFilmsRevenueUploadsV1') || '[]');
    const dynamicRate = typeof getMyDynamicRoyaltyBreakdown === 'function'
        ? getMyDynamicRoyaltyBreakdown(currentRole)
        : { netSharePct: 100, totalCutPct: 0, breakdownText: 'Standard Rate' };

    const activeNetPct = dynamicRate.netSharePct;

    const records = revenueUploads.map(rev => {
        const gross = Number(rev.totalAmount) || 0;
        const net = Number(((gross * activeNetPct) / 100).toFixed(2));
        return {
            period: rev.period || 'Dec 2026',
            songs: rev.songsCount || 0,
            grossAmount: gross,
            commissionRate: activeNetPct.toFixed(2) + '%',
            netEarning: net,
            status: rev.status || 'PENDING',
            paidDate: rev.paidDate || '-'
        };
    });

    const totalEarnedSum = records.reduce((s, x) => s + x.netEarning, 0);
    const paidOutSum = records.filter(x => x.status === 'PAID').reduce((s, x) => s + x.netEarning, 0);
    const pendingSum = records.filter(x => x.status === 'PENDING').reduce((s, x) => s + x.netEarning, 0);

    const html = `
        ${currentRole !== 'super_admin' ? `
            <div class="bg-white rounded-xl p-4 shadow-sm border-l-4 border-[#e5a93c] flex flex-wrap items-center justify-between gap-3">
                <div>
                    <div class="text-xs font-bold text-gray-800">
                        Your Active Net Royalty Share: <span class="text-[#10b981] text-sm">${activeNetPct.toFixed(2)}%</span>
                        <span class="text-gray-500 font-normal ml-1.5">(Platform Service Fee: ${dynamicRate.totalCutPct.toFixed(2)}%)</span>
                    </div>
                    <div class="text-[11px] text-gray-500 mt-0.5">${dynamicRate.breakdownText}</div>
                </div>
                <span class="px-3 py-1 rounded-full text-[11px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                    Active Royalty Plan
                </span>
            </div>
        ` : ''}

        <!-- 3 TOP SUMMARY KPI CARDS -->
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div class="rounded-xl p-6 shadow-sm text-white relative overflow-hidden" style="background: linear-gradient(135deg, #007bff 0%, #0062cc 100%);">
                <div class="text-xs font-medium text-white/90">Total Earned</div>
                <div class="text-3xl font-bold mt-2 tracking-tight">
                    ₹${totalEarnedSum.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </div>
                <div class="text-[11px] text-white/80 mt-2">Lifetime earnings</div>
            </div>

            <div class="rounded-xl p-6 shadow-sm text-white relative overflow-hidden" style="background: linear-gradient(135deg, #198754 0%, #146c43 100%);">
                <div class="text-xs font-medium text-white/90">Paid Out</div>
                <div class="text-3xl font-bold mt-2 tracking-tight">
                    ₹${paidOutSum.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </div>
                <div class="text-[11px] text-white/80 mt-2">Successfully received</div>
            </div>

            <div class="rounded-xl p-6 shadow-sm text-gray-900 relative overflow-hidden" style="background: linear-gradient(135deg, #ffc107 0%, #e0a800 100%);">
                <div class="text-xs font-semibold text-gray-800">Pending Balance</div>
                <div class="text-3xl font-bold mt-2 tracking-tight text-gray-900">
                    ₹${pendingSum.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </div>
                <div class="text-[11px] text-gray-800/85 mt-2">Awaiting payment</div>
            </div>
        </div>

        <!-- EARNINGS HISTORY TABLE -->
        <div class="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <div class="flex items-center gap-2 text-gray-800 font-bold text-base mb-5">
                <i class="fa-solid fa-clock-rotate-left text-gray-600"></i>
                <span>Earnings History</span>
            </div>

            <div class="overflow-x-auto">
                <table class="w-full text-left border-collapse">
                    <thead>
                        <tr class="border-b border-gray-200 text-gray-700 text-[12px] font-bold">
                            <th class="py-3.5 px-4">Period</th>
                            <th class="py-3.5 px-4 text-center">Songs</th>
                            <th class="py-3.5 px-4 text-right">Gross Amount</th>
                            <th class="py-3.5 px-4 text-right">Your Net Share (%)</th>
                            <th class="py-3.5 px-4 text-right">Net Earning</th>
                            <th class="py-3.5 px-4 text-center">Status</th>
                            <th class="py-3.5 px-4 text-center">Paid Date</th>
                        </tr>
                    </thead>
                    <tbody class="divide-y divide-gray-100 text-[12px]">
                        ${records.length === 0 ? `
                            <tr>
                                <td colspan="7" class="py-12 text-center text-gray-400">
                                    Abhi koi earnings history nahi hai (₹0.00). Revenue report upload hone par yahan dikhega.
                                </td>
                            </tr>
                        ` : records.map(row => `
                            <tr class="hover:bg-gray-50/70 transition">
                                <td class="py-4 px-4 font-bold text-gray-800">${row.period}</td>
                                <td class="py-4 px-4 text-center text-gray-700">${row.songs}</td>
                                <td class="py-4 px-4 text-right text-gray-700 font-medium">
                                    ₹${row.grossAmount.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                                </td>
                                <td class="py-4 px-4 text-right text-gray-700 font-semibold">${row.commissionRate}</td>
                                <td class="py-4 px-4 text-right font-bold text-[#10b981] text-sm">
                                    ₹${row.netEarning.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                                </td>
                                <td class="py-4 px-4 text-center">
                                    ${row.status === 'PAID'
                                        ? '<span class="px-2.5 py-0.5 rounded text-[10px] font-bold bg-[#198754] text-white">PAID</span>'
                                        : '<span class="px-2.5 py-0.5 rounded text-[10px] font-bold bg-[#ffc107] text-gray-900">PENDING</span>'}
                                </td>
                                <td class="py-4 px-4 text-center text-gray-500">${row.paidDate}</td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
        </div>
    `;

    document.getElementById('mainContent').innerHTML = html;
}
