// Swar Films - My Earnings & Payout Details (White-Labeled Single Platform Fee View)
const MY_EARNINGS_DATA_BY_ROLE = {
    super_admin: {
        totalEarned: 11617.18,
        paidOut: 0.00,
        pendingBalance: 11617.18,
        records: [
            { period: 'May 2026', songs: 0, grossAmount: 11617.18, commissionRate: '100.00%', netEarning: 11617.18, status: 'PENDING', paidDate: '-' },
            { period: 'Apr 2026', songs: 0, grossAmount: 9420.50, commissionRate: '100.00%', netEarning: 9420.50, status: 'PAID', paidDate: '12 May 2026' }
        ]
    },
    admin: {
        totalEarned: 28500.50,
        paidOut: 22400.00,
        pendingBalance: 6100.50,
        records: [
            { period: 'May 2026', songs: 540, grossAmount: 6778.33, commissionRate: '90.00%', netEarning: 6100.50, status: 'PENDING', paidDate: '-' },
            { period: 'Apr 2026', songs: 512, grossAmount: 24888.89, commissionRate: '90.00%', netEarning: 22400.00, status: 'PAID', paidDate: '15 May 2026' }
        ]
    },
    label: {
        totalEarned: 52100.00,
        paidOut: 41250.00,
        pendingBalance: 10850.00,
        records: [
            { period: 'May 2026', songs: 118, grossAmount: 13562.50, commissionRate: '80.00%', netEarning: 10850.00, status: 'PENDING', paidDate: '-' },
            { period: 'Apr 2026', songs: 110, grossAmount: 51562.50, commissionRate: '80.00%', netEarning: 41250.00, status: 'PAID', paidDate: '18 May 2026' }
        ]
    },
    sub_label: {
        totalEarned: 15560.00,
        paidOut: 11400.00,
        pendingBalance: 4160.00,
        records: [
            { period: 'May 2026', songs: 42, grossAmount: 5546.67, commissionRate: '75.00%', netEarning: 4160.00, status: 'PENDING', paidDate: '-' },
            { period: 'Apr 2026', songs: 39, grossAmount: 15200.00, commissionRate: '75.00%', netEarning: 11400.00, status: 'PAID', paidDate: '20 May 2026' }
        ]
    }
};

function renderMyEarningsPage(currentRole) {
    const roleData = MY_EARNINGS_DATA_BY_ROLE[currentRole] || MY_EARNINGS_DATA_BY_ROLE.super_admin;
    const dynamicRate = typeof getMyDynamicRoyaltyBreakdown === 'function'
        ? getMyDynamicRoyaltyBreakdown(currentRole)
        : { netSharePct: 100, totalCutPct: 0, breakdownText: 'Standard Rate' };

    const activeNetPct = dynamicRate.netSharePct;
    const updatedRecords = roleData.records.map(r => {
        const computedNet = Number(((r.grossAmount * activeNetPct) / 100).toFixed(2));
        return {
            ...r,
            commissionRate: activeNetPct.toFixed(2) + '%',
            netEarning: computedNet
        };
    });

    const totalEarnedSum = updatedRecords.reduce((s, x) => s + x.netEarning, 0);
    const paidOutSum = updatedRecords.filter(x => x.status === 'PAID').reduce((s, x) => s + x.netEarning, 0);
    const pendingSum = updatedRecords.filter(x => x.status === 'PENDING').reduce((s, x) => s + x.netEarning, 0);

    const html = `
        <!-- SINGLE-TIER WHITE-LABELED ROYALTY RATE CARD -->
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
                        ${updatedRecords.map(row => `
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

function exportMyEarningsStatementCSV() {
    const roleData = MY_EARNINGS_DATA_BY_ROLE[currentUser.role] || MY_EARNINGS_DATA_BY_ROLE.super_admin;
    const csvRows = [
        ['Period', 'Songs', 'Gross Amount (INR)', 'Net Share Rate', 'Net Earning (INR)', 'Status', 'Paid Date'].join(','),
        ...roleData.records.map(r => [
            `"${r.period}"`, r.songs, r.grossAmount, r.commissionRate, r.netEarning, r.status, `"${r.paidDate}"`
        ].join(','))
    ];
    const blob = new Blob([csvRows.join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Swar_Films_${currentUser.role}_My_Earnings.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}
