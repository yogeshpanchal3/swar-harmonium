// Swar Films - ISRC Management (Fresh 0 State + Real Pool Creator)
let showCreateIsrcModal = false;

function getIsrcPoolsList() {
    const saved = localStorage.getItem('swarFilmsIsrcPoolsV1');
    return saved ? JSON.parse(saved) : [];
}

function saveIsrcPoolsList(list) {
    localStorage.setItem('swarFilmsIsrcPoolsV1', JSON.stringify(list));
}

function renderIsrcPage(currentRole) {
    const pools = getIsrcPoolsList();
    const totalCodes = pools.reduce((s, p) => s + (Number(p.total) || 0), 0);
    const usedCodes = pools.reduce((s, p) => s + (Number(p.used) || 0), 0);
    const availableCodes = Math.max(0, totalCodes - usedCodes);

    const html = `
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-5">
            <div class="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
                <div class="text-xs text-gray-500 font-semibold">Total ISRC Codes</div>
                <div class="text-2xl font-bold text-gray-800 mt-1">${totalCodes.toLocaleString('en-IN')}</div>
            </div>
            <div class="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
                <div class="text-xs text-gray-500 font-semibold">Used / Assigned</div>
                <div class="text-2xl font-bold text-amber-600 mt-1">${usedCodes.toLocaleString('en-IN')}</div>
            </div>
            <div class="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
                <div class="text-xs text-gray-500 font-semibold">Available ISRC</div>
                <div class="text-2xl font-bold text-[#10b981] mt-1">${availableCodes.toLocaleString('en-IN')}</div>
            </div>
        </div>

        <div class="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <div class="flex items-center justify-between mb-4">
                <h3 class="text-base font-bold text-gray-800">ISRC Prefix Pools</h3>
                ${currentRole === 'super_admin' ? `
                    <button onclick="showCreateIsrcModal=true; renderIsrcPage(currentUser.role)"
                        class="px-4 py-2 rounded-lg bg-[#198754] text-white text-xs font-bold flex items-center gap-1.5">
                        <i class="fa-solid fa-plus"></i><span>Add ISRC Pool</span>
                    </button>
                ` : ''}
            </div>

            <div class="overflow-x-auto">
                <table class="w-full text-left border-collapse text-xs">
                    <thead>
                        <tr class="border-b border-gray-200 text-gray-700 font-bold">
                            <th class="py-3 px-3">Prefix</th>
                            <th class="py-3 px-3">Year</th>
                            <th class="py-3 px-3">Range</th>
                            <th class="py-3 px-3">Total</th>
                            <th class="py-3 px-3">Used</th>
                            <th class="py-3 px-3">Available</th>
                        </tr>
                    </thead>
                    <tbody class="divide-y divide-gray-100">
                        ${pools.length === 0 ? `
                            <tr>
                                <td colspan="6" class="py-12 text-center text-gray-400">Abhi koi ISRC pool add nahi kiya gaya hai (0 ISRC available).</td>
                            </tr>
                        ` : pools.map(p => `
                            <tr class="hover:bg-gray-50/70">
                                <td class="py-3.5 px-3 font-mono font-bold text-[#d63384]">${p.prefix}</td>
                                <td class="py-3.5 px-3">${p.year}</td>
                                <td class="py-3.5 px-3 font-mono">${p.startRange} &ndash; ${p.endRange}</td>
                                <td class="py-3.5 px-3 font-bold">${p.total}</td>
                                <td class="py-3.5 px-3 text-amber-600 font-semibold">${p.used}</td>
                                <td class="py-3.5 px-3 text-emerald-600 font-bold">${p.total - p.used}</td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
        </div>

        ${showCreateIsrcModal ? `
            <div onclick="showCreateIsrcModal=false; renderIsrcPage(currentUser.role)" class="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
                <div onclick="event.stopPropagation()" class="bg-white rounded-xl shadow-2xl max-w-md w-full p-6 space-y-4 text-xs">
                    <h4 class="font-bold text-base text-gray-800">Add New ISRC Pool</h4>
                    <form onsubmit="submitNewIsrcPool(event)" class="space-y-3">
                        <div>
                            <label class="block font-bold mb-1">Registrant Prefix *</label>
                            <input type="text" id="isrc_prefix" value="IN-5SK" required class="w-full px-3 py-2 border rounded-lg font-mono">
                        </div>
                        <div class="grid grid-cols-2 gap-3">
                            <div>
                                <label class="block font-bold mb-1">Start Designation *</label>
                                <input type="number" id="isrc_start" value="1" required class="w-full px-3 py-2 border rounded-lg">
                            </div>
                            <div>
                                <label class="block font-bold mb-1">End Designation *</label>
                                <input type="number" id="isrc_end" value="1000" required class="w-full px-3 py-2 border rounded-lg">
                            </div>
                        </div>
                        <div class="flex justify-end gap-2 pt-2">
                            <button type="button" onclick="showCreateIsrcModal=false; renderIsrcPage(currentUser.role)" class="px-4 py-2 rounded bg-gray-100">Cancel</button>
                            <button type="submit" class="px-5 py-2 rounded bg-[#198754] text-white font-bold">Save Pool</button>
                        </div>
                    </form>
                </div>
            </div>
        ` : ''}
    `;

    document.getElementById('mainContent').innerHTML = html;
}

function submitNewIsrcPool(e) {
    e.preventDefault();
    const prefix = document.getElementById('isrc_prefix').value.trim();
    const start = Number(document.getElementById('isrc_start').value) || 1;
    const end = Number(document.getElementById('isrc_end').value) || 1000;
    const total = Math.max(1, end - start + 1);

    const pools = getIsrcPoolsList();
    pools.unshift({
        id: 'POOL-' + Date.now(),
        prefix,
        year: '26',
        startRange: String(start).padStart(5, '0'),
        endRange: String(end).padStart(5, '0'),
        total,
        used: 0
    });
    saveIsrcPoolsList(pools);
    showCreateIsrcModal = false;
    renderIsrcPage(currentUser.role);
}
