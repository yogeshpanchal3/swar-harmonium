// Swar Films - Agreement Management (Exact Screenshot Layout + Full 11-Clause Legal Text + Auto Label/Email Fill + PDF Generator)
const DEFAULT_AGREEMENTS_LIST = [
    {
        id: 342,
        userId: '329',
        userName: 'Sittu Sharma Official',
        userEmail: 'sittusharmasittusharma606@gmail.com',
        userPhone: '9817079067',
        role: 'Label',
        typeCode: 'Type 1',
        typeSub: 'Distribution',
        status: 'Verified',
        acceptedAt: '11 Dec 2026, 23:45:31',
        acceptedShort: '11 Dec 2026, 23:45',
        createdAt: '11 Dec 2026, 23:44:00',
        agreementDateText: '12 December 2026',
        ipAddress: '157.49.133.215',
        active: 'Yes',
        auditLogs: [
            { action: 'Verified', by: 'Sittu Sharma Official', note: 'Agreement verified via Swar Films email link', ip: '157.49.133.215', date: '11 Dec 2026, 23:45' },
            { action: 'Verification sent', by: 'Swar Films', note: 'Verification email sent to sittusharmasittusharma606@gmail.com', ip: '103.212.131.80', date: '11 Dec 2026, 23:44' }
        ]
    },
    {
        id: 341,
        userId: '328',
        userName: 'Shree Ganesh Music',
        userEmail: 'Sr9996049766@gmail.com',
        userPhone: '9996049766',
        role: 'Label',
        typeCode: 'Type 2',
        typeSub: 'Dist + IPRS',
        status: 'Verified',
        acceptedAt: '09 Dec 2026, 14:26:10',
        acceptedShort: '09 Dec 2026, 14:26',
        createdAt: '09 Dec 2026, 14:20:00',
        agreementDateText: '09 December 2026',
        ipAddress: '103.167.205.13',
        active: 'Yes',
        auditLogs: [
            { action: 'Verified', by: 'Shree Ganesh Music', note: 'Agreement verified via Swar Films email link', ip: '103.167.205.13', date: '09 Dec 2026, 14:26' },
            { action: 'Verification sent', by: 'Swar Films', note: 'Verification email sent to Sr9996049766@gmail.com', ip: '103.212.131.80', date: '09 Dec 2026, 14:20' }
        ]
    },
    {
        id: 340,
        userId: '327',
        userName: 'Naresh vidharthi official',
        userEmail: 'singernareshvidharthi@gmail.com',
        userPhone: '9050287512',
        role: 'Sub-Label',
        typeCode: 'Type 1',
        typeSub: 'Distribution',
        status: 'Verified',
        acceptedAt: '18 Dec 2026, 01:25:00',
        acceptedShort: '18 Dec 2026, 01:25',
        createdAt: '18 Dec 2026, 01:15:00',
        agreementDateText: '18 December 2026',
        ipAddress: '223.188.174.141',
        active: 'Yes',
        auditLogs: [
            { action: 'Verified', by: 'Naresh vidharthi official', note: 'Agreement verified via Swar Films email link', ip: '223.188.174.141', date: '18 Dec 2026, 01:25' }
        ]
    },
    {
        id: 339,
        userId: '326',
        userName: 'Sunil Jangra Official',
        userEmail: 'c1.haryanvi@gmail.com',
        userPhone: '9812045699',
        role: 'Sub-Label',
        typeCode: 'Type 1',
        typeSub: 'Distribution',
        status: 'Verified',
        acceptedAt: '07 Dec 2026, 22:58:12',
        acceptedShort: '07 Dec 2026, 22:58',
        createdAt: '07 Dec 2026, 22:50:00',
        agreementDateText: '07 December 2026',
        ipAddress: '157.49.166.208',
        active: 'Yes',
        auditLogs: [
            { action: 'Verified', by: 'Sunil Jangra Official', note: 'Agreement verified via Swar Films email link', ip: '157.49.166.208', date: '07 Dec 2026, 22:58' }
        ]
    },
    {
        id: 338,
        userId: '325',
        userName: 'Yuraj Pandat',
        userEmail: 'yurajpandat0052@gmail.com',
        userPhone: '8708028142',
        role: 'Sub-Label',
        typeCode: 'Type 1',
        typeSub: 'Distribution',
        status: 'Pending verification',
        acceptedAt: '-',
        acceptedShort: '-',
        createdAt: '19 Dec 2026, 10:15:00',
        agreementDateText: '19 December 2026',
        ipAddress: '-',
        active: 'No',
        auditLogs: [
            { action: 'Verification sent', by: 'Swar Films', note: 'Verification email sent to yurajpandat0052@gmail.com', ip: '103.212.131.80', date: '19 Dec 2026, 10:15' }
        ]
    }
];

function getAgreementsList() {
    const saved = localStorage.getItem('swarFilmsAgreementsV1');
    if (!saved) {
        localStorage.setItem('swarFilmsAgreementsV1', JSON.stringify(DEFAULT_AGREEMENTS_LIST));
        return DEFAULT_AGREEMENTS_LIST;
    }
    return JSON.parse(saved);
}

function saveAgreementsList(list) {
    localStorage.setItem('swarFilmsAgreementsV1', JSON.stringify(list));
}

let agrSearchTerm = '';
let agrFilterRole = 'ALL';
let agrFilterType = 'ALL';
let agrFilterStatus = 'ALL';
let activeViewingAgreementId = null;
let showSendAgreementModal = false;

function renderAgreementsPage(currentRole) {
    const allAgreements = getAgreementsList();

    // If Eye "View" button was clicked, open Full Agreement Details View (Screenshot 2)
    if (activeViewingAgreementId) {
        const record = allAgreements.find(a => a.id === activeViewingAgreementId);
        if (record) {
            renderSingleAgreementDetailView(record, currentRole);
            return;
        }
        activeViewingAgreementId = null;
    }

    // Restore Main Header
    document.getElementById('pageIcon').className = 'fa-solid fa-file-signature text-gray-700 text-xl';
    document.getElementById('pageTitle').innerText = 'Agreement Management';
    document.getElementById('pageSubtitle').innerText = 'View and manage all user agreements';

    const verifiedCount = allAgreements.filter(a => a.status === 'Verified').length;
    const pendingCount = allAgreements.filter(a => a.status === 'Pending verification').length;
    const resetCount = allAgreements.filter(a => a.status === 'Reset').length;
    const totalCount = allAgreements.length;

    const filteredAgreements = allAgreements.filter(a => {
        const q = agrSearchTerm.toLowerCase();
        const matchSearch = !q || a.userName.toLowerCase().includes(q) || a.userEmail.toLowerCase().includes(q) || String(a.id).includes(q);
        const matchRole = agrFilterRole === 'ALL' || a.role === agrFilterRole;
        const matchType = agrFilterType === 'ALL' || a.typeCode === agrFilterType;
        const matchStatus = agrFilterStatus === 'ALL' || a.status === agrFilterStatus;
        return matchSearch && matchRole && matchType && matchStatus;
    });

    // Pull created accounts from Hierarchy module so Second Party auto-fills automatically
    const hierarchyAccounts = JSON.parse(localStorage.getItem('swarFilmsUsersV2') || '[]');

    const html = `
        <!-- 1. TOP FILTER BAR (Exact Screenshot 1 Design) -->
        <div class="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 items-end">
                <div>
                    <label class="block text-xs font-semibold text-gray-600 mb-1.5">Search</label>
                    <input type="text" id="agrSearchInput" value="${agrSearchTerm}" placeholder="Name or Email"
                        class="w-full px-3.5 py-2 border border-gray-300 rounded-lg text-xs focus:outline-none focus:border-amber-500">
                </div>

                <div>
                    <label class="block text-xs font-semibold text-gray-600 mb-1.5">Role</label>
                    <select id="agrRoleSelect" class="w-full px-3.5 py-2 border border-gray-300 rounded-lg text-xs bg-white focus:outline-none focus:border-amber-500">
                        <option value="ALL" ${agrFilterRole === 'ALL' ? 'selected' : ''}>All Roles</option>
                        <option value="Admin" ${agrFilterRole === 'Admin' ? 'selected' : ''}>Admin</option>
                        <option value="Label" ${agrFilterRole === 'Label' ? 'selected' : ''}>Label</option>
                        <option value="Sub-Label" ${agrFilterRole === 'Sub-Label' ? 'selected' : ''}>Sub-Label</option>
                    </select>
                </div>

                <div>
                    <label class="block text-xs font-semibold text-gray-600 mb-1.5">Agreement Type</label>
                    <select id="agrTypeSelect" class="w-full px-3.5 py-2 border border-gray-300 rounded-lg text-xs bg-white focus:outline-none focus:border-amber-500">
                        <option value="ALL" ${agrFilterType === 'ALL' ? 'selected' : ''}>All Types</option>
                        <option value="Type 1" ${agrFilterType === 'Type 1' ? 'selected' : ''}>Type 1 (Distribution)</option>
                        <option value="Type 2" ${agrFilterType === 'Type 2' ? 'selected' : ''}>Type 2 (Dist + IPRS)</option>
                    </select>
                </div>

                <div>
                    <label class="block text-xs font-semibold text-gray-600 mb-1.5">Status</label>
                    <select id="agrStatusSelect" class="w-full px-3.5 py-2 border-2 border-blue-400 rounded-lg text-xs bg-white focus:outline-none">
                        <option value="ALL" ${agrFilterStatus === 'ALL' ? 'selected' : ''}>All Status</option>
                        <option value="Verified" ${agrFilterStatus === 'Verified' ? 'selected' : ''}>Verified</option>
                        <option value="Pending verification" ${agrFilterStatus === 'Pending verification' ? 'selected' : ''}>Pending verification</option>
                        <option value="Reset" ${agrFilterStatus === 'Reset' ? 'selected' : ''}>Reset</option>
                    </select>
                </div>

                <div class="flex items-center gap-2">
                    <button onclick="applyAgreementFilters()"
                        class="flex-1 py-2 px-3 rounded-lg bg-[#dfa338] hover:bg-[#c98f28] text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition">
                        <i class="fa-solid fa-magnifying-glass"></i>
                        <span>Filter</span>
                    </button>
                    <button onclick="clearAgreementFilters()"
                        class="py-2 px-3 rounded-lg bg-[#6c757d] hover:bg-[#5c636a] text-white text-xs font-semibold flex items-center justify-center gap-1 transition">
                        <i class="fa-solid fa-xmark"></i>
                        <span>Clear</span>
                    </button>
                </div>
            </div>
        </div>

        <!-- 2. 4 FULL-COLORED KPI BANNER CARDS (Exact Screenshot 1 Design) -->
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <!-- Active Verified (Green) -->
            <div onclick="quickFilterAgreementStatus('Verified')" class="cursor-pointer bg-[#19b87e] hover:opacity-95 text-white rounded-xl p-6 text-center shadow-sm transition">
                <div class="text-3xl font-bold">${verifiedCount}</div>
                <div class="text-xs font-medium text-white/90 mt-1">Active Verified</div>
            </div>

            <!-- Pending Verification (Amber/Yellow) -->
            <div onclick="quickFilterAgreementStatus('Pending verification')" class="cursor-pointer bg-[#ebbc40] hover:opacity-95 text-white rounded-xl p-6 text-center shadow-sm transition">
                <div class="text-3xl font-bold">${pendingCount}</div>
                <div class="text-xs font-medium text-white/90 mt-1">Pending Verification</div>
            </div>

            <!-- Reset (Slate Grey) -->
            <div onclick="quickFilterAgreementStatus('Reset')" class="cursor-pointer bg-[#6c757d] hover:opacity-95 text-white rounded-xl p-6 text-center shadow-sm transition">
                <div class="text-3xl font-bold">${resetCount}</div>
                <div class="text-xs font-medium text-white/90 mt-1">Reset</div>
            </div>

            <!-- Total Records (Cyan/Teal) -->
            <div onclick="quickFilterAgreementStatus('ALL')" class="cursor-pointer bg-[#2ea8bd] hover:opacity-95 text-white rounded-xl p-6 text-center shadow-sm transition">
                <div class="text-3xl font-bold">${totalCount}</div>
                <div class="text-xs font-medium text-white/90 mt-1">Total Records</div>
            </div>
        </div>

        <!-- 3. AGREEMENTS TABLE CARD (Exact Screenshot 1 Design) -->
        <div class="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            <div class="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
                <h2 class="text-base font-bold text-gray-800">Agreements (${filteredAgreements.length} records)</h2>
            </div>

            <div class="overflow-x-auto">
                <table class="w-full text-left border-collapse">
                    <thead>
                        <tr class="bg-[#f8f9fa] text-gray-700 text-[12px] font-bold border-b border-gray-200">
                            <th class="py-3 px-4">ID</th>
                            <th class="py-3 px-4">User / Label</th>
                            <th class="py-3 px-4">Role</th>
                            <th class="py-3 px-4">Agreement Type</th>
                            <th class="py-3 px-4">Status</th>
                            <th class="py-3 px-4">Accepted At</th>
                            <th class="py-3 px-4">IP Address</th>
                            <th class="py-3 px-4">Active</th>
                            <th class="py-3 px-4">Actions</th>
                        </tr>
                    </thead>
                    <tbody class="divide-y divide-gray-100 text-[12px]">
                        ${filteredAgreements.length === 0 ? `
                            <tr>
                                <td colspan="9" class="py-8 text-center text-gray-400">Koi agreement record nahi mila.</td>
                            </tr>
                        ` : filteredAgreements.map(agr => `
                            <tr class="hover:bg-gray-50/70 transition">
                                <td class="py-3.5 px-4 font-medium text-gray-700">${agr.id}</td>

                                <td class="py-3.5 px-4">
                                    <div class="font-bold text-gray-800">${agr.userName}</div>
                                    <div class="text-[11px] text-gray-500">${agr.userEmail}</div>
                                </td>

                                <td class="py-3.5 px-4">
                                    <span class="px-2.5 py-0.5 rounded text-[10px] font-bold bg-[#e5a93c] text-white">
                                        ${agr.role}
                                    </span>
                                </td>

                                <td class="py-3.5 px-4">
                                    <div class="font-semibold text-gray-800">${agr.typeCode}</div>
                                    <div class="text-[11px] text-gray-400">${agr.typeSub}</div>
                                </td>

                                <td class="py-3.5 px-4">
                                    ${getAgreementStatusPill(agr.status)}
                                </td>

                                <td class="py-3.5 px-4 text-gray-600">${agr.acceptedShort}</td>

                                <td class="py-3.5 px-4 text-gray-600 font-mono text-[11px]">${agr.ipAddress}</td>

                                <td class="py-3.5 px-4">
                                    ${agr.active === 'Yes'
                                        ? '<span class="px-2 py-0.5 rounded text-[10px] font-bold bg-[#19b87e] text-white">Yes</span>'
                                        : '<span class="px-2 py-0.5 rounded text-[10px] font-bold bg-[#6c757d] text-white">No</span>'}
                                </td>

                                <!-- 3 Action Icons (Eye View, PDF, Reset) -->
                                <td class="py-3.5 px-4">
                                    <div class="inline-flex items-center gap-1">
                                        <!-- View Eye Button -->
                                        <button onclick="openAgreementDetailView(${agr.id})" title="View Agreement Details"
                                            class="w-7 h-7 rounded border border-blue-400 text-blue-600 hover:bg-blue-50 flex items-center justify-center text-xs transition">
                                            <i class="fa-regular fa-eye"></i>
                                        </button>

                                        <!-- PDF Button -->
                                        <button onclick="generateAgreementPDFDocument(${agr.id})" title="Download / Print PDF Agreement"
                                            class="w-7 h-7 rounded border border-emerald-500 text-emerald-600 hover:bg-emerald-50 flex items-center justify-center text-xs transition">
                                            <i class="fa-regular fa-file-pdf"></i>
                                        </button>

                                        <!-- Reset Button (Shown for Verified rows) -->
                                        ${agr.status === 'Verified' ? `
                                            <button onclick="resetAgreementRecord(${agr.id})" title="Reset Agreement"
                                                class="w-7 h-7 rounded border border-red-400 text-red-500 hover:bg-red-50 flex items-center justify-center text-xs transition">
                                                <i class="fa-solid fa-rotate-left"></i>
                                            </button>
                                        ` : ''}
                                    </div>
                                </td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
        </div>

        <!-- SEND NEW AGREEMENT MODAL (Auto-fills Second Party Name & Email from Created Labels/Accounts) -->
        ${showSendAgreementModal ? `
            <div onclick="closeSendAgreementModal()" class="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
                <div onclick="event.stopPropagation()" class="bg-white rounded-xl shadow-2xl max-w-lg w-full overflow-hidden border border-gray-200">
                    <div class="bg-[#dfa338] px-6 py-4 flex items-center justify-between text-white">
                        <div class="font-bold text-base flex items-center gap-2">
                            <i class="fa-solid fa-paper-plane"></i>
                            <span>Send Swar Films Agreement Link</span>
                        </div>
                        <button onclick="closeSendAgreementModal()" class="text-white/85 hover:text-white text-lg">
                            <i class="fa-solid fa-xmark"></i>
                        </button>
                    </div>

                    <form onsubmit="submitSendAgreementLink(event)" class="p-6 space-y-4 text-xs">
                        <!-- Quick Auto-Fill from Created Label / Sub-Label -->
                        <div>
                            <label class="block font-bold text-gray-700 mb-1">Select Created Label / Account (Auto-Fill Second Party)</label>
                            <select id="agrAutoSelectUser" onchange="autoFillSecondPartyFromAccount(this.value)"
                                class="w-full px-3 py-2 border border-gray-300 rounded-lg bg-gray-50 font-medium text-gray-800">
                                <option value="">-- Select from Hierarchy or Enter Manually Below --</option>
                                ${hierarchyAccounts.map(u => `
                                    <option value="${u.id}">${u.name} (${u.role.toUpperCase()}) — ${u.email}</option>
                                `).join('')}
                            </select>
                        </div>

                        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <div>
                                <label class="block font-bold text-gray-700 mb-1">Second Party Name (Label / Artist) *</label>
                                <input type="text" id="agrNew_name" placeholder="Label / Artist Name" required
                                    class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-amber-500">
                            </div>
                            <div>
                                <label class="block font-bold text-gray-700 mb-1">Registered Email (Link Yahan Jayega) *</label>
                                <input type="email" id="agrNew_email" placeholder="label@gmail.com" required
                                    class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-amber-500">
                            </div>
                        </div>

                        <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
                            <div>
                                <label class="block font-bold text-gray-700 mb-1">Phone Number *</label>
                                <input type="text" id="agrNew_phone" placeholder="98120XXXXX" required
                                    class="w-full px-3 py-2 border border-gray-300 rounded-lg">
                            </div>
                            <div>
                                <label class="block font-bold text-gray-700 mb-1">Role Tier</label>
                                <select id="agrNew_role" class="w-full px-3 py-2 border border-gray-300 rounded-lg bg-white">
                                    <option value="Label">Label</option>
                                    <option value="Sub-Label">Sub-Label</option>
                                    <option value="Admin">Admin</option>
                                </select>
                            </div>
                            <div>
                                <label class="block font-bold text-gray-700 mb-1">Agreement Type</label>
                                <select id="agrNew_type" class="w-full px-3 py-2 border border-gray-300 rounded-lg bg-white">
                                    <option value="Type 1">Type 1 (Distribution)</option>
                                    <option value="Type 2">Type 2 (Dist + IPRS)</option>
                                </select>
                            </div>
                        </div>

                        <div class="bg-[#cff4fc] text-[#055160] px-4 py-3 rounded-lg text-[11px] leading-relaxed">
                            <strong>Sender Identity:</strong> Swar Films (<code>swarfilmsofficial@gmail.com</code>)<br>
                            Approval/Verification link seedha upar di gayi email par bheja jayega aur Second Party mein yahi naam aur email automatic fill hoga.
                        </div>

                        <div class="pt-2 flex justify-end gap-2">
                            <button type="button" onclick="closeSendAgreementModal()" class="px-4 py-2 rounded-lg bg-gray-100 text-gray-700 font-semibold">Cancel</button>
                            <button type="submit" class="px-4 py-2 rounded-lg bg-[#dfa338] hover:bg-[#c98f28] text-white font-semibold flex items-center gap-1.5">
                                <i class="fa-solid fa-paper-plane"></i>
                                <span>Generate & Send Email Link</span>
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        ` : ''}
    `;

    document.getElementById('mainContent').innerHTML = html;
}

// SCREENSHOT 2: FULL AGREEMENT DETAILS + 11 CLAUSES + AUDIT LOGS + EMAIL LINK APPROVE
function renderSingleAgreementDetailView(agr, currentRole) {
    // Update Top Header Area to match Screenshot 2
    document.getElementById('pageIcon').className = 'hidden';
    document.getElementById('pageTitle').innerHTML = `
        <div class="mb-2">
            <button onclick="backToAgreementsList()" class="px-3 py-1 rounded border border-gray-300 bg-white hover:bg-gray-50 text-xs font-medium text-gray-700 inline-flex items-center gap-1.5">
                <i class="fa-solid fa-arrow-left"></i>
                <span>Back to List</span>
            </button>
        </div>
        <div class="flex items-center gap-2 text-2xl font-semibold text-gray-800">
            <i class="fa-solid fa-file-signature text-gray-700 text-xl"></i>
            <span>Agreement Details</span>
        </div>
    `;
    document.getElementById('pageSubtitle').innerText = `Agreement ID: ${agr.id}`;

    const headerRightSlot = document.getElementById('headerRightSlot');
    headerRightSlot.innerHTML = '';

    const verificationLink = `https://swarfilms.com/verify-agreement?id=${agr.id}&email=${encodeURIComponent(agr.userEmail)}`;

    const html = `
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
            <!-- LEFT COLUMN: USER INFORMATION + AGREEMENT STATUS + PDF / RESET BUTTONS -->
            <div class="space-y-5">
                <!-- Card 1: User Information -->
                <div class="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                    <div class="px-5 py-3.5 border-b border-gray-200 flex items-center gap-2">
                        <i class="fa-solid fa-user text-gray-700 text-sm"></i>
                        <h3 class="text-sm font-bold text-gray-800">User Information</h3>
                    </div>
                    <div class="p-5 space-y-3 text-xs">
                        <div class="flex justify-between">
                            <span class="text-gray-500">Name</span>
                            <span class="font-bold text-gray-800">${agr.userName}</span>
                        </div>
                        <div class="flex justify-between">
                            <span class="text-gray-500">Email</span>
                            <span class="text-gray-700">${agr.userEmail}</span>
                        </div>
                        <div class="flex justify-between">
                            <span class="text-gray-500">Phone</span>
                            <span class="text-gray-700">${agr.userPhone}</span>
                        </div>
                        <div class="flex justify-between items-center">
                            <span class="text-gray-500">Role</span>
                            <span class="px-2.5 py-0.5 rounded text-[10px] font-bold bg-[#e5a93c] text-white">${agr.role}</span>
                        </div>
                        <div class="flex justify-between">
                            <span class="text-gray-500">User ID</span>
                            <span class="text-gray-700 font-medium">${agr.userId}</span>
                        </div>
                    </div>
                </div>

                <!-- Card 2: Agreement Status -->
                <div class="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                    <div class="px-5 py-3.5 border-b border-gray-200 flex items-center gap-2">
                        <i class="fa-solid fa-circle-info text-gray-700 text-sm"></i>
                        <h3 class="text-sm font-bold text-gray-800">Agreement Status</h3>
                    </div>
                    <div class="p-5 space-y-3 text-xs">
                        <!-- Center Status Badges -->
                        <div class="flex items-center justify-center gap-2 pb-2">
                            ${agr.status === 'Verified'
                                ? '<span class="px-3.5 py-1.5 rounded-md text-xs font-bold bg-[#19b87e] text-white">Verified</span>'
                                : '<span class="px-3.5 py-1.5 rounded-md text-xs font-bold bg-[#ebbc40] text-white">Pending verification</span>'}
                            ${agr.active === 'Yes'
                                ? '<span class="px-3.5 py-1.5 rounded-md text-xs font-bold bg-[#19b87e] text-white">Active</span>'
                                : '<span class="px-3.5 py-1.5 rounded-md text-xs font-bold bg-[#6c757d] text-white">Inactive</span>'}
                        </div>

                        <div class="flex justify-between py-1 border-t border-gray-100">
                            <span class="text-gray-500">Agreement Type</span>
                            <span class="font-bold text-gray-800">${agr.typeCode}</span>
                        </div>
                        <div class="flex justify-between py-1 border-t border-gray-100">
                            <span class="text-gray-500">Title</span>
                            <span class="text-gray-700 font-medium text-right">Digital Music Distribution &amp; Rights Agreement</span>
                        </div>
                        <div class="flex justify-between py-1 border-t border-gray-100">
                            <span class="text-gray-500">Version</span>
                            <span class="text-gray-700">1.0</span>
                        </div>
                        <div class="flex justify-between py-1 border-t border-gray-100">
                            <span class="text-gray-500">Verification</span>
                            <span class="text-gray-700">Email link</span>
                        </div>
                        <div class="flex justify-between py-1 border-t border-gray-100">
                            <span class="text-gray-500">Accepted At</span>
                            <span class="text-gray-700">${agr.acceptedAt}</span>
                        </div>
                        <div class="flex justify-between py-1 border-t border-gray-100">
                            <span class="text-gray-500">Accepted IP</span>
                            <span class="text-gray-700 font-mono">${agr.ipAddress}</span>
                        </div>
                        <div class="flex justify-between py-1 border-t border-gray-100">
                            <span class="text-gray-500">Created At</span>
                            <span class="text-gray-700">${agr.createdAt}</span>
                        </div>

                        <!-- Verification Email Link Box -->
                        <div class="bg-amber-50 border border-amber-200 rounded-lg p-3 space-y-2 mt-2">
                            <div class="text-[11px] font-bold text-amber-900">Swar Films Verification Email Link:</div>
                            <input type="text" readonly value="${verificationLink}"
                                class="w-full px-2 py-1 text-[10px] font-mono bg-white border border-amber-300 rounded text-gray-700">
                            <div class="flex gap-1.5">
                                <button onclick="sendAgreementViaEmailClient(${agr.id})"
                                    class="flex-1 py-1.5 px-2 rounded bg-amber-600 hover:bg-amber-700 text-white text-[11px] font-semibold transition">
                                    <i class="fa-solid fa-envelope mr-1"></i> Email to ${agr.userName.split(' ')[0]}
                                </button>
                                ${agr.status !== 'Verified' ? `
                                    <button onclick="simulateUserEmailApproval(${agr.id})"
                                        class="py-1.5 px-2.5 rounded bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] font-semibold transition">
                                        <i class="fa-solid fa-check mr-1"></i> Approve Link
                                    </button>
                                ` : ''}
                            </div>
                        </div>

                        <!-- Download PDF & Reset Agreement Buttons (Exact Screenshot 2 Design) -->
                        <div class="pt-3 space-y-2">
                            <button onclick="generateAgreementPDFDocument(${agr.id})"
                                class="w-full py-2.5 px-4 rounded-lg bg-[#1e62d0] hover:bg-[#1852b0] text-white text-xs font-semibold flex items-center justify-center gap-2 shadow-xs transition">
                                <i class="fa-solid fa-file-pdf"></i>
                                <span>Download PDF</span>
                            </button>

                            <button onclick="resetAgreementRecord(${agr.id})"
                                class="w-full py-2.5 px-4 rounded-lg bg-[#dc3545] hover:bg-[#bb2d3b] text-white text-xs font-semibold flex items-center justify-center gap-2 shadow-xs transition">
                                <i class="fa-solid fa-rotate-left"></i>
                                <span>Reset Agreement</span>
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            <!-- RIGHT 2 COLUMNS: SIGNED AGREEMENT CONTENT (ALL 11 CLAUSES) + AUDIT LOGS -->
            <div class="lg:col-span-2 space-y-6">
                <!-- Signed Agreement Document Box -->
                <div class="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                    <div class="px-6 py-4 border-b border-gray-200 flex items-center gap-2">
                        <i class="fa-solid fa-file-contract text-gray-700"></i>
                        <h3 class="text-sm font-bold text-gray-800">Signed Agreement Content</h3>
                    </div>

                    <div class="p-8 max-h-[540px] overflow-y-auto space-y-5 text-xs text-gray-700 leading-relaxed">
                        <div class="text-center border-b border-gray-100 pb-5">
                            <h2 class="text-2xl font-bold text-gray-900">Digital Music Distribution &amp; Rights Agreement</h2>
                            <p class="text-gray-500 mt-1">(Electronic Agreement &ndash; India)</p>
                        </div>

                        <div>
                            <h4 class="text-base font-bold text-gray-900 mb-2">1. Parties (Paksh)</h4>
                            <p>This Digital Music Distribution &amp; Rights Agreement ("Agreement") is entered into on this day <strong>${agr.agreementDateText}</strong> between:</p>
                            <p class="mt-2 font-bold text-gray-900">The Distributor (First Party):</p>
                            <p class="mt-1"><strong>Swar Films</strong>, operating as an independent distributor and administrator, having email address <strong>swarfilmsofficial@gmail.com</strong> and contact number <strong>9812200238</strong> (hereinafter referred to as the "Distributor").</p>
                            <p class="mt-3 font-bold text-gray-900">AND</p>
                            <p class="mt-2 font-bold text-gray-900">The Artist / Label (Second Party):</p>
                            <p class="mt-1"><strong>${agr.userName}</strong>, an individual or authorized representative of a legal entity, having registered email address <strong>${agr.userEmail}</strong> and contact number <strong>${agr.userPhone}</strong> (hereinafter referred to as the "Artist").</p>
                            <p class="mt-2">(The Distributor and the Artist are hereinafter collectively referred to as the "Parties".)</p>
                        </div>

                        <div>
                            <h4 class="text-base font-bold text-gray-900 mb-2">2. Appointment</h4>
                            <p>The Artist hereby appoints the Distributor as a non-exclusive digital distributor to upload, distribute, monetize, and administer the Artist's audio, video, and related content ("Works") on Digital Service Providers ("DSPs") including but not limited to YouTube, Spotify, Apple Music, Amazon Music, JioSaavn, Facebook &amp; Instagram, and other DSPs operating within India and globally.</p>
                        </div>

                        <div>
                            <h4 class="text-base font-bold text-gray-900 mb-2">3. Grant of Rights</h4>
                            <p>The Artist grants the Distributor the limited right to:</p>
                            <ul class="list-disc pl-5 mt-1 space-y-1">
                                <li>Upload and distribute Works to DSPs.</li>
                                <li>Monetize content and collect royalties on behalf of the Artist.</li>
                                <li>Manage Content ID claims (if applicable).</li>
                                <li>Generate ISRC/UPC codes.</li>
                                <li>Use artwork and promotional materials for distribution purposes.</li>
                            </ul>
                            <p class="mt-1.5 font-semibold">Note: All underlying copyrights and master ownership remain solely with the Artist.</p>
                        </div>

                        <div>
                            <h4 class="text-base font-bold text-gray-900 mb-2">4. Royalty Structure (Dynamic Dashboard Model)</h4>
                            <p>The royalty share percentage is not fixed in this text. The legally binding royalty split (e.g., 80% Artist / 20% Distributor) shall be the percentage currently configured and displayed within the Artist's Dashboard account at the time of this agreement or content submission.</p>
                            <p class="mt-1">All DSP deductions, taxes (TDS), banking charges, and third-party fees may be deducted prior to the final payout.</p>
                        </div>

                        <div>
                            <h4 class="text-base font-bold text-gray-900 mb-2">5. Payout &amp; Settlement</h4>
                            <ul class="list-disc pl-5 space-y-1">
                                <li><strong>Minimum Threshold:</strong> As displayed on the Dashboard (e.g., ₹500 or ₹1000).</li>
                                <li><strong>Payout Cycle:</strong> Payments shall be processed after the Distributor receives revenue/reports from DSPs (typically monthly or quarterly). The Distributor is not liable for delays caused by DSPs.</li>
                            </ul>
                        </div>

                        <div>
                            <h4 class="text-base font-bold text-gray-900 mb-2">6. Artist Representations &amp; Warranties</h4>
                            <ul class="list-disc pl-5 space-y-1">
                                <li>They are the original owner or license holder of the Works.</li>
                                <li>The content does not infringe on any third-party copyrights.</li>
                                <li>The Artist has full authority to enter into this Agreement with the Distributor (Admin).</li>
                                <li>The Artist agrees to indemnify (protect) the Distributor from any legal claims arising from copyright violations.</li>
                            </ul>
                        </div>

                        <div>
                            <h4 class="text-base font-bold text-gray-900 mb-2">7. DSP Policy Violation &amp; Penalties (Fraud/Fake Streams)</h4>
                            <ul class="list-disc pl-5 space-y-1">
                                <li>The Artist shall be solely responsible for all penalties.</li>
                                <li>The Distributor reserves the right to withhold payouts and recover any fines imposed by DSPs from the Artist's account.</li>
                                <li>The Artist's account may be suspended or terminated immediately.</li>
                            </ul>
                        </div>

                        <div>
                            <h4 class="text-base font-bold text-gray-900 mb-2">8. Term &amp; Termination</h4>
                            <ul class="list-disc pl-5 space-y-1">
                                <li><strong>Term:</strong> This Agreement is valid indefinitely from the date of acceptance.</li>
                                <li><strong>Termination:</strong> Either party may terminate this agreement by giving written notice (via Email or Dashboard Ticket).</li>
                                <li><strong>Takedown:</strong> Upon termination, content will be removed from DSPs within a reasonable timeframe (approx. 30-60 days), and final dues will be settled.</li>
                            </ul>
                        </div>

                        <div>
                            <h4 class="text-base font-bold text-gray-900 mb-2">9. Limitation of Liability</h4>
                            <ul class="list-disc pl-5 space-y-1">
                                <li>Changes in DSP algorithms or policies.</li>
                                <li>Demonetization by platforms like YouTube/Spotify due to policy violations.</li>
                                <li>Third-party copyright strikes.</li>
                                <li>Liability is strictly limited to the unpaid royalties due to the Artist.</li>
                            </ul>
                        </div>

                        <div>
                            <h4 class="text-base font-bold text-gray-900 mb-2">10. Governing Law &amp; Jurisdiction</h4>
                            <p>This Agreement shall be governed by the laws of India. Any disputes arising out of this agreement shall be subject to the exclusive jurisdiction of the courts in India.</p>
                        </div>

                        <div>
                            <h4 class="text-base font-bold text-gray-900 mb-2">11. Electronic Execution</h4>
                            <p>By clicking "I Accept" and completing the Email verification, the Artist legally signs this document under the Information Technology Act, 2000.</p>
                        </div>
                    </div>
                </div>

                <!-- Audit Logs Table Card (Exact Screenshot 2 Bottom Right) -->
                <div class="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                    <div class="px-6 py-4 border-b border-gray-200 flex items-center gap-2">
                        <i class="fa-solid fa-clipboard-list text-gray-700"></i>
                        <h3 class="text-sm font-bold text-gray-800">Audit Logs</h3>
                    </div>

                    <div class="overflow-x-auto">
                        <table class="w-full text-left border-collapse text-xs">
                            <thead>
                                <tr class="bg-[#f8f9fa] text-gray-700 font-bold border-b border-gray-200">
                                    <th class="py-3 px-5">Action</th>
                                    <th class="py-3 px-5">By</th>
                                    <th class="py-3 px-5">Note</th>
                                    <th class="py-3 px-5">IP</th>
                                    <th class="py-3 px-5">Date</th>
                                </tr>
                            </thead>
                            <tbody class="divide-y divide-gray-100">
                                ${agr.auditLogs.map(log => `
                                    <tr>
                                        <td class="py-3 px-5">
                                            ${log.action === 'Verified'
                                                ? '<span class="px-2.5 py-0.5 rounded text-[10px] font-bold bg-[#19b87e] text-white">Verified</span>'
                                                : log.action === 'Reset'
                                                    ? '<span class="px-2.5 py-0.5 rounded text-[10px] font-bold bg-[#dc3545] text-white">Reset</span>'
                                                    : '<span class="px-2.5 py-0.5 rounded text-[10px] font-bold bg-[#0dcaf0] text-white">Verification sent</span>'}
                                        </td>
                                        <td class="py-3 px-5 font-medium text-gray-800">${log.by}</td>
                                        <td class="py-3 px-5 text-gray-600">${log.note}</td>
                                        <td class="py-3 px-5 font-mono text-gray-600">${log.ip}</td>
                                        <td class="py-3 px-5 text-gray-600">${log.date}</td>
                                    </tr>
                                `).join('')}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    `;

    document.getElementById('mainContent').innerHTML = html;
}

function getAgreementStatusPill(status) {
    if (status === 'Verified') {
        return '<span class="px-2.5 py-0.5 rounded text-[10px] font-bold bg-[#19b87e] text-white">Verified</span>';
    }
    if (status === 'Reset') {
        return '<span class="px-2.5 py-0.5 rounded text-[10px] font-bold bg-[#6c757d] text-white">Reset</span>';
    }
    return '<span class="px-2.5 py-0.5 rounded text-[10px] font-bold bg-[#ebbc40] text-white">Pending verification</span>';
}

function applyAgreementFilters() {
    agrSearchTerm = document.getElementById('agrSearchInput').value;
    agrFilterRole = document.getElementById('agrRoleSelect').value;
    agrFilterType = document.getElementById('agrTypeSelect').value;
    agrFilterStatus = document.getElementById('agrStatusSelect').value;
    renderAgreementsPage(currentUser.role);
}

function clearAgreementFilters() {
    agrSearchTerm = '';
    agrFilterRole = 'ALL';
    agrFilterType = 'ALL';
    agrFilterStatus = 'ALL';
    renderAgreementsPage(currentUser.role);
}

function quickFilterAgreementStatus(status) {
    agrFilterStatus = status;
    renderAgreementsPage(currentUser.role);
}

function openAgreementDetailView(agrId) {
    activeViewingAgreementId = agrId;
    renderAgreementsPage(currentUser.role);
}

function backToAgreementsList() {
    activeViewingAgreementId = null;
    const headerRightSlot = document.getElementById('headerRightSlot');
    headerRightSlot.innerHTML = `
        <button onclick="openSendAgreementModal()" class="bg-[#dfa338] hover:bg-[#c98f28] text-white px-4 py-2 rounded-md text-xs font-semibold flex items-center gap-1.5 shadow-xs transition">
            <i class="fa-solid fa-paper-plane"></i>
            <span>Send Agreement</span>
        </button>
    `;
    renderAgreementsPage(currentUser.role);
}

function openSendAgreementModal() {
    showSendAgreementModal = true;
    renderAgreementsPage(currentUser.role);
}

function closeSendAgreementModal() {
    showSendAgreementModal = false;
    renderAgreementsPage(currentUser.role);
}

function autoFillSecondPartyFromAccount(userId) {
    if (!userId) return;
    const users = JSON.parse(localStorage.getItem('swarFilmsUsersV2') || '[]');
    const found = users.find(u => u.id === userId);
    if (!found) return;

    document.getElementById('agrNew_name').value = found.name;
    document.getElementById('agrNew_email').value = found.email;
    document.getElementById('agrNew_phone').value = found.phone || '9812045611';
    document.getElementById('agrNew_role').value = found.role === 'admin' ? 'Admin' : found.role === 'label' ? 'Label' : 'Sub-Label';
}

function submitSendAgreementLink(e) {
    e.preventDefault();
    const list = getAgreementsList();
    const name = document.getElementById('agrNew_name').value.trim();
    const email = document.getElementById('agrNew_email').value.trim();
    const phone = document.getElementById('agrNew_phone').value.trim();
    const role = document.getElementById('agrNew_role').value;
    const typeCode = document.getElementById('agrNew_type').value;

    const now = new Date();
    const createdFull = now.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }) + ', ' + now.toTimeString().slice(0, 8);
    const createdShort = now.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }) + ', ' + now.toTimeString().slice(0, 5);
    const longDate = now.toLocaleDateString('en-GB', { day: '2-digit', month: 'long', year: 'numeric' });
    const newId = list.length > 0 ? Math.max(...list.map(a => a.id)) + 1 : 343;

    const newRecord = {
        id: newId,
        userId: String(300 + list.length + 1),
        userName: name,
        userEmail: email,
        userPhone: phone,
        role: role,
        typeCode: typeCode,
        typeSub: typeCode === 'Type 2' ? 'Dist + IPRS' : 'Distribution',
        status: 'Pending verification',
        acceptedAt: '-',
        acceptedShort: '-',
        createdAt: createdFull,
        agreementDateText: longDate,
        ipAddress: '-',
        active: 'No',
        auditLogs: [
            {
                action: 'Verification sent',
                by: 'Swar Films',
                note: `Verification email link sent from Swar Films to ${email}`,
                ip: '103.212.131.80',
                date: createdShort
            }
        ]
    };

    list.unshift(newRecord);
    saveAgreementsList(list);
    showSendAgreementModal = false;
    renderAgreementsPage(currentUser.role);

    // Open Email client with Swar Films verification link to exact user email
    sendAgreementViaEmailClient(newId);
}

function sendAgreementViaEmailClient(agrId) {
    const agr = getAgreementsList().find(a => a.id === agrId);
    if (!agr) return;

    const verifyUrl = `https://swarfilms.com/verify-agreement?id=${agr.id}&email=${encodeURIComponent(agr.userEmail)}`;
    const subject = encodeURIComponent(`Swar Films — Digital Music Distribution Agreement Verification (ID #${agr.id})`);
    const body = encodeURIComponent(
        `Hello ${agr.userName},\n\n` +
        `Swar Films (swarfilmsofficial@gmail.com) has generated your Digital Music Distribution & Rights Agreement (${agr.typeCode}).\n\n` +
        `Second Party Details:\n` +
        `Name: ${agr.userName}\n` +
        `Email: ${agr.userEmail}\n\n` +
        `Please click the verification link below to review and approve your agreement:\n` +
        `${verifyUrl}\n\n` +
        `Regards,\nSwar Films Music Distribution Team`
    );

    window.open(`mailto:${agr.userEmail}?subject=${subject}&body=${body}`, '_blank');
}

function simulateUserEmailApproval(agrId) {
    const list = getAgreementsList();
    const agr = list.find(a => a.id === agrId);
    if (!agr) return;

    const now = new Date();
    const fullTime = now.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }) + ', ' + now.toTimeString().slice(0, 8);
    const shortTime = now.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }) + ', ' + now.toTimeString().slice(0, 5);

    agr.status = 'Verified';
    agr.active = 'Yes';
    agr.acceptedAt = fullTime;
    agr.acceptedShort = shortTime;
    agr.ipAddress = '157.49.133.215';
    agr.auditLogs.unshift({
        action: 'Verified',
        by: agr.userName,
        note: `Agreement approved via Swar Films email link (${agr.userEmail})`,
        ip: '157.49.133.215',
        date: shortTime
    });

    saveAgreementsList(list);
    renderAgreementsPage(currentUser.role);
    alert(`Agreement #${agr.id} Verified & Approved for ${agr.userName} (${agr.userEmail})!`);
}

function resetAgreementRecord(agrId) {
    if (!confirm('Kya aap is Agreement ko Reset karna chahte hain?')) return;
    const list = getAgreementsList();
    const agr = list.find(a => a.id === agrId);
    if (!agr) return;

    const now = new Date();
    const shortTime = now.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }) + ', ' + now.toTimeString().slice(0, 5);

    agr.status = 'Reset';
    agr.active = 'No';
    agr.acceptedAt = '-';
    agr.acceptedShort = '-';
    agr.ipAddress = '-';
    agr.auditLogs.unshift({
        action: 'Reset',
        by: 'Swar Films (Super Admin)',
        note: 'Agreement reset by Swar Films Admin',
        ip: '103.212.131.80',
        date: shortTime
    });

    saveAgreementsList(list);
    renderAgreementsPage(currentUser.role);
}

// EXACT PDF FORMAT GENERATOR (Matching Uploaded PDF Document)
function generateAgreementPDFDocument(agrId) {
    const agr = getAgreementsList().find(a => a.id === agrId);
    if (!agr) return;

    const printWin = window.open('', '_blank');
    printWin.document.write(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>Swar Films - Digital Music Distribution & Rights Agreement (#${agr.id})</title>
            <style>
                body { font-family: Arial, sans-serif; color: #222; padding: 36px; line-height: 1.55; font-size: 13px; }
                .top-brand { display: flex; justify-content: space-between; align-items: center; border-bottom: 2px solid #d96b52; padding-bottom: 12px; margin-bottom: 18px; }
                .brand-name { font-size: 22px; font-weight: bold; color: #d96b52; }
                .badge { background: #19b87e; color: #fff; padding: 5px 12px; border-radius: 4px; font-weight: bold; font-size: 11px; }
                h1 { text-align: center; font-size: 20px; margin: 14px 0 4px; }
                .sub { text-align: center; color: #666; font-size: 12px; margin-bottom: 20px; }
                h3 { font-size: 14px; margin-top: 16px; margin-bottom: 6px; color: #111; }
                .sig-box { margin-top: 24px; border: 1px solid #ccc; border-radius: 6px; padding: 14px; background: #f9fafb; }
                .sig-grid { display: grid; grid-template-columns: 180px 1fr; row-gap: 6px; font-size: 12px; }
                .footer { margin-top: 24px; text-align: center; font-size: 11px; color: #777; border-top: 1px solid #eee; padding-top: 10px; }
            </style>
        </head>
        <body>
            <div class="top-brand">
                <div>
                    <div class="brand-name">Swar Films</div>
                    <div style="font-size:11px;color:#666;">Music Distribution Platform</div>
                </div>
                <div class="badge">${agr.status === 'Verified' ? '✓ VERIFIED AGREEMENT' : agr.status.toUpperCase()}</div>
            </div>

            <h1>Digital Music Distribution &amp; Rights Agreement</h1>
            <div class="sub">Version 1.0 | Electronic Agreement - India</div>

            <h3>1. Parties (Paksh)</h3>
            <p>This Digital Music Distribution &amp; Rights Agreement ("Agreement") is entered into on this day <strong>${agr.agreementDateText}</strong> between:</p>
            <p><strong>The Distributor (First Party):</strong><br>
            <strong>Swar Films</strong>, operating as an independent distributor and administrator, having email address <strong>swarfilmsofficial@gmail.com</strong> and contact number <strong>9812200238</strong> (hereinafter referred to as the "Distributor").</p>
            <p><strong>AND</strong></p>
            <p><strong>The Artist / Label (Second Party):</strong><br>
            <strong>${agr.userName}</strong>, an individual or authorized representative of a legal entity, having registered email address <strong>${agr.userEmail}</strong> and contact number <strong>${agr.userPhone}</strong> (hereinafter referred to as the "Artist").</p>

            <h3>2. Appointment</h3>
            <p>The Artist hereby appoints the Distributor as a non-exclusive digital distributor to upload, distribute, monetize, and administer the Artist's audio, video, and related content ("Works") on Digital Service Providers ("DSPs") including YouTube, Spotify, Apple Music, Amazon Music, JioSaavn, Facebook &amp; Instagram globally.</p>

            <h3>3. Grant of Rights</h3>
            <p>The Artist grants the Distributor the right to upload/distribute Works to DSPs, monetize content, manage Content ID claims, generate ISRC/UPC codes, and use artwork for distribution. All underlying copyrights and master ownership remain solely with the Artist.</p>

            <h3>4. Royalty Structure (Dynamic Dashboard Model)</h3>
            <p>The legally binding royalty split shall be the percentage configured and displayed within the Artist's Swar Films Dashboard account at the time of this agreement or content submission.</p>

            <h3>5. Payout &amp; Settlement</h3>
            <p>Minimum Threshold as displayed on Dashboard. Payments shall be processed after the Distributor receives revenue/reports from DSPs.</p>

            <h3>6. Artist Representations &amp; Warranties</h3>
            <p>The Artist warrants original ownership/license of Works, zero copyright infringement, and agrees to indemnify Swar Films against third-party claims.</p>

            <h3>7. DSP Policy Violation &amp; Penalties</h3>
            <p>In case of fraudulent streaming or metadata abuse, Swar Films reserves the right to withhold payouts, recover DSP penalties, and terminate the account.</p>

            <h3>8. Term &amp; Termination</h3>
            <p>Valid indefinitely from acceptance; either party may terminate with written notice via Email or Swar Films Dashboard Ticket.</p>

            <h3>9. Limitation of Liability</h3>
            <p>Swar Films shall not be liable for DSP algorithm changes, demonetization, or third-party copyright strikes.</p>

            <h3>10. Governing Law &amp; Jurisdiction</h3>
            <p>Governed by the laws of India with exclusive jurisdiction of the courts in India.</p>

            <h3>11. Electronic Execution</h3>
            <p>By clicking "I Accept" and completing Email verification, the Second Party legally signs this document under the Information Technology Act, 2000 (India).</p>

            <div class="sig-box">
                <div style="font-weight:bold;margin-bottom:8px;">Digital Signature &amp; Verification Details</div>
                <div class="sig-grid">
                    <div>Signatory Name:</div><div><strong>${agr.userName}</strong></div>
                    <div>Email:</div><div>${agr.userEmail}</div>
                    <div>Agreement Type:</div><div>${agr.typeCode} (${agr.typeSub})</div>
                    <div>Verification Method:</div><div>Email link (Sent by Swar Films)</div>
                    <div>Verification Status:</div><div><strong>${agr.status.toUpperCase()}</strong></div>
                    <div>Accepted Date &amp; Time:</div><div>${agr.acceptedAt}</div>
                    <div>IP Address:</div><div>${agr.ipAddress}</div>
                </div>
            </div>

            <div class="footer">
                This is a digitally signed agreement under the Information Technology Act, 2000 (India).<br>
                &copy; 2026 Swar Films. All rights reserved.
            </div>
            <script>window.onload = function() { window.print(); };</script>
        </body>
        </html>
    `);
    printWin.document.close();
}