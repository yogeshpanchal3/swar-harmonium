// Swar Films - Metadata Dropdown Manager (All User-Provided Lists + Exact 8 Cards + Centered Modal)
const INITIAL_GENRE_MAP = {
    'Hip-Hop/Rap': ['Hip-Hop', 'Rap', 'Hip Hop/Rap', 'Underground Rap', 'Old School Rap', 'Hardcore Rap', 'Gangsta Rap', 'Alternative Rap'],
    'Hindustani Classical': ['Instrumental', 'Vocal'],
    'Hindu Devotional': ['Aarti', 'Bhajan', 'Chalisa', 'Chant', 'Geet', 'Kirtan', 'Mantra', 'Bhaktigeet'],
    'Buddhist Devotional': ['Chant', 'Mantra'],
    'Christian Devotional': ['Carol', 'Gospel', 'Hymn', 'Christian Pop', 'Christian Rock'],
    'Jain Devotional': ['Chant', 'Mantra'],
    'Islamic Devotional': ['Islamic', 'Shabd', 'Qawwali', "Na'at", 'Mapilla', 'Ghazal'],
    'Sikh Devotional': ['Gurbani', 'Kirtan', 'Paath', 'Shabad'],
    'Carnatic Classical': ['Instrumental', 'Vocal'],
    'Ambient / Instrumental': ['Soft', 'Easy Listening', 'Lounge'],
    'Film': ['Devotional', 'Dialogue', 'Ghazal', 'Hip-Hop/ Rap', 'Instrumental', 'Patriotic', 'Remix', 'Romantic', 'Unplugged', 'Item Song', 'Dance', 'Qawallis', 'Love Songs', 'Sad Songs', 'BGM'],
    'Pop': ['Acoustic Pop', 'Band Songs', 'Chill Pop', 'Contemporary Pop', 'Regional Pop', 'Dance Pop', 'Electro Pop', 'Lo-Fi Pop', 'Love Songs', 'Pop Rap', 'Pop Singer-Songwriter', 'Sad Songs', 'Soft Pop', 'Indian Pop', 'Punjabi Pop', 'Patriotic', 'Bhojpuri Pop', 'Bangla Pop', 'Desi Pop', 'Gujarati Pop', 'Haryanvi Pop', 'Hindi Pop', 'Kannada Pop', 'Malayalam Pop', 'Marathi Pop', 'Tamil Pop', 'Telugu Pop', 'Assamese Pop', 'Rajasthani Pop', 'Odia Pop'],
    'Folk': ['Ainchaliyan', 'Alha', 'Atulprasadi', 'Baalgeet', 'Banvarh', 'Barhamasa', 'Basant Geet', 'Baul Geet', 'Bhadu Gaan', 'Bhagawati', 'Bhand', 'Bhangra', 'Bhatiali', 'Bhavageete', 'Bhawaiya', 'Bhuta song', 'Bihugeet', 'Birha', 'Borgeet', 'Burrakatha', 'Chappeli', 'Daff', 'Dandiya Raas', 'Dasakathia', 'Deijendrageeti', 'Deknni', 'Dhamal', 'Gadhwali', 'Gagor', 'Garba', 'Ghasiyari Geet', 'Ghoomar', 'Gidda', 'Gugga', 'Hafiz Nagma', 'Heliam', 'Hereileu', 'Hori', 'Jaanapada Geethe', 'Jaita', 'Jhoori', 'Jhora', 'Jhumur', 'Jugni', 'Kajari', 'Kajari/ Kajari /Kajri', 'Karwa Chauth Songs', 'Khor', 'Koligeet', 'Kumayuni', 'Kummi Paatu', 'Lagna Geet', 'Lalongeeti', 'Lavani', 'Lokgeet', 'Loor', 'Maand', 'Madiga Dappu', 'Mando', 'Mapilla', 'Naatupura Paadalgal', 'Naqual', 'Nati', 'Nautanki', 'Nazrulgeeti', 'Neuleu', 'Nyioga', 'Oggu Katha', 'Paani Hari', 'Pai Song', 'Pandavani', 'Pankhida', 'Patua Sangeet', 'Phag Dance', 'Powada', 'Qawwali', 'Rabindra Sangeet', 'Rajanikantageeti', 'Ramprasadi', 'Rasiya', 'Rasiya Geet', 'Raslila', 'Raut Nacha', 'Saikuthi Zai', 'Sana Lamok', 'Shakunakhar-Mangalgeet', 'Shyama Sangeet', 'Sohar', 'Sumangali', 'Surma', 'Suvvi paatalu', 'Tappa', 'Teej songs', 'Tusu Gaan', 'Villu Pattu', 'Qawwals', 'Marriage Song'],
    'Indie': ['Indian Indie', 'Indie Dance', 'Indie Folk', 'Indie Hip-Hop', 'Indie Lo-Fi', 'Indie Pop', 'Indie Rock', 'Indie Singer -Songwriter'],
    "Children's Music": ["Children's Music", 'Lullabies', 'Sing-Along', 'Stories'],
    'Worldwide': ['Worldwide', 'Asia'],
    'New Age': ['New Age', 'Healing', 'Meditation', 'Nature', 'Relaxation', 'Travel', 'Yoga'],
    'Jazz': ['Jazz'],
    'Electronic': ['Electronic', 'Ambient', 'Bass', 'Downtempo', 'Dubstep', "Electro-Cha'abi", 'Electronica', 'IDM/Experimental', 'Industrial'],
    'Dance': ['Dance', 'Breakbeat', 'Garage', 'Hardcore', 'House', 'Techno', 'Trance'],
    'Rock': ['Pop/Rock', 'Rock', 'Adult Alternative', 'Arena Rock', 'Blues-Rock', 'Death Metal/Black Metal', 'Glam Rock', 'Hair Metal', 'Hard Rock', 'Heavy Metal', 'Jam Bands', 'Prog-Rock/Art Rock', 'Psychedelic', 'Rock & Roll', 'Rockabilly', 'Roots Rock', 'Singer/Songwriter', 'Surf'],
    'Ghazal': ['Ghazal']
};

const INITIAL_LANGUAGES = [
    'ahirani', 'arabic', 'assamese', 'awadhi', 'banjara', 'bengali', 'bhojpuri', 'burmese',
    'chhattisgarhi', 'chinese', 'dogri', 'english', 'french', 'garhwali', 'garo', 'gujarati',
    'haryanvi', 'himachali', 'hindi', 'iban', 'indonesian', 'instrumental', 'italian', 'japanese',
    'javanese', 'kannada', 'kashmiri', 'khasi', 'kokborok', 'konkani', 'korean', 'kumauni',
    'latin', 'maithili', 'malay', 'malayalam', 'mandarin', 'manipuri', 'marathi', 'marwari',
    'naga', 'nagpuri', 'nepali', 'odia', 'pali', 'persian', 'punjabi', 'rajasthani',
    'sainthili', 'sambalpuri', 'sanskrit', 'santali', 'sindhi', 'sinhala', 'spanish', 'swahili',
    'tamil', 'telugu', 'thai', 'tibetan', 'tulu', 'turkish', 'ukrainian', 'urdu', 'zxx'
];

const INITIAL_ALBUM_TYPES = ['Single', 'EP', 'Album', 'Compilation', 'Soundtrack', 'Live', 'Remix'];
const INITIAL_CONTENT_TYPES = ['Audio', 'Video', 'Ringtone', 'CRBT'];
const INITIAL_MOODS = [
    'Romantic', 'Happy', 'Sad', 'Dance', 'Bhangra', 'Partiotic', 'Nostalgic', 'Inspirational',
    'Enthusiastic', 'Optimistic', 'Passion', 'Pessimistic', 'Spiritual', 'Peppy', 'Philosophical',
    'Mellow', 'Calm'
];
const INITIAL_PARENTAL = ['Not Explicit', 'Explicit', 'Cleaned'];

function buildInitialMetadataStore() {
    const toRecords = (arr) => arr.map((val, idx) => ({
        id: 'MD-' + idx + '-' + Math.random().toString(36).slice(2, 6),
        value: val,
        order: idx + 1,
        status: 'Active'
    }));

    const genresList = Object.keys(INITIAL_GENRE_MAP);
    const subGenresFlat = [];
    const mappingRecords = [];
    let subOrder = 1;

    genresList.forEach(genreName => {
        INITIAL_GENRE_MAP[genreName].forEach(subName => {
            subGenresFlat.push({
                id: 'SG-' + subOrder,
                value: subName,
                parentGenre: genreName,
                order: subOrder,
                status: 'Active'
            });
            mappingRecords.push({
                id: 'MAP-' + subOrder,
                genre: genreName,
                subGenre: subName,
                order: subOrder,
                status: 'Active'
            });
            subOrder++;
        });
    });

    return {
        languages: toRecords(INITIAL_LANGUAGES),
        albumTypes: toRecords(INITIAL_ALBUM_TYPES),
        contentTypes: toRecords(INITIAL_CONTENT_TYPES),
        genres: toRecords(genresList),
        subGenres: subGenresFlat,
        moods: toRecords(INITIAL_MOODS),
        parentalAdvisory: toRecords(INITIAL_PARENTAL),
        mappings: mappingRecords
    };
}

function getMetadataStore() {
    const saved = localStorage.getItem('swarFilmsMetadataV1');
    if (!saved) {
        const initial = buildInitialMetadataStore();
        localStorage.setItem('swarFilmsMetadataV1', JSON.stringify(initial));
        return initial;
    }
    return JSON.parse(saved);
}

function saveMetadataStore(store) {
    localStorage.setItem('swarFilmsMetadataV1', JSON.stringify(store));
}

let activeMetadataDrawer = null;
let drawerSearchFilter = '';
let drawerGenreFilter = 'ALL';

const DRAWER_TITLES = {
    languages: 'Manage Languages',
    albumTypes: 'Manage Album Types',
    contentTypes: 'Manage Content Types',
    genres: 'Manage Genres',
    subGenres: 'Manage Sub-Genres',
    moods: 'Manage Moods',
    parentalAdvisory: 'Manage Parental Advisory',
    mappings: 'Manage Genre-SubGenre Mapping'
};

function renderMetadataPage() {
    const store = getMetadataStore();

    const cards = [
        { key: 'languages', label: 'Languages', count: store.languages.length, icon: 'fa-globe', isMapping: false },
        { key: 'albumTypes', label: 'Album Types', count: store.albumTypes.length, icon: 'fa-compact-disc', isMapping: false },
        { key: 'contentTypes', label: 'Content Types', count: store.contentTypes.length, icon: 'fa-folder-open', isMapping: false },
        { key: 'genres', label: 'Genres', count: store.genres.length, icon: 'fa-music', isMapping: false },
        { key: 'subGenres', label: 'Sub-Genres', count: store.subGenres.length, icon: 'fa-list-ul', isMapping: false },
        { key: 'moods', label: 'Moods', count: store.moods.length, icon: 'fa-face-smile', isMapping: false },
        { key: 'parentalAdvisory', label: 'Parental Advisory', count: store.parentalAdvisory.length, icon: 'fa-shield-halved', isMapping: false },
        { key: 'mappings', label: 'Genre-SubGenre Mapping', count: store.mappings.length, icon: 'fa-link', isMapping: true }
    ];

    const html = `
        <!-- 8 METADATA CARDS GRID (4 Top + 4 Bottom) -->
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            ${cards.map(card => `
                <div class="bg-white rounded-xl p-6 shadow-sm border border-gray-100 flex flex-col items-center text-center hover:shadow-md transition">
                    <div class="text-3xl mb-3 ${card.isMapping ? 'text-[#10b981]' : 'text-[#e5a93c]'}">
                        <i class="fa-solid ${card.icon}"></i>
                    </div>

                    <h3 class="text-sm font-bold text-gray-800">${card.label}</h3>

                    <div class="text-4xl font-normal text-gray-700 my-3">${card.count}</div>

                    ${card.isMapping ? `
                        <button onclick="openMetadataDrawer('${card.key}')"
                            class="w-full py-2 px-4 rounded-md bg-[#198754] hover:bg-[#157347] text-white text-xs font-semibold flex items-center justify-center gap-1.5 shadow-xs transition">
                            <i class="fa-solid fa-gear"></i>
                            <span>Manage Mapping</span>
                        </button>
                    ` : `
                        <button onclick="openMetadataDrawer('${card.key}')"
                            class="w-full py-2 px-4 rounded-md bg-[#e5a93c] hover:bg-[#d3972c] text-white text-xs font-semibold flex items-center justify-center gap-1.5 shadow-xs transition">
                            <i class="fa-solid fa-pen-to-square"></i>
                            <span>Manage</span>
                        </button>
                    `}
                </div>
            `).join('')}
        </div>

        <!-- BOTTOM COPYRIGHT BAR -->
        <div class="pt-10 pb-2 flex flex-wrap items-center justify-between text-xs text-gray-400 border-t border-gray-200/70">
            <div>&copy; 2026 Swar Films. All rights reserved.</div>
            <div>Version 1.0.0</div>
        </div>

        <!-- CENTERED POPUP MODAL TABLE -->
        ${activeMetadataDrawer ? renderMetadataDrawerHTML(store) : ''}
    `;

    document.getElementById('mainContent').innerHTML = html;
}

function renderMetadataDrawerHTML(store) {
    const isMapping = activeMetadataDrawer === 'mappings';
    const isSubGenre = activeMetadataDrawer === 'subGenres';
    const items = store[activeMetadataDrawer] || [];
    const genresList = store.genres.map(g => g.value);

    const filteredItems = items.filter(item => {
        const q = drawerSearchFilter.toLowerCase();
        if (isMapping) {
            const matchGenre = drawerGenreFilter === 'ALL' || item.genre === drawerGenreFilter;
            const matchSearch = !q || item.genre.toLowerCase().includes(q) || item.subGenre.toLowerCase().includes(q);
            return matchGenre && matchSearch;
        }
        const matchGenre = !isSubGenre || drawerGenreFilter === 'ALL' || item.parentGenre === drawerGenreFilter;
        const matchSearch = !q || item.value.toLowerCase().includes(q) || (item.parentGenre && item.parentGenre.toLowerCase().includes(q));
        return matchGenre && matchSearch;
    });

    return `
        <div onclick="closeMetadataDrawer()" class="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
            <div onclick="event.stopPropagation()" class="bg-white w-full max-w-3xl max-h-[85vh] rounded-xl shadow-2xl flex flex-col overflow-hidden border border-gray-200">
                <!-- Modal Top Header -->
                <div class="px-6 py-4 border-b border-gray-200 flex items-center justify-between bg-white">
                    <h3 class="text-lg font-bold text-gray-800">${DRAWER_TITLES[activeMetadataDrawer]}</h3>
                    <button onclick="closeMetadataDrawer()" class="w-8 h-8 rounded-full hover:bg-gray-100 text-gray-500 hover:text-gray-800 flex items-center justify-center text-lg transition">
                        <i class="fa-solid fa-xmark"></i>
                    </button>
                </div>

                <!-- Modal Sub-Header: + Add New Value & Search/Filter -->
                <div class="px-6 py-3.5 border-b border-gray-100 flex flex-wrap items-center justify-between gap-3 bg-gray-50/70">
                    <button onclick="addNewMetadataValue()"
                        class="bg-[#e5a93c] hover:bg-[#d3972c] text-white px-4 py-2 rounded-md text-xs font-semibold flex items-center gap-1.5 shadow-xs transition">
                        <i class="fa-solid fa-plus"></i>
                        <span>${isMapping ? 'Add New Mapping' : 'Add New Value'}</span>
                    </button>

                    <div class="flex flex-wrap items-center gap-2">
                        ${(isMapping || isSubGenre) ? `
                            <select onchange="setDrawerGenreFilter(this.value)" class="border border-gray-300 rounded-md px-3 py-1.5 text-xs bg-white focus:outline-none focus:border-amber-500">
                                <option value="ALL">All Genres (${genresList.length})</option>
                                ${genresList.map(g => `<option value="${g}" ${drawerGenreFilter === g ? 'selected' : ''}>${g}</option>`).join('')}
                            </select>
                        ` : ''}
                        <input type="text" value="${drawerSearchFilter}" oninput="searchMetadataDrawer(this.value)"
                            placeholder="Search..." class="border border-gray-300 rounded-md px-3 py-1.5 text-xs w-48 focus:outline-none focus:border-amber-500">
                    </div>
                </div>

                <!-- Centered Modal Scrollable Table -->
                <div class="flex-1 overflow-y-auto px-6 py-2">
                    <table class="w-full text-left border-collapse">
                        <thead class="sticky top-0 bg-white z-10">
                            <tr class="text-gray-600 text-[12px] font-bold border-b border-gray-200">
                                <th class="py-3 px-3">${isMapping ? 'Genre ➔ Sub-Genre' : 'Value'}</th>
                                <th class="py-3 px-3 text-center">Display Order</th>
                                <th class="py-3 px-3 text-center">Status</th>
                                <th class="py-3 px-3 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody class="divide-y divide-gray-100 text-[13px]">
                            ${filteredItems.length === 0 ? `
                                <tr>
                                    <td colspan="4" class="py-10 text-center text-gray-400 text-xs">Koi record nahi mila.</td>
                                </tr>
                            ` : filteredItems.map(row => `
                                <tr class="hover:bg-gray-50/80 transition">
                                    <td class="py-3 px-3 font-medium text-gray-800">
                                        ${isMapping
                                            ? `<span class="text-amber-700 font-semibold">${row.genre}</span> <i class="fa-solid fa-arrow-right text-gray-400 text-xs mx-1.5"></i> <span>${row.subGenre}</span>`
                                            : `${row.value} ${row.parentGenre ? `<span class="ml-1.5 text-[10px] px-2 py-0.5 rounded bg-gray-100 text-gray-500">${row.parentGenre}</span>` : ''}`
                                        }
                                    </td>
                                    <td class="py-3 px-3 text-gray-600 text-center">${row.order}</td>
                                    <td class="py-3 px-3 text-center">
                                        ${row.status === 'Active'
                                            ? '<span class="px-2.5 py-0.5 rounded text-[11px] font-bold bg-[#198754] text-white">Active</span>'
                                            : '<span class="px-2.5 py-0.5 rounded text-[11px] font-bold bg-gray-400 text-white">Inactive</span>'}
                                    </td>
                                    <td class="py-3 px-3 text-right">
                                        <div class="inline-flex items-center gap-1.5">
                                            <!-- Edit Button (Golden/Amber) -->
                                            <button onclick="editMetadataValue('${row.id}')" title="Edit Value"
                                                class="w-8 h-7 rounded bg-[#e5a93c] hover:bg-[#d3972c] text-white flex items-center justify-center text-xs transition">
                                                <i class="fa-solid fa-pen-to-square"></i>
                                            </button>

                                            <!-- Toggle Active/Inactive Button (Yellow) -->
                                            <button onclick="toggleMetadataStatus('${row.id}')" title="Activate / Deactivate"
                                                class="w-8 h-7 rounded bg-[#ffc107] hover:bg-[#e0a800] text-gray-900 flex items-center justify-center text-xs transition">
                                                <i class="fa-solid fa-ban"></i>
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                </div>

                <!-- Modal Bottom Bar -->
                <div class="px-6 py-3 border-t border-gray-100 bg-gray-50 flex items-center justify-between text-xs text-gray-500">
                    <span>Total Showing: <strong>${filteredItems.length}</strong> entries</span>
                    <button onclick="closeMetadataDrawer()" class="px-4 py-1.5 rounded bg-gray-200 hover:bg-gray-300 text-gray-700 font-semibold transition">
                        Close
                    </button>
                </div>
            </div>
        </div>
    `;
}

function openMetadataDrawer(key) {
    activeMetadataDrawer = key;
    drawerSearchFilter = '';
    drawerGenreFilter = 'ALL';
    renderMetadataPage();
}

function closeMetadataDrawer() {
    activeMetadataDrawer = null;
    renderMetadataPage();
}

function searchMetadataDrawer(val) {
    drawerSearchFilter = val;
    renderMetadataPage();
}

function setDrawerGenreFilter(val) {
    drawerGenreFilter = val;
    renderMetadataPage();
}

function addNewMetadataValue() {
    if (!activeMetadataDrawer) return;
    const store = getMetadataStore();
    const list = store[activeMetadataDrawer];

    if (activeMetadataDrawer === 'mappings') {
        const g = prompt('Genre ka naam likhein (jaise Folk, Pop, Hindu Devotional):', 'Folk');
        if (!g || !g.trim()) return;
        const sg = prompt('Naya Sub-Genre naam likhein:', '');
        if (!sg || !sg.trim()) return;

        list.push({
            id: 'MAP-' + Date.now(),
            genre: g.trim(),
            subGenre: sg.trim(),
            order: list.length + 1,
            status: 'Active'
        });
        store.subGenres.push({
            id: 'SG-' + Date.now(),
            value: sg.trim(),
            parentGenre: g.trim(),
            order: store.subGenres.length + 1,
            status: 'Active'
        });
    } else if (activeMetadataDrawer === 'subGenres') {
        const sg = prompt('Naya Sub-Genre naam likhein:');
        if (!sg || !sg.trim()) return;
        const pg = prompt('Ye kis Genre ke andar aayega? (jaise Folk, Pop, Film):', 'Folk');
        if (!pg || !pg.trim()) return;

        list.push({
            id: 'SG-' + Date.now(),
            value: sg.trim(),
            parentGenre: pg.trim(),
            order: list.length + 1,
            status: 'Active'
        });
        store.mappings.push({
            id: 'MAP-' + Date.now(),
            genre: pg.trim(),
            subGenre: sg.trim(),
            order: store.mappings.length + 1,
            status: 'Active'
        });
    } else {
        const newVal = prompt(`${DRAWER_TITLES[activeMetadataDrawer]} mein naya value likhein:`);
        if (!newVal || !newVal.trim()) return;

        list.push({
            id: 'MD-' + Date.now(),
            value: newVal.trim(),
            order: list.length + 1,
            status: 'Active'
        });
    }

    saveMetadataStore(store);
    renderMetadataPage();
}

function editMetadataValue(rowId) {
    const store = getMetadataStore();
    const list = store[activeMetadataDrawer];
    const item = list.find(r => r.id === rowId);
    if (!item) return;

    if (activeMetadataDrawer === 'mappings') {
        const newSub = prompt('Sub-Genre edit karein:', item.subGenre);
        if (newSub === null) return;
        const newOrder = prompt('Display Order edit karein:', item.order);
        if (newOrder === null) return;

        item.subGenre = newSub.trim() || item.subGenre;
        item.order = Number(newOrder) || item.order;
    } else {
        const newVal = prompt('Value edit karein:', item.value);
        if (newVal === null) return;
        const newOrder = prompt('Display Order edit karein:', item.order);
        if (newOrder === null) return;

        item.value = newVal.trim() || item.value;
        item.order = Number(newOrder) || item.order;
    }

    saveMetadataStore(store);
    renderMetadataPage();
}

function toggleMetadataStatus(rowId) {
    const store = getMetadataStore();
    const list = store[activeMetadataDrawer];
    const item = list.find(r => r.id === rowId);
    if (!item) return;

    item.status = item.status === 'Active' ? 'Inactive' : 'Active';
    saveMetadataStore(store);
    renderMetadataPage();
}