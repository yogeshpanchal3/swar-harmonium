// Swar Films - Users Management & 4-Tier Hierarchy (With Permanent Delete for Admin, Label & Sub-Label)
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
        state: 'Active',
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
        state: 'Active',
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
        state: 'Active',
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
        state: 'Active',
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
        state: 'Active',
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
        state: 'Suspended',
        created: '14 Aug 2026',
        lastLogin: '02 Nov 2026 09:40',
        revenueShare: 70,
        songsCount: 12,
        bankInfo: 'PNB • A/C: XXXX1190 • IFSC: PUNB0123400'
    },
    {
        id: 'USR-107',
        name: 'Sonipat Records (New)',
        role: 'sub_label',
        superAdmin: 'Swar Films',
        adminParent: 'Swar Films',
        labelParent: 'Aby Production',
        email: 'sonipatrecords@gmail.com',
        phone: '8950123498',
        state: 'Draft',
        created: '15 Dec 2026',
        lastLogin: 'Never',
        revenueShare: 70,
        songsCount: 0,
        bankInfo: 'Pending KYC'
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
            { val: 'admin', text: 'Admin' },
            { val: 'label', text: 'Label' },
            { val: 'sub_label', text: 'Sub-Label' }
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

        <!-- ADD USER COLLAPSIBLE FORM -->
        ${showAddUserForm ? `
            <div class="bg-white rounded-xl p-5 shadow-md border border-amber-300">
                <div class="flex items-center justify-between mb-4 pb-2 border-b border-gray-100">
                    <h3 class="font-bold text-sm text-gray-800"><i class="fa-solid fa-user-plus text-[#e5a93c] mr-1.5"></i> Add New Account (Admin / Label / Sub-Label)</h3>
                    <button onclick="toggleAddUserForm()" class="text-gray-400 hover:text-gray-600"><i class="fa-solid fa-xmark"></i></button>
                </div>
                <form onsubmit="submitNewHierarchyUser(event)" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3 text-xs">
                    <div>
                        <label class="block font-semibold text-gray-600 mb-1">Role</label>
                        <select id="addU_role" class="w-full px-3 py-2 border rounded-md bg-white focus:outline-none focus:border-amber-500">
                            ${allowedRoles.map(r => `<option value="${r.val}">${r.text}</option>`).join('')}
                        </select>
                    </div>
                    <div>
                        <label class="block font-semibold text-gray-600 mb-1">Account Name</label>
                        <input type="text" id="addU_name" placeholder="e.g. Haryana Music" required class="w-full px-3 py-2 border rounded-md focus:outline-none focus:border-amber-500">
                    </div>
                    <div>
                        <label class="block font-semibold text-gray-600 mb-1">Email</label>
                        <input type="email" id="addU_email" placeholder="user@gmail.com" required class="w-full px-3 py-2 border rounded-md focus:outline-none focus:border-amber-500">
                    </div>
                    <div>
                        <label class="block font-semibold text-gray-600 mb-1">Phone</label>
                        <input type="text" id="addU_phone" placeholder="98120XXXXX" required class="w-full px-3 py-2 border rounded-md focus:outline-none focus:border-amber-500">
                    </div>
                    <div>
                        <label class="block font-semibold text-gray-600 mb-1">Parent Admin / Label</label>
                        <select id="addU_parent" class="w-full px-3 py-2 border rounded-md bg-white focus:outline-none focus:border-amber-500">
                            <option value="Swar Films">Swar Films</option>
                            ${allUsers.filter(u => u.role === 'admin' || u.role === 'label').map(p => `<option value="${p.name}">${p.name}</option>`).join('')}
                        </select>
                    </div>
                    <div>
                        <label class="block font-semibold text-gray-600 mb-1">Account State</label>
                        <div class="flex gap-2">
                            <select id="addU_state" class="w-full px-2 py-2 border rounded-md bg-white">
                                <option value="Active">Active</option>
                                <option value="Draft">Draft</option>
                                <option value="Suspended">Suspended</option>
                            </select>
                            <button type="submit" class="bg-[#198754] hover:bg-emerald-700 text-white font-semibold px-4 py-2 rounded-md">Save</button>
                        </div>
                    </div>
                </form>
            </div>
        ` : ''}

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

                                <!-- 7 CONNECTED ACTION BUTTONS (Including Permanent Delete for Admin/Label/Sub-Label) -->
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

                                        <!-- 3. Change State (Amber/Orange) -->
                                        <button onclick="cycleUserState('${user.id}')" title="Change State (Active/Suspended/Draft)"
                                            class="bg-[#e5a93c] hover:bg-[#d3972c] text-white px-2.5 py-2 text-[10px] font-semibold flex flex-col items-center justify-center leading-tight transition">
                                            <i class="fa-solid fa-rotate mb-0.5 text-xs"></i>
                                            <span>Change</span>
                                            <span>State</span>
                                        </button>

                                        <!-- 4. Migrate (Grey) -->
                                        <button onclick="migrateHierarchyUser('${user.id}')" title="Migrate Parent Account"
                                            class="bg-[#6c757d] hover:bg-[#5c636a] text-white px-2.5 py-2 text-[10px] font-semibold flex flex-col items-center justify-center leading-tight transition">
                                            <i class="fa-solid fa-arrow-right mb-0.5 text-xs"></i>
                                            <span>Migrate</span>
                                        </button>

                                        <!-- 5. History (Cyan/Sky Blue) -->
                                        <button onclick="viewUserHistory('${user.id}')" title="Activity & Login History"
                                            class="bg-[#0dcaf0] hover:bg-[#0bacce] text-gray-900 px-2.5 py-2 text-[10px] font-semibold flex flex-col items-center justify-center leading-tight transition">
                                            <i class="fa-solid fa-clock-rotate-left mb-0.5 text-xs"></i>
                                            <span>History</span>
                                        </button>

                                        <!-- 6. Bank Info (Dark Charcoal) -->
                                        <button onclick="viewUserBankDetails('${user.id}')" title="Bank & Agreement Details"
                                            class="bg-[#212529] hover:bg-black text-white px-2.5 py-2 text-xs flex items-center justify-center transition">
                                            <i class="fa-solid fa-landmark"></i>
                                        </button>

                                        <!-- 7. Permanent Delete (Red) -->
                                        <button onclick="deleteHierarchyAccount('${user.id}')" title="Delete Admin / Label / Sub-Label"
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
    const list = getHierarchyList();
    const today = new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });

    const newUser = {
        id: 'USR-' + (100 + list.length + 1),
        name: document.getElementById('addU_name').value.trim(),
        role: document.getElementById('addU_role').value,
        superAdmin: 'Swar Films',
        adminParent: document.getElementById('addU_parent').value,
        labelParent: 'Swar Films',
        email: document.getElementById('addU_email').value.trim(),
        phone: document.getElementById('addU_phone').value.trim(),
        state: document.getElementById('addU_state').value,
        created: today,
        lastLogin: 'Just now',
        revenueShare: 75,
        songsCount: 0,
        bankInfo: 'Not Added Yet'
    };

    list.unshift(newUser);
    saveHierarchyList(list);
    showAddUserForm = false;
    renderHierarchyPage(currentUser.role);
}

function exportUserSongs(userId) {
    const user = getHierarchyList().find(u => u.id === userId);
    if (!user) return;
    const csvContent = "data:text/csv;charset=utf-8,"
        + "Account Name,Role,Email,Total Songs,Royalty Share\n"
        + `"${user.name}","${user.role}","${user.email}",${user.songsCount},${user.revenueShare}%`;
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

function cycleUserState(userId) {
    const list = getHierarchyList();
    const user = list.find(u => u.id === userId);
    if (!user) return;

    const order = ['Active', 'Suspended', 'Draft'];
    const nextIdx = (order.indexOf(user.state) + 1) % order.length;
    user.state = order[nextIdx];
    saveHierarchyList(list);
    renderHierarchyPage(currentUser.role);
}

function migrateHierarchyUser(userId) {
    const list = getHierarchyList();
    const user = list.find(u => u.id === userId);
    if (!user) return;

    const newParent = prompt(`"${user.name}" ko kis Parent Admin/Label ke niche migrate karna hai?`, user.adminParent);
    if (newParent && newParent.trim()) {
        user.adminParent = newParent.trim();
        saveHierarchyList(list);
        renderHierarchyPage(currentUser.role);
    }
}

function viewUserHistory(userId) {
    const user = getHierarchyList().find(u => u.id === userId);
    if (!user) return;
    alert(`Account History — ${user.name}\n\n• Account Created: ${user.created}\n• Last Login: ${user.lastLogin}\n• Current State: ${user.state}\n• Total Songs Uploaded: ${user.songsCount}`);
}

function viewUserBankDetails(userId) {
    const user = getHierarchyList().find(u => u.id === userId);
    if (!user) return;
    alert(`Bank & Payout Details — ${user.name}\n\n• Bank Info: ${user.bankInfo}\n• Agreed Royalty Share: ${user.revenueShare}%`);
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