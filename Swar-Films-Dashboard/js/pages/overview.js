// Swar Films - Dashboard Overview (Supports Lifetime, Yearly & Monthly Revenue Switching)
let dashboardPeriodMode = 'lifetime'; // 'lifetime' | 'yearly' | 'monthly'
let dashboardSelectedYear = '2026';
let dashboardSelectedMonth = 'Oct 2026';

const DASHBOARD_PERIOD_METRICS = {
    super_admin: {
        lifetime: {
            periodLabel: 'Lifetime',
            card7Title: 'MY LIFETIME NET',
            companyRev: '₹645,398.93',
            myNet: '₹11,617.18',
            myGrossSub: 'Gross: ₹12,907.98',
            platformSplit: [11617.18, 0, 0]
        },
        yearly: {
            '2026': {
                periodLabel: 'Year 2026',
                card7Title: 'MY NET (2026)',
                companyRev: '₹635,598.93',
                myNet: '₹11,440.78',
                myGrossSub: 'Gross: ₹12,711.98',
                platformSplit: [11440.78, 0, 0]
            },
            '2025': {
                periodLabel: 'Year 2025',
                card7Title: 'MY NET (2025)',
                companyRev: '₹9,800.00',
                myNet: '₹176.40',
                myGrossSub: 'Gross: ₹196.00',
                platformSplit: [176.40, 0, 0]
            }
        },
        monthly: {
            'Oct 2026': {
                periodLabel: 'Oct 2026',
                card7Title: 'MY NET (OCT 2026)',
                companyRev: '₹118,238.09',
                myNet: '₹2,128.29',
                myGrossSub: 'Gross: ₹2,364.76',
                platformSplit: [2128.29, 0, 0]
            },
            'Sep 2026': {
                periodLabel: 'Sep 2026',
                card7Title: 'MY NET (SEP 2026)',
                companyRev: '₹121,219.52',
                myNet: '₹2,181.95',
                myGrossSub: 'Gross: ₹2,424.39',
                platformSplit: [2181.95, 0, 0]
            },
            'Aug 2026': {
                periodLabel: 'Aug 2026',
                card7Title: 'MY NET (AUG 2026)',
                companyRev: '₹95,447.28',
                myNet: '₹1,718.05',
                myGrossSub: 'Gross: ₹1,908.95',
                platformSplit: [1718.05, 0, 0]
            },
            'Jul 2026': {
                periodLabel: 'Jul 2026',
                card7Title: 'MY NET (JUL 2026)',
                companyRev: '₹83,610.40',
                myNet: '₹1,504.99',
                myGrossSub: 'Gross: ₹1,672.21',
                platformSplit: [1504.99, 0, 0]
            }
        }
    },
    admin: {
        lifetime: {
            periodLabel: 'Lifetime',
            card7Title: 'MY LIFETIME NET',
            companyRev: '₹185,420.00',
            myNet: '₹28,500.50',
            myGrossSub: 'Gross: ₹31,667.22',
            platformSplit: [19500.50, 6200.00, 2800.00]
        },
        yearly: {
            '2026': {
                periodLabel: 'Year 2026',
                card7Title: 'MY NET (2026)',
                companyRev: '₹171,700.00',
                myNet: '₹26,420.00',
                myGrossSub: 'Gross: ₹29,355.55',
                platformSplit: [18100.00, 5820.00, 2500.00]
            },
            '2025': {
                periodLabel: 'Year 2025',
                card7Title: 'MY NET (2025)',
                companyRev: '₹13,720.00',
                myNet: '₹2,080.50',
                myGrossSub: 'Gross: ₹2,311.67',
                platformSplit: [1400.50, 380.00, 300.00]
            }
        },
        monthly: {
            'Oct 2026': {
                periodLabel: 'Oct 2026',
                card7Title: 'MY NET (OCT 2026)',
                companyRev: '₹68,400.00',
                myNet: '₹7,387.20',
                myGrossSub: 'Gross: ₹8,208.00',
                platformSplit: [5187.20, 1500.00, 700.00]
            },
            'Sep 2026': {
                periodLabel: 'Sep 2026',
                card7Title: 'MY NET (SEP 2026)',
                companyRev: '₹54,200.00',
                myNet: '₹5,853.60',
                myGrossSub: 'Gross: ₹6,504.00',
                platformSplit: [3853.60, 1400.00, 600.00]
            },
            'Aug 2026': {
                periodLabel: 'Aug 2026',
                card7Title: 'MY NET (AUG 2026)',
                companyRev: '₹49,100.00',
                myNet: '₹5,302.80',
                myGrossSub: 'Gross: ₹5,892.00',
                platformSplit: [3702.80, 1100.00, 500.00]
            },
            'Jul 2026': {
                periodLabel: 'Jul 2026',
                card7Title: 'MY NET (JUL 2026)',
                companyRev: '₹13,720.00',
                myNet: '₹1,481.76',
                myGrossSub: 'Gross: ₹1,646.40',
                platformSplit: [1081.76, 250.00, 150.00]
            }
        }
    },
    label: {
        lifetime: {
            periodLabel: 'Lifetime',
            card7Title: 'MY LIFETIME NET',
            companyRev: '₹74,210.00',
            myNet: '₹52,100.00',
            myGrossSub: 'Gross: ₹57,888.89',
            platformSplit: [36500.00, 12100.00, 3500.00]
        },
        yearly: {
            '2026': {
                periodLabel: 'Year 2026',
                card7Title: 'MY NET (2026)',
                companyRev: '₹68,800.00',
                myNet: '₹48,300.00',
                myGrossSub: 'Gross: ₹53,666.67',
                platformSplit: [34000.00, 11200.00, 3100.00]
            },
            '2025': {
                periodLabel: 'Year 2025',
                card7Title: 'MY NET (2025)',
                companyRev: '₹5,410.00',
                myNet: '₹3,800.00',
                myGrossSub: 'Gross: ₹4,222.22',
                platformSplit: [2500.00, 900.00, 400.00]
            }
        },
        monthly: {
            'Oct 2026': {
                periodLabel: 'Oct 2026',
                card7Title: 'MY NET (OCT 2026)',
                companyRev: '₹24,500.00',
                myNet: '₹17,640.00',
                myGrossSub: 'Gross: ₹19,600.00',
                platformSplit: [12640.00, 3800.00, 1200.00]
            },
            'Sep 2026': {
                periodLabel: 'Sep 2026',
                card7Title: 'MY NET (SEP 2026)',
                companyRev: '₹18,900.00',
                myNet: '₹13,608.00',
                myGrossSub: 'Gross: ₹15,120.00',
                platformSplit: [9608.00, 3100.00, 900.00]
            },
            'Aug 2026': {
                periodLabel: 'Aug 2026',
                card7Title: 'MY NET (AUG 2026)',
                companyRev: '₹15,400.00',
                myNet: '₹11,088.00',
                myGrossSub: 'Gross: ₹12,320.00',
                platformSplit: [7888.00, 2400.00, 800.00]
            },
            'Jul 2026': {
                periodLabel: 'Jul 2026',
                card7Title: 'MY NET (JUL 2026)',
                companyRev: '₹10,000.00',
                myNet: '₹7,200.00',
                myGrossSub: 'Gross: ₹8,000.00',
                platformSplit: [5100.00, 1500.00, 600.00]
            }
        }
    },
    sub_label: {
        lifetime: {
            periodLabel: 'Lifetime',
            card7Title: 'MY LIFETIME NET',
            companyRev: '₹19,450.00',
            myNet: '₹15,560.00',
            myGrossSub: 'Gross: ₹17,288.89',
            platformSplit: [11200.00, 3460.00, 900.00]
        },
        yearly: {
            '2026': {
                periodLabel: 'Year 2026',
                card7Title: 'MY NET (2026)',
                companyRev: '₹17,950.00',
                myNet: '₹14,360.00',
                myGrossSub: 'Gross: ₹15,955.56',
                platformSplit: [10400.00, 3160.00, 800.00]
            },
            '2025': {
                periodLabel: 'Year 2025',
                card7Title: 'MY NET (2025)',
                companyRev: '₹1,500.00',
                myNet: '₹1,200.00',
                myGrossSub: 'Gross: ₹1,333.33',
                platformSplit: [800.00, 300.00, 100.00]
            }
        },
        monthly: {
            'Oct 2026': {
                periodLabel: 'Oct 2026',
                card7Title: 'MY NET (OCT 2026)',
                companyRev: '₹8,200.00',
                myNet: '₹5,535.00',
                myGrossSub: 'Gross: ₹6,150.00',
                platformSplit: [4035.00, 1150.00, 350.00]
            },
            'Sep 2026': {
                periodLabel: 'Sep 2026',
                card7Title: 'MY NET (SEP 2026)',
                companyRev: '₹6,400.00',
                myNet: '₹4,320.00',
                myGrossSub: 'Gross: ₹4,800.00',
                platformSplit: [3120.00, 950.00, 250.00]
            },
            'Aug 2026': {
                periodLabel: 'Aug 2026',
                card7Title: 'MY NET (AUG 2026)',
                companyRev: '₹4,850.00',
                myNet: '₹3,273.75',
                myGrossSub: 'Gross: ₹3,637.50',
                platformSplit: [2373.75, 700.00, 200.00]
            },
            'Jul 2026': {
                periodLabel: 'Jul 2026',
                card7Title: 'MY NET (JUL 2026)',
                companyRev: '₹2,100.00',
                myNet: '₹1,512.00',
                myGrossSub: 'Gross: ₹1,680.00',
                platformSplit: [1112.00, 300.00, 100.00]
            }
        }
    }
};

function getActiveDashboardMetrics(role) {
    const roleSet = DASHBOARD_PERIOD_METRICS[role] || DASHBOARD_PERIOD_METRICS.super_admin;
    if (dashboardPeriodMode === 'yearly') {
        return roleSet.yearly[dashboardSelectedYear] || roleSet.yearly['2026'];
    }
    if (dashboardPeriodMode === 'monthly') {
        return roleSet.monthly[dashboardSelectedMonth] || roleSet.monthly['Oct 2026'];
    }
    return roleSet.lifetime;
}

// Renders the Top-Right Period Filter Buttons + Green "My Net Earnings" Box
function renderDashboardHeaderControls(role) {
    const headerRightSlot = document.getElementById('headerRightSlot');
    if (!headerRightSlot) return;

    const metrics = getActiveDashboardMetrics(role);

    headerRightSlot.innerHTML = `
        <div class="flex flex-wrap items-center gap-2.5">
            <!-- Lifetime / Yearly / Monthly Switcher Buttons -->
            <div class="inline-flex items-center bg-white border border-gray-200 rounded-md p-1 shadow-2xs text-xs font-semibold">
                <button onclick="setDashboardPeriodMode('lifetime')"
                    class="px-2.5 py-1.5 rounded transition ${dashboardPeriodMode === 'lifetime' ? 'bg-[#d96b52] text-white' : 'text-gray-600 hover:bg-gray-100'}">
                    Lifetime
                </button>
                <button onclick="setDashboardPeriodMode('yearly')"
                    class="px-2.5 py-1.5 rounded transition ${dashboardPeriodMode === 'yearly' ? 'bg-[#d96b52] text-white' : 'text-gray-600 hover:bg-gray-100'}">
                    Yearly
                </button>
                <button onclick="setDashboardPeriodMode('monthly')"
                    class="px-2.5 py-1.5 rounded transition ${dashboardPeriodMode === 'monthly' ? 'bg-[#d96b52] text-white' : 'text-gray-600 hover:bg-gray-100'}">
                    Monthly
                </button>
            </div>

            <!-- Conditional Year or Month Selector Dropdown -->
            ${dashboardPeriodMode === 'yearly' ? `
                <select onchange="changeDashboardYear(this.value)"
                    class="bg-white border border-gray-300 rounded-md px-3 py-2 text-xs font-semibold text-gray-700 shadow-2xs focus:outline-none focus:border-[#10b981]">
                    <option value="2026" ${dashboardSelectedYear === '2026' ? 'selected' : ''}>2026</option>
                    <option value="2025" ${dashboardSelectedYear === '2025' ? 'selected' : ''}>2025</option>
                </select>
            ` : ''}

            ${dashboardPeriodMode === 'monthly' ? `
                <select onchange="changeDashboardMonth(this.value)"
                    class="bg-white border border-gray-300 rounded-md px-3 py-2 text-xs font-semibold text-gray-700 shadow-2xs focus:outline-none focus:border-[#10b981]">
                    <option value="Oct 2026" ${dashboardSelectedMonth === 'Oct 2026' ? 'selected' : ''}>Oct 2026</option>
                    <option value="Sep 2026" ${dashboardSelectedMonth === 'Sep 2026' ? 'selected' : ''}>Sep 2026</option>
                    <option value="Aug 2026" ${dashboardSelectedMonth === 'Aug 2026' ? 'selected' : ''}>Aug 2026</option>
                    <option value="Jul 2026" ${dashboardSelectedMonth === 'Jul 2026' ? 'selected' : ''}>Jul 2026</option>
                </select>
            ` : ''}

            <!-- Green My Net Earnings Pill -->
            <div class="bg-[#10b981] text-white px-4 py-2 rounded-md shadow-sm flex items-center gap-2 text-sm font-semibold">
                <i class="fa-solid fa-wallet"></i>
                <span>My Net Earnings (${metrics.periodLabel}): <span id="headerNetEarnings">${metrics.myNet}</span></span>
            </div>
        </div>
    `;
}

function setDashboardPeriodMode(mode) {
    dashboardPeriodMode = mode;
    renderDashboardHeaderControls(currentUser.role);
    renderOverviewPage(currentUser.role);
}

function changeDashboardYear(yearVal) {
    dashboardSelectedYear = yearVal;
    renderDashboardHeaderControls(currentUser.role);
    renderOverviewPage(currentUser.role);
}

function changeDashboardMonth(monthVal) {
    dashboardSelectedMonth = monthVal;
    renderDashboardHeaderControls(currentUser.role);
    renderOverviewPage(currentUser.role);
}

function renderOverviewPage(role) {
    const metrics = getActiveDashboardMetrics(role);

    // Optional Welcome Message Banner from System Settings
    const savedSettings = typeof getSystemSettings === 'function' ? getSystemSettings() : null;
    const welcomeText = savedSettings && savedSettings.dashboardMessage ? savedSettings.dashboardMessage : '';

    const roleConfig = {
        super_admin: {
            card1Label: 'TOTAL ADMINS', card1Val: '4',
            card2Label: 'TOTAL LABELS', card2Val: '18',
            card3Label: 'TOTAL SUB-LABELS', card3Val: '64',
            card4Label: 'TOTAL SONGS', card4Val: '6,664',
            card5Label: 'PENDING APPROVALS', card5Val: '2',
            card6Label: `COMPANY REVENUE (${metrics.periodLabel.toUpperCase()})`, card6Val: metrics.companyRev,
            card7Label: metrics.card7Title, card7Val: metrics.myNet, card7Sub: metrics.myGrossSub,
            card8Label: 'ISRC AVAILABLE', card8Val: '1,060',
            chartTitle: 'Company Revenue Trend (Last 6 Months)',
            table1Title: 'Admin Income', table2Title: 'Label Income'
        },
        admin: {
            card1Label: 'MY LABELS', card1Val: '6',
            card2Label: 'MY SUB-LABELS', card2Val: '22',
            card3Label: 'ACTIVE ARTISTS', card3Val: '45',
            card4Label: 'TOTAL SONGS', card4Val: '1,840',
            card5Label: 'PENDING APPROVALS', card5Val: '1',
            card6Label: `ADMIN REVENUE (${metrics.periodLabel.toUpperCase()})`, card6Val: metrics.companyRev,
            card7Label: metrics.card7Title, card7Val: metrics.myNet, card7Sub: metrics.myGrossSub,
            card8Label: 'ISRC AVAILABLE', card8Val: '320',
            chartTitle: 'Admin Revenue Trend (Last 6 Months)',
            table1Title: 'Label Income', table2Title: 'Sub-Label Income'
        },
        label: {
            card1Label: 'MY SUB-LABELS', card1Val: '5',
            card2Label: 'RELEASED SONGS', card2Val: '412',
            card3Label: 'DRAFT / IN REVIEW', card3Val: '4',
            card4Label: 'TOTAL STREAMS', card4Val: '1.2M',
            card5Label: 'REJECTED / ISSUES', card5Val: '0',
            card6Label: `LABEL REVENUE (${metrics.periodLabel.toUpperCase()})`, card6Val: metrics.companyRev,
            card7Label: metrics.card7Title, card7Val: metrics.myNet, card7Sub: metrics.myGrossSub,
            card8Label: 'ISRC ASSIGNED', card8Val: '412',
            chartTitle: 'Label Revenue Trend (Last 6 Months)',
            table1Title: 'Sub-Label Income', table2Title: 'Top Performing Songs'
        },
        sub_label: {
            card1Label: 'APPROVED SONGS', card1Val: '86',
            card2Label: 'PENDING REVIEW', card2Val: '2',
            card3Label: 'TAKEDOWNS', card3Val: '0',
            card4Label: 'TOTAL STREAMS', card4Val: '340K',
            card5Label: 'OPEN TICKETS', card5Val: '1',
            card6Label: `GROSS EARNINGS (${metrics.periodLabel.toUpperCase()})`, card6Val: metrics.companyRev,
            card7Label: metrics.card7Title, card7Val: metrics.myNet, card7Sub: metrics.myGrossSub,
            card8Label: 'ACTIVE RELEASES', card8Val: '86',
            chartTitle: 'Sub-Label Earnings Trend (Last 6 Months)',
            table1Title: 'Recent Releases', table2Title: 'Platform Breakdown'
        }
    };

    const data = roleConfig[role] || roleConfig.super_admin;

    const html = `
        ${welcomeText ? `
            <div class="bg-white border-l-4 border-[#e5ab48] rounded-lg px-4 py-3 shadow-2xs flex items-center justify-between text-xs text-gray-700">
                <div class="flex items-center gap-2">
                    <i class="fa-solid fa-bullhorn text-[#e5ab48]"></i>
                    <span>${welcomeText}</span>
                </div>
                <span class="px-2 py-0.5 rounded bg-amber-50 text-amber-700 font-semibold text-[10px]">Viewing: ${metrics.periodLabel}</span>
            </div>
        ` : ''}

        <!-- ROW 1: 4 KPI CARDS -->
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <!-- Card 1 -->
            <div class="bg-white rounded-lg p-5 shadow-sm border-l-4 border-amber-400 flex items-center justify-between">
                <div>
                    <p class="text-[11px] font-bold text-amber-500 uppercase tracking-wider">${data.card1Label}</p>
                    <h3 class="text-2xl font-bold text-gray-800 mt-1">${data.card1Val}</h3>
                </div>
                <i class="fa-solid fa-user-shield text-3xl text-gray-300"></i>
            </div>

            <!-- Card 2 -->
            <div class="bg-white rounded-lg p-5 shadow-sm border-l-4 border-emerald-500 flex items-center justify-between">
                <div>
                    <p class="text-[11px] font-bold text-emerald-600 uppercase tracking-wider">${data.card2Label}</p>
                    <h3 class="text-2xl font-bold text-gray-800 mt-1">${data.card2Val}</h3>
                </div>
                <i class="fa-solid fa-user-tie text-3xl text-gray-300"></i>
            </div>

            <!-- Card 3 -->
            <div class="bg-white rounded-lg p-5 shadow-sm border-l-4 border-cyan-500 flex items-center justify-between">
                <div>
                    <p class="text-[11px] font-bold text-cyan-600 uppercase tracking-wider">${data.card3Label}</p>
                    <h3 class="text-2xl font-bold text-gray-800 mt-1">${data.card3Val}</h3>
                </div>
                <i class="fa-solid fa-users text-3xl text-gray-300"></i>
            </div>

            <!-- Card 4 -->
            <div class="bg-white rounded-lg p-5 shadow-sm border-l-4 border-orange-400 flex items-center justify-between">
                <div>
                    <p class="text-[11px] font-bold text-orange-500 uppercase tracking-wider">${data.card4Label}</p>
                    <h3 class="text-2xl font-bold text-gray-800 mt-1">${data.card4Val}</h3>
                </div>
                <i class="fa-solid fa-music text-3xl text-gray-300"></i>
            </div>
        </div>

        <!-- ROW 2: 4 KPI CARDS -->
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <!-- Card 5 -->
            <div class="bg-white rounded-lg p-5 shadow-sm border-l-4 border-red-500 flex items-center justify-between">
                <div>
                    <p class="text-[11px] font-bold text-red-500 uppercase tracking-wider">${data.card5Label}</p>
                    <h3 class="text-2xl font-bold text-gray-800 mt-1">${data.card5Val}</h3>
                </div>
                <i class="fa-solid fa-clock text-3xl text-gray-300"></i>
            </div>

            <!-- Card 6 -->
            <div class="bg-white rounded-lg p-5 shadow-sm border-l-4 border-amber-500 flex items-center justify-between">
                <div>
                    <p class="text-[11px] font-bold text-amber-600 uppercase tracking-wider">${data.card6Label}</p>
                    <h3 class="text-2xl font-bold text-gray-800 mt-1">${data.card6Val}</h3>
                </div>
                <i class="fa-solid fa-building text-3xl text-gray-300"></i>
            </div>

            <!-- Card 7 -->
            <div class="bg-white rounded-lg p-5 shadow-sm border-l-4 border-emerald-500 flex items-center justify-between">
                <div>
                    <p class="text-[11px] font-bold text-emerald-600 uppercase tracking-wider">${data.card7Label}</p>
                    <h3 class="text-2xl font-bold text-gray-800 mt-1">${data.card7Val}</h3>
                    <p class="text-[11px] text-gray-400 mt-0.5">${data.card7Sub}</p>
                </div>
                <i class="fa-solid fa-wallet text-3xl text-gray-300"></i>
            </div>

            <!-- Card 8 -->
            <div class="bg-white rounded-lg p-5 shadow-sm border-l-4 border-teal-500 flex items-center justify-between">
                <div>
                    <p class="text-[11px] font-bold text-teal-600 uppercase tracking-wider">${data.card8Label}</p>
                    <h3 class="text-2xl font-bold text-gray-800 mt-1">${data.card8Val}</h3>
                </div>
                <i class="fa-solid fa-barcode text-3xl text-gray-300"></i>
            </div>
        </div>

        <!-- ROW 3: CHARTS SECTION -->
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-5">
            <!-- Bar Chart (2 Columns Wide) -->
            <div class="bg-white rounded-lg p-5 shadow-sm lg:col-span-2">
                <div class="flex items-center gap-2 text-amber-500 font-semibold text-sm mb-4">
                    <i class="fa-solid fa-chart-column"></i>
                    <span>${data.chartTitle}</span>
                </div>
                <div class="h-64">
                    <canvas id="revenueBarChart"></canvas>
                </div>
            </div>

            <!-- Doughnut Chart (1 Column Wide) -->
            <div class="bg-white rounded-lg p-5 shadow-sm">
                <div class="flex items-center justify-between mb-4">
                    <div class="flex items-center gap-2 text-amber-500 font-semibold text-sm">
                        <i class="fa-solid fa-chart-pie"></i>
                        <span>My Platform Income</span>
                    </div>
                    <span class="text-[11px] text-gray-400 font-semibold">${metrics.periodLabel}</span>
                </div>
                <div class="h-64 flex items-center justify-center">
                    <canvas id="platformDoughnutChart"></canvas>
                </div>
            </div>
        </div>

        <!-- ROW 4: BOTTOM SUMMARY TABLES -->
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-5">
            <div class="bg-white rounded-lg p-5 shadow-sm">
                <div class="flex items-center justify-between mb-3">
                    <div class="flex items-center gap-2 text-amber-500 font-semibold text-sm">
                        <i class="fa-solid fa-users-gear"></i>
                        <span>${data.table1Title}</span>
                    </div>
                    <button onclick="navigateTo('hierarchy')" class="text-xs text-blue-600 border border-blue-500 px-2.5 py-1 rounded hover:bg-blue-50">View All</button>
                </div>
                <table class="w-full text-left text-xs">
                    <thead>
                        <tr class="text-gray-500 border-b">
                            <th class="py-2">Name</th>
                            <th class="py-2">Sub-Accounts</th>
                            <th class="py-2 text-right">Net Income</th>
                        </tr>
                    </thead>
                    <tbody class="divide-y text-gray-700">
                        <tr>
                            <td class="py-2.5 font-medium">Swar Haryana Division</td>
                            <td class="py-2.5">12</td>
                            <td class="py-2.5 text-right font-semibold text-emerald-600">₹84,210.00</td>
                        </tr>
                        <tr>
                            <td class="py-2.5 font-medium">Desi Folk Network</td>
                            <td class="py-2.5">6</td>
                            <td class="py-2.5 text-right font-semibold text-emerald-600">₹41,890.50</td>
                        </tr>
                    </tbody>
                </table>
            </div>

            <div class="bg-white rounded-lg p-5 shadow-sm">
                <div class="flex items-center justify-between mb-3">
                    <div class="flex items-center gap-2 text-amber-500 font-semibold text-sm">
                        <i class="fa-solid fa-record-vinyl"></i>
                        <span>${data.table2Title}</span>
                    </div>
                    <button onclick="navigateTo('songs')" class="text-xs text-blue-600 border border-blue-500 px-2.5 py-1 rounded hover:bg-blue-50">View All</button>
                </div>
                <table class="w-full text-left text-xs">
                    <thead>
                        <tr class="text-gray-500 border-b">
                            <th class="py-2">Label / Track</th>
                            <th class="py-2">Releases</th>
                            <th class="py-2 text-right">Net Income</th>
                        </tr>
                    </thead>
                    <tbody class="divide-y text-gray-700">
                        <tr>
                            <td class="py-2.5 font-medium">Swar Films Originals</td>
                            <td class="py-2.5">148</td>
                            <td class="py-2.5 text-right font-semibold text-emerald-600">₹1,92,400.00</td>
                        </tr>
                        <tr>
                            <td class="py-2.5 font-medium">Haryanvi Beats Studio</td>
                            <td class="py-2.5">94</td>
                            <td class="py-2.5 text-right font-semibold text-emerald-600">₹68,120.00</td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    `;

    document.getElementById('mainContent').innerHTML = html;
    initOverviewCharts(metrics.platformSplit);
}

function initOverviewCharts(platformDataArray) {
    // 1. 6-Month Bar Chart
    const barCtx = document.getElementById('revenueBarChart').getContext('2d');
    new Chart(barCtx, {
        type: 'bar',
        data: {
            labels: ['Jul 26', 'Aug 26', 'Sep 26', 'Oct 26', 'Nov 26', 'Dec 26'],
            datasets: [{
                label: 'Company Revenue (₹)',
                data: [83500, 95200, 121000, 118400, 0, 0],
                backgroundColor: '#5c85e6',
                borderRadius: 3,
                barPercentage: 0.65
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { position: 'top', labels: { boxWidth: 18, font: { size: 11 } } }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        callback: (value) => '₹' + value.toLocaleString('en-IN'),
                        font: { size: 11 }
                    },
                    grid: { color: '#f0f0f0' }
                },
                x: { grid: { display: false }, ticks: { font: { size: 11 } } }
            }
        }
    });

    // 2. Doughnut Chart (Updates dynamically for Lifetime / Yearly / Monthly)
    const doughnutCtx = document.getElementById('platformDoughnutChart').getContext('2d');
    new Chart(doughnutCtx, {
        type: 'doughnut',
        data: {
            labels: ['Other Platforms', 'YouTube', 'IPRS'],
            datasets: [{
                data: platformDataArray || [11617.18, 0, 0],
                backgroundColor: ['#4a74dc', '#e5484d', '#f5b82e'],
                borderWidth: 2,
                borderColor: '#ffffff'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            cutout: '62%',
            plugins: {
                legend: {
                    position: 'top',
                    labels: { boxWidth: 14, font: { size: 11 } }
                }
            }
        }
    });
}