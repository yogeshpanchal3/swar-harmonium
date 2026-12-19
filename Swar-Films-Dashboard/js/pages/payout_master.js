// Swar Films - Payout Master (Role-Aware: Super Admin -> All 3 Tiers, Admin -> Labels & Sub-Labels, Label -> Sub-Labels)
const DEFAULT_PAYOUT_MASTER_RECORDS = [
    // 1. ADMINS TAB (Visible to Super Admin only)
    {
        id: 'PM-101',
        tab: 'admins',
        period: 'May 2026',
        name: 'Coin Music Tune',
        email: 'coinmusictune@gmail.com',
        roleLabel: 'Admin',
        ownCommission: 2.48,
        downlineTotal: 15.27,
        grandTotal: 17.75,
        status: 'PENDING',
        paidDate: '',
        paymentMethod: '',
        transactionId: '',
        remark: ''
    },
    {
        id: 'PM-102',
        tab: 'admins',
        period: 'May 2026',
        name: 'Gharima Digital',
        email: 'anilkamalpur@gmail.com',
        roleLabel: 'Admin',
        ownCommission: 1700.26,
        downlineTotal: 7247.79,
        grandTotal: 8948.05,
        status: 'PAID',
        paidDate: '05 Jul 2026',
        paymentMethod: 'NEFT / Bank Transfer',
        transactionId: 'UTR60705981234',
        remark: 'May 2026 full settlement cleared'
    },
    {
        id: 'PM-103',
        tab: 'admins',
        period: 'May 2026',
        name: 'KB Films',
        email: 'krishanbhardwaj623@gmail.com',
        roleLabel: 'Admin',
        ownCommission: 0.00,
        downlineTotal: 0.00,
        grandTotal: 0.00,
        status: 'PENDING',
        paidDate: '',
        paymentMethod: '',
        transactionId: '',
        remark: ''
    },
    {
        id: 'PM-104',
        tab: 'admins',
        period: 'May 2026',
        name: 'Kitab Music',
        email: 'inquirykitab@gmail.com',
        roleLabel: 'Admin',
        ownCommission: 0.00,
        downlineTotal: 0.00,
        grandTotal: 0.00,
        status: 'PENDING',
        paidDate: '',
        paymentMethod: '',
        transactionId: '',
        remark: ''
    },
    {
        id: 'PM-105',
        tab: 'admins',
        period: 'May 2026',
        name: 'Raj Cine Vision Production',
        email: 'rajcinevision@gmail.com',
        roleLabel: 'Admin',
        ownCommission: 2781.96,
        downlineTotal: 18202.79,
        grandTotal: 20984.75,
        status: 'PAID',
        paidDate: '05 Jul 2026',
        paymentMethod: 'RTGS / Bank Transfer',
        transactionId: 'UTR60705441190',
        remark: 'Settled via HDFC Corporate'
    },
    {
        id: 'PM-106',
        tab: 'admins',
        period: 'May 2026',
        name: 'Swar Films',
        email: 'swarfilmsofficial@gmail.com',
        roleLabel: 'Admin',
        ownCommission: 2527.19,
        downlineTotal: 15760.45,
        grandTotal: 18287.64,
        status: 'PAID',
        paidDate: '08 Jun 2026',
        paymentMethod: 'NEFT / Bank Transfer',
        transactionId: 'UTR60608112233',
        remark: 'Owner division payout'
    },
    {
        id: 'PM-107',
        tab: 'admins',
        period: 'May 2026',
        name: 'The Anup Kanheri',
        email: 'anupkanheri7@gmail.com',
        roleLabel: 'Admin',
        ownCommission: 58.19,
        downlineTotal: 358.09,
        grandTotal: 416.28,
        status: 'PAID',
        paidDate: '08 Aug 2026',
        paymentMethod: 'UPI',
        transactionId: '622019485712',
        remark: 'Paid via UPI'
    },

    // 2. LABELS TAB (Visible to Super Admin & Admin)
    {
        id: 'PM-201',
        tab: 'labels',
        period: 'May 2026',
        name: 'Swar Films Originals',
        email: 'originals@swarfilms.com',
        roleLabel: 'Label',
        ownCommission: 1420.50,
        downlineTotal: 6890.00,
        grandTotal: 8310.50,
        status: 'PENDING',
        paidDate: '',
        paymentMethod: '',
        transactionId: '',
        remark: ''
    },
    {
        id: 'PM-202',
        tab: 'labels',
        period: 'May 2026',
        name: 'YK Music Group',
        email: 'yogipradeep5@gmail.com',
        roleLabel: 'Label',
        ownCommission: 910.00,
        downlineTotal: 4120.25,
        grandTotal: 5030.25,
        status: 'PAID',
        paidDate: '12 Jun 2026',
        paymentMethod: 'NEFT / Bank Transfer',
        transactionId: 'UTR60612889911',
        remark: 'Cleared'
    },

    // 3. SUB-LABELS TAB (Visible to Super Admin, Admin & Label)
    {
        id: 'PM-301',
        tab: 'sub_labels',
        period: 'May 2026',
        name: 'Yuraj Pandat',
        email: 'yurajpandat0052@gmail.com',
        roleLabel: 'Sub-Label',
        ownCommission: 1840.00,
        downlineTotal: 0.00,
        grandTotal: 1840.00,
        status: 'PENDING',
        paidDate: '',
        paymentMethod: '',
        transactionId: '',
        remark: ''
    },
    {
        id: 'PM-302',
        tab: 'sub_labels',
        period: 'May 2026',
        name: 'Kushal Yadav Official',
        email: 'yadavkushu223@gmail.com',
        roleLabel: 'Sub-Label',
        ownCommission: 1295.40,
        downlineTotal: 0.00,
        grandTotal: 1295.40,
        status: 'PAID',
        paidDate: '15 Jun 2026',
        paymentMethod: 'UPI / GPay',
        transactionId: '616690412890',
        remark: 'Sub-Label payout settled'
    }
];

function getPayoutMasterList() {
    const saved = localStorage.getItem('swarFilmsPayoutMasterV2');
    if (!saved) {
        localStorage.setItem('swarFilmsPayoutMasterV2', JSON.stringify(DEFAULT_PAYOUT_MASTER_RECORDS));
        return DEFAULT_PAYOUT_MASTER_RECORDS;
    }
    return JSON.parse(saved);
}

function savePayoutMasterList(list) {
    localStorage.setItem('swarFilmsPayoutMasterV2', JSON.stringify(list));
}

let payoutMasterSelectedPeriod = 'May 2026';
let payoutMasterActiveTab = 'admins';
let activePayNowRecordId = null;

function getAllowedPayoutMasterTabs(role) {
    if (role === 'admin') return ['labels', 'sub_labels'];
    if (role === 'label') return ['sub_labels'];
    return ['admins', 'labels', 'sub_labels'];
}

function renderPayoutMasterPage(role) {
    const activeRole = role || currentUser.role || 'super_admin';
    const allowedTabs = getAllowedPayoutMasterTabs(activeRole);
    if (!allowedTabs.includes(payoutMasterActiveTab)) {
        payoutMasterActiveTab = allowedTabs[0];
    }

    const allRecords = getPayoutMasterList();
    const adminsTabCount = allRecords.filter(r => r.tab === 'admins').length;
    const labelsTabCount = allRecords.filter(r => r.tab === 'labels').length;
    const subLabelsTabCount = allRecords.filter(r => r.tab === 'sub_labels').length;

    const currentRows = allRecords.filter(r => r.tab === payoutMasterActiveTab);
    const activeModalRecord = activePayNowRecordId
        ? allRecords.find(r => r.id === activePayNowRecordId)
        : null;

    const colTitle = payoutMasterActiveTab === 'admins'
        ? 'Admin'
        : payoutMasterActiveTab === 'labels'
            ? 'Label'
            : 'Sub-Label';

    const html = `
        <!-- ROLE-BASED TABS BAR -->
        <div class="border-b border-gray-200 flex flex-wrap items-center gap-1">
            ${allowedTabs.includes('admins') ? `
                <button onclick="switchPayoutMasterTab('admins')"
                    class="px-4 py-2.5 text-xs font-semibold rounded-t-lg border transition flex items-center gap-2 ${payoutMasterActiveTab === 'admins'
                        ? 'bg-white text-gray-800 border-gray-200 border-b-white -mb-px shadow-2xs'
                        : 'bg-transparent text-blue-600 border-transparent hover:text-blue-800'}">
                    <i class="fa-solid fa-user-tie"></i>
                    <span>Admins (${adminsTabCount})</span>
                </button>
            ` : ''}

            ${allowedTabs.includes('labels') ? `
                <button onclick="switchPayoutMasterTab('labels')"
                    class="px-4 py-2.5 text-xs font-semibold rounded-t-lg border transition flex items-center gap-2 ${payoutMasterActiveTab === 'labels'
                        ? 'bg-white text-gray-800 border-gray-200 border-b-white -mb-px shadow-2xs'
                        : 'bg-transparent text-blue-600 border-transparent hover:text-blue-800'}">
                    <i class="fa-solid fa-compact-disc"></i>
                    <span>Labels (${labelsTabCount})</span>
                </button>
            ` : ''}

            ${allowedTabs.includes('sub_labels') ? `
                <button onclick="switchPayoutMasterTab('sub_labels')"
                    class="px-4 py-2.5 text-xs font-semibold rounded-t-lg border transition flex items-center gap-2 ${payoutMasterActiveTab === 'sub_labels'
                        ? 'bg-white text-gray-800 border-gray-200 border-b-white -mb-px shadow-2xs'
                        : 'bg-transparent text-blue-600 border-transparent hover:text-blue-800'}">
                    <i class="fa-solid fa-record-vinyl"></i>
                    <span>Sub-Labels (${subLabelsTabCount})</span>
                </button>
            ` : ''}
        </div>

        <!-- MAIN PAYOUT MASTER TABLE CARD -->
        <div class="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden -mt-6 pt-2">
            <div class="overflow-x-auto">
                <table class="w-full text-left border-collapse">
                    <thead>
                        <tr class="text-gray-700 text-[12px] font-bold border-b border-gray-200">
                            <th class="py-3.5 px-5">${colTitle}</th>
                            <th class="py-3.5 px-4 text-right">Own Commission</th>
                            ${payoutMasterActiveTab !== 'sub_labels' ? `<th class="py-3.5 px-4 text-right">Downline Total</th>` : ''}
                            <th class="py-3.5 px-4 text-right">Grand Total</th>
                            <th class="py-3.5 px-4 text-center">Status</th>
                            <th class="py-3.5 px-5 text-center">Action</th>
                        </tr>
                    </thead>
                    <tbody class="divide-y divide-gray-100 text-[12px]">
                        ${currentRows.map(row => {
                            const initialLetter = row.name.charAt(0).toUpperCase();
                            const isHighlighted = row.status === 'PENDING' && row.grandTotal > 0;
                            return `
                                <tr class="${isHighlighted ? 'bg-gray-100/80' : 'hover:bg-gray-50/70'} transition">
                                    <td class="py-3.5 px-5">
                                        <div class="flex items-center gap-3">
                                            <div class="w-9 h-9 rounded-full bg-[#e5a93c] text-white font-bold text-sm flex items-center justify-center flex-shrink-0">
                                                ${initialLetter}
                                            </div>
                                            <div>
                                                <div class="font-bold text-gray-800 text-[13px]">${row.name}</div>
                                                <div class="text-[11px] text-gray-500">${row.email}</div>
                                            </div>
                                        </div>
                                    </td>

                                    <td class="py-3.5 px-4 text-right text-gray-700 font-medium">
                                        ₹${row.ownCommission.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                                    </td>

                                    ${payoutMasterActiveTab !== 'sub_labels' ? `
                                        <td class="py-3.5 px-4 text-right text-gray-700 font-medium">
                                            ₹${row.downlineTotal.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                                        </td>
                                    ` : ''}

                                    <td class="py-3.5 px-4 text-right font-bold text-[#10b981] text-sm">
                                        ₹${row.grandTotal.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                                    </td>

                                    <td class="py-3.5 px-4 text-center">
                                        ${row.status === 'PAID' ? `
                                            <div class="inline-flex flex-col items-center">
                                                <span class="px-2.5 py-0.5 rounded text-[10px] font-bold bg-[#198754] text-white flex items-center gap-1">
                                                    <i class="fa-solid fa-circle-check text-[9px]"></i> PAID
                                                </span>
                                                <span class="text-[10px] text-gray-500 mt-1">${row.paidDate}</span>
                                            </div>
                                        ` : `
                                            <span class="px-2.5 py-0.5 rounded text-[10px] font-bold bg-[#ffc107] text-gray-900">
                                                PENDING
                                            </span>
                                        `}
                                    </td>

                                    <td class="py-3.5 px-5 text-center">
                                        ${row.grandTotal <= 0 ? `
                                            <span class="text-gray-400 text-xs">No payout</span>
                                        ` : row.status === 'PENDING' ? `
                                            <button onclick="openProcessPaymentModal('${row.id}')"
                                                class="px-4 py-1.5 rounded-full bg-[#6366f1] hover:bg-[#4f46e5] text-white text-xs font-semibold inline-flex items-center gap-1.5 shadow-xs transition">
                                                <i class="fa-solid fa-hand-holding-dollar"></i>
                                                <span>Pay Now</span>
                                            </button>
                                        ` : `
                                            <button onclick="viewPaidPayoutReceipt('${row.id}')"
                                                class="px-3.5 py-1 rounded border border-[#0dcaf0] text-[#0aa2c0] hover:bg-[#0dcaf0]/10 text-xs font-semibold inline-flex items-center gap-1 transition">
                                                <i class="fa-regular fa-eye"></i>
                                                <span>View</span>
                                            </button>
                                        `}
                                    </td>
                                </tr>
                            `;
                        }).join('')}
                    </tbody>
                </table>
            </div>
        </div>

        <!-- BOTTOM COPYRIGHT BAR -->
        <div class="pt-8 pb-2 flex flex-wrap items-center justify-between text-xs text-gray-400 border-t border-gray-200/70">
            <div>&copy; 2026 Swar Films. All rights reserved.</div>
            <div>Version 1.0.0</div>
        </div>

        <!-- PROCESS PAYMENT CENTERED MODAL -->
        ${activeModalRecord ? renderProcessPaymentModalHTML(activeModalRecord) : ''}
    `;

    document.getElementById('mainContent').innerHTML = html;
}

function renderProcessPaymentModalHTML(rec) {
    const todayISO = '2026-12-19';

    return `
        <div onclick="closeProcessPaymentModal()" class="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
            <div onclick="event.stopPropagation()" class="bg-white rounded-xl shadow-2xl max-w-md w-full overflow-hidden border border-gray-200">
                <div class="bg-[#dfa338] px-6 py-4 flex items-center justify-between text-white">
                    <div class="flex items-center gap-2 font-bold text-base">
                        <i class="fa-solid fa-hand-holding-dollar"></i>
                        <span>Process Payment</span>
                    </div>
                    <button onclick="closeProcessPaymentModal()" class="text-white/85 hover:text-white text-lg">
                        <i class="fa-solid fa-xmark"></i>
                    </button>
                </div>

                <form onsubmit="confirmProcessPayment(event, '${rec.id}')" class="p-6 space-y-4">
                    <div class="bg-[#d8f3fa] text-[#055160] px-4 py-3 rounded-lg text-xs leading-relaxed">
                        <div><strong>Paying to:</strong> ${rec.name} (${rec.roleLabel})</div>
                        <div><strong>Period:</strong> ${payoutMasterSelectedPeriod}</div>
                    </div>

                    <div class="space-y-1.5 text-xs border-b border-gray-200 pb-3">
                        <div class="flex justify-between text-gray-600">
                            <span>${rec.roleLabel}'s Own Commission:</span>
                            <span class="font-bold text-gray-800">₹${rec.ownCommission.toFixed(2)}</span>
                        </div>
                        ${rec.roleLabel !== 'Sub-Label' ? `
                            <div class="flex justify-between text-gray-600">
                                <span>Downline Total Payout:</span>
                                <span class="font-bold text-gray-800">₹${rec.downlineTotal.toFixed(2)}</span>
                            </div>
                        ` : ''}
                    </div>

                    <div class="flex justify-between items-center">
                        <span class="text-sm font-bold text-gray-800">Grand Total:</span>
                        <span class="text-lg font-bold text-[#10b981]">₹${rec.grandTotal.toFixed(2)}</span>
                    </div>

                    <div>
                        <label class="block text-xs font-bold text-gray-700 mb-1">Payment Method <span class="text-red-500">*</span></label>
                        <select id="procPay_method" required class="w-full px-3 py-2 border border-gray-300 rounded-lg text-xs bg-white focus:outline-none focus:border-amber-500">
                            <option value="">Select Method</option>
                            <option value="UPI / GPay / PhonePe">UPI / GPay / PhonePe</option>
                            <option value="NEFT / IMPS / RTGS">NEFT / IMPS / RTGS</option>
                            <option value="Bank Account Transfer">Bank Account Transfer</option>
                            <option value="Cash / Cheque">Cash / Cheque</option>
                        </select>
                    </div>

                    <div>
                        <label class="block text-xs font-bold text-gray-700 mb-1">Transaction ID <span class="text-red-500">*</span></label>
                        <input type="text" id="procPay_txnId" placeholder="Enter bank/UPI transaction ID" required
                            class="w-full px-3 py-2 border border-gray-300 rounded-lg text-xs focus:outline-none focus:border-amber-500">
                        <p class="text-[10px] text-gray-500 mt-1">Required for Online/UPI payments</p>
                    </div>

                    <div>
                        <label class="block text-xs font-bold text-gray-700 mb-1">Payment Date <span class="text-red-500">*</span></label>
                        <input type="date" id="procPay_date" value="${todayISO}" required
                            class="w-full px-3 py-2 border border-gray-300 rounded-lg text-xs focus:outline-none focus:border-amber-500">
                    </div>

                    <div>
                        <label class="block text-xs font-bold text-gray-700 mb-1">Amount <span class="text-red-500">*</span></label>
                        <div class="flex items-center border border-gray-300 rounded-lg overflow-hidden">
                            <span class="px-3 py-2 bg-gray-100 text-gray-600 text-xs font-bold border-r border-gray-300">₹</span>
                            <input type="number" step="0.01" id="procPay_amount" value="${rec.grandTotal.toFixed(2)}" required
                                class="w-full px-3 py-2 text-xs font-semibold text-gray-800 focus:outline-none">
                        </div>
                    </div>

                    <div>
                        <label class="block text-xs font-bold text-gray-700 mb-1">Remark (Optional)</label>
                        <textarea id="procPay_remark" rows="2" placeholder="Any notes about this payment..."
                            class="w-full px-3 py-2 border border-gray-300 rounded-lg text-xs focus:outline-none focus:border-amber-500"></textarea>
                    </div>

                    <div class="pt-2 flex items-center justify-end gap-2">
                        <button type="button" onclick="closeProcessPaymentModal()"
                            class="px-4 py-2 rounded-lg bg-[#6c757d] hover:bg-[#5c636a] text-white text-xs font-semibold transition">
                            Cancel
                        </button>
                        <button type="submit"
                            class="px-4 py-2 rounded-lg bg-[#dfa338] hover:bg-[#c98f28] text-white text-xs font-semibold flex items-center gap-1.5 shadow-sm transition">
                            <i class="fa-solid fa-check"></i>
                            <span>Confirm Payment</span>
                        </button>
                    </div>
                </form>
            </div>
        </div>
    `;
}

function switchPayoutMasterTab(tabName) {
    payoutMasterActiveTab = tabName;
    renderPayoutMasterPage(currentUser.role);
}

function changePayoutMasterPeriod(newPeriod) {
    payoutMasterSelectedPeriod = newPeriod;
    const subMap = {
        super_admin: `Pay Admins, Labels & Sub-Labels for ${newPeriod}`,
        admin: `Pay Labels & Sub-Labels for ${newPeriod}`,
        label: `Pay Sub-Labels for ${newPeriod}`
    };
    document.getElementById('pageSubtitle').innerText = subMap[currentUser.role] || `Pay Downline for ${newPeriod}`;
    renderPayoutMasterPage(currentUser.role);
}

function openProcessPaymentModal(recId) {
    activePayNowRecordId = recId;
    renderPayoutMasterPage(currentUser.role);
}

function closeProcessPaymentModal() {
    activePayNowRecordId = null;
    renderPayoutMasterPage(currentUser.role);
}

function confirmProcessPayment(e, recId) {
    e.preventDefault();
    const list = getPayoutMasterList();
    const rec = list.find(r => r.id === recId);
    if (!rec) return;

    const method = document.getElementById('procPay_method').value;
    const txnId = document.getElementById('procPay_txnId').value.trim();
    const rawDate = document.getElementById('procPay_date').value;
    const paidAmt = parseFloat(document.getElementById('procPay_amount').value) || rec.grandTotal;
    const remark = document.getElementById('procPay_remark').value.trim();

    const dateObj = rawDate ? new Date(rawDate) : new Date();
    const formattedDate = dateObj.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });

    rec.status = 'PAID';
    rec.paidDate = formattedDate;
    rec.grandTotal = paidAmt;
    rec.paymentMethod = method;
    rec.transactionId = txnId;
    rec.remark = remark;

    savePayoutMasterList(list);
    activePayNowRecordId = null;
    renderPayoutMasterPage(currentUser.role);
    alert(`Payment Confirmed!\n\nPaid ₹${paidAmt.toFixed(2)} to ${rec.name} (${rec.roleLabel})\nTransaction ID: ${txnId}`);
}

function viewPaidPayoutReceipt(recId) {
    const rec = getPayoutMasterList().find(r => r.id === recId);
    if (!rec) return;
    alert(
        `Payment Receipt — Swar Films\n\n` +
        `• Paid To: ${rec.name} (${rec.roleLabel})\n` +
        `• Period: ${payoutMasterSelectedPeriod}\n` +
        `• Grand Total Paid: ₹${rec.grandTotal.toFixed(2)}\n` +
        `• Payment Method: ${rec.paymentMethod || 'Bank Transfer'}\n` +
        `• Transaction ID: ${rec.transactionId || 'N/A'}\n` +
        `• Paid Date: ${rec.paidDate}\n` +
        `• Remark: ${rec.remark || 'None'}`
    );
}