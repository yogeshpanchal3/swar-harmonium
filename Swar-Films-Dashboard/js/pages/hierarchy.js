// Swar Films - All Hierarchy & User Management (No "Assign Under Parent" + Locked Modal + Fresh 0 State)
let hierarchySearchQuery = '';
let hierarchyRoleFilter = 'ALL';
let showAddUserModal = false;
let newUserModalRole = 'label';
let migrateUserModalId = null;

function getHierarchyUsersList() {
    const saved = localStorage.getItem('swarFilmsUsersV2');
    return saved ? JSON.parse(saved) : [];
}

function saveHierarchyUsersList(list) {
    localStorage.setItem('swarFilmsUsersV2', JSON.stringify(list));
}

function renderHierarchyPage(currentRole) {
    const allUsers = getHierarchyUsersList();
    const myBrand = (currentUser.brand || 'Swar Films').toLowerCase();

    // Scope users based on logged-in role
    let scopedUsers = allUsers;
    if (currentRole === 'admin') {
        scopedUsers = allUsers.filter(u =>
            (u.role === 'label' || u.role === 'sub_label') &&
            (u.adminParent || '').toLowerCase() === myBrand
        );
    } else if (currentRole === 'label') {
        scopedUsers = allUsers.filter(u =>
            u.role === 'sub_label' &&
            (u.labelParent || '').toLowerCase() === myBrand
        );
    }

    const filteredUsers = scopedUsers.filter(u => {
        const q = hierarchySearchQuery.toLowerCase();
        const matchesSearch = !q ||
            u.name.toLowerCase().includes(q) ||
            u.email.toLowerCase().includes(q) ||
            (u.pan && u.pan.toLowerCase().includes(q)) ||
            (u.phone && u.phone.includes(q));
        const matchesRole = hierarchyRoleFilter === 'ALL' || u.role === hierarchyRoleFilter;
        return matchesSearch && matchesRole;
    });

    const adminsCount = scopedUsers.filter(u => u.role === 'admin').length;
    const labelsCount = scopedUsers.filter(u => u.role === 'label').length;
    const subLabelsCount = scopedUsers.filter(u => u.role === 'sub_label').length;

    const migrateTarget = migrateUserModalId ? allUsers.find(u => u.id === migrateUserModalId) : null;

    // Allowed roles that currentRole can create
    let allowedRoles = [];
    if (currentRole === 'super_admin') {
        allowedRoles = [
            { val: 'admin', label: 'Admin' },
            { val: 'label', label: 'Label' },
            { val: 'sub_label', label: 'Sub-Label' }
        ];
    } else if (currentRole === 'admin') {
        allowedRoles = [
            { val: 'label', label: 'Label' },
            { val: 'sub_label', label: 'Sub-Label' }
        ];
    } else if (currentRole === 'label') {
        allowedRoles = [
            { val: 'sub_label', label: 'Sub-Label' }
        ];
    }

    if (!allowedRoles.some(r => r.val === newUserModalRole) && allowedRoles.length > 0) {
        newUserModalRole = allowedRoles[0].val;
    }

    const dynamicNameLabel = newUserModalRole === 'admin'
        ? 'Admin Name'
        : newUserModalRole === 'sub_label'
            ? 'Sub-Label Name'
            : 'Label Name';

    const html = `
        <!-- TOP SUMMARY CARDS -->
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-5">
            ${currentRole === 'super_admin' ? `
                <div class="bg-white rounded-xl p-5 shadow-sm border border-gray-100 flex items-center justify-between">
                    <div>
                        <div class="text-xs font-bold uppercase text-amber-600">Admins</div>
                        <div class="text-2xl font-bold text-gray-800 mt-1">${adminsCount}</div>
                    </div>
                    <div class="w-10 h-10 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center"><i class="fa-solid fa-user-shield"></i></div>
                </div>
            ` : ''}

            ${(currentRole === 'super_admin' || currentRole === 'admin') ? `
                <div class="bg-white rounded-xl p-5 shadow-sm border border-gray-100 flex items-center justify-between">
                    <div>
                        <div class="text-xs font-bold uppercase text-emerald-600">Labels</div>
                        <div class="text-2xl font-bold text-gray-800 mt-1">${labelsCount}</div>
                    </div>
                    <div class="w-10 h-10 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center"><i class="fa-solid fa-record-vinyl"></i></div>
                </div>
            ` : ''}

            <div class="bg-white rounded-xl p-5 shadow-sm border border-gray-100 flex items-center justify-between">
                <div>
                    <div class="text-xs font-bold uppercase text-sky-600">Sub-Labels</div>
                    <div class="text-2xl font-bold text-gray-800 mt-1">${subLabelsCount}</div>
                </div>
                <div class="w-10 h-10 rounded-lg bg-sky-50 text-sky-600 flex items-center justify-center"><i class="fa-solid fa-users"></i></div>
            </div>
        </div>

        <!-- MAIN HIERARCHY TABLE CARD -->
        <div class="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <div class="flex flex-wrap items-center justify-between gap-4 mb-5">
                <div class="flex flex-wrap items-center gap-2.5">
                    ${allowedRoles.length > 0 ? `
                        <button onclick="openAddUserModal()"
                            class="px-4 py-2 rounded-lg bg-[#198754] hover:bg-[#157347] text-white text-xs font-bold flex items-center gap-1.5 shadow-xs transition">
                            <i class="fa-solid fa-user-plus"></i>
                            <span>Add New User</span>
                        </button>
                    ` : ''}

                    <select onchange="hierarchyRoleFilter=this.value; renderHierarchyPage(currentUser.role)"
                        class="border border-gray-300 rounded-lg px-3 py-2 text-xs font-semibold bg-white text-gray-700">
                        <option value="ALL" ${hierarchyRoleFilter === 'ALL' ? 'selected' : ''}>All Roles</option>
                        ${currentRole === 'super_admin' ? `<option value="admin" ${hierarchyRoleFilter === 'admin' ? 'selected' : ''}>Admin</option>` : ''}
                        ${(currentRole === 'super_admin' || currentRole === 'admin') ? `<option value="label" ${hierarchyRoleFilter === 'label' ? 'selected' : ''}>Label</option>` : ''}
                        <option value="sub_label" ${hierarchyRoleFilter === 'sub_label' ? 'selected' : ''}>Sub-Label</option>
                    </select>
                </div>

                <div class="flex items-center gap-2 text-xs">
                    <label class="text-gray-600 font-medium">Search:</label>
                    <input type="text" value="${hierarchySearchQuery}" oninput="hierarchySearchQuery=this.value; renderHierarchyPage(currentUser.role)"
                        placeholder="Name, Email, PAN..."
                        class="border border-gray-300 rounded-lg px-3 py-1.5 w-56 focus:outline-none focus:border-emerald-500">
                </div>
            </div>

            <div class="overflow-x-auto">
                <table class="w-full text-left border-collapse text-xs">
                    <thead>
                        <tr class="bg-[#f8f9fa] border-b border-gray-200 text-gray-700 font-bold">
                            <th class="py-3.5 px-3">Account Name</th>
                            <th class="py-3.5 px-3">Role</th>
                            <th class="py-3.5 px-3">Email &amp; Phone</th>
                            <th class="py-3.5 px-3">PAN Card</th>
                            <th class="py-3.5 px-3">Status</th>
                            <th class="py-3.5 px-3 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody class="divide-y divide-gray-100">
                        ${filteredUsers.length === 0 ? `
                            <tr>
                                <td colspan="6" class="py-12 text-center text-gray-400">
                                    Abhi koi user account add nahi kiya gaya hai (0 accounts). "Add New User" button se account banayein.
                                </td>
                            </tr>
                        ` : filteredUsers.map(u => `
                            <tr class="hover:bg-gray-50/70 transition">
                                <td class="py-3.5 px-3 font-bold text-gray-800">${u.name}</td>
                                <td class="py-3.5 px-3">
                                    <span class="px-2.5 py-0.5 rounded text-[10px] font-bold uppercase ${u.role === 'admin' ? 'bg-amber-100 text-amber-800' : u.role === 'label' ? 'bg-emerald-100 text-emerald-800' : 'bg-cyan-100 text-cyan-800'}">
                                        ${u.role.replace('_', '-')}
                                    </span>
                                </td>
                                <td class="py-3.5 px-3">
                                    <div class="text-gray-700 font-medium">${u.email}</div>
                                    <div class="text-[11px] text-gray-400">${u.phone || '-'}</div>
                                </td>
                                <td class="py-3.5 px-3 font-mono font-bold text-gray-700">${u.pan || '-'}</td>
                                <td class="py-3.5 px-3">
                                    <select onchange="changeHierarchyUserStatus('${u.id}', this.value)"
                                        class="px-2.5 py-1 rounded text-[11px] font-bold border ${u.status === 'Active' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : u.status === 'Suspended' ? 'bg-red-50 text-red-700 border-red-200' : 'bg-gray-100 text-gray-700 border-gray-300'}">
                                        <option value="Active" ${u.status === 'Active' ? 'selected' : ''}>Active</option>
                                        <option value="Suspended" ${u.status === 'Suspended' ? 'selected' : ''}>Suspended</option>
                                        <option value="Draft" ${u.status === 'Draft' ? 'selected' : ''}>Draft</option>
                                    </select>
                                </td>
                                <td class="py-3.5 px-3 text-right space-x-1.5">
                                    <button onclick="jumpIntoDownlineUser('${u.id}')" title="Login / Jump into Panel"
                                        class="px-3 py-1.5 rounded bg-indigo-50 hover:bg-indigo-100 text-indigo-700 font-semibold">
                                        <i class="fa-solid fa-right-to-bracket mr-1"></i>Login As
                                    </button>
                                    ${currentRole === 'super_admin' ? `
                                        <button onclick="deleteHierarchyUser('${u.id}')" title="Delete User"
                                            class="px-2.5 py-1.5 rounded bg-red-50 hover:bg-red-100 text-red-600 font-semibold">
                                            <i class="fa-solid fa-trash-can"></i>
                                        </button>
                                    ` : ''}
                                </td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
        </div>

        <!-- ADD NEW USER MODAL (NO "Assign Under Parent" + WILL NOT CLOSE ON OUTSIDE CLICK) -->
        ${showAddUserModal ? `
            <div class="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
                <div class="bg-white rounded-xl shadow-2xl max-w-lg w-full max-h-[92vh] flex flex-col overflow-hidden border border-gray-200">
                    <!-- Modal Header -->
                    <div class="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
                        <h3 class="text-lg font-bold text-gray-800">Add New User</h3>
                        <button type="button" onclick="closeAddUserModal()" class="text-gray-400 hover:text-gray-700 text-xl">
                            <i class="fa-solid fa-xmark"></i>
                        </button>
                    </div>

                    <!-- Modal Form Body -->
                    <form onsubmit="submitAddNewHierarchyUser(event)" class="p-6 overflow-y-auto space-y-4 text-xs">
                        <!-- Full-width Account Role (Assign Under Parent Removed) -->
                        <div>
                            <label class="block font-bold text-gray-700 mb-1.5">Account Role <span class="text-red-500">*</span></label>
                            <select id="nu_role" required onchange="newUserModalRole=this.value; renderHierarchyPage(currentUser.role)"
                                class="w-full px-3.5 py-2.5 border border-gray-300 rounded-lg bg-white text-gray-800 font-medium focus:outline-none focus:border-amber-500">
                                ${allowedRoles.map(r => `<option value="${r.val}" ${newUserModalRole === r.val ? 'selected' : ''}>${r.label}</option>`).join('')}
                            </select>
                        </div>

                        <div>
                            <label class="block font-bold text-gray-700 mb-1.5">${dynamicNameLabel} <span class="text-red-500">*</span></label>
                            <input type="text" id="nu_name" required placeholder="Enter ${dynamicNameLabel}"
                                class="w-full px-3.5 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:border-amber-500">
                        </div>

                        <div>
                            <label class="block font-bold text-gray-700 mb-1.5">Email <span class="text-red-500">*</span></label>
                            <input type="email" id="nu_email" required placeholder="Enter email address"
                                class="w-full px-3.5 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:border-amber-500">
                        </div>

                        <div>
                            <label class="block font-bold text-gray-700 mb-1.5">Phone</label>
                            <input type="text" id="nu_phone" placeholder="Enter phone number"
                                class="w-full px-3.5 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:border-amber-500">
                        </div>

                        <div>
                            <label class="block font-bold text-gray-700 mb-1.5">PAN Card Number <span class="text-red-500">*</span></label>
                            <input type="text" id="nu_pan" required maxlength="10" oninput="this.value=this.value.toUpperCase()"
                                placeholder="E.G., ABCDE1234F"
                                class="w-full px-3.5 py-2.5 border-2 border-amber-400 rounded-lg font-mono uppercase focus:outline-none focus:border-amber-500">
                            <p class="text-[11px] text-amber-600 font-semibold mt-1">
                                <i class="fa-solid fa-circle-exclamation mr-1"></i>PAN Card is mandatory for TDS compliance
                            </p>
                        </div>

                        <div>
                            <label class="block font-bold text-gray-700 mb-1.5">Password <span class="text-red-500">*</span></label>
                            <input type="password" id="nu_password" required minlength="6"
                                class="w-full px-3.5 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:border-amber-500">
                            <p class="text-[11px] text-gray-400 mt-1">Minimum 6 characters</p>
                        </div>

                        <div>
                            <label class="block font-bold text-gray-700 mb-1.5">Confirm Password <span class="text-red-500">*</span></label>
                            <input type="password" id="nu_confirmPassword" required minlength="6"
                                class="w-full px-3.5 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:border-amber-500">
                        </div>

                        <div>
                            <label class="block font-bold text-gray-700 mb-1.5">Initial Status</label>
                            <select id="nu_status"
                                class="w-full px-3.5 py-2.5 border border-gray-300 rounded-lg bg-white text-gray-800 font-medium focus:outline-none focus:border-amber-500">
                                <option value="Active" selected>Active</option>
                                <option value="Draft">Draft</option>
                                <option value="Suspended">Suspended</option>
                            </select>
                        </div>

                        <!-- Footer Buttons (Only Cancel or Add User will close modal) -->
                        <div class="pt-3 border-t border-gray-100 flex items-center justify-end gap-2.5">
                            <button type="button" onclick="closeAddUserModal()"
                                class="px-5 py-2.5 rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold transition">
                                Cancel
                            </button>
                            <button type="submit"
                                class="px-5 py-2.5 rounded-lg bg-[#e5a93c] hover:bg-[#d3972c] text-white font-bold inline-flex items-center gap-1.5 shadow-xs transition">
                                <i class="fa-solid fa-user-plus"></i>
                                <span>Add User</span>
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        ` : ''}
    `;

    document.getElementById('mainContent').innerHTML = html;
}

function openAddUserModal() {
    showAddUserModal = true;
    renderHierarchyPage(currentUser.role);
}

function closeAddUserModal() {
    showAddUserModal = false;
    renderHierarchyPage(currentUser.role);
}

function submitAddNewHierarchyUser(e) {
    e.preventDefault();
    const role = document.getElementById('nu_role').value;
    const name = document.getElementById('nu_name').value.trim();
    const email = document.getElementById('nu_email').value.trim();
    const phone = document.getElementById('nu_phone').value.trim();
    const pan = document.getElementById('nu_pan').value.trim().toUpperCase();
    const pass = document.getElementById('nu_password').value;
    const confirmPass = document.getElementById('nu_confirmPassword').value;
    const status = document.getElementById('nu_status').value;

    const panRegex = /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/;
    if (!panRegex.test(pan)) {
        alert('Invalid PAN Card format! Kripya sahi 10-digit PAN daalein (jaise ABCDE1234F).');
        return;
    }

    if (pass !== confirmPass) {
        alert('Password aur Confirm Password match nahi kar rahe hain!');
        return;
    }

    const list = getHierarchyUsersList();
    if (list.some(u => u.email.toLowerCase() === email.toLowerCase())) {
        alert('Ye Email pehle se registered hai!');
        return;
    }

    // Automatically assign under currently logged-in parent account
    const creatorBrand = currentUser.brand || 'Swar Films';
    const adminParent = currentUser.role === 'admin' ? creatorBrand : 'Swar Films';
    const labelParent = currentUser.role === 'label' ? creatorBrand : '';

    list.unshift({
        id: 'USR-' + Date.now(),
        role: role,
        name: name,
        email: email,
        phone: phone,
        pan: pan,
        password: pass,
        status: status,
        adminParent: adminParent,
        labelParent: labelParent,
        createdAt: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })
    });

    saveHierarchyUsersList(list);
    showAddUserModal = false;
    renderHierarchyPage(currentUser.role);
    alert(`✓ ${name} (${role.replace('_', '-').toUpperCase()}) successfully add ho gaya hai!`);
}

function changeHierarchyUserStatus(userId, newStatus) {
    const list = getHierarchyUsersList();
    const u = list.find(x => x.id === userId);
    if (u) {
        u.status = newStatus;
        saveHierarchyUsersList(list);
    }
    renderHierarchyPage(currentUser.role);
}

function deleteHierarchyUser(userId) {
    if (!confirm('Kya aap is user account ko permanently delete karna chahte hain?')) return;
    const updated = getHierarchyUsersList().filter(u => u.id !== userId);
    saveHierarchyUsersList(updated);
    renderHierarchyPage(currentUser.role);
}

function jumpIntoDownlineUser(userId) {
    const u = getHierarchyUsersList().find(x => x.id === userId);
    if (!u) return;

    if (u.status === 'Suspended') {
        alert('Ye account Suspended hai. Pehle iska status Active karein.');
        return;
    }

    if (!sessionStorage.getItem('swarFilmsParentSession')) {
        sessionStorage.setItem('swarFilmsParentSession', JSON.stringify(currentUser));
    }

    currentUser = {
        role: u.role,
        brand: u.name,
        email: u.email
    };
    localStorage.setItem('swarFilmsCurrentUser', JSON.stringify(currentUser));
    location.reload();
}
