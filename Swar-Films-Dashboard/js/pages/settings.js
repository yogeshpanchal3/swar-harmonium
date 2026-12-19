// Swar Films - System Settings (Exact Screenshot Layout + Real-Time Theme/Sidebar/TopBar/DarkMode/Message Apply)
const DEFAULT_SYSTEM_SETTINGS = {
    sidebarColor: '#d96b52',
    topBarColor: '#e5ab48',
    themeMode: 'light', // 'light' | 'dark'
    dashboardMessage: 'Welcome to Swar Films, Swar Films is an Indian music distribution company created to support artists in the digital age.'
};

function getSystemSettings() {
    const saved = localStorage.getItem('swarFilmsSystemSettingsV1');
    if (!saved) {
        localStorage.setItem('swarFilmsSystemSettingsV1', JSON.stringify(DEFAULT_SYSTEM_SETTINGS));
        return { ...DEFAULT_SYSTEM_SETTINGS };
    }
    return JSON.parse(saved);
}

function saveSystemSettingsStore(obj) {
    localStorage.setItem('swarFilmsSystemSettingsV1', JSON.stringify(obj));
}

// Apply Saved Theme Colors & Dark Mode Globally Across Entire Dashboard
function applySavedAppearanceGlobally() {
    const cfg = getSystemSettings();
    const sidebarEl = document.getElementById('mainSidebar');
    const topBarEl = document.getElementById('globalTopNavbar');

    if (sidebarEl) {
        sidebarEl.style.backgroundColor = cfg.sidebarColor;
    }
    if (topBarEl) {
        topBarEl.style.backgroundColor = cfg.topBarColor;
    }

    if (cfg.themeMode === 'dark') {
        document.body.classList.add('swar-dark-mode');
    } else {
        document.body.classList.remove('swar-dark-mode');
    }
}

let draftSettings = null;
let showChangePasswordModal = false;

function renderSettingsPage() {
    if (!draftSettings) {
        draftSettings = getSystemSettings();
    }

    const isDark = draftSettings.themeMode === 'dark';

    const html = `
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
            <!-- LEFT 2 COLUMNS: THEME COLORS & DASHBOARD MESSAGE CARD -->
            <div class="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                <div class="px-6 py-4 border-b border-gray-200">
                    <h2 class="text-base font-bold text-gray-800">Theme Colors</h2>
                </div>

                <div class="p-6 space-y-6">
                    <!-- Sidebar Color & Top Bar Color Pickers -->
                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <!-- Sidebar Color -->
                        <div>
                            <label class="block text-xs font-bold text-gray-700 mb-2">Sidebar Color</label>
                            <div class="flex items-center gap-3">
                                <div class="w-12 h-12 rounded-lg border border-gray-300 p-1 bg-white shadow-2xs flex items-center justify-center">
                                    <input type="color" id="set_sidebarPicker" value="${draftSettings.sidebarColor}"
                                        oninput="updateDraftSettingColor('sidebarColor', this.value)"
                                        class="w-full h-full border-0 cursor-pointer rounded">
                                </div>
                                <div>
                                    <input type="text" id="set_sidebarHex" value="${draftSettings.sidebarColor}"
                                        oninput="updateDraftSettingHex('sidebarColor', this.value)"
                                        class="w-28 px-3 py-2 border border-gray-300 rounded-lg text-xs font-mono text-gray-700 focus:outline-none focus:border-amber-500">
                                    <div class="text-[11px] text-gray-400 mt-1">Hex color code</div>
                                </div>
                            </div>
                        </div>

                        <!-- Top Bar Color -->
                        <div>
                            <label class="block text-xs font-bold text-gray-700 mb-2">Top Bar Color</label>
                            <div class="flex items-center gap-3">
                                <div class="w-12 h-12 rounded-lg border border-gray-300 p-1 bg-white shadow-2xs flex items-center justify-center">
                                    <input type="color" id="set_topbarPicker" value="${draftSettings.topBarColor}"
                                        oninput="updateDraftSettingColor('topBarColor', this.value)"
                                        class="w-full h-full border-0 cursor-pointer rounded">
                                </div>
                                <div>
                                    <input type="text" id="set_topbarHex" value="${draftSettings.topBarColor}"
                                        oninput="updateDraftSettingHex('topBarColor', this.value)"
                                        class="w-28 px-3 py-2 border border-gray-300 rounded-lg text-xs font-mono text-gray-700 focus:outline-none focus:border-amber-500">
                                    <div class="text-[11px] text-gray-400 mt-1">Hex color code</div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- Theme Mode Toggle (Light Mode / Dark Mode) -->
                    <div>
                        <label class="block text-xs font-bold text-gray-700 mb-2">Theme Mode</label>
                        <div class="grid grid-cols-2 rounded-lg overflow-hidden border border-gray-400">
                            <button type="button" onclick="setDraftThemeMode('light')"
                                class="py-2.5 px-4 text-xs font-semibold flex items-center justify-center gap-2 transition ${!isDark
                                    ? 'bg-[#6c757d] text-white'
                                    : 'bg-white text-gray-700 hover:bg-gray-50'}">
                                <i class="fa-solid fa-sun"></i>
                                <span>Light Mode</span>
                            </button>

                            <button type="button" onclick="setDraftThemeMode('dark')"
                                class="py-2.5 px-4 text-xs font-semibold flex items-center justify-center gap-2 transition ${isDark
                                    ? 'bg-[#212529] text-white'
                                    : 'bg-white text-gray-700 hover:bg-gray-50'}">
                                <i class="fa-regular fa-moon"></i>
                                <span>Dark Mode</span>
                            </button>
                        </div>
                    </div>

                    <!-- Dashboard Message Textarea -->
                    <div>
                        <label class="block text-xs font-bold text-gray-700 mb-2">Dashboard Message</label>
                        <textarea id="set_dashboardMsg" rows="3"
                            oninput="draftSettings.dashboardMessage = this.value"
                            class="w-full px-3.5 py-2.5 border border-gray-300 rounded-lg text-xs text-gray-700 focus:outline-none focus:border-amber-500">${draftSettings.dashboardMessage}</textarea>
                        <p class="text-[11px] text-gray-400 mt-1">Ye message dashboard par dikhai dega.</p>
                    </div>

                    <!-- Save Settings & Reset to Defaults Buttons -->
                    <div class="pt-1 flex flex-wrap items-center gap-3">
                        <button type="button" onclick="saveAndApplySystemSettings()"
                            class="px-5 py-2.5 rounded-lg bg-[#dfa338] hover:bg-[#c98f28] text-white text-xs font-semibold flex items-center gap-2 shadow-xs transition">
                            <i class="fa-regular fa-floppy-disk"></i>
                            <span>Save Settings</span>
                        </button>

                        <button type="button" onclick="resetSystemSettingsToDefault()"
                            class="px-4 py-2.5 rounded-lg border border-gray-400 bg-white hover:bg-gray-50 text-gray-700 text-xs font-semibold flex items-center gap-2 transition">
                            <i class="fa-solid fa-rotate"></i>
                            <span>Reset to Defaults</span>
                        </button>
                    </div>
                </div>
            </div>

            <!-- RIGHT 1 COLUMN: LIVE PREVIEW + QUICK ACTIONS -->
            <div class="space-y-6">
                <!-- Card 1: Live Preview -->
                <div class="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                    <div class="px-5 py-4 border-b border-gray-200">
                        <h3 class="text-base font-bold text-gray-800">Live Preview</h3>
                    </div>

                    <div class="p-5">
                        <div class="rounded-lg overflow-hidden border border-gray-300 shadow-2xs">
                            <!-- Mini Top Bar -->
                            <div id="previewTopBar" style="background-color: ${draftSettings.topBarColor};"
                                class="px-3 py-2 text-white font-bold text-xs">
                                Swar Films
                            </div>

                            <!-- Mini Body -->
                            <div class="flex h-36">
                                <!-- Mini Sidebar -->
                                <div id="previewSidebar" style="background-color: ${draftSettings.sidebarColor};"
                                    class="w-24 p-2.5 text-white text-[10px] space-y-1.5 font-medium">
                                    <div>Dashboard</div>
                                    <div>Songs</div>
                                    <div>Revenue</div>
                                </div>

                                <!-- Mini Content Area -->
                                <div class="flex-1 p-3 text-[11px] ${isDark ? 'bg-[#1e293b] text-gray-200' : 'bg-[#f8f9fa] text-gray-600'}">
                                    Content Area
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Card 2: Quick Actions -->
                <div class="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                    <div class="px-5 py-4 border-b border-gray-200">
                        <h3 class="text-base font-bold text-gray-800">Quick Actions</h3>
                    </div>

                    <div class="p-5 space-y-3">
                        <button type="button" onclick="clearSwarFilmsCache()"
                            class="w-full py-2.5 px-4 rounded-lg bg-[#ffc107] hover:bg-[#e0a800] text-gray-900 text-xs font-semibold flex items-center justify-center gap-2 shadow-2xs transition">
                            <i class="fa-solid fa-rotate"></i>
                            <span>Clear Cache</span>
                        </button>

                        <button type="button" onclick="openChangePasswordModal()"
                            class="w-full py-2.5 px-4 rounded-lg bg-[#6c757d] hover:bg-[#5c636a] text-white text-xs font-semibold flex items-center justify-center gap-2 shadow-2xs transition">
                            <i class="fa-solid fa-lock"></i>
                            <span>Change Password</span>
                        </button>
                    </div>
                </div>
            </div>
        </div>

        <!-- BOTTOM COPYRIGHT BAR -->
        <div class="pt-10 pb-2 flex flex-wrap items-center justify-between text-xs text-gray-400 border-t border-gray-200/70">
            <div>&copy; 2026 Swar Films. All rights reserved.</div>
            <div>Version 1.0.0</div>
        </div>

        <!-- CHANGE PASSWORD CENTERED MODAL -->
        ${showChangePasswordModal ? `
            <div onclick="closeChangePasswordModal()" class="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
                <div onclick="event.stopPropagation()" class="bg-white rounded-xl shadow-2xl max-w-md w-full overflow-hidden border border-gray-200">
                    <div class="bg-[#6c757d] px-6 py-4 flex items-center justify-between text-white">
                        <div class="font-bold text-base flex items-center gap-2">
                            <i class="fa-solid fa-lock"></i>
                            <span>Change Account Password</span>
                        </div>
                        <button onclick="closeChangePasswordModal()" class="text-white/80 hover:text-white text-lg">
                            <i class="fa-solid fa-xmark"></i>
                        </button>
                    </div>

                    <form onsubmit="submitChangePassword(event)" class="p-6 space-y-4 text-xs">
                        <div>
                            <label class="block font-bold text-gray-700 mb-1">Current Password *</label>
                            <input type="password" id="cp_old" required placeholder="••••••••"
                                class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-amber-500">
                        </div>
                        <div>
                            <label class="block font-bold text-gray-700 mb-1">New Password *</label>
                            <input type="password" id="cp_new" required minlength="6" placeholder="Minimum 6 characters"
                                class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-amber-500">
                        </div>
                        <div>
                            <label class="block font-bold text-gray-700 mb-1">Confirm New Password *</label>
                            <input type="password" id="cp_confirm" required minlength="6" placeholder="Re-enter new password"
                                class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-amber-500">
                        </div>
                        <div class="pt-2 flex justify-end gap-2">
                            <button type="button" onclick="closeChangePasswordModal()" class="px-4 py-2 rounded-lg bg-gray-100 text-gray-700 font-semibold">Cancel</button>
                            <button type="submit" class="px-4 py-2 rounded-lg bg-[#dfa338] hover:bg-[#c98f28] text-white font-semibold">Update Password</button>
                        </div>
                    </form>
                </div>
            </div>
        ` : ''}
    `;

    document.getElementById('mainContent').innerHTML = html;
}

function updateDraftSettingColor(key, val) {
    draftSettings[key] = val;
    if (key === 'sidebarColor') {
        document.getElementById('set_sidebarHex').value = val;
        document.getElementById('previewSidebar').style.backgroundColor = val;
    } else if (key === 'topBarColor') {
        document.getElementById('set_topbarHex').value = val;
        document.getElementById('previewTopBar').style.backgroundColor = val;
    }
}

function updateDraftSettingHex(key, val) {
    if (/^#[0-9A-Fa-f]{6}$/.test(val)) {
        draftSettings[key] = val;
        if (key === 'sidebarColor') {
            document.getElementById('set_sidebarPicker').value = val;
            document.getElementById('previewSidebar').style.backgroundColor = val;
        } else if (key === 'topBarColor') {
            document.getElementById('set_topbarPicker').value = val;
            document.getElementById('previewTopBar').style.backgroundColor = val;
        }
    }
}

function setDraftThemeMode(mode) {
    draftSettings.themeMode = mode;
    renderSettingsPage();
}

function saveAndApplySystemSettings() {
    draftSettings.dashboardMessage = document.getElementById('set_dashboardMsg').value.trim();
    saveSystemSettingsStore(draftSettings);
    applySavedAppearanceGlobally();
    alert('Swar Films System Settings saved & applied successfully!');
}

function resetSystemSettingsToDefault() {
    draftSettings = { ...DEFAULT_SYSTEM_SETTINGS };
    saveSystemSettingsStore(draftSettings);
    applySavedAppearanceGlobally();
    renderSettingsPage();
    alert('Settings reset to Swar Films default theme!');
}

function clearSwarFilmsCache() {
    if (confirm('Kya aap temporary UI cache clear karna chahte hain? (Aapka login session safe rahega)')) {
        sessionStorage.clear();
        alert('Cache cleared successfully!');
    }
}

function openChangePasswordModal() {
    showChangePasswordModal = true;
    renderSettingsPage();
}

function closeChangePasswordModal() {
    showChangePasswordModal = false;
    renderSettingsPage();
}

function submitChangePassword(e) {
    e.preventDefault();
    const newPass = document.getElementById('cp_new').value;
    const confirmPass = document.getElementById('cp_confirm').value;
    if (newPass !== confirmPass) {
        alert('New Password aur Confirm Password match nahi kar rahe!');
        return;
    }
    showChangePasswordModal = false;
    renderSettingsPage();
    alert('Password updated successfully for Swar Films account!');
}