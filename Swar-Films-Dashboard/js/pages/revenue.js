// Swar Films - Revenue Management (Song Ranking + Platform Breakdown + Admin/Label/Sub-Label Filters + 9-Column CSV)
let showUploadRevenueModal = false;
let selectedRevenueCsvFile = null;

// Filter & View States
let revActiveAnalyticsTab = 'top_songs'; // 'top_songs' | 'platforms' | 'entities' | 'entries'
let revFilterPlatform = 'ALL';
let revFilterPeriod = 'ALL';
let revFilterAdmin = 'ALL';
let revFilterLabel = 'ALL';
let revFilterSubLabel = 'ALL';
let revEntityTierFilter = 'ALL'; // 'ALL' | 'admin' | 'label' | 'sub_label'
let revSearchQuery = '';

function getRevenueUploadsList() {
    const saved = localStorage.getItem('swarFilmsRevenueUploadsV1');
    return saved ? JSON.parse(saved) : [];
}

function saveRevenueUploadsList(list) {
    localStorage.setItem('swarFilmsRevenueUploadsV1', JSON.stringify(list));
}

function getRevenueLineEntries() {
    const saved = localStorage.getItem('swarFilmsRevenueLinesV1');
    return saved ? JSON.parse(saved) : [];
}

function saveRevenueLineEntries(list) {
    localStorage.setItem('swarFilmsRevenueLinesV1', JSON.stringify(list));
}

// Helper: Resolve Song Title, Artist, Admin, Label & Sub-Label from ISRC / Catalog / Hierarchy
function resolveHierarchyForRevenueRow(row) {
    const songs = JSON.parse(localStorage.getItem('swarFilmsSongsCatalogV3') || '[]');
    const users = JSON.parse(localStorage.getItem('swarFilmsUsersV2') || '[]');

    const cleanRef = (row.ref || '').trim().toUpperCase();
    const matchedSong = songs.find(s => s.isrc && s.isrc.toUpperCase() === cleanRef);

    let songTitle = row.songTitle || (matchedSong ? matchedSong.title : (row.type === 'YouTube' ? 'YouTube Channel Revenue' : (row.type === 'IPRS' ? 'IPRS Royalty Claim' : `Track (${row.ref})`)));
    let artistName = row.artist || (matchedSong ? matchedSong.artist : '-');
    let adminName = row.adminName || '';
    let labelName = row.labelName || '';
    let subLabelName = row.subLabelName || '';

    if (matchedSong) {
        const uploader = (matchedSong.uploadedBy || '').trim();
        const uploaderUser = users.find(u => u.name.toLowerCase() === uploader.toLowerCase());

        if (matchedSong.ownerTier === 'sub_label') {
            subLabelName = uploader;
            labelName = matchedSong.parentLabel || (uploaderUser && uploaderUser.labelParent) || 'Direct Label';
            const parentLabelUser = users.find(u => u.name.toLowerCase() === labelName.toLowerCase());
            adminName = (parentLabelUser && parentLabelUser.adminParent) || (uploaderUser && uploaderUser.adminParent) || 'Swar Films';
        } else if (matchedSong.ownerTier === 'label') {
            labelName = uploader;
            adminName = (uploaderUser && uploaderUser.adminParent) || 'Swar Films';
        } else {
            adminName = uploader || 'Swar Films';
        }
    }

    return {
        ...row,
        songTitle,
        artistName,
        adminName: adminName || 'Swar Films (Direct)',
        labelName: labelName || 'Unassigned Label',
        subLabelName: subLabelName || '-'
    };
}

function renderRevenuePage(currentRole) {
    const uploads = getRevenueUploadsList();
    const rawLines = getRevenueLineEntries();
    const enrichedLines = rawLines.map(resolveHierarchyForRevenueRow);

    // Collect distinct filter options dynamically
    const allPlatforms = [...new Set(enrichedLines.map(r => r.platform).filter(Boolean))];
    const allPeriods = [...new Set(enrichedLines.map(r => r.period).filter(Boolean))];
    const allAdmins = [...new Set(enrichedLines.map(r => r.adminName).filter(Boolean))];
    const allLabels = [...new Set(enrichedLines.map(r => r.labelName).filter(v => v && v !== 'Unassigned Label'))];
    const allSubLabels = [...new Set(enrichedLines.map(r => r.subLabelName).filter(v => v && v !== '-'))];

    // Apply all active filters
    const filteredLines = enrichedLines.filter(r => {
        if (revFilterPlatform !== 'ALL' && (r.platform || '').toLowerCase() !== revFilterPlatform.toLowerCase()) return false;
        if (revFilterPeriod !== 'ALL' && (r.period || '').toLowerCase() !== revFilterPeriod.toLowerCase()) return false;
        if (revFilterAdmin !== 'ALL' && (r.adminName || '').toLowerCase() !== revFilterAdmin.toLowerCase()) return false;
        if (revFilterLabel !== 'ALL' && (r.labelName || '').toLowerCase() !== revFilterLabel.toLowerCase()) return false;
        if (revFilterSubLabel !== 'ALL' && (r.subLabelName || '').toLowerCase() !== revFilterSubLabel.toLowerCase()) return false;

        if (revSearchQuery.trim() !== '') {
            const q = revSearchQuery.toLowerCase();
            const match =
                (r.ref || '').toLowerCase().includes(q) ||
                (r.songTitle || '').toLowerCase().includes(q) ||
                (r.artistName || '').toLowerCase().includes(q) ||
                (r.platform || '').toLowerCase().includes(q) ||
                (r.adminName || '').toLowerCase().includes(q) ||
                (r.labelName || '').toLowerCase().includes(q) ||
                (r.subLabelName || '').toLowerCase().includes(q);
            if (!match) return false;
        }
        return true;
    });

    // KPI Metrics (Reflects active filters!)
    const totalRevenue = filteredLines.reduce((sum, r) => sum + (Number(r.amount) || 0), 0);
    const uniqueSongs = new Set(filteredLines.map(l => l.ref).filter(Boolean)).size;
    const uniquePlatforms = new Set(filteredLines.map(l => l.platform).filter(Boolean)).size;
    const totalEntriesCount = filteredLines.length;

    // 1. Aggregate Top Songs (Highest Revenue First)
    const songMap = {};
    filteredLines.forEach(r => {
        const key = r.ref || r.songTitle;
        if (!songMap[key]) {
            songMap[key] = {
                ref: r.ref,
                songTitle: r.songTitle,
                artistName: r.artistName,
                adminName: r.adminName,
                labelName: r.labelName,
                subLabelName: r.subLabelName,
                totalRevenue: 0,
                totalViews: 0,
                platforms: {}
            };
        }
        const amt = Number(r.amount) || 0;
        songMap[key].totalRevenue += amt;
        songMap[key].totalViews += (Number(r.views) || 0);
        const pName = r.platform || 'Other';
        songMap[key].platforms[pName] = (songMap[key].platforms[pName] || 0) + amt;
    });
    const rankedSongs = Object.values(songMap).sort((a, b) => b.totalRevenue - a.totalRevenue);

    // 2. Aggregate Platform Breakdown (Highest Revenue First)
    const platformMap = {};
    filteredLines.forEach(r => {
        const p = r.platform || 'Other';
        if (!platformMap[p]) {
            platformMap[p] = {
                platform: p,
                type: r.type,
                totalRevenue: 0,
                totalViews: 0,
                songsSet: new Set(),
                entriesCount: 0
            };
        }
        platformMap[p].totalRevenue += (Number(r.amount) || 0);
        platformMap[p].totalViews += (Number(r.views) || 0);
        if (r.ref) platformMap[p].songsSet.add(r.ref);
        platformMap[p].entriesCount++;
    });
    const rankedPlatforms = Object.values(platformMap).sort((a, b) => b.totalRevenue - a.totalRevenue);

    // 3. Aggregate Admin / Label / Sub-Label Leaderboard
    const entityList = [];
    const buildEntityGroup = (tier, fieldKey) => {
        const map = {};
        filteredLines.forEach(r => {
            const name = r[fieldKey];
            if (!name || name === '-' || name === 'Unassigned Label') return;
            if (!map[name]) {
                map[name] = {
                    tier,
                    name,
                    totalRevenue: 0,
                    songsSet: new Set(),
                    topSongTitle: '',
                    topSongRev: -1
                };
            }
            const amt = Number(r.amount) || 0;
            map[name].totalRevenue += amt;
            if (r.ref) map[name].songsSet.add(r.ref);
            if (amt > map[name].topSongRev) {
                map[name].topSongRev = amt;
                map[name].topSongTitle = r.songTitle;
            }
        });
        Object.values(map).forEach(item => entityList.push(item));
    };

    if (revEntityTierFilter === 'ALL' || revEntityTierFilter === 'admin') buildEntityGroup('Admin', 'adminName');
    if (revEntityTierFilter === 'ALL' || revEntityTierFilter === 'label') buildEntityGroup('Label', 'labelName');
    if (revEntityTierFilter === 'ALL' || revEntityTierFilter === 'sub_label') buildEntityGroup('Sub-Label', 'subLabelName');
    entityList.sort((a, b) => b.totalRevenue - a.totalRevenue);

    const hasActiveFilters = revFilterPlatform !== 'ALL' || revFilterPeriod !== 'ALL' || revFilterAdmin !== 'ALL' || revFilterLabel !== 'ALL' || revFilterSubLabel !== 'ALL' || revSearchQuery !== '';

    const html = `
        <!-- 4 TOP REVENUE KPI CARDS -->
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <div class="bg-white rounded-xl p-5 shadow-sm border border-gray-100 flex items-center gap-4">
                <div class="w-12 h-12 rounded-xl bg-amber-50 text-amber-500 flex items-center justify-center text-lg font-bold">₹</div>
                <div>
                    <div class="text-xs text-gray-500 font-medium">${hasActiveFilters ? 'Filtered Revenue' : 'Total Revenue'}</div>
                    <div class="text-2xl font-bold text-gray-800 mt-0.5">
                        ₹${totalRevenue.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </div>
                </div>
            </div>

            <div class="bg-white rounded-xl p-5 shadow-sm border border-gray-100 flex items-center gap-4">
                <div class="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center text-lg">
                    <i class="fa-solid fa-music"></i>
                </div>
                <div>
                    <div class="text-xs text-gray-500 font-medium">Songs with Revenue</div>
                    <div class="text-2xl font-bold text-gray-800 mt-0.5">${uniqueSongs.toLocaleString('en-IN')}</div>
                </div>
            </div>

            <div class="bg-white rounded-xl p-5 shadow-sm border border-gray-100 flex items-center gap-4">
                <div class="w-12 h-12 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center text-lg">
                    <i class="fa-solid fa-table-cells-large"></i>
                </div>
                <div>
                    <div class="text-xs text-gray-500 font-medium">Platforms</div>
                    <div class="text-2xl font-bold text-gray-800 mt-0.5">${uniquePlatforms}</div>
                </div>
            </div>

            <div class="bg-white rounded-xl p-5 shadow-sm border border-gray-100 flex items-center gap-4">
                <div class="w-12 h-12 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center text-lg">
                    <i class="fa-regular fa-file-lines"></i>
                </div>
                <div>
                    <div class="text-xs text-gray-500 font-medium">Revenue Entries</div>
                    <div class="text-2xl font-bold text-gray-800 mt-0.5">${totalEntriesCount.toLocaleString('en-IN')}</div>
                </div>
            </div>
        </div>

        <!-- SMART REVENUE FILTER BAR (Platform, Period, Admin, Label, Sub-Label, Search) -->
        <div class="bg-white rounded-xl shadow-sm border border-gray-100 p-5 space-y-4">
            <div class="flex flex-wrap items-center justify-between gap-2">
                <div class="text-xs font-bold text-gray-800 flex items-center gap-2">
                    <i class="fa-solid fa-filter text-[#e5a93c]"></i>
                    <span>Filter Revenue by Platform, Song, Admin, Label &amp; Sub-Label</span>
                </div>
                ${hasActiveFilters ? `
                    <button onclick="resetRevenueFilters()" class="text-xs font-bold text-red-600 hover:underline flex items-center gap-1">
                        <i class="fa-solid fa-rotate-left"></i><span>Reset Filters</span>
                    </button>
                ` : ''}
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3 text-xs">
                <div>
                    <label class="block font-semibold text-gray-500 mb-1">Platform</label>
                    <select onchange="revFilterPlatform=this.value; renderRevenuePage(currentUser.role)"
                        class="w-full px-3 py-2 border border-gray-300 rounded-lg bg-white font-medium text-gray-700">
                        <option value="ALL">All Platforms (YT, Spotify, Amazon...)</option>
                        ${[...new Set(['YouTube', 'Spotify', 'Amazon Music', 'JioSaavn', 'Apple Music', 'Gaana', 'IPRS', ...allPlatforms])].map(p => `
                            <option value="${p}" ${revFilterPlatform.toLowerCase() === p.toLowerCase() ? 'selected' : ''}>${p}</option>
                        `).join('')}
                    </select>
                </div>

                <div>
                    <label class="block font-semibold text-gray-500 mb-1">Period / Month</label>
                    <select onchange="revFilterPeriod=this.value; renderRevenuePage(currentUser.role)"
                        class="w-full px-3 py-2 border border-gray-300 rounded-lg bg-white font-medium text-gray-700">
                        <option value="ALL">All Periods</option>
                        ${allPeriods.map(per => `
                            <option value="${per}" ${revFilterPeriod === per ? 'selected' : ''}>${per}</option>
                        `).join('')}
                    </select>
                </div>

                <div>
                    <label class="block font-semibold text-gray-500 mb-1">Admin</label>
                    <select onchange="revFilterAdmin=this.value; renderRevenuePage(currentUser.role)"
                        class="w-full px-3 py-2 border border-gray-300 rounded-lg bg-white font-medium text-gray-700">
                        <option value="ALL">All Admins</option>
                        ${allAdmins.map(adm => `
                            <option value="${adm}" ${revFilterAdmin === adm ? 'selected' : ''}>${adm}</option>
                        `).join('')}
                    </select>
                </div>

                <div>
                    <label class="block font-semibold text-gray-500 mb-1">Label</label>
                    <select onchange="revFilterLabel=this.value; renderRevenuePage(currentUser.role)"
                        class="w-full px-3 py-2 border border-gray-300 rounded-lg bg-white font-medium text-gray-700">
                        <option value="ALL">All Labels</option>
                        ${allLabels.map(lbl => `
                            <option value="${lbl}" ${revFilterLabel === lbl ? 'selected' : ''}>${lbl}</option>
                        `).join('')}
                    </select>
                </div>

                <div>
                    <label class="block font-semibold text-gray-500 mb-1">Sub-Label</label>
                    <select onchange="revFilterSubLabel=this.value; renderRevenuePage(currentUser.role)"
                        class="w-full px-3 py-2 border border-gray-300 rounded-lg bg-white font-medium text-gray-700">
                        <option value="ALL">All Sub-Labels</option>
                        ${allSubLabels.map(sub => `
                            <option value="${sub}" ${revFilterSubLabel === sub ? 'selected' : ''}>${sub}</option>
                        `).join('')}
                    </select>
                </div>

                <div>
                    <label class="block font-semibold text-gray-500 mb-1">Search Song / ISRC</label>
                    <input type="text" value="${revSearchQuery}" oninput="revSearchQuery=this.value; renderRevenuePage(currentUser.role)"
                        placeholder="Song name, ISRC, Artist..."
                        class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-amber-500">
                </div>
            </div>
        </div>

        <!-- ANALYTICS VIEW TABS + TABLES -->
        <div class="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <div class="flex flex-wrap items-center justify-between gap-3 border-b border-gray-200 pb-4 mb-5">
                <div class="flex flex-wrap gap-2 text-xs font-bold">
                    <button onclick="revActiveAnalyticsTab='top_songs'; renderRevenuePage(currentUser.role)"
                        class="px-4 py-2 rounded-lg transition flex items-center gap-1.5 ${revActiveAnalyticsTab === 'top_songs' ? 'bg-[#e5a93c] text-white shadow-2xs' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}">
                        <i class="fa-solid fa-trophy"></i>
                        <span>Top Earning Songs (${rankedSongs.length})</span>
                    </button>

                    <button onclick="revActiveAnalyticsTab='platforms'; renderRevenuePage(currentUser.role)"
                        class="px-4 py-2 rounded-lg transition flex items-center gap-1.5 ${revActiveAnalyticsTab === 'platforms' ? 'bg-[#e5a93c] text-white shadow-2xs' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}">
                        <i class="fa-solid fa-chart-pie"></i>
                        <span>Platform Breakdown (${rankedPlatforms.length})</span>
                    </button>

                    <button onclick="revActiveAnalyticsTab='entities'; renderRevenuePage(currentUser.role)"
                        class="px-4 py-2 rounded-lg transition flex items-center gap-1.5 ${revActiveAnalyticsTab === 'entities' ? 'bg-[#e5a93c] text-white shadow-2xs' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}">
                        <i class="fa-solid fa-sitemap"></i>
                        <span>Admin / Label / Sub-Label Revenue (${entityList.length})</span>
                    </button>

                    <button onclick="revActiveAnalyticsTab='entries'; renderRevenuePage(currentUser.role)"
                        class="px-4 py-2 rounded-lg transition flex items-center gap-1.5 ${revActiveAnalyticsTab === 'entries' ? 'bg-[#e5a93c] text-white shadow-2xs' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}">
                        <i class="fa-solid fa-list"></i>
                        <span>Recent Revenue Entries (${filteredLines.length})</span>
                    </button>
                </div>

                ${revActiveAnalyticsTab === 'entities' ? `
                    <select onchange="revEntityTierFilter=this.value; renderRevenuePage(currentUser.role)"
                        class="border border-gray-300 rounded-lg px-3 py-1.5 text-xs font-bold bg-white text-gray-700">
                        <option value="ALL" ${revEntityTierFilter === 'ALL' ? 'selected' : ''}>All Tiers (Admin + Label + Sub-Label)</option>
                        <option value="admin" ${revEntityTierFilter === 'admin' ? 'selected' : ''}>Admins Only</option>
                        <option value="label" ${revEntityTierFilter === 'label' ? 'selected' : ''}>Labels Only</option>
                        <option value="sub_label" ${revEntityTierFilter === 'sub_label' ? 'selected' : ''}>Sub-Labels Only</option>
                    </select>
                ` : ''}
            </div>

            <!-- TAB 1: TOP EARNING SONGS (HIGHEST TO LOWEST) -->
            ${revActiveAnalyticsTab === 'top_songs' ? `
                <div class="overflow-x-auto">
                    <table class="w-full text-left border-collapse text-xs">
                        <thead>
                            <tr class="border-b border-gray-200 text-gray-600 font-bold">
                                <th class="py-3 px-3 w-12">Rank</th>
                                <th class="py-3 px-3">Song Details &amp; ISRC</th>
                                <th class="py-3 px-3">Hierarchy (Admin / Label / Sub-Label)</th>
                                <th class="py-3 px-3">Platform-Wise Earnings</th>
                                <th class="py-3 px-3 text-right">Total Views / Units</th>
                                <th class="py-3 px-3 text-right">Total Revenue</th>
                            </tr>
                        </thead>
                        <tbody class="divide-y divide-gray-100">
                            ${rankedSongs.length === 0 ? `
                                <tr>
                                    <td colspan="6" class="py-12 text-center text-gray-400">
                                        Abhi koi revenue data nahi hai (₹0.00). Upar "Upload Revenue File" button se 9-column CSV upload karein.
                                    </td>
                                </tr>
                            ` : rankedSongs.map((s, idx) => {
                                const platformBadges = Object.entries(s.platforms)
                                    .sort((a, b) => b[1] - a[1])
                                    .map(([pName, pAmt]) => `
                                        <span class="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold bg-blue-50 text-blue-800 border border-blue-100">
                                            ${pName}: ₹${pAmt.toFixed(2)}
                                        </span>
                                    `).join(' ');

                                return `
                                    <tr class="hover:bg-gray-50/70 align-top">
                                        <td class="py-3.5 px-3 font-bold">
                                            <span class="px-2 py-1 rounded ${idx === 0 ? 'bg-amber-400 text-gray-900' : idx === 1 ? 'bg-gray-200 text-gray-800' : idx === 2 ? 'bg-orange-200 text-orange-900' : 'bg-gray-100 text-gray-600'}">
                                                #${idx + 1}
                                            </span>
                                        </td>
                                        <td class="py-3.5 px-3">
                                            <div class="font-bold text-gray-800 text-[13px]">${s.songTitle}</div>
                                            <div class="text-[11px] text-gray-500 mt-0.5">Artist: <strong>${s.artistName}</strong> &bull; <span class="font-mono text-[#d63384] font-semibold">${s.ref}</span></div>
                                        </td>
                                        <td class="py-3.5 px-3 text-[11px] space-y-0.5">
                                            <div><span class="text-gray-400">Admin:</span> <strong class="text-gray-700">${s.adminName}</strong></div>
                                            <div><span class="text-gray-400">Label:</span> <strong class="text-gray-700">${s.labelName}</strong></div>
                                            ${s.subLabelName && s.subLabelName !== '-' ? `<div><span class="text-gray-400">Sub-Label:</span> <strong class="text-cyan-700">${s.subLabelName}</strong></div>` : ''}
                                        </td>
                                        <td class="py-3.5 px-3 max-w-xs">
                                            <div class="flex flex-wrap gap-1">${platformBadges}</div>
                                        </td>
                                        <td class="py-3.5 px-3 text-right font-medium text-gray-700">
                                            ${s.totalViews.toLocaleString('en-IN')}
                                        </td>
                                        <td class="py-3.5 px-3 text-right font-bold text-[#10b981] text-sm">
                                            ₹${s.totalRevenue.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                                        </td>
                                    </tr>
                                `;
                            }).join('')}
                        </tbody>
                    </table>
                </div>
            ` : ''}

            <!-- TAB 2: PLATFORM-WISE BREAKDOWN (YT, SPOTIFY, AMAZON, JIOSAAVN, ETC.) -->
            ${revActiveAnalyticsTab === 'platforms' ? `
                <div class="overflow-x-auto">
                    <table class="w-full text-left border-collapse text-xs">
                        <thead>
                            <tr class="border-b border-gray-200 text-gray-600 font-bold">
                                <th class="py-3 px-3">Rank</th>
                                <th class="py-3 px-3">Platform Name</th>
                                <th class="py-3 px-3">Category</th>
                                <th class="py-3 px-3 text-center">Monetized Songs</th>
                                <th class="py-3 px-3 text-right">Total Views / Streams</th>
                                <th class="py-3 px-3 text-right">Share (%)</th>
                                <th class="py-3 px-3 text-right">Total Platform Revenue</th>
                            </tr>
                        </thead>
                        <tbody class="divide-y divide-gray-100">
                            ${rankedPlatforms.length === 0 ? `
                                <tr>
                                    <td colspan="7" class="py-12 text-center text-gray-400">Abhi kisi platform ka revenue data nahi hai (₹0.00).</td>
                                </tr>
                            ` : rankedPlatforms.map((p, idx) => {
                                const sharePct = totalRevenue > 0 ? ((p.totalRevenue / totalRevenue) * 100).toFixed(1) : '0.0';
                                return `
                                    <tr class="hover:bg-gray-50/70">
                                        <td class="py-3.5 px-3 font-bold text-gray-600">#${idx + 1}</td>
                                        <td class="py-3.5 px-3 font-bold text-gray-800 text-sm">${p.platform}</td>
                                        <td class="py-3.5 px-3"><span class="px-2 py-0.5 rounded text-[10px] font-bold bg-blue-50 text-blue-700">${p.type}</span></td>
                                        <td class="py-3.5 px-3 text-center font-semibold text-gray-700">${p.songsSet.size}</td>
                                        <td class="py-3.5 px-3 text-right text-gray-700">${p.totalViews.toLocaleString('en-IN')}</td>
                                        <td class="py-3.5 px-3 text-right font-semibold text-amber-600">${sharePct}%</td>
                                        <td class="py-3.5 px-3 text-right font-bold text-[#10b981] text-sm">
                                            ₹${p.totalRevenue.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                                        </td>
                                    </tr>
                                `;
                            }).join('')}
                        </tbody>
                    </table>
                </div>
            ` : ''}

            <!-- TAB 3: ADMIN / LABEL / SUB-LABEL REVENUE LEADERBOARD -->
            ${revActiveAnalyticsTab === 'entities' ? `
                <div class="overflow-x-auto">
                    <table class="w-full text-left border-collapse text-xs">
                        <thead>
                            <tr class="border-b border-gray-200 text-gray-600 font-bold">
                                <th class="py-3 px-3">Rank</th>
                                <th class="py-3 px-3">Account Name</th>
                                <th class="py-3 px-3">Tier</th>
                                <th class="py-3 px-3 text-center">Earning Songs Count</th>
                                <th class="py-3 px-3">Highest Earning Song</th>
                                <th class="py-3 px-3 text-right">Total Revenue Generated</th>
                            </tr>
                        </thead>
                        <tbody class="divide-y divide-gray-100">
                            ${entityList.length === 0 ? `
                                <tr>
                                    <td colspan="6" class="py-12 text-center text-gray-400">Abhi kisi Admin, Label ya Sub-Label ka revenue record nahi hai (₹0.00).</td>
                                </tr>
                            ` : entityList.map((ent, idx) => `
                                <tr class="hover:bg-gray-50/70">
                                    <td class="py-3.5 px-3 font-bold text-gray-600">#${idx + 1}</td>
                                    <td class="py-3.5 px-3 font-bold text-gray-800 text-[13px]">${ent.name}</td>
                                    <td class="py-3.5 px-3">
                                        <span class="px-2.5 py-0.5 rounded text-[10px] font-bold uppercase ${ent.tier === 'Admin' ? 'bg-amber-100 text-amber-800' : ent.tier === 'Label' ? 'bg-emerald-100 text-emerald-800' : 'bg-cyan-100 text-cyan-800'}">
                                            ${ent.tier}
                                        </span>
                                    </td>
                                    <td class="py-3.5 px-3 text-center font-bold text-indigo-700">${ent.songsSet.size} Songs</td>
                                    <td class="py-3.5 px-3 text-gray-700">
                                        <span class="font-semibold">${ent.topSongTitle}</span>
                                        <span class="text-[11px] text-emerald-600 font-bold ml-1">(₹${ent.topSongRev.toFixed(2)})</span>
                                    </td>
                                    <td class="py-3.5 px-3 text-right font-bold text-[#10b981] text-sm">
                                        ₹${ent.totalRevenue.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                                    </td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                </div>
            ` : ''}

            <!-- TAB 4: RECENT REVENUE ENTRIES -->
            ${revActiveAnalyticsTab === 'entries' ? `
                <div class="overflow-x-auto">
                    <table class="w-full text-left border-collapse text-xs">
                        <thead>
                            <tr class="border-b border-gray-200 text-gray-600 font-bold">
                                <th class="py-3.5 px-3">ISRC / Channel</th>
                                <th class="py-3.5 px-3">Song / Account</th>
                                <th class="py-3.5 px-3">Type</th>
                                <th class="py-3.5 px-3">Platform</th>
                                <th class="py-3.5 px-3">Period</th>
                                <th class="py-3.5 px-3 text-right">Views / Units</th>
                                <th class="py-3.5 px-3 text-right">Net Revenue</th>
                                <th class="py-3.5 px-3">Processed</th>
                            </tr>
                        </thead>
                        <tbody class="divide-y divide-gray-100">
                            ${filteredLines.length === 0 ? `
                                <tr>
                                    <td colspan="8" class="py-12 text-center text-gray-400">
                                        Abhi koi revenue entry nahi hai (₹0.00). Upar "Upload Revenue File" button se 9-column CSV upload karein.
                                    </td>
                                </tr>
                            ` : filteredLines.slice(0, 150).map(row => `
                                <tr class="hover:bg-gray-50/70">
                                    <td class="py-3.5 px-3 font-mono font-bold text-[#d63384]">${row.ref}</td>
                                    <td class="py-3.5 px-3">
                                        <div class="font-bold text-gray-800">${row.songTitle}</div>
                                        <div class="text-[10px] text-gray-500">${row.adminName} &rarr; ${row.labelName}</div>
                                    </td>
                                    <td class="py-3.5 px-3">
                                        <span class="px-2.5 py-0.5 rounded text-[10px] font-bold ${row.type === 'YouTube' ? 'bg-red-100 text-red-700' : row.type === 'IPRS' ? 'bg-purple-100 text-purple-700' : 'bg-amber-100 text-amber-800'}">
                                            ${row.type}
                                        </span>
                                    </td>
                                    <td class="py-3.5 px-3">
                                        <span class="px-2.5 py-0.5 rounded text-[10px] font-bold bg-blue-50 text-blue-700">${row.platform}</span>
                                    </td>
                                    <td class="py-3.5 px-3 text-gray-700 font-medium">${row.period}</td>
                                    <td class="py-3.5 px-3 text-right text-gray-600">${Number(row.views || 0).toLocaleString('en-IN')}</td>
                                    <td class="py-3.5 px-3 text-right font-bold text-[#10b981]">₹${Number(row.amount).toFixed(2)}</td>
                                    <td class="py-3.5 px-3 text-gray-500">${row.processedShort}</td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                </div>
            ` : ''}
        </div>

        <!-- REVENUE HISTORY (UPLOADED CSV BATCHES) -->
        <div class="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <h3 class="text-base font-bold text-gray-800 mb-4">Revenue History</h3>
            <div class="overflow-x-auto">
                <table class="w-full text-left border-collapse text-xs">
                    <thead>
                        <tr class="border-b border-gray-200 text-gray-600 font-bold">
                            <th class="py-3 px-3">File Name</th>
                            <th class="py-3 px-3">Period</th>
                            <th class="py-3 px-3">Rows Processed</th>
                            <th class="py-3 px-3">Total Net Revenue</th>
                            <th class="py-3 px-3">Uploaded Date</th>
                            <th class="py-3 px-3">Status</th>
                        </tr>
                    </thead>
                    <tbody class="divide-y divide-gray-100">
                        ${uploads.length === 0 ? `
                            <tr>
                                <td colspan="6" class="py-8 text-center text-gray-400">No CSV files uploaded yet.</td>
                            </tr>
                        ` : uploads.map(u => `
                            <tr class="hover:bg-gray-50/70">
                                <td class="py-3.5 px-3 font-semibold text-gray-800"><i class="fa-regular fa-file-excel text-emerald-600 mr-1.5"></i>${u.fileName}</td>
                                <td class="py-3.5 px-3 text-gray-700">${u.period}</td>
                                <td class="py-3.5 px-3 text-gray-700">${u.songsCount}</td>
                                <td class="py-3.5 px-3 font-bold text-[#10b981]">₹${Number(u.totalAmount).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
                                <td class="py-3.5 px-3 text-gray-500">${u.uploadedDate}</td>
                                <td class="py-3.5 px-3"><span class="px-2.5 py-0.5 rounded text-[10px] font-bold bg-[#198754] text-white">PROCESSED</span></td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
        </div>

        <!-- EXACT 9-COLUMN "UPLOAD REVENUE FILE" MODAL -->
        ${showUploadRevenueModal ? `
            <div onclick="closeUploadRevenueModal()" class="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
                <div onclick="event.stopPropagation()" class="bg-white rounded-xl shadow-2xl max-w-lg w-full overflow-hidden border border-gray-200">
                    <div class="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
                        <h3 class="text-lg font-bold text-gray-700">Upload Revenue File</h3>
                        <button type="button" onclick="closeUploadRevenueModal()" class="text-gray-400 hover:text-gray-700 text-xl">
                            <i class="fa-solid fa-xmark"></i>
                        </button>
                    </div>

                    <form onsubmit="processUploadedRevenueCsv(event)" class="p-6 space-y-4 text-xs">
                        <div ondragover="event.preventDefault()" ondrop="handleRevenueCsvDrop(event)" class="space-y-1.5">
                            <div class="flex items-center justify-between">
                                <label class="block font-semibold text-gray-600">Revenue File (CSV)</label>
                                <button type="button" onclick="downloadSampleRevenueCsv()" class="text-[11px] text-blue-600 hover:underline font-semibold">
                                    <i class="fa-solid fa-download mr-1"></i>Download Sample CSV
                                </button>
                            </div>
                            <input type="file" id="rev_csvFileInput" accept=".csv,text/csv" required onchange="onRevenueCsvFileSelected(this)"
                                class="w-full text-xs text-gray-600 file:mr-3 file:py-1.5 file:px-3 file:rounded file:border file:border-gray-400 file:text-xs file:font-medium file:bg-gray-100 file:text-gray-800 hover:file:bg-gray-200">
                            <div class="flex items-center gap-1.5 text-gray-500 pt-1">
                                <i class="fa-regular fa-file-lines"></i>
                                <span id="rev_fileSelectedLabel">${selectedRevenueCsvFile ? selectedRevenueCsvFile.name : 'Drag & drop or click to select file'}</span>
                            </div>
                            <p class="text-[11px] text-gray-400">CSV files only</p>
                        </div>

                        <div class="bg-[#d8f3fc] rounded-lg p-4 text-[#0c5460] space-y-1.5 leading-relaxed">
                            <div class="font-bold">CSV Format (9 columns):</div>
                            <div class="font-medium text-[11px]">
                                Month, Year, ISRC_No, Youtube_Email_id, YouTube_Channel_ID,<br>
                                WORKINTON_IPRS_ID, total_view_unit, Plateform_name, Net_Total
                            </div>
                        </div>

                        <div class="bg-[#e9ecef] rounded-lg p-4 text-gray-700 space-y-1.5 leading-relaxed">
                            <div class="font-bold text-gray-800">Revenue Types (Auto-Detected):</div>
                            <ul class="list-disc pl-5 space-y-1 text-[11px]">
                                <li><strong>Other Platforms:</strong> ISRC_No filled</li>
                                <li><strong>YouTube:</strong> Youtube_Email_id + Channel_ID filled</li>
                                <li><strong>IPRS:</strong> WORKINTON_IPRS_ID filled</li>
                            </ul>
                        </div>

                        <div class="pt-2 flex items-center justify-end gap-2.5">
                            <button type="button" onclick="closeUploadRevenueModal()"
                                class="px-5 py-2.5 rounded-lg bg-[#f8f9fa] hover:bg-gray-200 text-gray-800 font-bold text-sm transition">
                                Cancel
                            </button>
                            <button type="submit"
                                class="px-5 py-2.5 rounded-lg bg-[#e5a93c] hover:bg-[#d3972c] text-white font-bold text-sm inline-flex items-center gap-2 shadow-xs transition">
                                <i class="fa-solid fa-upload"></i>
                                <span>Upload Revenue</span>
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        ` : ''}
    `;

    document.getElementById('mainContent').innerHTML = html;
}

function resetRevenueFilters() {
    revFilterPlatform = 'ALL';
    revFilterPeriod = 'ALL';
    revFilterAdmin = 'ALL';
    revFilterLabel = 'ALL';
    revFilterSubLabel = 'ALL';
    revEntityTierFilter = 'ALL';
    revSearchQuery = '';
    renderRevenuePage(currentUser.role);
}

function openUploadRevenueModal() {
    selectedRevenueCsvFile = null;
    showUploadRevenueModal = true;
    renderRevenuePage(currentUser.role);
}

function closeUploadRevenueModal() {
    selectedRevenueCsvFile = null;
    showUploadRevenueModal = false;
    renderRevenuePage(currentUser.role);
}

function onRevenueCsvFileSelected(input) {
    if (input.files && input.files[0]) {
        selectedRevenueCsvFile = input.files[0];
        const lbl = document.getElementById('rev_fileSelectedLabel');
        if (lbl) lbl.innerText = `Selected: ${selectedRevenueCsvFile.name}`;
    }
}

function handleRevenueCsvDrop(e) {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
        const file = e.dataTransfer.files[0];
        if (!file.name.toLowerCase().endsWith('.csv')) {
            alert('Sirf .CSV file hi upload karein!');
            return;
        }
        selectedRevenueCsvFile = file;
        const input = document.getElementById('rev_csvFileInput');
        if (input) {
            const dt = new DataTransfer();
            dt.items.add(file);
            input.files = dt.files;
        }
        const lbl = document.getElementById('rev_fileSelectedLabel');
        if (lbl) lbl.innerText = `Selected: ${file.name}`;
    }
}

function downloadSampleRevenueCsv() {
    const csvContent = [
        'Month,Year,ISRC_No,Youtube_Email_id,YouTube_Channel_ID,WORKINTON_IPRS_ID,total_view_unit,Plateform_name,Net_Total',
        'Dec,2026,IN5SK2603934,,,,125400,Spotify,1850.50',
        'Dec,2026,IN5SK2603934,,,,98200,Amazon Music,1120.00',
        'Dec,2026,,creator@gmail.com,UC9x8y7z6w5v4u3t2s1r,,450200,YouTube,3420.75',
        'Dec,2026,,,,IPRS-998811,10000,IPRS,640.00'
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Swar_Films_9_Column_Revenue_Template.csv';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

function processUploadedRevenueCsv(e) {
    e.preventDefault();
    const input = document.getElementById('rev_csvFileInput');
    const file = selectedRevenueCsvFile || (input && input.files && input.files[0]);
    if (!file) {
        alert('Kripya pehle ek CSV file select karein.');
        return;
    }

    const reader = new FileReader();
    reader.onload = function (ev) {
        const text = String(ev.target.result || '').trim();
        const rawRows = text.split(/\r?\n/).filter(r => r.trim().length > 0);
        if (rawRows.length < 2) {
            alert('CSV file mein header ke saath kam se kam 1 data row honi chahiye.');
            return;
        }

        const nowShort = new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
        const existingLines = getRevenueLineEntries();
        const existingUploads = getRevenueUploadsList();

        let batchTotalAmount = 0;
        let batchRowsCount = 0;
        let batchPeriod = 'Dec 2026';

        for (let i = 1; i < rawRows.length; i++) {
            const cols = rawRows[i].split(',').map(c => c.replace(/^"|"$/g, '').trim());
            if (cols.length < 9) continue;

            const month = cols[0] || 'Dec';
            const year = cols[1] || '2026';
            const isrcNo = cols[2] || '';
            const ytEmail = cols[3] || '';
            const ytChannel = cols[4] || '';
            const iprsId = cols[5] || '';
            const viewUnits = parseFloat(cols[6]) || 0;
            const platformName = cols[7] || 'Other Platform';
            const netTotal = parseFloat(cols[8]) || 0;

            let detectedType = 'Other Platforms';
            let refIdentifier = isrcNo || '-';

            if (iprsId) {
                detectedType = 'IPRS';
                refIdentifier = iprsId;
            } else if (ytEmail && ytChannel) {
                detectedType = 'YouTube';
                refIdentifier = `${ytChannel} (${ytEmail})`;
            } else if (isrcNo) {
                detectedType = 'Other Platforms';
                refIdentifier = isrcNo;
            }

            batchPeriod = `${month} ${year}`;
            batchTotalAmount += netTotal;
            batchRowsCount++;

            existingLines.unshift({
                ref: refIdentifier,
                type: detectedType,
                platform: platformName,
                period: batchPeriod,
                views: viewUnits,
                amount: netTotal,
                processedShort: nowShort
            });
        }

        if (batchRowsCount === 0) {
            alert('CSV format match nahi hua! Kripya exact 9 columns check karein.');
            return;
        }

        existingUploads.unshift({
            id: 'REV-' + Date.now(),
            fileName: file.name,
            period: batchPeriod,
            songsCount: batchRowsCount,
            totalAmount: Number(batchTotalAmount.toFixed(2)),
            uploadedDate: nowShort,
            status: 'PENDING',
            paidDate: '-'
        });

        saveRevenueLineEntries(existingLines);
        saveRevenueUploadsList(existingUploads);

        selectedRevenueCsvFile = null;
        showUploadRevenueModal = false;
        renderRevenuePage(currentUser.role);
        alert(`✓ CSV Successfully Processed!\n\n• File: ${file.name}\n• Total Rows: ${batchRowsCount}\n• Total Net Revenue: ₹${batchTotalAmount.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`);
    };
    reader.readAsText(file);
}
