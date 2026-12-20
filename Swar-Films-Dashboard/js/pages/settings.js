// Swar Films - System Settings & Fresh Production Zero-State Controller
const SWAR_FRESH_PRODUCTION_KEYS = [
    'swarFilmsUsersV2',
    'swarFilmsAdminsOnly',
    'swarFilmsSongsCatalogV3',
    'swarFilmsPendingApprovalsV2',
    'swarFilmsIsrcPoolsV1',
    'swarFilmsRevenueUploadsV1',
    'swarFilmsPayoutBatchesV1',
    'swarFilmsPayoutMasterV2',
    'swarFilmsCommissionRatesV2',
    'swarFilmsTicketsV1',
    'swarFilmsAgreementsV1'
];

// Auto-enforce clean 0 state on first visit to live production (preserves Metadata dropdowns & Login)
(function ensureFreshProductionZeroState() {
    if (!localStorage.getItem('swarFilmsProductionCleanBootV1')) {
        SWAR_FRESH_PRODUCTION_KEYS.forEach(k => localStorage.setItem(k, '[]'));
        localStorage.setItem('swarFilmsProductionCleanBootV1', 'true');
    }
})();

function getSystemSettingsConfig() {
    const saved = localStorage.getItem('swarFilmsSettingsV1');
    if (!saved) {
        const defaults = {
            platformName: 'Swar Films',
            supportEmail: 'support@swarfilms.com',
            defaultAdminCommission: 10,
            defaultLabelCommission: 10,
            defaultSubLabelCommission: 10,
            minWithdrawalAmount: 1000,
            tdsRateWithPan: 10,
            tdsRateWithoutPan: 20,
            requireWav3000px: true,
            autoAssignIsrcOnApprove: true
        };
        localStorage.setItem('swarFilmsSettingsV1', JSON.stringify(defaults));
        return defaults;
    }
    return JSON.parse(saved);
}

function saveSystemSettingsConfig(cfg) {
    localStorage.setItem('swarFilmsSettingsV1', JSON.stringify(cfg));
}

function renderSettingsPage(currentRole) {
    const cfg = getSystemSettingsConfig();

    const html = `
        <div class="space-y-6 max-w-4xl">
            <!-- FRESH PRODUCTION RESET CARD -->
            <div class="bg-white rounded-xl shadow-sm border border-red-200 overflow-hidden">
                <div class="bg-[#dc3545] px-6 py-4 text-white flex items-center justify-between">
                    <div class="font-bold text-sm flex items-center gap-2">
                        <i class="fa-solid fa-broom"></i>
                        <span>Production Fresh Reset (Make All Modules 0)</span>
                    </div>
                    <span class="text-[11px] bg-black/20 px-2.5 py-0.5 rounded font-semibold">Super Admin Control</span>
                </div>
                <div class="p-6 flex flex-wrap items-center justify-between gap-4 text-xs">
                    <div class="max-w-xl text-gray-600 leading-relaxed">
                        Is button par click karne se dashboard ke saare demo/test records (<strong>Admins, Labels, Sub-Labels, Songs, Approvals, ISRC Pools, Revenue, Payouts, Payout Master, Tickets, Agreements</strong>) turant <strong>0 / Empty</strong> ho jayenge. Metadata dropdowns (Languages, Genres, Moods) safe rahenge.
                    </div>
                    <button type="button" onclick="executeCompleteZeroReset()"
                        class="px-5 py-2.5 rounded-lg bg-[#dc3545] hover:bg-[#bb2d3b] text-white font-bold flex items-center gap-2 shadow-xs transition whitespace-nowrap">
                        <i class="fa-solid fa-rotate-left"></i>
                        <span>Reset Everything to 0 Now</span>
                    </button>
                </div>
            </div>

            <!-- GENERAL & FINANCIAL SETTINGS -->
            <form onsubmit="handleSaveGeneralSettings(event)" class="bg-white rounded-xl shadow-sm border border-gray-100 p-6 space-y-5 text-xs">
                <h3 class="text-base font-bold text-gray-800 border-b border-gray-100 pb-3">General Platform &amp; Financial Rules</h3>

                <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label class="block font-bold text-gray-700 mb-1">Platform Brand Name</label>
                        <input type="text" id="set_platformName" value="${cfg.platformName}" required
                            class="w-full px-3.5 py-2.5 border border-gray-300 rounded-lg">
                    </div>
                    <div>
                        <label class="block font-bold text-gray-700 mb-1">Official Support Email</label>
                        <input type="email" id="set_supportEmail" value="${cfg.supportEmail}" required
                            class="w-full px-3.5 py-2.5 border border-gray-300 rounded-lg">
                    </div>
                    <div>
                        <label class="block font-bold text-gray-700 mb-1">Minimum Payout Withdrawal (INR)</label>
                        <input type="number" id="set_minWithdraw" value="${cfg.minWithdrawalAmount}" required
                            class="w-full px-3.5 py-2.5 border border-gray-300 rounded-lg">
                    </div>
                    <div>
                        <label class="block font-bold text-gray-700 mb-1">TDS Deduction Rate (With PAN %)</label>
                        <input type="number" id="set_tdsPan" value="${cfg.tdsRateWithPan}" required
                            class="w-full px-3.5 py-2.5 border border-gray-300 rounded-lg">
                    </div>
                </div>

                <div class="pt-2 flex justify-end">
                    <button type="submit" class="px-6 py-2.5 rounded-lg bg-[#198754] hover:bg-[#157347] text-white font-semibold">
                        Save System Settings
                    </button>
                </div>
            </form>
        </div>
    `;

    document.getElementById('mainContent').innerHTML = html;
}

function handleSaveGeneralSettings(e) {
    e.preventDefault();
    const cfg = getSystemSettingsConfig();
    cfg.platformName = document.getElementById('set_platformName').value.trim();
    cfg.supportEmail = document.getElementById('set_supportEmail').value.trim();
    cfg.minWithdrawalAmount = Number(document.getElementById('set_minWithdraw').value) || 1000;
    cfg.tdsRateWithPan = Number(document.getElementById('set_tdsPan').value) || 10;
    saveSystemSettingsConfig(cfg);
    alert('✓ System Settings saved!');
}

function executeCompleteZeroReset() {
    if (!confirm('Kya aap poore dashboard ke saare test records ko 0 (bilkul fresh) karna chahte hain?')) return;
    SWAR_FRESH_PRODUCTION_KEYS.forEach(k => localStorage.setItem(k, '[]'));
    localStorage.setItem('swarFilmsProductionCleanBootV1', 'true');
    alert('✓ Dashboard bilkul fresh (0) ho gaya hai!');
    navigateTo('overview');
}
