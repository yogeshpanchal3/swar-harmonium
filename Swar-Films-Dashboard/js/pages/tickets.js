// Swar Films - Support Tickets (Fresh 0 State + Real Ticket Creation & Reply)
let showNewTicketModal = false;
let activeViewTicketId = null;
let ticketSearchQuery = '';

function getSupportTicketsList() {
    const saved = localStorage.getItem('swarFilmsTicketsV1');
    return saved ? JSON.parse(saved) : [];
}

function saveSupportTicketsList(list) {
    localStorage.setItem('swarFilmsTicketsV1', JSON.stringify(list));
}

function renderTicketsPage(currentRole) {
    const allTickets = getSupportTicketsList();
    const myEmail = (currentUser.email || '').toLowerCase();

    const scopedTickets = (currentRole === 'super_admin' || currentRole === 'admin')
        ? allTickets
        : allTickets.filter(t => (t.email || '').toLowerCase() === myEmail);

    const filtered = scopedTickets.filter(t => {
        const q = ticketSearchQuery.toLowerCase();
        return !q || t.id.toLowerCase().includes(q) || t.subject.toLowerCase().includes(q) || t.accountName.toLowerCase().includes(q);
    });

    const totalCount = scopedTickets.length;
    const openCount = scopedTickets.filter(t => t.status === 'Open').length;
    const progressCount = scopedTickets.filter(t => t.status === 'In Progress').length;
    const closedCount = scopedTickets.filter(t => t.status === 'Closed').length;

    const viewingTicket = activeViewTicketId ? allTickets.find(t => t.id === activeViewTicketId) : null;

    const html = `
        <!-- 4 KPI CARDS -->
        <div class="grid grid-cols-2 lg:grid-cols-4 gap-5">
            <div class="bg-white rounded-xl p-5 shadow-sm border border-amber-300 flex items-center gap-4">
                <div class="w-11 h-11 rounded-xl bg-amber-50 text-amber-500 flex items-center justify-center text-lg">
                    <i class="fa-solid fa-ticket"></i>
                </div>
                <div>
                    <div class="text-2xl font-bold text-gray-800">${totalCount}</div>
                    <div class="text-xs text-gray-500">Total Tickets</div>
                </div>
            </div>

            <div class="bg-white rounded-xl p-5 shadow-sm border border-gray-100 flex items-center gap-4">
                <div class="w-11 h-11 rounded-xl bg-red-50 text-red-500 flex items-center justify-center text-lg">
                    <i class="fa-regular fa-envelope-open"></i>
                </div>
                <div>
                    <div class="text-2xl font-bold text-gray-800">${openCount}</div>
                    <div class="text-xs text-gray-500">Open</div>
                </div>
            </div>

            <div class="bg-white rounded-xl p-5 shadow-sm border border-gray-100 flex items-center gap-4">
                <div class="w-11 h-11 rounded-xl bg-amber-50 text-amber-500 flex items-center justify-center text-lg">
                    <i class="fa-regular fa-clock"></i>
                </div>
                <div>
                    <div class="text-2xl font-bold text-gray-800">${progressCount}</div>
                    <div class="text-xs text-gray-500">In Progress</div>
                </div>
            </div>

            <div class="bg-white rounded-xl p-5 shadow-sm border border-gray-100 flex items-center gap-4">
                <div class="w-11 h-11 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center text-lg">
                    <i class="fa-regular fa-circle-check"></i>
                </div>
                <div>
                    <div class="text-2xl font-bold text-gray-800">${closedCount}</div>
                    <div class="text-xs text-gray-500">Closed</div>
                </div>
            </div>
        </div>

        <!-- TICKETS TABLE -->
        <div class="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <div class="flex flex-wrap items-center justify-between gap-4 mb-5">
                <div class="flex items-center gap-3">
                    <button onclick="openNewTicketModal()" class="px-4 py-2 rounded-lg bg-[#d96b52] hover:bg-[#c55a41] text-white text-xs font-bold flex items-center gap-1.5">
                        <i class="fa-solid fa-plus"></i>
                        <span>Raise New Ticket</span>
                    </button>
                </div>

                <div class="flex items-center gap-2 text-xs">
                    <label class="text-gray-600 font-medium">Search:</label>
                    <input type="text" value="${ticketSearchQuery}" oninput="ticketSearchQuery=this.value; renderTicketsPage(currentUser.role)"
                        class="border border-gray-300 rounded-md px-3 py-1.5 w-52">
                </div>
            </div>

            <div class="overflow-x-auto">
                <table class="w-full text-left border-collapse text-xs">
                    <thead>
                        <tr class="border-b border-gray-200 text-gray-700 font-bold">
                            <th class="py-3 px-3">Ticket #</th>
                            <th class="py-3 px-3">Account</th>
                            <th class="py-3 px-3">Subject</th>
                            <th class="py-3 px-3">Priority</th>
                            <th class="py-3 px-3">Status</th>
                            <th class="py-3 px-3">Created</th>
                            <th class="py-3 px-3">Actions</th>
                        </tr>
                    </thead>
                    <tbody class="divide-y divide-gray-100">
                        ${filtered.length === 0 ? `
                            <tr>
                                <td colspan="7" class="py-12 text-center text-gray-400">Abhi koi support ticket nahi hai (0 tickets).</td>
                            </tr>
                        ` : filtered.map(t => `
                            <tr class="hover:bg-gray-50/70">
                                <td class="py-3.5 px-3 font-mono font-bold text-amber-600">${t.id}</td>
                                <td class="py-3.5 px-3">
                                    <div class="font-bold text-gray-800">${t.accountName}</div>
                                    <div class="text-[11px] text-gray-400">${t.email}</div>
                                </td>
                                <td class="py-3.5 px-3 font-medium text-gray-800">${t.subject}</td>
                                <td class="py-3.5 px-3"><span class="px-2 py-0.5 rounded text-[10px] font-bold bg-red-100 text-red-700">${t.priority}</span></td>
                                <td class="py-3.5 px-3">
                                    <span class="px-2 py-0.5 rounded text-[10px] font-bold ${t.status === 'Closed' ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'}">${t.status}</span>
                                </td>
                                <td class="py-3.5 px-3 text-gray-500">${t.createdAt}</td>
                                <td class="py-3.5 px-3">
                                    <button onclick="activeViewTicketId='${t.id}'; renderTicketsPage(currentUser.role)"
                                        class="px-3 py-1.5 rounded bg-[#e5a93c] text-white font-semibold">
                                        <i class="fa-regular fa-eye mr-1"></i>View
                                    </button>
                                </td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
        </div>

        ${showNewTicketModal ? `
            <div onclick="showNewTicketModal=false; renderTicketsPage(currentUser.role)" class="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
                <div onclick="event.stopPropagation()" class="bg-white rounded-xl shadow-2xl max-w-md w-full overflow-hidden">
                    <div class="bg-[#d96b52] px-6 py-4 text-white font-bold text-sm flex justify-between">
                        <span>Raise New Support Ticket</span>
                        <button onclick="showNewTicketModal=false; renderTicketsPage(currentUser.role)"><i class="fa-solid fa-xmark"></i></button>
                    </div>
                    <form onsubmit="submitNewSupportTicket(event)" class="p-6 space-y-4 text-xs">
                        <div>
                            <label class="block font-bold text-gray-700 mb-1">Subject *</label>
                            <input type="text" id="tkt_subject" required placeholder="e.g. YouTube Content ID Claim Release" class="w-full px-3 py-2 border rounded-lg">
                        </div>
                        <div>
                            <label class="block font-bold text-gray-700 mb-1">Priority</label>
                            <select id="tkt_priority" class="w-full px-3 py-2 border rounded-lg bg-white">
                                <option value="High">High</option>
                                <option value="Normal">Normal</option>
                            </select>
                        </div>
                        <div>
                            <label class="block font-bold text-gray-700 mb-1">Message / Details *</label>
                            <textarea id="tkt_msg" rows="3" required class="w-full px-3 py-2 border rounded-lg"></textarea>
                        </div>
                        <div class="flex justify-end gap-2">
                            <button type="button" onclick="showNewTicketModal=false; renderTicketsPage(currentUser.role)" class="px-4 py-2 rounded bg-gray-100">Cancel</button>
                            <button type="submit" class="px-5 py-2 rounded bg-[#d96b52] text-white font-bold">Submit Ticket</button>
                        </div>
                    </form>
                </div>
            </div>
        ` : ''}

        ${viewingTicket ? `
            <div onclick="activeViewTicketId=null; renderTicketsPage(currentUser.role)" class="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
                <div onclick="event.stopPropagation()" class="bg-white rounded-xl shadow-2xl max-w-md w-full p-6 space-y-4 text-xs">
                    <div class="flex justify-between items-center border-b pb-3">
                        <h4 class="font-bold text-sm text-gray-800">${viewingTicket.id} &mdash; ${viewingTicket.subject}</h4>
                        <button onclick="activeViewTicketId=null; renderTicketsPage(currentUser.role)"><i class="fa-solid fa-xmark"></i></button>
                    </div>
                    <div class="bg-gray-50 p-3 rounded border text-gray-700">${viewingTicket.message}</div>
                    <div class="flex justify-end gap-2">
                        ${viewingTicket.status !== 'Closed' ? `
                            <button onclick="closeSupportTicketById('${viewingTicket.id}')" class="px-4 py-2 rounded bg-emerald-600 text-white font-bold">Mark Closed</button>
                        ` : ''}
                        <button onclick="activeViewTicketId=null; renderTicketsPage(currentUser.role)" class="px-4 py-2 rounded bg-gray-200 font-semibold">Close</button>
                    </div>
                </div>
            </div>
        ` : ''}
    `;

    document.getElementById('mainContent').innerHTML = html;
}

function openNewTicketModal() {
    showNewTicketModal = true;
    renderTicketsPage(currentUser.role);
}

function submitNewSupportTicket(e) {
    e.preventDefault();
    const list = getSupportTicketsList();
    const now = new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
    list.unshift({
        id: '2026-12-' + String(list.length + 1).padStart(3, '0'),
        accountName: currentUser.brand || 'Swar Films',
        email: currentUser.email,
        subject: document.getElementById('tkt_subject').value.trim(),
        priority: document.getElementById('tkt_priority').value,
        message: document.getElementById('tkt_msg').value.trim(),
        status: 'Open',
        createdAt: now
    });
    saveSupportTicketsList(list);
    showNewTicketModal = false;
    renderTicketsPage(currentUser.role);
}

function closeSupportTicketById(id) {
    const list = getSupportTicketsList();
    const t = list.find(x => x.id === id);
    if (t) t.status = 'Closed';
    saveSupportTicketsList(list);
    activeViewTicketId = null;
    renderTicketsPage(currentUser.role);
}
