// Swar Films - Admins Management (With Permanent Delete Option)
const DEFAULT_ADMINS = [
    {
        id: 'ADM-101',
        name: 'Swar Films',
        email: 'swarfilms3@gmail.com',
        phone: '9812045611',
        created: '15 Jan 2026',
        lastLogin: '29 May 2026 00:49',
        status: 'Active',
        revenueShare: 90,
        bankInfo: 'HDFC Bank • A/C: XXXX8812 • IFSC: HDFC0001234'
    }
];

function getAdminsList() {
    const saved = localStorage.getItem('swarFilmsAdminsOnly');
    if (!saved) {
        localStorage.setItem('swarFilmsAdminsOnly', JSON.stringify(DEFAULT_ADMINS));
        return DEFAULT_ADMINS;
    }
    return JSON.parse(saved);
}

function saveAdminsList(list) {
    localStorage.setItem('swarFilmsAdminsOnly', JSON.stringify(list));
}

let adminSearchQuery = '';
let adminEntriesLimit = 25;
let adminStatusFilter = 'ALL';
let showAddAdminModal = false;

function renderAdminsPage() {
    const allAdmins = getAdminsList();

    const totalCount = allAdmins.length;
    const activeCount = allAdmins.filter(a => a.status === 'Active').length;
    const inactiveCount = allAdmins.filter(a => a.status === 'Inactive').length;

    const filteredAdmins = allAdmins.filter(a => {
        const matchesStatus = adminStatusFilter === 'ALL' || a.status === adminStatusFilter;
        const q = adminSearchQuery.toLowerCase();
        const matchesSearch = !q ||
            a.name.toLowerCase().includes(q) ||
            a.email.toLowerCase().includes(q) ||
            (a.phone && a.phone.includes(q));
        return matchesStatus && matchesSearch;
    }).slice(0, adminEntriesLimit);

    const html = `
        <!-- 3 TOP KPI CARDS -->
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-5">
            <div onclick="setAdminStatusFilter('ALL')" class="cursor-pointer bg-white rounded-xl p-5 shadow-sm border ${adminStatusFilter === 'ALL' ? 'border-amber-400 ring-1 ring-amber-300' : 'border-gray-100'} flex items-center gap-4 hover:shadow transition">
                <div class="w-10 h-10 rounded-lg bg-amber-100 text-amber-600 flex items-center justify-center text-base">
                    <i class="fa-solid fa-users-gear"></i>
                </div>
                <div>
                    <div class="text-2xl font-bold text-gray-800 leading-tight">${totalCount}</div>
                    <div class="text-xs text-gray-500 font-medium">Total Admins</div>
                </div>
            </div>

            <div onclick="setAdminStatusFilter('Active')" class="cursor-pointer bg-white rounded-xl p-5 shadow-sm border ${adminStatusFilter === 'Active' ? 'border-emerald-400 ring-1 ring-emerald-300' : 'border-gray-100'} flex items-center gap-4 hover:shadow transition">
                <div class="w-10 h-10 rounded-lg bg-emerald-100 text-emerald-600 flex items-center justify-center text-base">
                    <i class="fa-solid fa-circle-check"></i>
                </div>
                <div>
                    <div class="text-2xl font-bold text-gray-800 leading-tight">${activeCount}</div>
                    <div class="text-xs text-gray-500 font-medium">Active</div>
                </div>
            </div>

            <div onclick="setAdminStatusFilter('Inactive')" class="cursor-pointer bg-white rounded-xl p-5 shadow-sm border ${adminStatusFilter === 'Inactive' ? 'border-red-400 ring-1 ring-red-300' : 'border-gray-100'} flex items-center gap-4 hover:shadow transition">
                <div class="w-10 h-10 rounded-lg bg-red-100 text-red-600 flex items-center justify-center text-base">
                    <i class="fa-solid fa-circle-xmark"></i>
                </div>
                <div>
                    <div class="text-2xl font-bold text-gray-800 leading-tight">${inactiveCount}</div>
                    <div class="text-xs text-gray-500 font-medium">Inactive</div>
                </div>
            </div>
        </div>

        <!-- ADD ADMIN FORM -->
        ${showAddAdminModal ? `
            <div class="bg-white rounded-xl p-5 shadow-md border border-amber-300">
                <div class="flex items-center justify-between mb-4 pb-2 border-b border-gray-100">
                    <h3 class="font-bold text-sm text-gray-800"><i class="fa-solid fa-user-plus text-[#e5a93c] mr-1.5"></i> Add New Admin</h3>
                    <button onclick="toggleAddAdminForm()" class="text-gray-400 hover:text-gray-600"><i class="fa-solid fa-xmark"></i></button>
                </div>
                <form onsubmit="submitNewAdmin(event)" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 text-xs">
                    <div>
                        <label class="block font-semibold text-gray-600 mb-1">Admin Name</label>
                        <input type="text" id="newAdm_name" placeholder="e.g. Raj Cine Production" required class="w-full px-3 py-2 border rounded-md focus:outline-none focus:border-amber-500">
                    </div>
                    <div>
                        <label class="block font-semibold text-gray-600 mb-1">Email</label>
                        <input type="email" id="newAdm_email" placeholder="admin@gmail.com" required class="w-full px-3 py-2 border rounded-md focus:outline-none focus:border-amber-500">
                    </div>
                    <div>
                        <label class="block font-semibold text-gray-600 mb-1">Phone</label>
                        <input type="text" id="newAdm_phone" placeholder="98120XXXXX" class="w-full px-3 py-2 border rounded-md focus:outline-none focus:border-amber-500">
                    </div>
                    <div>
                        <label class="block font-semibold text-gray-600 mb-1">Royalty Share (%)</label>
                        <input type="number" id="newAdm_share" min="1" max="100" value="90" required class="w-full px-3 py-2 border rounded-md focus:outline-none focus:border-amber-500">
                    </div>
                    <div>
                        <label class="block font-semibold text-gray-600 mb-1">Status</label>
                        <div class="flex gap-2">
                            <select id="newAdm_status" class="w-full px-2 py-2 border rounded-md bg-white">
                                <option value="Active">Active</option>
                                <option value="Inactive">Inactive</option>
                            </select>
                            <button type="submit" class="bg-[#198754] hover:bg-emerald-700 text-white font-semibold px-4 py-2 rounded-md">Save</button>
                        </div>
                    </div>
                </form>
            </div>
        ` : ''}

        <!-- MAIN ADMINS TABLE CARD -->
        <div class="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
            <div class="flex flex-wrap items-center justify-between gap-4 mb-5">
                <div class="flex items-center gap-2 text-xs text-gray-600">
                    <span>Show</span>
                    <select onchange="changeAdminLimit(this.value)" class="border border-gray-300 rounded-md px-2.5 py-1.5 bg-white font-medium text-gray-700 focus:outline-none">
                        <option value="25" ${adminEntriesLimit == 25 ? 'selected' : ''}>25</option>
                        <option value="50" ${adminEntriesLimit == 50 ? 'selected' : ''}>50</option>
                        <option value="100" ${adminEntriesLimit == 100 ? 'selected' : ''}>100</option>
                    </select>
                    <span>entries</span>
                </div>

                <div class="flex items-center gap-2 text-xs">
                    <label class="text-gray-600 font-medium">Search:</label>
                    <input type="text" value="${adminSearchQuery}" oninput="searchAdminsList(this.value)"
                        class="border border-gray-300 rounded-md px-3 py-1.5 w-52 focus:outline-none focus:border-amber-500">
                </div>
            </div>

            <div class="overflow-x-auto">
                <table class="w-full text-left border-collapse">
                    <thead>
                        <tr class="bg-[#f8f9fa] text-gray-700 text-[12px] font-bold border-b border-gray-200">
                            <th class="py-3 px-4">Name</th>
                            <th class="py-3 px-4">Email</th>
                            <th class="py-3 px-4">Phone</th>
                            <th class="py-3 px-4">Created</th>
                            <th class="py-3 px-4">Last Login</th>
                            <th class="py-3 px-4">Status</th>
                            <th class="py-3 px-4">Actions</th>
                        </tr>
                    </thead>
                    <tbody class="divide-y divide-gray-100 text-[12px]">
                        ${filteredAdmins.length === 0 ? `
                            <tr>
                                <td colspan="7" class="py-8 text-center text-gray-400">Koi Admin record nahi mila.</td>
                            </tr>
                        ` : filteredAdmins.map(adm => `
                            <tr class="hover:bg-gray-50/70 transition">
                                <td class="py-3.5 px-4 font-bold text-gray-800">${adm.name}</td>
                                <td class="py-3.5 px-4 text-gray-700">${adm.email}</td>
                                <td class="py-3.5 px-4 text-gray-700">${adm.phone || ''}</td>
                                <td class="py-3.5 px-4 text-gray-600">${adm.created}</td>
                                <td class="py-3.5 px-4 text-gray-600">${adm.lastLogin}</td>
                                <td class="py-3.5 px-4">
                                    ${adm.status === 'Active'
                                        ? '<span class="px-2.5 py-0.5 rounded text-[10px] font-bold bg-[#198754] text-white">Active</span>'
                                        : '<span class="px-2.5 py-0.5 rounded text-[10px] font-bold bg-[#dc3545] text-white">Inactive</span>'}
                                </td>
                                <td class="py-3.5 px-4">
                                    <div class="inline-flex rounded-md overflow-hidden shadow-sm">
                                        <!-- 1. View Details -->
                                        <button onclick="viewAdminDetails('${adm.id}')" title="View Admin Details"
                                            class="bg-[#0dcaf0] hover:bg-[#0bacce] text-gray-900 px-3 py-2 text-xs transition">
                                            <i class="fa-solid fa-eye"></i>
                                        </button>

                                        <!-- 2. Edit Admin -->
                                        <button onclick="editAdminRecord('${adm.id}')" title="Edit Admin"
                                            class="bg-[#ffc107] hover:bg-[#e0a800] text-gray-900 px-3 py-2 text-xs transition">
                                            <i class="fa-solid fa-pen-to-square"></i>
                                        </button>

                                        <!-- 3. Bank Info -->
                                        <button onclick="viewAdminBank('${adm.id}')" title="Bank & Payout Details"
                                            class="bg-[#212529] hover:bg-black text-white px-3 py-2 text-xs transition">
                                            <i class="fa-solid fa-landmark"></i>
                                        </button>

                                        <!-- 4. Toggle Active/Inactive -->
                                        <button onclick="toggleAdminActiveState('${adm.id}')" title="Activate / Deactivate Admin"
                                            class="bg-[#e5a93c] hover:bg-[#d3972c] text-white px-3 py-2 text-xs transition">
                                            <i class="fa-solid fa-ban"></i>
                                        </button>

                                        <!-- 5. Permanent Delete Admin -->
                                        <button onclick="deleteAdminRecord('${adm.id}')" title="Delete Admin Permanently"
                                            class="bg-[#dc3545] hover:bg-[#bb2d3b] text-white px-3 py-2 text-xs transition">
                                            <i class="fa-solid fa-trash-can"></i>
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>

            <div class="flex flex-wrap items-center justify-between gap-4 mt-5 pt-3 border-t border-gray-100 text-xs text-gray-600">
                <div>
                    Showing ${filteredAdmins.length > 0 ? 1 : 0} to ${filteredAdmins.length} of ${filteredAdmins.length} entries
                </div>

                <div class="inline-flex rounded-md overflow-hidden border border-gray-200">
                    <button class="px-3 py-1.5 bg-gray-100 text-gray-400 cursor-not-allowed">Previous</button>
                    <button class="px-3 py-1.5 bg-[#e5a93c] text-white font-semibold">1</button>
                    <button class="px-3 py-1.5 bg-gray-100 text-gray-500 hover:bg-gray-200">Next</button>
                </div>
            </div>
        </div>
    `;

    document.getElementById('mainContent').innerHTML = html;
}

function setAdminStatusFilter(status) {
    adminStatusFilter = status;
    renderAdminsPage();
}

function searchAdminsList(val) {
    adminSearchQuery = val;
    renderAdminsPage();
}

function changeAdminLimit(val) {
    adminEntriesLimit = Number(val);
    renderAdminsPage();
}

function toggleAddAdminForm() {
    showAddAdminModal = !showAddAdminModal;
    renderAdminsPage();
}

function submitNewAdmin(e) {
    e.preventDefault();
    const list = getAdminsList();
    const today = new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });

    list.push({
        id: 'ADM-' + (100 + list.length + 1),
        name: document.getElementById('newAdm_name').value.trim(),
        email: document.getElementById('newAdm_email').value.trim(),
        phone: document.getElementById('newAdm_phone').value.trim(),
        created: today,
        lastLogin: 'Never',
        status: document.getElementById('newAdm_status').value,
        revenueShare: Number(document.getElementById('newAdm_share').value),
        bankInfo: 'Pending Bank KYC'
    });

    saveAdminsList(list);
    showAddAdminModal = false;
    renderAdminsPage();
}

function viewAdminDetails(admId) {
    const adm = getAdminsList().find(a => a.id === admId);
    if (!adm) return;
    alert(`Admin Details — ${adm.name}\n\n• Email: ${adm.email}\n• Phone: ${adm.phone || 'N/A'}\n• Royalty Share: ${adm.revenueShare}%\n• Status: ${adm.status}\n• Created: ${adm.created}`);
}

function editAdminRecord(admId) {
    const list = getAdminsList();
    const adm = list.find(a => a.id === admId);
    if (!adm) return;

    const newName = prompt('Admin Name edit karein:', adm.name);
    if (newName === null) return;
    const newPhone = prompt('Phone Number edit karein:', adm.phone || '');
    if (newPhone === null) return;

    adm.name = newName.trim() || adm.name;
    adm.phone = newPhone.trim();
    saveAdminsList(list);
    renderAdminsPage();
}

function viewAdminBank(admId) {
    const adm = getAdminsList().find(a => a.id === admId);
    if (!adm) return;
    alert(`Admin Bank Details — ${adm.name}\n\n• Bank Info: ${adm.bankInfo}\n• Revenue Share: ${adm.revenueShare}%`);
}

function toggleAdminActiveState(admId) {
    const list = getAdminsList();
    const adm = list.find(a => a.id === admId);
    if (!adm) return;
    adm.status = adm.status === 'Active' ? 'Inactive' : 'Active';
    saveAdminsList(list);
    renderAdminsPage();
}

function deleteAdminRecord(admId) {
    const list = getAdminsList();
    const adm = list.find(a => a.id === admId);
    if (!adm) return;

    if (confirm(`WARNING: Kya aap Admin "${adm.name}" (${adm.email}) ko PERMANENTLY DELETE karna chahte hain?`)) {
        const updated = list.filter(a => a.id !== admId);
        saveAdminsList(updated);
        renderAdminsPage();
    }
}