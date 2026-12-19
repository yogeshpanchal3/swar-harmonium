// Swar Films - Support Tickets Module (List Table + Full Conversation Detail View + Live Reply & Status Update)
const DEFAULT_SUPPORT_TICKETS = [
    {
        id: '2026-12-001',
        userName: 'Bhajan Villa',
        userEmail: 'rbura44@gmail.com',
        userPhone: '9812044112',
        userRole: 'Label',
        subject: 'Detail about digital dashboard',
        priority: 'High',
        status: 'Open',
        created: '11 Dec 2026 16:18',
        updated: '11 Dec 2026 16:18',
        closed: '',
        messages: [
            {
                senderType: 'user',
                senderName: 'Bhajan Villa',
                time: '11 Dec, 16:18',
                text: 'Hello Swar Films Team,\nPlease share complete details about our digital distribution dashboard royalty cycle and YouTube Content ID activation process.\nThank you.'
            }
        ]
    },
    {
        id: '2026-09-003',
        userName: 'Geet Haryanvi',
        userEmail: 'geetharyanvi8@gmail.com',
        userPhone: '9050287512',
        userRole: 'Label',
        subject: 'enable YouTube Content ID and monetization',
        priority: 'High',
        status: 'Closed',
        created: '20 Sep 2026 13:59',
        updated: '25 Sep 2026 00:29',
        closed: '25 Sep 2026, 00:29',
        messages: [
            {
                senderType: 'user',
                senderName: 'Geet Haryanvi',
                time: '20 Sep, 13:59',
                text: 'Hello Swar Films Team,\nI want to enable YouTube Content ID and monetization for my approved song “Kaal”.\nPlease enable/submit this song for YouTube Content ID and let me know if any additional documents or action are required from my side.\nThank you.'
            },
            {
                senderType: 'support',
                senderName: 'Swar Films',
                time: '21 Sep, 05:11',
                text: 'Content ID is already on'
            }
        ]
    },
    {
        id: '2026-09-001',
        userName: 'Vishal Rohilla Chhajpur',
        userEmail: 'Vishurajput184@gmail.com',
        userPhone: '8950112233',
        userRole: 'Sub-Label',
        subject: 'Please Release Copyright Claim',
        priority: 'High',
        status: 'Closed',
        created: '17 Sep 2026 07:40',
        updated: '18 Sep 2026 22:45',
        closed: '18 Sep 2026, 22:45',
        messages: [
            {
                senderType: 'user',
                senderName: 'Vishal Rohilla Chhajpur',
                time: '17 Sep, 07:40',
                text: 'Hello Team, please release the copyright claim on our official YouTube channel video link attached with ISRC IN5SK2601952.'
            },
            {
                senderType: 'support',
                senderName: 'Swar Films',
                time: '18 Sep, 22:45',
                text: 'Copyright claim has been released and channel whitelisted.'
            }
        ]
    },
    {
        id: '2026-08-002',
        userName: 'Vishal Rohilla Chhajpur',
        userEmail: 'Vishurajput184@gmail.com',
        userPhone: '8950112233',
        userRole: 'Sub-Label',
        subject: 'Please Release Copyright Claim',
        priority: 'High',
        status: 'Closed',
        created: '18 Aug 2026 14:27',
        updated: '24 Aug 2026 00:29',
        closed: '24 Aug 2026, 00:29',
        messages: [
            {
                senderType: 'user',
                senderName: 'Vishal Rohilla Chhajpur',
                time: '18 Aug, 14:27',
                text: 'Kindly remove manual claim on our teaser upload.'
            }
        ]
    },
    {
        id: '2026-08-001',
        userName: 'Vishal Rohilla Chhajpur',
        userEmail: 'Vishurajput184@gmail.com',
        userPhone: '8950112233',
        userRole: 'Sub-Label',
        subject: 'Please Release Copyright Claim',
        priority: 'High',
        status: 'Closed',
        created: '15 Aug 2026 05:45',
        updated: '19 Aug 2026 02:34',
        closed: '19 Aug 2026, 02:34',
        messages: [
            {
                senderType: 'user',
                senderName: 'Vishal Rohilla Chhajpur',
                time: '15 Aug, 05:45',
                text: 'Please check claim status on our latest Haryanvi track.'
            }
        ]
    },
    {
        id: '2026-07-005',
        userName: 'Vishal Rohilla Chhajpur',
        userEmail: 'Vishurajput184@gmail.com',
        userPhone: '8950112233',
        userRole: 'Sub-Label',
        subject: 'Please Release Copyright Claim',
        priority: 'High',
        status: 'Closed',
        created: '27 Jul 2026 23:03',
        updated: '28 Jul 2026 00:21',
        closed: '28 Jul 2026, 00:21',
        messages: [
            {
                senderType: 'user',
                senderName: 'Vishal Rohilla Chhajpur',
                time: '27 Jul, 23:03',
                text: 'Requesting claim release for official video.'
            }
        ]
    }
];

function getSupportTicketsList() {
    const saved = localStorage.getItem('swarFilmsSupportTicketsV1');
    if (!saved) {
        localStorage.setItem('swarFilmsSupportTicketsV1', JSON.stringify(DEFAULT_SUPPORT_TICKETS));
        return DEFAULT_SUPPORT_TICKETS;
    }
    return JSON.parse(saved);
}

function saveSupportTicketsList(list) {
    localStorage.setItem('swarFilmsSupportTicketsV1', JSON.stringify(list));
}

let ticketSearchQuery = '';
let ticketEntriesLimit = 25;
let ticketStatusFilter = 'ALL';
let activeViewingTicketId = null;
let showNewTicketModal = false;

function renderTicketsPage(currentRole) {
    const allTickets = getSupportTicketsList();

    // If a ticket "View" button was clicked, render the Conversation Detail Page (Screenshot 2)
    if (activeViewingTicketId) {
        const ticket = allTickets.find(t => t.id === activeViewingTicketId);
        if (ticket) {
            renderSingleTicketDetailView(ticket, currentRole);
            return;
        }
        activeViewingTicketId = null;
    }

    // Restore Main Header if coming back from Ticket Detail View
    document.getElementById('pageIcon').className = 'hidden';
    document.getElementById('pageTitle').innerText = 'Support Tickets';
    document.getElementById('pageSubtitle').innerText = 'Manage all support tickets';

    const totalCount = allTickets.length;
    const openCount = allTickets.filter(t => t.status === 'Open').length;
    const inProgressCount = allTickets.filter(t => t.status === 'In Progress').length;
    const closedCount = allTickets.filter(t => t.status === 'Closed').length;

    const filteredTickets = allTickets.filter(t => {
        const matchStatus = ticketStatusFilter === 'ALL' || t.status === ticketStatusFilter;
        const q = ticketSearchQuery.toLowerCase();
        const matchSearch = !q ||
            t.id.toLowerCase().includes(q) ||
            t.userName.toLowerCase().includes(q) ||
            t.userEmail.toLowerCase().includes(q) ||
            t.subject.toLowerCase().includes(q);
        return matchStatus && matchSearch;
    }).slice(0, ticketEntriesLimit);

    const html = `
        <!-- 4 TOP KPI CARDS (Exact Screenshot 1 Layout) -->
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <!-- Total Tickets -->
            <div onclick="setTicketStatusFilter('ALL')" class="cursor-pointer bg-white rounded-xl p-5 shadow-sm border ${ticketStatusFilter === 'ALL' ? 'border-amber-400 ring-1 ring-amber-300' : 'border-gray-100'} flex items-center gap-4 hover:shadow transition">
                <div class="w-10 h-10 rounded-lg bg-amber-100 text-amber-600 flex items-center justify-center text-base">
                    <i class="fa-solid fa-ticket"></i>
                </div>
                <div>
                    <div class="text-2xl font-bold text-gray-800 leading-tight">${totalCount}</div>
                    <div class="text-xs text-gray-500 font-medium">Total Tickets</div>
                </div>
            </div>

            <!-- Open -->
            <div onclick="setTicketStatusFilter('Open')" class="cursor-pointer bg-white rounded-xl p-5 shadow-sm border ${ticketStatusFilter === 'Open' ? 'border-red-400 ring-1 ring-red-300' : 'border-gray-100'} flex items-center gap-4 hover:shadow transition">
                <div class="w-10 h-10 rounded-lg bg-red-100 text-red-600 flex items-center justify-center text-base">
                    <i class="fa-solid fa-envelope-open"></i>
                </div>
                <div>
                    <div class="text-2xl font-bold text-gray-800 leading-tight">${openCount}</div>
                    <div class="text-xs text-gray-500 font-medium">Open</div>
                </div>
            </div>

            <!-- In Progress -->
            <div onclick="setTicketStatusFilter('In Progress')" class="cursor-pointer bg-white rounded-xl p-5 shadow-sm border ${ticketStatusFilter === 'In Progress' ? 'border-yellow-400 ring-1 ring-yellow-300' : 'border-gray-100'} flex items-center gap-4 hover:shadow transition">
                <div class="w-10 h-10 rounded-lg bg-yellow-100 text-yellow-600 flex items-center justify-center text-base">
                    <i class="fa-solid fa-clock"></i>
                </div>
                <div>
                    <div class="text-2xl font-bold text-gray-800 leading-tight">${inProgressCount}</div>
                    <div class="text-xs text-gray-500 font-medium">In Progress</div>
                </div>
            </div>

            <!-- Closed -->
            <div onclick="setTicketStatusFilter('Closed')" class="cursor-pointer bg-white rounded-xl p-5 shadow-sm border ${ticketStatusFilter === 'Closed' ? 'border-emerald-400 ring-1 ring-emerald-300' : 'border-gray-100'} flex items-center gap-4 hover:shadow transition">
                <div class="w-10 h-10 rounded-lg bg-emerald-100 text-emerald-600 flex items-center justify-center text-base">
                    <i class="fa-solid fa-circle-check"></i>
                </div>
                <div>
                    <div class="text-2xl font-bold text-gray-800 leading-tight">${closedCount}</div>
                    <div class="text-xs text-gray-500 font-medium">Closed</div>
                </div>
            </div>
        </div>

        <!-- MAIN TICKETS TABLE CARD (Exact Screenshot 1 Design) -->
        <div class="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
            <!-- Top Controls: Entries per page & Search -->
            <div class="flex flex-wrap items-center justify-between gap-4 mb-5">
                <div class="flex flex-col text-xs text-gray-600">
                    <select onchange="changeTicketLimit(this.value)" class="border border-gray-300 rounded-md px-3 py-1.5 w-20 bg-white font-medium text-gray-700 focus:outline-none mb-1">
                        <option value="25" ${ticketEntriesLimit == 25 ? 'selected' : ''}>25</option>
                        <option value="50" ${ticketEntriesLimit == 50 ? 'selected' : ''}>50</option>
                        <option value="100" ${ticketEntriesLimit == 100 ? 'selected' : ''}>100</option>
                    </select>
                    <span>entries per page</span>
                </div>

                <div class="flex flex-col text-xs">
                    <label class="text-gray-600 font-medium mb-1">Search:</label>
                    <input type="text" value="${ticketSearchQuery}" oninput="searchSupportTickets(this.value)"
                        class="border border-gray-300 rounded-md px-3 py-1.5 w-56 focus:outline-none focus:border-amber-500">
                </div>
            </div>

            <!-- Tickets Table -->
            <div class="overflow-x-auto">
                <table class="w-full text-left border-collapse">
                    <thead>
                        <tr class="bg-[#f8f9fa] text-gray-700 text-[12px] font-bold border-b border-gray-200">
                            <th class="py-3 px-4">Ticket #</th>
                            <th class="py-3 px-4">Account</th>
                            <th class="py-3 px-4">Subject</th>
                            <th class="py-3 px-4">Priority</th>
                            <th class="py-3 px-4">Status</th>
                            <th class="py-3 px-4">Messages</th>
                            <th class="py-3 px-4">Created</th>
                            <th class="py-3 px-4">Last Updated</th>
                            <th class="py-3 px-4">Actions</th>
                        </tr>
                    </thead>
                    <tbody class="divide-y divide-gray-100 text-[12px]">
                        ${filteredTickets.length === 0 ? `
                            <tr>
                                <td colspan="9" class="py-8 text-center text-gray-400">Koi support ticket nahi mila.</td>
                            </tr>
                        ` : filteredTickets.map(t => `
                            <tr class="hover:bg-gray-50/70 transition">
                                <!-- Ticket # (Golden Bold) -->
                                <td class="py-3.5 px-4 font-bold text-[#d97706] max-w-[90px] leading-snug">
                                    ${t.id}
                                </td>

                                <!-- Account Name + Email + Role Badge -->
                                <td class="py-3.5 px-4">
                                    <div class="font-bold text-gray-800">${t.userName}</div>
                                    <div class="text-[11px] text-gray-500">${t.userEmail}</div>
                                    <span class="inline-block mt-1 px-2 py-0.5 rounded text-[10px] font-bold bg-[#6c757d] text-white">
                                        ${t.userRole}
                                    </span>
                                </td>

                                <!-- Subject -->
                                <td class="py-3.5 px-4 text-gray-700 font-medium">
                                    ${t.subject}
                                </td>

                                <!-- Priority -->
                                <td class="py-3.5 px-4">
                                    ${getTicketPriorityBadge(t.priority)}
                                </td>

                                <!-- Status -->
                                <td class="py-3.5 px-4">
                                    ${getTicketStatusBadge(t.status)}
                                </td>

                                <!-- Messages Count Pill -->
                                <td class="py-3.5 px-4">
                                    <span class="px-2 py-0.5 rounded text-[10px] font-bold bg-[#0dcaf0] text-white">
                                        ${t.messages.length}
                                    </span>
                                </td>

                                <!-- Created -->
                                <td class="py-3.5 px-4 text-gray-600 max-w-[85px] leading-tight">
                                    ${t.created}
                                </td>

                                <!-- Last Updated -->
                                <td class="py-3.5 px-4 text-gray-600 max-w-[85px] leading-tight">
                                    ${t.updated}
                                </td>

                                <!-- View Button (Golden Pill matching Screenshot) -->
                                <td class="py-3.5 px-4">
                                    <button onclick="openTicketDetailView('${t.id}')"
                                        class="px-3.5 py-1.5 rounded bg-[#dfa338] hover:bg-[#c98f28] text-white text-xs font-semibold inline-flex items-center gap-1.5 shadow-2xs transition">
                                        <i class="fa-regular fa-eye"></i>
                                        <span>View</span>
                                    </button>
                                </td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
        </div>

        <!-- CREATE NEW TICKET MODAL (For Labels/Sub-Labels/Testing) -->
        ${showNewTicketModal ? `
            <div onclick="closeNewTicketModal()" class="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
                <div onclick="event.stopPropagation()" class="bg-white rounded-xl shadow-2xl max-w-md w-full overflow-hidden border border-gray-200">
                    <div class="bg-[#dfa338] px-6 py-4 flex items-center justify-between text-white">
                        <h3 class="font-bold text-base">Raise New Support Ticket</h3>
                        <button onclick="closeNewTicketModal()" class="text-white/80 hover:text-white text-lg">
                            <i class="fa-solid fa-xmark"></i>
                        </button>
                    </div>
                    <form onsubmit="submitNewSupportTicket(event)" class="p-6 space-y-4 text-xs">
                        <div>
                            <label class="block font-bold text-gray-700 mb-1">Subject *</label>
                            <input type="text" id="newTkt_subject" placeholder="e.g. Enable YouTube Content ID / Release Claim" required
                                class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-amber-500">
                        </div>
                        <div>
                            <label class="block font-bold text-gray-700 mb-1">Priority</label>
                            <select id="newTkt_priority" class="w-full px-3 py-2 border border-gray-300 rounded-lg bg-white">
                                <option value="High">High</option>
                                <option value="Medium">Medium</option>
                                <option value="Low">Low</option>
                            </select>
                        </div>
                        <div>
                            <label class="block font-bold text-gray-700 mb-1">Message *</label>
                            <textarea id="newTkt_msg" rows="4" placeholder="Describe your issue or ISRC details..." required
                                class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-amber-500"></textarea>
                        </div>
                        <div class="flex justify-end gap-2 pt-2">
                            <button type="button" onclick="closeNewTicketModal()" class="px-4 py-2 rounded-lg bg-gray-100 text-gray-700 font-semibold">Cancel</button>
                            <button type="submit" class="px-4 py-2 rounded-lg bg-[#dfa338] hover:bg-[#c98f28] text-white font-semibold">Submit Ticket</button>
                        </div>
                    </form>
                </div>
            </div>
        ` : ''}
    `;

    document.getElementById('mainContent').innerHTML = html;
}

// SCREENSHOT 2: FULL TICKET CONVERSATION & STATUS DETAIL VIEW
function renderSingleTicketDetailView(ticket, currentRole) {
    // Update Top Header Area to match Screenshot 2
    document.getElementById('pageIcon').className = 'hidden';
    document.getElementById('pageTitle').innerHTML = `
        <div class="text-xs font-normal mb-1.5">
            <button onclick="backToTicketsList()" class="text-blue-600 underline hover:text-blue-800">Support Tickets</button>
            <span class="text-gray-400 mx-1">/</span>
            <span class="text-gray-600">${ticket.id}</span>
        </div>
        <div class="flex flex-wrap items-center gap-3">
            ${getLargeTicketStatusBadge(ticket.status)}
            <span class="text-2xl font-semibold text-gray-700">${ticket.subject}</span>
        </div>
    `;
    document.getElementById('pageSubtitle').innerText = '';

    const headerRightSlot = document.getElementById('headerRightSlot');
    headerRightSlot.innerHTML = `
        <button onclick="backToTicketsList()" class="bg-[#6c757d] hover:bg-[#5c636a] text-white px-4 py-2 rounded-md text-xs font-semibold flex items-center gap-1.5 shadow-xs transition">
            <i class="fa-solid fa-arrow-left"></i>
            <span>Back to Tickets</span>
        </button>
    `;

    const isClosed = ticket.status === 'Closed';
    const canManageStatus = (currentRole === 'super_admin' || currentRole === 'admin');

    const html = `
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
            <!-- LEFT 2 COLUMNS: CONVERSATION THREAD (Exact Screenshot 2 Design) -->
            <div class="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                <div class="px-6 py-4 border-b border-gray-200">
                    <h2 class="text-base font-bold text-gray-800">Conversation</h2>
                </div>

                <!-- Messages Stream -->
                <div class="p-6 space-y-5 bg-white min-h-[260px]">
                    ${ticket.messages.map(msg => {
                        if (msg.senderType === 'support') {
                            // Right-aligned Golden Support Bubble (Exact Screenshot 2 Match)
                            return `
                                <div class="flex justify-end">
                                    <div class="w-full max-w-md rounded-lg bg-[#dfa338] text-white p-4 shadow-sm">
                                        <div class="flex items-center justify-between text-xs mb-2">
                                            <div class="flex items-center gap-2 font-bold">
                                                <span>${msg.senderName}</span>
                                                <span class="px-2 py-0.5 rounded bg-white text-[#b58105] text-[10px] font-bold">Support</span>
                                            </div>
                                            <span class="text-white/85 text-[11px]">${msg.time}</span>
                                        </div>
                                        <div class="text-sm text-center font-medium py-1 whitespace-pre-line">${msg.text}</div>
                                    </div>
                                </div>
                            `;
                        }
                        // Left-aligned White User Message Box (Exact Screenshot 2 Match)
                        return `
                            <div class="flex justify-start">
                                <div class="w-full max-w-xl rounded-lg bg-white border border-gray-200 p-4 shadow-2xs">
                                    <div class="flex items-center justify-between text-xs mb-2.5">
                                        <span class="font-bold text-gray-800">${msg.senderName}</span>
                                        <span class="text-gray-400 text-[11px]">${msg.time}</span>
                                    </div>
                                    <div class="text-xs text-gray-700 leading-relaxed whitespace-pre-line">${msg.text}</div>
                                </div>
                            </div>
                        `;
                    }).join('')}
                </div>

                <!-- Bottom Reply Bar OR Closed Lock Notice (Exact Screenshot 2 Match) -->
                ${isClosed ? `
                    <div class="px-6 py-4 bg-[#f8f9fa] border-t border-gray-200 text-center text-xs text-gray-500 flex items-center justify-center gap-2">
                        <i class="fa-solid fa-lock"></i>
                        <span>This ticket is closed. No further replies can be added.</span>
                    </div>
                ` : `
                    <form onsubmit="submitTicketReply(event, '${ticket.id}')" class="p-4 bg-[#f8f9fa] border-t border-gray-200 flex gap-2">
                        <input type="text" id="ticketReplyInput" placeholder="Write your reply here..." required
                            class="flex-1 px-3.5 py-2 border border-gray-300 rounded-lg text-xs bg-white focus:outline-none focus:border-amber-500">
                        <button type="submit" class="px-4 py-2 rounded-lg bg-[#dfa338] hover:bg-[#c98f28] text-white text-xs font-semibold flex items-center gap-1.5 transition">
                            <i class="fa-solid fa-paper-plane"></i>
                            <span>Send Reply</span>
                        </button>
                    </form>
                `}
            </div>

            <!-- RIGHT 1 COLUMN: 3 STACKED CARDS (Ticket Details, Account Information, Change Status) -->
            <div class="space-y-5">
                <!-- Card 1: Ticket Details -->
                <div class="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                    <div class="px-5 py-3.5 border-b border-gray-200">
                        <h3 class="text-sm font-bold text-gray-800">Ticket Details</h3>
                    </div>
                    <div class="p-5 space-y-3 text-xs">
                        <div class="flex justify-between">
                            <span class="text-gray-500">Ticket #</span>
                            <span class="font-bold text-gray-800">${ticket.id}</span>
                        </div>
                        <div class="flex justify-between items-center">
                            <span class="text-gray-500">Status</span>
                            ${getTicketStatusBadge(ticket.status)}
                        </div>
                        <div class="flex justify-between items-center">
                            <span class="text-gray-500">Priority</span>
                            ${getTicketPriorityBadge(ticket.priority)}
                        </div>
                        <div class="flex justify-between">
                            <span class="text-gray-500">Created</span>
                            <span class="text-gray-700 font-medium">${ticket.created}</span>
                        </div>
                        <div class="flex justify-between">
                            <span class="text-gray-500">Updated</span>
                            <span class="text-gray-700 font-medium">${ticket.updated}</span>
                        </div>
                        ${ticket.closed ? `
                            <div class="flex justify-between">
                                <span class="text-gray-500">Closed</span>
                                <span class="text-gray-700 font-medium">${ticket.closed}</span>
                            </div>
                        ` : ''}
                    </div>
                </div>

                <!-- Card 2: Account Information -->
                <div class="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                    <div class="px-5 py-3.5 border-b border-gray-200">
                        <h3 class="text-sm font-bold text-gray-800">Account Information</h3>
                    </div>
                    <div class="p-5 space-y-3 text-xs">
                        <div class="flex justify-between">
                            <span class="text-gray-500">Name</span>
                            <span class="font-bold text-gray-800">${ticket.userName}</span>
                        </div>
                        <div class="flex justify-between">
                            <span class="text-gray-500">Email</span>
                            <span class="text-gray-700">${ticket.userEmail}</span>
                        </div>
                        <div class="flex justify-between">
                            <span class="text-gray-500">Phone</span>
                            <span class="text-gray-700">${ticket.userPhone}</span>
                        </div>
                        <div class="flex justify-between items-center">
                            <span class="text-gray-500">Role</span>
                            <span class="px-2.5 py-0.5 rounded text-[10px] font-bold bg-[#0dcaf0] text-white">${ticket.userRole}</span>
                        </div>
                    </div>
                </div>

                <!-- Card 3: Change Status -->
                ${canManageStatus ? `
                    <div class="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                        <div class="px-5 py-3.5 border-b border-gray-200">
                            <h3 class="text-sm font-bold text-gray-800">Change Status</h3>
                        </div>
                        <div class="p-5 space-y-3">
                            <select id="detailTicketStatusSelect" class="w-full px-3.5 py-2 border-2 border-blue-400 rounded-lg text-xs font-semibold text-gray-700 bg-white focus:outline-none">
                                <option value="Open" ${ticket.status === 'Open' ? 'selected' : ''}>Open</option>
                                <option value="In Progress" ${ticket.status === 'In Progress' ? 'selected' : ''}>In Progress</option>
                                <option value="Closed" ${ticket.status === 'Closed' ? 'selected' : ''}>Closed</option>
                            </select>

                            <button onclick="updateTicketStatusFromDetail('${ticket.id}')"
                                class="w-full py-2.5 px-4 rounded-lg bg-[#dfa338] hover:bg-[#c98f28] text-white text-xs font-semibold flex items-center justify-center gap-1.5 shadow-xs transition">
                                <i class="fa-solid fa-rotate"></i>
                                <span>Update Status</span>
                            </button>
                        </div>
                    </div>
                ` : ''}
            </div>
        </div>
    `;

    document.getElementById('mainContent').innerHTML = html;
}

function getTicketPriorityBadge(priority) {
    if (priority === 'High') {
        return '<span class="px-2.5 py-0.5 rounded text-[10px] font-bold bg-[#dc3545] text-white">High</span>';
    }
    if (priority === 'Medium') {
        return '<span class="px-2.5 py-0.5 rounded text-[10px] font-bold bg-[#ffc107] text-gray-900">Medium</span>';
    }
    return '<span class="px-2.5 py-0.5 rounded text-[10px] font-bold bg-[#0dcaf0] text-white">Low</span>';
}

function getTicketStatusBadge(status) {
    if (status === 'Closed') {
        return '<span class="px-2.5 py-0.5 rounded text-[10px] font-bold bg-[#198754] text-white">Closed</span>';
    }
    if (status === 'In Progress') {
        return '<span class="px-2.5 py-0.5 rounded text-[10px] font-bold bg-[#ffc107] text-gray-900">In Progress</span>';
    }
    return '<span class="px-2.5 py-0.5 rounded text-[10px] font-bold bg-[#dc3545] text-white">Open</span>';
}

function getLargeTicketStatusBadge(status) {
    if (status === 'Closed') {
        return '<span class="px-3.5 py-1.5 rounded-md text-sm font-bold bg-[#20c997] text-white">Closed</span>';
    }
    if (status === 'In Progress') {
        return '<span class="px-3.5 py-1.5 rounded-md text-sm font-bold bg-[#ffc107] text-gray-900">In Progress</span>';
    }
    return '<span class="px-3.5 py-1.5 rounded-md text-sm font-bold bg-[#dc3545] text-white">Open</span>';
}

function setTicketStatusFilter(status) {
    ticketStatusFilter = status;
    renderTicketsPage(currentUser.role);
}

function searchSupportTickets(val) {
    ticketSearchQuery = val;
    renderTicketsPage(currentUser.role);
}

function changeTicketLimit(val) {
    ticketEntriesLimit = Number(val);
    renderTicketsPage(currentUser.role);
}

function openTicketDetailView(ticketId) {
    activeViewingTicketId = ticketId;
    renderTicketsPage(currentUser.role);
}

function backToTicketsList() {
    activeViewingTicketId = null;
    // Restore top-right Raise Ticket button if Label/Sub-Label
    const headerRightSlot = document.getElementById('headerRightSlot');
    headerRightSlot.innerHTML = (currentUser.role === 'label' || currentUser.role === 'sub_label')
        ? `<button onclick="openNewTicketModal()" class="bg-[#dfa338] hover:bg-[#c98f28] text-white px-4 py-2 rounded-md text-xs font-semibold flex items-center gap-1.5"><i class="fa-solid fa-plus"></i><span>Raise Ticket</span></button>`
        : '';
    renderTicketsPage(currentUser.role);
}

function submitTicketReply(e, ticketId) {
    e.preventDefault();
    const input = document.getElementById('ticketReplyInput');
    const text = input.value.trim();
    if (!text) return;

    const list = getSupportTicketsList();
    const ticket = list.find(t => t.id === ticketId);
    if (!ticket) return;

    const now = new Date();
    const shortTime = now.toLocaleDateString('en-GB', { day: '2-digit', month: 'short' }) + ', ' + now.toTimeString().slice(0, 5);
    const fullTime = now.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }) + ' ' + now.toTimeString().slice(0, 5);

    const isAdminSide = (currentUser.role === 'super_admin' || currentUser.role === 'admin');
    ticket.messages.push({
        senderType: isAdminSide ? 'support' : 'user',
        senderName: isAdminSide ? 'Swar Films' : ticket.userName,
        time: shortTime,
        text: text
    });
    ticket.updated = fullTime;

    saveSupportTicketsList(list);
    renderTicketsPage(currentUser.role);
}

function updateTicketStatusFromDetail(ticketId) {
    const newStatus = document.getElementById('detailTicketStatusSelect').value;
    const list = getSupportTicketsList();
    const ticket = list.find(t => t.id === ticketId);
    if (!ticket) return;

    const now = new Date();
    const fullTime = now.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }) + ' ' + now.toTimeString().slice(0, 5);

    ticket.status = newStatus;
    ticket.updated = fullTime;
    ticket.closed = newStatus === 'Closed'
        ? now.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }) + ', ' + now.toTimeString().slice(0, 5)
        : '';

    saveSupportTicketsList(list);
    renderTicketsPage(currentUser.role);
}

function openNewTicketModal() {
    showNewTicketModal = true;
    renderTicketsPage(currentUser.role);
}

function closeNewTicketModal() {
    showNewTicketModal = false;
    renderTicketsPage(currentUser.role);
}

function submitNewSupportTicket(e) {
    e.preventDefault();
    const list = getSupportTicketsList();
    const now = new Date();
    const shortTime = now.toLocaleDateString('en-GB', { day: '2-digit', month: 'short' }) + ', ' + now.toTimeString().slice(0, 5);
    const fullTime = now.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }) + ' ' + now.toTimeString().slice(0, 5);

    const newTicket = {
        id: '2026-12-' + String(list.length + 1).padStart(3, '0'),
        userName: currentUser.role === 'label' ? 'Swar Films Originals' : 'Rohtak Music Hub',
        userEmail: currentUser.email,
        userPhone: '9812045611',
        userRole: currentUser.role === 'label' ? 'Label' : 'Sub-Label',
        subject: document.getElementById('newTkt_subject').value.trim(),
        priority: document.getElementById('newTkt_priority').value,
        status: 'Open',
        created: fullTime,
        updated: fullTime,
        closed: '',
        messages: [
            {
                senderType: 'user',
                senderName: currentUser.role === 'label' ? 'Swar Films Originals' : 'Rohtak Music Hub',
                time: shortTime,
                text: document.getElementById('newTkt_msg').value.trim()
            }
        ]
    };

    list.unshift(newTicket);
    saveSupportTicketsList(list);
    showNewTicketModal = false;
    renderTicketsPage(currentUser.role);
}