// Session Check
const currentUser = JSON.parse(localStorage.getItem('swarFilmsUser')) || {
    role: 'super_admin',
    email: 'owner@swarfilms.com',
    brand: 'Swar Films'
};

// Role-wise Menu Configuration
const ROLE_MENUS = {
    super_admin: [
        { id: 'dashboard', label: 'Dashboard', icon: 'fa-gauge-high' },
        { id: 'approvals', label: 'Approvals', icon: 'fa-circle-check' },
        { id: 'hierarchy', label: 'All Hierarchy', icon: 'fa-sitemap' },
        { id: 'admins', label: 'Admins', icon: 'fa-users-gear' },
        { id: 'songs', label: 'Songs', icon: 'fa-music' },
        { id: 'isrc', label: 'ISRC Management', icon: 'fa-hashtag' },
        { id: 'metadata', label: 'Metadata Manager', icon: 'fa-tags' },
        { id: 'revenue', label: 'Revenue', icon: 'fa-indian-rupee-sign' },
        { id: 'payouts', label: 'Payouts', icon: 'fa-wallet' },
        { id: 'payout_master', label: 'Payout Master', icon: 'fa-user-check' },
        { id: 'my_earnings', label: 'My Earnings', icon: 'fa-file-invoice-dollar' },
        { id: 'tickets', label: 'Support Tickets', icon: 'fa-headset' },
        { id: 'agreements', label: 'Agreement Mgmt', icon: 'fa-file-contract' },
        { id: 'settings', label: 'Settings', icon: 'fa-gear' },
        { id: 'logs', label: 'System Logs', icon: 'fa-clipboard-list' }
    ],
    admin: [
        { id: 'dashboard', label: 'Dashboard', icon: 'fa-gauge-high' },
        { id: 'hierarchy', label: 'My Labels & Sub-Labels', icon: 'fa-sitemap' },
        { id: 'songs', label: 'Songs', icon: 'fa-music' },
        { id: 'revenue', label: 'Revenue', icon: 'fa-indian-rupee-sign' },
        { id: 'payouts', label: 'Payouts', icon: 'fa-wallet' },
        { id: 'payout_master', label: 'Payout Master', icon: 'fa-user-check' },
        { id: 'my_earnings', label: 'My Earnings', icon: 'fa-file-invoice-dollar' },
        { id: 'tickets', label: 'Support Tickets', icon: 'fa-headset' }
    ],
    label: [
        { id: 'dashboard', label: 'Dashboard', icon: 'fa-gauge-high' },
        { id: 'upload_song', label: 'Upload Song', icon: 'fa-cloud-arrow-up' },
        { id: 'my_songs', label: 'My Songs', icon: 'fa-music' },
        { id: 'sub_label_songs', label: 'Sub-Label Songs', icon: 'fa-record-vinyl' },
        { id: 'hierarchy', label: 'My Sub-Labels', icon: 'fa-sitemap' },
        { id: 'my_earnings', label: 'My Earnings', icon: 'fa-file-invoice-dollar' },
        { id: 'payouts', label: 'Request Payout', icon: 'fa-wallet' },
        { id: 'payout_master', label: 'Payout Master', icon: 'fa-user-check' },
        { id: 'tickets', label: 'Support Tickets', icon: 'fa-headset' }
    ],
    sub_label: [
        { id: 'dashboard', label: 'Dashboard', icon: 'fa-gauge-high' },
        { id: 'upload_song', label: 'Upload Song', icon: 'fa-cloud-arrow-up' },
        { id: 'my_songs', label: 'My Songs', icon: 'fa-music' },
        { id: 'my_earnings', label: 'My Earnings', icon: 'fa-file-invoice-dollar' },
        { id: 'payouts', label: 'Withdrawals', icon: 'fa-wallet' },
        { id: 'tickets', label: 'Support Tickets', icon: 'fa-headset' }
    ]
};

const ROLE_TITLES = {
    super_admin: { badge: 'Admin Panel', title: 'Super Admin Dashboard', earnings: '₹11,617.18' },
    admin: { badge: 'Admin Panel', title: 'Admin Dashboard', earnings: '₹28,500.50' },
    label: { badge: 'Label Panel', title: 'Label Dashboard', earnings: '₹52,100.00' },
    sub_label: { badge: 'Sub-Label Panel', title: 'Sub-Label Dashboard', earnings: '₹15,560.00' }
};

let activeTab = 'dashboard';
window.swarActivePageId = 'dashboard';

function returnFromJumpedAccount() {
    const orig = localStorage.getItem('swarFilmsOriginalSession');
    if (orig) {
        localStorage.setItem('swarFilmsUser', orig);
        localStorage.removeItem('swarFilmsOriginalSession');
        window.location.reload();
    }
}

function applyRoleWiseDashboardCardsFilter() {
    if (!currentUser || !currentUser.role || currentUser.role === 'super_admin') return;
    if (activeTab !== 'dashboard') return;

    const role = currentUser.role;
    const main = document.getElementById('mainContent');
    if (!main) return;

    const allSongs = JSON.parse(localStorage.getItem('swarFilmsSongsCatalogV3') || '[]');
    const pendingCount = allSongs.filter(s => s.status === 'Pending Approval').length;

    main.querySelectorAll('div').forEach(card => {
        if (!card.className || typeof card.className !== 'string') return;
        if (!card.className.includes('rounded-xl') || !card.className.includes('bg-white')) return;
        if (card.querySelector('canvas')) return;

        const txt = (card.innerText || '').toUpperCase();
        if (!txt.includes('TOTAL ADMINS') &&
            !txt.includes('TOTAL LABELS') &&
            !txt.includes('TOTAL SUB-LABELS') &&
            !txt.includes('TOTAL SONGS') &&
            !txt.includes('PENDING APPROVALS') &&
            !txt.includes('COMPANY REVENUE') &&
            !txt.includes('NET') &&
            !txt.includes('ISRC AVAILABLE')) {
            return;
        }

        if (txt.includes('TOTAL ADMINS') || txt.includes('ISRC AVAILABLE') || txt.includes('COMPANY REVENUE')) {
            card.style.display = 'none';
            return;
        }

        if (role === 'admin') {
            if (txt.includes('PENDING APPROVALS')) {
                card.style.display = 'none';
            } else if (txt.includes('NET')) {
                card.querySelectorAll('div, span, p').forEach(el => {
                    if (el.children.length === 0 && (el.innerText || '').toUpperCase().includes('NET')) {
                        el.innerText = 'TOTAL REVENUE';
                    }
                });
            }
        } else if (role === 'label') {
            if (txt.includes('TOTAL LABELS') || txt.includes('PENDING APPROVALS')) {
                card.style.display = 'none';
            } else if (txt.includes('NET')) {
                card.querySelectorAll('div, span, p').forEach(el => {
                    if (el.children.length === 0 && (el.innerText || '').toUpperCase().includes('NET')) {
                        el.innerText = 'TOTAL REVENUE';
                    }
                });
            }
        } else if (role === 'sub_label') {
            if (txt.includes('TOTAL LABELS') || txt.includes('TOTAL SUB-LABELS')) {
                card.style.display = 'none';
            } else if (txt.includes('PENDING APPROVALS')) {
                card.querySelectorAll('div, span, p').forEach(el => {
                    if (el.children.length === 0 && (el.innerText || '').toUpperCase().includes('PENDING APPROVALS')) {
                        el.innerText = 'PENDING SONGS';
                    }
                    if (el.children.length === 0 && /^\d+$/.test((el.innerText || '').trim())) {
                        el.innerText = String(pendingCount);
                    }
                });
            } else if (txt.includes('NET')) {
                card.querySelectorAll('div, span, p').forEach(el => {
                    if (el.children.length === 0 && (el.innerText || '').toUpperCase().includes('NET')) {
                        el.innerText = 'MY REVENUE';
                    }
                });
            }
        }
    });

    main.querySelectorAll('h3, div, span').forEach(el => {
        if (el.children.length === 0 && (el.innerText || '').includes('Company Revenue Trend')) {
            el.innerText = el.innerText.replace('Company Revenue Trend', 'My Revenue Trend');
        }
    });
}

function initApp() {
    const info = ROLE_TITLES[currentUser.role] || ROLE_TITLES.super_admin;
    const displayBrand = currentUser.brand || 'Swar Films';
    const hasOriginalSession = !!localStorage.getItem('swarFilmsOriginalSession');

    document.getElementById('sidebarRoleBadge').innerText = info.badge;
    document.getElementById('pageTitle').innerText = info.title;

    if (document.getElementById('topNavbarUserLabel')) {
        const topContainer = document.getElementById('topNavbarUserLabel').parentElement;
        if (hasOriginalSession) {
            topContainer.innerHTML = `
                <button onclick="returnFromJumpedAccount()"
                    class="bg-red-600 hover:bg-red-700 text-white px-3 py-1.5 rounded-md text-xs font-bold flex items-center gap-1.5 shadow-sm transition mr-2">
                    <i class="fa-solid fa-arrow-rotate-left"></i>
                    <span>Return to Parent Panel</span>
                </button>
                <div class="w-8 h-8 rounded-full bg-white text-[#e5ab48] font-bold flex items-center justify-center text-sm shadow-2xs">
                    ${displayBrand.charAt(0).toUpperCase()}
                </div>
                <span id="topNavbarUserLabel">${displayBrand} (${currentUser.role.replace('_', ' ').toUpperCase()})</span>
            `;
        } else {
            document.getElementById('topNavbarUserLabel').innerText = `${displayBrand} (${currentUser.role.replace('_', ' ').toUpperCase()})`;
        }
    }

    if (typeof applySavedAppearanceGlobally === 'function') {
        applySavedAppearanceGlobally();
    }

    renderSidebar();
    navigateTo('dashboard');
}

function renderSidebar() {
    const menus = ROLE_MENUS[currentUser.role] || ROLE_MENUS.super_admin;
    const nav = document.getElementById('sidebarMenu');

    nav.innerHTML = menus.map(item => `
        <button type="button" onclick="navigateTo('${item.id}')"
            class="w-full flex items-center gap-3 px-5 py-2.5 text-left transition sidebar-item ${activeTab === item.id ? 'bg-swar-sidebar-active font-semibold' : 'text-white/90'}">
            <i class="fa-solid ${item.icon} w-4 text-center"></i>
            <span>${item.label}</span>
        </button>
    `).join('');
}

function navigateTo(pageId) {
    activeTab = pageId;
    window.swarActivePageId = pageId;
    renderSidebar();

    // Clear previous page content immediately so old page never flickers or sticks
    const mainEl = document.getElementById('mainContent');
    if (mainEl) mainEl.innerHTML = '';

    const info = ROLE_TITLES[currentUser.role];
    const headerRightSlot = document.getElementById('headerRightSlot');
    headerRightSlot.innerHTML = '';

    if (pageId === 'dashboard') {
        document.getElementById('pageIcon').className = 'fa-solid fa-crown text-yellow-500 text-xl';
        document.getElementById('pageTitle').innerText = currentUser.brand && currentUser.brand !== 'Swar Films'
            ? `${currentUser.brand} — ${info.title}`
            : info.title;
        document.getElementById('pageSubtitle').innerText = 'System Overview & My Earnings';

        renderDashboardHeaderControls(currentUser.role);
        renderOverviewPage(currentUser.role);
        applyRoleWiseDashboardCardsFilter();
    } else if (pageId === 'upload_song') {
        document.getElementById('pageIcon').className = 'hidden';
        document.getElementById('pageTitle').innerText = 'Upload New Song';
        document.getElementById('pageSubtitle').innerHTML = 'Complete all mandatory fields marked with <span class="text-red-500 font-bold">*</span>';

        headerRightSlot.innerHTML = `
            <button type="button" onclick="navigateTo('my_songs')" class="bg-[#6c757d] hover:bg-[#5c636a] text-white px-4 py-2 rounded-md text-xs font-semibold flex items-center gap-1.5 shadow-xs transition">
                <i class="fa-solid fa-arrow-left"></i>
                <span>Back to Songs</span>
            </button>
        `;
        renderUploadSongPage(currentUser.role);
    } else if (pageId === 'approvals' && currentUser.role === 'super_admin') {
        document.getElementById('pageIcon').className = 'hidden';
        document.getElementById('pageTitle').innerText = 'Approvals Queue';
        document.getElementById('pageSubtitle').innerText = 'Review and approve pending songs';
        renderApprovalsPage(currentUser.role);
    } else if (pageId === 'hierarchy') {
        document.getElementById('pageIcon').className = 'hidden';
        document.getElementById('pageTitle').innerText = 'Users Management';
        document.getElementById('pageSubtitle').innerText = 'Manage user accounts and states';

        if (currentUser.role !== 'sub_label') {
            headerRightSlot.innerHTML = `
                <button type="button" onclick="toggleAddUserForm()" class="bg-[#e5a93c] hover:bg-[#d3972c] text-white px-4 py-2 rounded-md shadow-sm flex items-center gap-2 text-xs font-semibold transition">
                    <i class="fa-solid fa-user-plus"></i>
                    <span>Add User</span>
                </button>
            `;
        }
        renderHierarchyPage(currentUser.role);
    } else if (pageId === 'admins' && currentUser.role === 'super_admin') {
        document.getElementById('pageIcon').className = 'hidden';
        document.getElementById('pageTitle').innerText = 'Admins Management';
        document.getElementById('pageSubtitle').innerText = '';

        headerRightSlot.innerHTML = `
            <button type="button" onclick="toggleAddAdminForm()" class="bg-[#e5a93c] hover:bg-[#d3972c] text-white px-4 py-2 rounded-md shadow-sm flex items-center gap-2 text-xs font-semibold transition">
                <i class="fa-solid fa-user-plus"></i>
                <span>Add Admin</span>
            </button>
        `;
        renderAdminsPage();
    } else if (pageId === 'songs' || pageId === 'my_songs' || pageId === 'sub_label_songs') {
        document.getElementById('pageIcon').className = 'hidden';

        let mode = 'all';
        if (pageId === 'my_songs') {
            document.getElementById('pageTitle').innerText = 'My Songs';
            document.getElementById('pageSubtitle').innerText = 'Songs uploaded directly under your account';
            mode = 'my_songs';
        } else if (pageId === 'sub_label_songs') {
            document.getElementById('pageTitle').innerText = 'Sub-Label Songs';
            document.getElementById('pageSubtitle').innerText = 'Catalog uploaded by your Sub-Labels';
            mode = 'sub_label_songs';
        } else {
            document.getElementById('pageTitle').innerText = 'Songs Management';
            document.getElementById('pageSubtitle').innerText = '';
            mode = 'all';
        }

        headerRightSlot.innerHTML = `
            <div class="flex items-center gap-2">
                ${(currentUser.role === 'label' || currentUser.role === 'sub_label') ? `
                    <button type="button" onclick="navigateTo('upload_song')" class="bg-[#e5a93c] hover:bg-[#d3972c] text-white px-3.5 py-2 rounded-md shadow-sm flex items-center gap-1.5 text-xs font-semibold transition">
                        <i class="fa-solid fa-plus"></i>
                        <span>Upload New Song</span>
                    </button>
                ` : ''}
                <button type="button" onclick="exportSelectedSongsCSV()" class="bg-[#58a883] hover:bg-[#499370] text-white px-4 py-2 rounded-md shadow-sm flex items-center gap-2 text-xs font-semibold transition">
                    <i class="fa-solid fa-file-excel"></i>
                    <span>Export Selected</span>
                </button>
            </div>
        `;
        renderSongsPage(currentUser.role, mode);
    } else if (pageId === 'isrc' && currentUser.role === 'super_admin') {
        document.getElementById('pageIcon').className = 'hidden';
        document.getElementById('pageTitle').innerText = 'ISRC Management';
        document.getElementById('pageSubtitle').innerText = 'Sequential ISRC pool & assignments';

        headerRightSlot.innerHTML = `
            <button type="button" onclick="openAddISRCModal()" class="bg-[#e5a93c] hover:bg-[#d3972c] text-white px-4 py-2 rounded-md shadow-sm flex items-center gap-2 text-xs font-semibold transition">
                <i class="fa-solid fa-plus"></i>
                <span>Add ISRC Range</span>
            </button>
        `;
        if (typeof renderISRCPage === 'function') {
            renderISRCPage();
        }
    } else if (pageId === 'metadata' && currentUser.role === 'super_admin') {
        document.getElementById('pageIcon').className = 'hidden';
        document.getElementById('pageTitle').innerText = 'Metadata Dropdown Manager';
        document.getElementById('pageSubtitle').innerText = 'Manage all dropdown values for song metadata fields';
        renderMetadataPage();
    } else if (pageId === 'revenue') {
        document.getElementById('pageIcon').className = 'hidden';
        document.getElementById('pageTitle').innerText = 'Revenue Management';
        document.getElementById('pageSubtitle').innerText = '';

        if (currentUser.role === 'super_admin' || currentUser.role === 'admin') {
            headerRightSlot.innerHTML = `
                <button type="button" onclick="openUploadRevenueModal()" class="bg-[#e5a93c] hover:bg-[#d3972c] text-white px-4 py-2 rounded-md shadow-sm flex items-center gap-2 text-xs font-semibold transition">
                    <i class="fa-solid fa-upload"></i>
                    <span>Upload Revenue File</span>
                </button>
            `;
        }
        renderRevenuePage();
    } else if (pageId === 'payouts') {
        document.getElementById('pageIcon').className = 'hidden';
        document.getElementById('pageTitle').innerText = 'Payout Management';
        document.getElementById('pageSubtitle').innerText = 'Generate and manage monthly payouts';

        if (currentUser.role === 'super_admin') {
            headerRightSlot.innerHTML = `
                <button type="button" onclick="openGeneratePayoutModal()" class="bg-[#1e62d0] hover:bg-[#1852b0] text-white px-4 py-2 rounded-md shadow-sm flex items-center gap-2 text-xs font-semibold transition">
                    <i class="fa-solid fa-calculator"></i>
                    <span>Generate Payout</span>
                </button>
            `;
        }
        renderPayoutsPage(currentUser.role);
    } else if (pageId === 'payout_master' && (currentUser.role === 'super_admin' || currentUser.role === 'admin' || currentUser.role === 'label')) {
        const subMap = {
            super_admin: `Pay Admins, Labels & Sub-Labels for ${payoutMasterSelectedPeriod}`,
            admin: `Pay Labels & Sub-Labels for ${payoutMasterSelectedPeriod}`,
            label: `Pay Sub-Labels for ${payoutMasterSelectedPeriod}`
        };
        document.getElementById('pageIcon').className = 'fa-solid fa-hand-holding-dollar text-gray-700 text-xl';
        document.getElementById('pageTitle').innerText = 'Payout Master';
        document.getElementById('pageSubtitle').innerText = subMap[currentUser.role] || '';

        headerRightSlot.innerHTML = `
            <select onchange="changePayoutMasterPeriod(this.value)" class="border border-gray-300 rounded-md px-3.5 py-2 bg-white text-xs font-semibold text-gray-700 shadow-2xs focus:outline-none">
                <option value="May 2026" ${payoutMasterSelectedPeriod === 'May 2026' ? 'selected' : ''}>May 2026</option>
                <option value="Oct 2026" ${payoutMasterSelectedPeriod === 'Oct 2026' ? 'selected' : ''}>Oct 2026</option>
                <option value="Nov 2026" ${payoutMasterSelectedPeriod === 'Nov 2026' ? 'selected' : ''}>Nov 2026</option>
                <option value="Dec 2026" ${payoutMasterSelectedPeriod === 'Dec 2026' ? 'selected' : ''}>Dec 2026</option>
            </select>
        `;
        renderPayoutMasterPage(currentUser.role);
    } else if (pageId === 'my_earnings') {
        const roleLabels = {
            super_admin: "Super Admin's earnings history",
            admin: "Admin's earnings history",
            label: "Label's earnings history",
            sub_label: "Sub-Label's earnings history"
        };
        document.getElementById('pageIcon').className = 'fa-solid fa-wallet text-gray-700 text-xl';
        document.getElementById('pageTitle').innerText = 'My Payout Details';
        document.getElementById('pageSubtitle').innerText = roleLabels[currentUser.role] || "Earnings history";

        headerRightSlot.innerHTML = `
            <div class="flex items-center gap-2">
                <button type="button" onclick="exportMyEarningsStatementCSV()" class="bg-[#58a883] hover:bg-[#499370] text-white px-3.5 py-2 rounded-md shadow-xs flex items-center gap-1.5 text-xs font-semibold transition">
                    <i class="fa-solid fa-file-excel"></i>
                    <span>Export CSV</span>
                </button>
                <button type="button" onclick="navigateTo('dashboard')" class="border border-blue-500 text-blue-600 hover:bg-blue-50 px-3.5 py-2 rounded-md flex items-center gap-1.5 text-xs font-semibold transition">
                    <i class="fa-solid fa-arrow-left"></i>
                    <span>Back to Dashboard</span>
                </button>
            </div>
        `;
        renderMyEarningsPage(currentUser.role);
    } else if (pageId === 'tickets') {
        activeViewingTicketId = null;
        document.getElementById('pageIcon').className = 'hidden';
        document.getElementById('pageTitle').innerText = 'Support Tickets';
        document.getElementById('pageSubtitle').innerText = 'Manage all support tickets';

        if (currentUser.role === 'label' || currentUser.role === 'sub_label') {
            headerRightSlot.innerHTML = `
                <button type="button" onclick="openNewTicketModal()" class="bg-[#dfa338] hover:bg-[#c98f28] text-white px-4 py-2 rounded-md text-xs font-semibold flex items-center gap-1.5 shadow-xs transition">
                    <i class="fa-solid fa-plus"></i>
                    <span>Raise Ticket</span>
                </button>
            `;
        }
        renderTicketsPage(currentUser.role);
    } else if (pageId === 'agreements' && currentUser.role === 'super_admin') {
        activeViewingAgreementId = null;
        document.getElementById('pageIcon').className = 'fa-solid fa-file-signature text-gray-700 text-xl';
        document.getElementById('pageTitle').innerText = 'Agreement Management';
        document.getElementById('pageSubtitle').innerText = 'View and manage all user agreements';

        headerRightSlot.innerHTML = `
            <button type="button" onclick="openSendAgreementModal()" class="bg-[#dfa338] hover:bg-[#c98f28] text-white px-4 py-2 rounded-md text-xs font-semibold flex items-center gap-1.5 shadow-xs transition">
                <i class="fa-solid fa-paper-plane"></i>
                <span>Send Agreement</span>
            </button>
        `;
        renderAgreementsPage(currentUser.role);
    } else if (pageId === 'settings') {
        draftSettings = null;
        document.getElementById('pageIcon').className = 'hidden';
        document.getElementById('pageTitle').innerText = 'System Settings';
        document.getElementById('pageSubtitle').innerText = 'Customize your system appearance';
        renderSettingsPage();
    } else {
        const menuObj = (ROLE_MENUS[currentUser.role] || []).find(m => m.id === pageId);
        document.getElementById('pageIcon').className = `fa-solid ${menuObj ? menuObj.icon : 'fa-folder'} text-[#d96b52] text-xl`;
        document.getElementById('pageTitle').innerText = menuObj ? menuObj.label : pageId.toUpperCase();
        document.getElementById('pageSubtitle').innerText = `Swar Films — ${info.badge}`;

        document.getElementById('mainContent').innerHTML = `
            <div class="bg-white rounded-lg p-8 shadow-sm border border-gray-200 text-center">
                <i class="fa-solid ${menuObj ? menuObj.icon : 'fa-code'} text-4xl text-[#d96b52] mb-3"></i>
                <h2 class="text-lg font-bold text-gray-800">${menuObj ? menuObj.label : pageId} Module</h2>
                <p class="text-sm text-gray-500 mt-1">Is page ki alag file (<code>js/pages/${pageId}.js</code>) agle step mein banayi jayegi.</p>
            </div>
        `;
    }
}

function logoutUser() {
    localStorage.removeItem('swarFilmsUser');
    localStorage.removeItem('swarFilmsOriginalSession');
    window.location.href = './index.html';
}

// Start App
initApp();
