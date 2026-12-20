// Swar Films - Users Management & 4-Tier Hierarchy (Change User State Modal + Migrate User Modal + Account Jump)
const DEFAULT_HIERARCHY = [
    {
        id: 'USR-101',
        name: 'Yuraj Pandat',
        role: 'sub_label',
        superAdmin: 'Swar Films',
        adminParent: 'Raj Cine Vision Production',
        labelParent: 'Swar Films Originals',
        email: 'yurajpandat0052@gmail.com',
        phone: '8708028142',
        panNumber: 'ABCDE1234F',
        state: 'Active',
        stateReason: 'KYC & PAN Verified',
        migrationReason: '',
        created: '16 Apr 2026',
        lastLogin: '17 Apr 2026 02:29',
        revenueShare: 75,
        songsCount: 42,
        bankInfo: 'HDFC Bank • A/C: XXXX4821 • IFSC: HDFC0001234'
    },
    {
        id: 'USR-102',
        name: 'YK Music Group',
        role: 'label',
        superAdmin: 'Swar Films',
        adminParent: 'Swar Films',
        labelParent: 'Direct Label',
        email: 'yogipradeep5@gmail.com',
        phone: '9041061002',
        panNumber: 'BGLPK4512M',
        state: 'Active',
        stateReason: 'Active Label Partner',
        migrationReason: '',
        created: '12 Mar 2026',
        lastLogin: '12 Mar 2026 12:46',
        revenueShare: 80,
        songsCount: 118,
        bankInfo: 'SBI • A/C: XXXX9012 • IFSC: SBIN0004512'
    },
    {
        id: 'USR-103',
        name: 'Aby Production',
        role: 'label',
        superAdmin: 'Swar Films',
        adminParent: 'Swar Films',
        labelParent: 'Direct Label',
        email: 'yogeshpanchalofficial@gmail.com',
        phone: '9068366909',
        panNumber: 'ABYPR8821K',
        state: 'Active',
        stateReason: 'Active Label Partner',
        migrationReason: '',
        created: '18 Jan 2026',
        lastLogin: '11 Sep 2026 07:15',
        revenueShare: 82,
        songsCount: 95,
        bankInfo: 'ICICI Bank • A/C: XXXX7741 • IFSC: ICIC0000891'
    },
    {
        id: 'USR-104',
        name: 'Kushal Yadav Official',
        role: 'sub_label',
        superAdmin: 'Swar Films',
        adminParent: 'Raj Cine Vision Production',
        labelParent: 'Haryanvi Beats Studio',
        email: 'yadavkushu223@gmail.com',
        phone: '7988364845',
        panNumber: 'KUSHY3390P',
        state: 'Active',
        stateReason: 'Verified Sub-Label',
        migrationReason: '',
        created: '27 Jul 2026',
        lastLogin: '27 Jul 2026 04:02',
        revenueShare: 70,
        songsCount: 31,
        bankInfo: 'Axis Bank • A/C: XXXX3319 • IFSC: UTIB0000412'
    },
    {
        id: 'USR-105',
        name: 'Raj Cine Vision Production',
        role: 'admin',
        superAdmin: 'Swar Films',
        adminParent: 'Swar Films',
        labelParent: 'Tier-2 Admin',
        email: 'rajcinevision@swarfilms.com',
        phone: '9812045611',
        panNumber: 'AAACR5519Q',
        state: 'Active',
        stateReason: 'Authorized Division Admin',
        migrationReason: '',
        created: '05 Jan 2026',
        lastLogin: '18 Dec 2026 11:10',
        revenueShare: 90,
        songsCount: 540,
        bankInfo: 'Kotak Bank • A/C: XXXX6610 • IFSC: KKBK0000215'
    },
    {
        id: 'USR-106',
        name: 'Rohtak Folk Studio',
        role: 'sub_label',
        superAdmin: 'Swar Films',
        adminParent: 'Raj Cine Vision Production',
        labelParent: 'YK Music Group',
        email: 'rohtakfolk@gmail.com',
        phone: '9416088210',
        panNumber: 'ROHTK7721L',
        state: 'Suspended',
        stateReason: 'Pending copyright verification',
        migrationReason: '',
        created: '14 Aug 2026',
        lastLogin: '02 Nov 2026 09:40',
        revenueShare: 70,
        songsCount: 12,
        bankInfo: 'PNB • A/C: XXXX1190 • IFSC: PUNB0123400'
    }
];

function getHierarchyList() {
    const saved = localStorage.getItem('swarFilmsUsersV2');
    if (!saved) {
        localStorage.setItem('swarFilmsUsersV2', JSON.stringify(DEFAULT_HIERARCHY));
        return DEFAULT_HIERARCHY;
    }
    return JSON.parse(saved);
}

function saveHierarchyList(list) {
    localStorage.setItem('swarFilmsUsersV2', JSON.stringify(list));
}

let hierarchySearchTerm = '';
let hierarchyEntriesLimit = 25;
let hierarchyStateFilter = 'ALL';
let showAddUserForm = false;
let changeStateModalUserId = null;
let migrateModalUserId = null;

function renderHierarchyPage(currentRole) {
    const allUsers = getHierarchyList();

    let roleVisibleUsers = allUsers;
    if (currentRole === 'admin') {
        roleVisibleUsers = allUsers.filter(u => u.role === 'label' || u.role === 'sub_label');
    } else if (currentRole === 'label') {
        roleVisibleUsers = allUsers.filter(u => u.role === 'sub_label');
    }

    const totalCount = roleVisibleUsers.length;
    const activeCount = roleVisibleUsers.filter(u => u.state === 'Active').length;
    const suspendedCount = roleVisibleUsers.filter(u => u.state === 'Suspended').length;
    const draftCount = roleVisibleUsers.filter(u => u.state === 'Draft').length;

    const filteredUsers = roleVisibleUsers.filter(u => {
        const matchesState = hierarchyStateFilter === 'ALL' || u.state === hierarchyStateFilter;
        const q = hierarchySearchTerm.toLowerCase();
        const matchesSearch = !q ||
            u.name.toLowerCase().includes(q) ||
            u.email.toLowerCase().includes(q) ||
            u.phone.includes(q) ||
            u.adminParent.toLowerCase().includes(q) ||
            u.labelParent.toLowerCase().includes(q);
        return matchesState && matchesSearch;
    }).slice(0, hierarchyEntriesLimit);

    const creatableRoles = {
        super_admin: [
            { val: 'label', text: 'Label' },
            { val: 'sub_label', text: 'Sub-Label' },
            { val: 'admin', text: 'Admin' }
        ],
        admin: [
            { val: 'label', text: 'Label' },
            { val: 'sub_label', text: 'Sub-Label' }
        ],
        label: [
            { val: 'sub_label', text: 'Sub-Label' }
        ]
    };
    const allowedRoles = creatableRoles[currentRole] || [];

    const stateModalUser = changeStateModalUserId ? allUsers.find(u => u.id === changeStateModalUserId) : null;
    const migrateModalUser = migrateModalUserId ? allUsers.find(u => u.id === migrateModalUserId) : null;

    // Build Target Admin list from both Hierarchy Admins & Admins module
    const hierarchyAdmins = allUsers.filter(u => u.role === 'admin').map(u => u.name);
    const savedAdminsModule = JSON.parse(localStorage.getItem('swarFilmsAdminsOnly') || '[]').map(a => a.name);
    const targetAdminOptions = Array.from(new Set(['Swar Films', ...hierarchyAdmins, ...savedAdminsModule]));

    const html = `
        <!-- 4 TOP KPI CARDS -->
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <div onclick="filterByUserState('ALL')" class="cursor-pointer bg-white rounded-xl p-5 shadow-sm border ${hierarchyStateFilter === 'ALL' ? 'border-amber-400 ring-1 ring-amber-300' : 'border-gray-100'} flex items-center gap-4 hover:shadow transition">
                <div class="w-10 h-10 rounded-lg bg-amber-100 text-amber-600 flex items-center justify-center text-base">
                    <i class="fa-solid fa-users"></i>
                </div>
                <div>
                    <div class="text-2xl font-bold text-gray-800 leading-tight">${totalCount}</div>
                    <div class="text-xs text-gray-500 font-medium">Total Users</div>
                </div>
            </div>

            <div onclick="filterByUserState('Active')" class="cursor-pointer bg-white rounded-xl p-5 shadow-sm border ${hierarchyStateFilter === 'Active' ? 'border-emerald-400 ring-1 ring-emerald-300' : 'border-gray-100'} flex items-center gap-4 hover:shadow transition">
                <div class="w-10 h-10 rounded-lg bg-emerald-100 text-emerald-600 flex items-center justify-center text-base">
                    <i class="fa-solid fa-user-check"></i>
                </div>
                <div>
                    <div class="text-2xl font-bold text-gray-800 leading-tight">${activeCount}</div>
                    <div class="text-xs text-gray-500 font-medium">Active</div>
                </div>
            </div>

            <div onclick="filterByUserState('Suspended')" class="cursor-pointer bg-white rounded-xl p-5 shadow-sm border ${hierarchyStateFilter === 'Suspended' ? 'border-yellow-400 ring-1 ring-yellow-300' : 'border-gray-100'} flex items-center gap-4 hover:shadow transition">
                <div class="w-10 h-10 rounded-lg bg-yellow-100 text-yellow-600 flex items-center justify-center text-base">
                    <i class="fa-solid fa-circle-exclamation"></i>
                </div>
                <div>
                    <div class="text-2xl font-bold text-gray-800 leading-tight">${suspendedCount}</div>
                    <div class="text-xs text-gray-500 font-medium">Suspended</div>
                </div>
            </div>

            <div onclick="filterByUserState('Draft')" class="cursor-pointer bg-white rounded-xl p-5 shadow-sm border ${hierarchyStateFilter === 'Draft' ? 'border-gray-400 ring-1 ring-gray-300' : 'border-gray-100'} flex items-center gap-4 hover:shadow transition">
                <div class="w-10 h-10 rounded-lg bg-slate-200 text-slate-700 flex items-center justify-center text-base">
                    <i class="fa-solid fa-file-pen"></i>
                </div>
                <div>
                    <div class="text-2xl font-bold text-gray-800 leading-tight">${draftCount}</div>
                    <div class="text-xs text-gray-500 font-medium">Draft</div>
                </div>
            </div>
        </div>

        <!-- MAIN TABLE CARD -->
        <div class="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
            <div class="flex flex-wrap items-center justify-between gap-4 mb-5">
                <div class="flex items-center gap-2 text-xs text-gray-600">
                    <select onchange="changeHierarchyLimit(this.value)" class="border border-gray-300 rounded-md px-3 py-1.5 bg-white font-medium text-gray-700 focus:outline-none">
                        <option value="25" ${hierarchyEntriesLimit == 25 ? 'selected' : ''}>25</option>
                        <option value="50" ${hierarchyEntriesLimit == 50 ? 'selected' : ''}>50</option>
                        <option value="100" ${hierarchyEntriesLimit == 100 ? 'selected' : ''}>100</option>
                    </select>
                    <span>entries per page</span>
                    ${hierarchyStateFilter !== 'ALL' ? `
                        <button onclick="filterByUserState('ALL')" class="ml-2 text-[11px] bg-gray-100 hover:bg-gray-200 px-2.5 py-1 rounded text-gray-700 font-semibold">
                            Filter: ${hierarchyStateFilter} <i class="fa-solid fa-xmark ml-1"></i>
                        </button>
                    ` : ''}
                </div>

                <div class="flex flex-col text-xs">
                    <label class="text-gray-600 font-medium mb-1">Search:</label>
                    <input type="text" value="${hierarchySearchTerm}" oninput="searchHierarchyUsers(this.value)"
                        placeholder="" class="border border-gray-300 rounded-md px-3 py-1.5 w-56 focus:outline-none focus:border-amber-500">
                </div>
            </div>

            <div class="overflow-x-auto">
                <table class="w-full text-left border-collapse">
                    <thead>
                        <tr class="bg-[#f8f9fa] text-gray-700 text-[12px] font-bold border-b border-gray-200">
                            <th class="py-3 px-3">Name</th>
                            <th class="py-3 px-3">Role</th>
                            <th class="py-3 px-3">Super Admin</th>
                            <th class="py-3 px-3">Admin / Label</th>
                            <th class="py-3 px-3">Email</th>
                            <th class="py-3 px-3">Phone</th>
                            <th class="py-3 px-3">Account State</th>
                            <th class="py-3 px-3">Created</th>
                            <th class="py-3 px-3">Last Login</th>
                            <th class="py-3 px-3">Actions</th>
                        </tr>
                    </thead>
                    <tbody class="divide-y divide-gray-100 text-[12px]">
                        ${filteredUsers.length === 0 ? `
                            <tr>
                                <td colspan="10" class="py-8 text-center text-gray-400">Koi user record nahi mila.</td>
                            </tr>
                        ` : filteredUsers.map(user => `
                            <tr class="hover:bg-gray-50/70 transition">
                                <td class="py-3.5 px-3 font-bold text-gray-800 max-w-[120px] leading-snug">
                                    ${user.name}
                                </td>

                                <td class="py-3.5 px-3">
                                    ${getHierarchyRolePill(user.role)}
                                </td>

                                <td class="py-3.5 px-3">
                                    <span class="inline-block px-2.5 py-0.5 rounded text-[10px] font-semibold bg-[#fce8ec] text-[#d6336c] whitespace-nowrap">
                                        ${user.superAdmin}
                                    </span>
                                </td>

                                <td class="py-3.5 px-3">
                                    <span class="inline-block px-2.5 py-0.5 rounded text-[10px] font-semibold bg-[#fff8db] text-[#b58105] whitespace-nowrap">
                                        ${user.adminParent}
                                    </span>
                                </td>

                                <td class="py-3.5 px-3 text-gray-700">
                                    ${user.email}
                                </td>

                                <td class="py-3.5 px-3 text-gray-700 font-medium">
                                    ${user.phone}
                                </td>

                                <td class="py-3.5 px-3">
                                    ${getAccountStateBadge(user.state)}
                                </td>

                                <td class="py-3.5 px-3 text-gray-600 leading-tight max-w-[75px]">
                                    ${user.created}
                                </td>

                                <td class="py-3.5 px-3 text-gray-600 leading-tight max-w-[85px]">
                                    ${user.lastLogin}
                                </td>

                                <!-- 7 ACTION BUTTONS (With Change State Modal, Migrate Modal & Jump Account Button) -->
                                <td class="py-3.5 px-3">
                                    <div class="inline-flex rounded-md overflow-hidden shadow-sm">
                                        <!-- 1. Export Songs (Green) -->
                                        <button onclick="exportUserSongs('${user.id}')" title="Export Songs"
                                            class="bg-[#198754] hover:bg-[#157347] text-white px-2.5 py-2 text-[10px] font-semibold flex flex-col items-center justify-center leading-tight transition">
                                            <i class="fa-solid fa-file-excel mb-0.5 text-xs"></i>
                                            <span>Export</span>
                                            <span>Songs</span>
                                        </button>

                                        <!-- 2. Edit (Yellow) -->
                                        <button onclick="editHierarchyUser('${user.id}')" title="Edit Account"
                                            class="bg-[#ffc107] hover:bg-[#e0a800] text-gray-900 px-2.5 py-2 text-[10px] font-semibold flex flex-col items-center justify-center leading-tight transition">
                                            <i class="fa-solid fa-pen-to-square mb-0.5 text-xs"></i>
                                            <span>Edit</span>
                                        </button>

                                        <!-- 3. Change State Modal (Amber) -->
                                        <button onclick="openChangeStateModal('${user.id}')" title="Change User State (Active / Suspended / Draft)"
                                            class="bg-[#e5a93c] hover:bg-[#d3972c] text-white px-2.5 py-2 text-[10px] font-semibold flex flex-col items-center justify-center leading-tight transition">
                                            <i class="fa-solid fa-rotate mb-0.5 text-xs"></i>
                                            <span>Change</span>
                                            <span>State</span>
                                        </button>

                                        <!-- 4. Migrate Modal (Grey) -->
                                        <button onclick="openMigrateUserModal('${user.id}')" title="Migrate User to Another Admin"
                                            class="bg-[#6c757d] hover:bg-[#5c636a] text-white px-2.5 py-2 text-[10px] font-semibold flex flex-col items-center justify-center leading-tight transition">
                                            <i class="fa-solid fa-arrow-right mb-0.5 text-xs"></i>
                                            <span>Migrate</span>
                                        </button>

                                        <!-- 5. History (Cyan) -->
                                        <button onclick="viewUserHistory('${user.id}')" title="Activity, State & Migration History"
                                            class="bg-[#0dcaf0] hover:bg-[#0bacce] text-gray-900 px-2.5 py-2 text-[10px] font-semibold flex flex-col items-center justify-center leading-tight transition">
                                            <i class="fa-solid fa-clock-rotate-left mb-0.5 text-xs"></i>
                                            <span>History</span>
                                        </button>

                                        <!-- 6. Jump to Account Panel (Dark Charcoal) -->
                                        <button onclick="jumpIntoAccountPanel('${user.id}')" title="Jump into ${user.name}'s ${user.role.replace('_', '-').toUpperCase()} Panel"
                                            class="bg-[#212529] hover:bg-black text-white px-2.5 py-2 text-[10px] font-semibold flex flex-col items-center justify-center leading-tight transition">
                                            <i class="fa-solid fa-right-to-bracket mb-0.5 text-xs"></i>
                                            <span>Jump</span>
                                        </button>

                                        <!-- 7. Delete (Red) -->
                                        <button onclick="deleteHierarchyAccount('${user.id}')" title="Delete Account Permanently"
                                            class="bg-[#dc3545] hover:bg-[#bb2d3b] text-white px-2.5 py-2 text-[10px] font-semibold flex flex-col items-center justify-center leading-tight transition">
                                            <i class="fa-solid fa-trash-can mb-0.5 text-xs"></i>
                                            <span>Delete</span>
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
        </div>

        <!-- 1. ADD NEW USER MODAL -->
        ${showAddUserForm ? `
            <div onclick="toggleAddUserForm()" class="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
                <div onclick="event.stopPropagation()" class="bg-white rounded-xl shadow-2xl max-w-lg w-full max-h-[92vh] flex flex-col overflow-hidden border border-gray-200">
                    <div class="px-6 py-4 border-b border-gray-200 flex items-center justify-between bg-white">
                        <h3 class="text-lg font-bold text-gray-700">Add New User</h3>
                        <button type="button" onclick="toggleAddUserForm()" class="text-gray-400 hover:text-gray-700 text-xl">
                            <i class="fa-solid fa-xmark"></i>
                        </button>
                    </div>

                    <form onsubmit="submitNewHierarchyUser(event)" class="p-6 overflow-y-auto space-y-4 text-xs">
                        ${allowedRoles.length > 1 ? `
                            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                <div>
                                    <label class="block font-semibold text-gray-700 mb-1.5">Account Role <span class="text-red-500">*</span></label>
                                    <select id="addU_role" class="w-full px-3.5 py-2.5 border border-gray-300 rounded-md bg-white text-gray-700 focus:outline-none focus:border-amber-500">
                                        ${allowedRoles.map(r => `<option value="${r.val}">${r.text}</option>`).join('')}
                                    </select>
                                </div>
                                <div>
                                    <label class="block font-semibold text-gray-700 mb-1.5">Assign Under Parent</label>
                                    <select id="addU_parent" class="w-full px-3.5 py-2.5 border border-gray-300 rounded-md bg-white text-gray-700 focus:outline-none focus:border-amber-500">
                                        ${targetAdminOptions.map(p => `<option value="${p}">${p}</option>`).join('')}
                                    </select>
                                </div>
                            </div>
                        ` : `
                            <input type="hidden" id="addU_role" value="sub_label">
                            <input type="hidden" id="addU_parent" value="Swar Films">
                        `}

                        <div>
                            <label class="block font-semibold text-gray-700 mb-1.5">Label Name <span class="text-red-500">*</span></label>
                            <input type="text" id="addU_name" required class="w-full px-3.5 py-2.5 border border-gray-300 rounded-md text-gray-800 focus:outline-none focus:border-amber-500">
                        </div>

                        <div>
                            <label class="block font-semibold text-gray-700 mb-1.5">Email <span class="text-red-500">*</span></label>
                            <input type="email" id="addU_email" required class="w-full px-3.5 py-2.5 border border-gray-300 rounded-md text-gray-800 focus:outline-none focus:border-amber-500">
                        </div>

                        <div>
                            <label class="block font-semibold text-gray-700 mb-1.5">Phone</label>
                            <input type="text" id="addU_phone" class="w-full px-3.5 py-2.5 border border-gray-300 rounded-md text-gray-800 focus:outline-none focus:border-amber-500">
                        </div>

                        <div>
                            <label class="block font-semibold text-gray-700 mb-1.5">PAN Card Number <span class="text-red-500">*</span></label>
                            <input type="text" id="addU_pan" required maxlength="10" placeholder="E.G., ABCDE1234F"
                                oninput="this.value = this.value.toUpperCase()"
                                class="w-full px-3.5 py-2.5 border-2 border-[#e5a93c] rounded-md uppercase font-mono text-gray-800 focus:outline-none">
                            <p class="text-[11px] text-[#d99b26] font-semibold mt-1 flex items-center gap-1">
                                <i class="fa-solid fa-circle-exclamation"></i>
                                <span>PAN Card is mandatory for TDS compliance</span>
                            </p>
                        </div>

                        <div>
                            <label class="block font-semibold text-gray-700 mb-1.5">Password <span class="text-red-500">*</span></label>
                            <input type="password" id="addU_password" required minlength="6" class="w-full px-3.5 py-2.5 border border-gray-300 rounded-md text-gray-800 focus:outline-none focus:border-amber-500">
                            <p class="text-[11px] text-gray-400 mt-1">Minimum 6 characters</p>
                        </div>

                        <div>
                            <label class="block font-semibold text-gray-700 mb-1.5">Confirm Password <span class="text-red-500">*</span></label>
                            <input type="password" id="addU_confirmPassword" required minlength="6" class="w-full px-3.5 py-2.5 border border-gray-300 rounded-md text-gray-800 focus:outline-none focus:border-amber-500">
                        </div>

                        <div>
                            <label class="block font-semibold text-gray-700 mb-1.5">Initial Status</label>
                            <select id="addU_state" class="w-full px-3.5 py-2.5 border border-gray-300 rounded-md bg-white text-gray-800 focus:outline-none focus:border-amber-500">
                                <option value="Active">Active</option>
                                <option value="Suspended">Suspended</option>
                                <option value="Draft">Draft</option>
                            </select>
                        </div>

                        <div class="pt-4 border-t border-gray-200 flex items-center justify-end gap-2.5">
                            <button type="button" onclick="toggleAddUserForm()" class="px-4 py-2 rounded-md bg-[#6c757d] hover:bg-[#5c636a] text-white text-xs font-semibold transition">Cancel</button>
                            <button type="submit" class="px-4 py-2 rounded-md bg-[#dfa338] hover:bg-[#c98f28] text-white text-xs font-semibold flex items-center gap-1.5 shadow-xs transition">
                                <i class="fa-solid fa-user-plus"></i>
                                <span>Add User</span>
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        ` : ''}

        <!-- 2. EXACT SCREENSHOT MODAL: "Change User State" -->
        ${stateModalUser ? `
            <div onclick="closeChangeStateModal()" class="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
                <div onclick="event.stopPropagation()" class="bg-white rounded-xl shadow-2xl max-w-md w-full overflow-hidden border border-gray-200">
                    <!-- Header -->
                    <div class="px-6 py-4 border-b border-gray-200 flex items-center justify-between bg-white">
                        <h3 class="text-lg font-bold text-gray-700">Change User State</h3>
                        <button type="button" onclick="closeChangeStateModal()" class="text-gray-400 hover:text-gray-700 text-xl">
                            <i class="fa-solid fa-xmark"></i>
                        </button>
                    </div>

                    <!-- Body -->
                    <form onsubmit="submitUserStateChange(event, '${stateModalUser.id}')" class="p-6 space-y-4 text-xs">
                        <div class="text-gray-700">
                            Change state for: <strong class="text-gray-900">${stateModalUser.name}</strong>
                            <span class="ml-1.5 px-2 py-0.5 rounded bg-amber-100 text-amber-800 text-[10px] font-bold uppercase">${stateModalUser.role.replace('_', '-')}</span>
                        </div>

                        <div class="flex items-center gap-2 text-gray-700">
                            <span>Current state:</span>
                            <span class="px-2.5 py-0.5 rounded text-[11px] font-bold bg-[#6c757d] text-white">${stateModalUser.state}</span>
                        </div>

                        <div>
                            <label class="block font-semibold text-gray-700 mb-1.5">New State <span class="text-red-500">*</span></label>
                            <select id="chgState_newVal" required
                                class="w-full px-3.5 py-2.5 border-2 border-blue-300 rounded-md bg-white text-gray-800 text-sm focus:outline-none">
                                <option value="">Select new state...</option>
                                <option value="Active">Active</option>
                                <option value="Suspended">Suspended</option>
                                <option value="Draft">Draft</option>
                            </select>
                        </div>

                        <div>
                            <label class="block font-semibold text-gray-700 mb-1.5">Reason <span class="text-red-500">*</span></label>
                            <textarea id="chgState_reason" rows="3" required placeholder="Provide reason for state change..."
                                class="w-full px-3.5 py-2.5 border border-gray-300 rounded-md text-gray-800 focus:outline-none focus:border-amber-500"></textarea>
                        </div>

                        <!-- Footer -->
                        <div class="pt-3 border-t border-gray-100 flex items-center justify-end gap-2.5">
                            <button type="button" onclick="closeChangeStateModal()"
                                class="px-4 py-2 rounded-md bg-gray-100 hover:bg-gray-200 text-gray-800 text-xs font-semibold transition">
                                Cancel
                            </button>
                            <button type="submit"
                                class="px-4 py-2 rounded-md bg-[#dfa338] hover:bg-[#c98f28] text-white text-xs font-semibold shadow-xs transition">
                                Change State
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        ` : ''}

        <!-- 3. EXACT SCREENSHOT MODAL: "Migrate User" -->
        ${migrateModalUser ? `
            <div onclick="closeMigrateUserModal()" class="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
                <div onclick="event.stopPropagation()" class="bg-white rounded-xl shadow-2xl max-w-md w-full overflow-hidden border border-gray-200">
                    <!-- Header -->
                    <div class="px-6 py-4 border-b border-gray-200 flex items-center justify-between bg-white">
                        <h3 class="text-lg font-bold text-gray-700">Migrate User</h3>
                        <button type="button" onclick="closeMigrateUserModal()" class="text-gray-400 hover:text-gray-700 text-xl">
                            <i class="fa-solid fa-xmark"></i>
                        </button>
                    </div>

                    <!-- Body -->
                    <form onsubmit="submitMigrateUser(event, '${migrateModalUser.id}')" class="p-6 space-y-4 text-xs">
                        <div class="text-gray-700">
                            Migrate user: <strong class="text-gray-900">${migrateModalUser.name}</strong>
                            <span class="ml-1.5 px-2 py-0.5 rounded bg-amber-100 text-amber-800 text-[10px] font-bold uppercase">${migrateModalUser.role.replace('_', '-')}</span>
                        </div>

                        <div class="text-[11px] text-gray-500">
                            Current Admin / Parent: <strong class="text-gray-700">${migrateModalUser.adminParent}</strong>
                        </div>

                        <div>
                            <label class="block font-semibold text-gray-700 mb-1.5">Target Admin <span class="text-red-500">*</span></label>
                            <select id="mig_targetAdmin" required
                                class="w-full px-3.5 py-2.5 border border-gray-300 rounded-md bg-white text-gray-800 text-sm focus:outline-none focus:border-amber-500">
                                <option value="">Select target admin...</option>
                                ${targetAdminOptions.map(adm => `<option value="${adm}">${adm}</option>`).join('')}
                            </select>
                        </div>

                        <div>
                            <label class="block font-semibold text-gray-700 mb-1.5">Migration Reason <span class="text-red-500">*</span></label>
                            <textarea id="mig_reason" rows="3" required placeholder="Provide reason for migration..."
                                class="w-full px-3.5 py-2.5 border border-gray-300 rounded-md text-gray-800 focus:outline-none focus:border-amber-500"></textarea>
                        </div>

                        <!-- Footer -->
                        <div class="pt-3 border-t border-gray-100 flex items-center justify-end gap-2.5">
                            <button type="button" onclick="closeMigrateUserModal()"
                                class="px-4 py-2 rounded-md bg-gray-100 hover:bg-gray-200 text-gray-800 text-xs font-semibold transition">
                                Cancel
                            </button>
                            <button type="submit"
                                class="px-4 py-2 rounded-md bg-[#f5b800] hover:bg-[#dfa600] text-gray-900 text-xs font-bold shadow-xs transition">
                                Migrate User
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        ` : ''}
    `;

    document.getElementById('mainContent').innerHTML = html;
}

function getHierarchyRolePill(role) {
    if (role === 'admin') {
        return '<span class="px-2.5 py-0.5 rounded text-[10px] font-bold bg-[#e5a93c] text-white">Admin</span>';
    }
    if (role === 'label') {
        return '<span class="px-2.5 py-0.5 rounded text-[10px] font-bold bg-[#e5a93c] text-white">Label</span>';
    }
    return '<span class="px-2.5 py-0.5 rounded text-[10px] font-bold bg-[#e5a93c] text-white">Sub-Label</span>';
}

function getAccountStateBadge(state) {
    if (state === 'Active') {
        return '<span class="px-2.5 py-0.5 rounded text-[10px] font-bold bg-[#198754] text-white">Active</span>';
    }
    if (state === 'Suspended') {
        return '<span class="px-2.5 py-0.5 rounded text-[10px] font-bold bg-[#dc3545] text-white">Suspended</span>';
    }
    return '<span class="px-2.5 py-0.5 rounded text-[10px] font-bold bg-[#6c757d] text-white">Draft</span>';
}

function filterByUserState(state) {
    hierarchyStateFilter = state;
    renderHierarchyPage(currentUser.role);
}

function searchHierarchyUsers(val) {
    hierarchySearchTerm = val;
    renderHierarchyPage(currentUser.role);
}

function changeHierarchyLimit(val) {
    hierarchyEntriesLimit = Number(val);
    renderHierarchyPage(currentUser.role);
}

function toggleAddUserForm() {
    showAddUserForm = !showAddUserForm;
    renderHierarchyPage(currentUser.role);
}

function submitNewHierarchyUser(e) {
    e.preventDefault();

    const pass = document.getElementById('addU_password').value;
    const confirmPass = document.getElementById('addU_confirmPassword').value;
    if (pass !== confirmPass) {
        alert('Password aur Confirm Password match nahi kar rahe hain!');
        return;
    }

    const panVal = document.getElementById('addU_pan').value.trim().toUpperCase();
    if (panVal.length < 10) {
        alert('Kripya 10-character ka sahi PAN Card Number daalein (e.g., ABCDE1234F).');
        return;
    }

    const list = getHierarchyList();
    const today = new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
    const selectedRole = document.getElementById('addU_role').value;
    const selectedParent = document.getElementById('addU_parent').value;

    const newUser = {
        id: 'USR-' + (100 + list.length + 1),
        name: document.getElementById('addU_name').value.trim(),
        role: selectedRole,
        superAdmin: 'Swar Films',
        adminParent: selectedParent || 'Swar Films',
        labelParent: 'Swar Films',
        email: document.getElementById('addU_email').value.trim(),
        phone: document.getElementById('addU_phone').value.trim() || '-',
        panNumber: panVal,
        state: document.getElementById('addU_state').value,
        stateReason: 'Initial account setup',
        migrationReason: '',
        created: today,
        lastLogin: 'Never',
        revenueShare: selectedRole === 'admin' ? 90 : selectedRole === 'label' ? 80 : 75,
        songsCount: 0,
        bankInfo: `PAN Verified: ${panVal} (TDS 10% Compliance)`
    };

    list.unshift(newUser);
    saveHierarchyList(list);
    showAddUserForm = false;
    renderHierarchyPage(currentUser.role);
    alert(`"${newUser.name}" (${newUser.role.replace('_', '-').toUpperCase()}) successfully added!`);
}

// 1. CHANGE USER STATE MODAL HANDLERS
function openChangeStateModal(userId) {
    changeStateModalUserId = userId;
    renderHierarchyPage(currentUser.role);
}

function closeChangeStateModal() {
    changeStateModalUserId = null;
    renderHierarchyPage(currentUser.role);
}

function submitUserStateChange(e, userId) {
    e.preventDefault();
    const newState = document.getElementById('chgState_newVal').value;
    const reason = document.getElementById('chgState_reason').value.trim();
    if (!newState || !reason) return;

    const list = getHierarchyList();
    const user = list.find(u => u.id === userId);
    if (user) {
        user.state = newState;
        user.stateReason = reason;
        saveHierarchyList(list);
    }

    changeStateModalUserId = null;
    renderHierarchyPage(currentUser.role);
}

// 2. MIGRATE USER MODAL HANDLERS
function openMigrateUserModal(userId) {
    migrateModalUserId = userId;
    renderHierarchyPage(currentUser.role);
}

function closeMigrateUserModal() {
    migrateModalUserId = null;
    renderHierarchyPage(currentUser.role);
}

function submitMigrateUser(e, userId) {
    e.preventDefault();
    const targetAdmin = document.getElementById('mig_targetAdmin').value;
    const reason = document.getElementById('mig_reason').value.trim();
    if (!targetAdmin || !reason) return;

    const list = getHierarchyList();
    const user = list.find(u => u.id === userId);
    if (user) {
        user.adminParent = targetAdmin;
        user.migrationReason = reason;
        saveHierarchyList(list);
    }

    migrateModalUserId = null;
    renderHierarchyPage(currentUser.role);
    alert(`"${user.name}" successfully migrated under "${targetAdmin}"!`);
}

// 3. JUMP INTO ACCOUNT PANEL (Super Admin -> Admin/Label/Sub-Label, Admin -> Label/Sub-Label, Label -> Sub-Label)
function jumpIntoAccountPanel(userId) {
    const targetUser = getHierarchyList().find(u => u.id === userId);
    if (!targetUser) return;

    const roleLabel = targetUser.role.replace('_', '-').toUpperCase();
    if (!confirm(`Jump into "${targetUser.name}" (${roleLabel}) Dashboard?\n\nAap unke panel mein login ho jayenge aur upar se kabhi bhi wapas apne panel mein laut sakte hain.`)) {
        return;
    }

    // Save original session if not already jumped
    if (!localStorage.getItem('swarFilmsOriginalSession')) {
        localStorage.setItem('swarFilmsOriginalSession', JSON.stringify(currentUser));
    }

    const jumpedSession = {
        role: targetUser.role,
        email: targetUser.email,
        brand: targetUser.name,
        jumpedFrom: currentUser.role
    };

    localStorage.setItem('swarFilmsUser', JSON.stringify(jumpedSession));
    window.location.reload();
}

function exportUserSongs(userId) {
    const user = getHierarchyList().find(u => u.id === userId);
    if (!user) return;
    const csvContent = "data:text/csv;charset=utf-8,"
        + "Account Name,Role,Email,PAN Number,Total Songs,Royalty Share\n"
        + `"${user.name}","${user.role}","${user.email}","${user.panNumber || 'N/A'}",${user.songsCount},${user.revenueShare}%`;
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `${user.name.replace(/\s+/g, '_')}_Songs_Report.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

function editHierarchyUser(userId) {
    const list = getHierarchyList();
    const user = list.find(u => u.id === userId);
    if (!user) return;

    const newName = prompt('Account Name edit karein:', user.name);
    if (newName === null) return;
    const newPhone = prompt('Phone Number edit karein:', user.phone);
    if (newPhone === null) return;

    user.name = newName.trim() || user.name;
    user.phone = newPhone.trim() || user.phone;
    saveHierarchyList(list);
    renderHierarchyPage(currentUser.role);
}

function viewUserHistory(userId) {
    const user = getHierarchyList().find(u => u.id === userId);
    if (!user) return;
    alert(
        `Account History — ${user.name}\n\n` +
        `• Account Created: ${user.created}\n` +
        `• Last Login: ${user.lastLogin}\n` +
        `• Current State: ${user.state}\n` +
        `• State Change Reason: ${user.stateReason || 'N/A'}\n` +
        `• Assigned Admin / Parent: ${user.adminParent}\n` +
        `• Last Migration Reason: ${user.migrationReason || 'None'}`
    );
}

function deleteHierarchyAccount(userId) {
    const list = getHierarchyList();
    const user = list.find(u => u.id === userId);
    if (!user) return;

    const roleName = user.role.replace('_', '-').toUpperCase();
    if (confirm(`WARNING: Kya aap ${roleName} "${user.name}" (${user.email}) ko PERMANENTLY DELETE karna chahte hain?`)) {
        const updated = list.filter(u => u.id !== userId);
        saveHierarchyList(updated);
        renderHierarchyPage(currentUser.role);
    }
}