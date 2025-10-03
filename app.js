// Belgian Budget Management Application
class BudgetApp {
    constructor() {
        this.currentPhase = 1;
        this.completedPhases = this.getCompletedPhases();
        this.phaseData = this.getProgramData();
        this.init();
    }

    init() {
        this.setupNavigation();
        this.setupModals();
        this.renderWelcomePage();
        this.renderPhases();
        this.renderTools();
        this.renderResources();
        this.renderProgress();
        this.updateProgress();
    }

    getProgramData() {
        return {
            "title": "Compleet Programma voor Budget Beheer van een Gezin in België",
            "subtitle": "Stap voor stap naar financiële vrijheid",
            "phases": [
                {
                    "id": 1,
                    "title": "Fase 1: Inzicht in Inkomsten en Uitgaven",
                    "description": "Krijg volledig overzicht van je financiële situatie",
                    "steps": [
                        "Administratie ordenen",
                        "Inkomsten in kaart brengen", 
                        "Uitgaven categoriseren",
                        "6-maanden uitgavenanalyse"
                    ],
                    "tools": ["Uitgaven Calculator", "Inkomen Tracker"],
                    "tips": [
                        "Gebruik digitale mappen voor documenten",
                        "Bereken gemiddeld maandinkomen over 12 maanden",
                        "Categoriseer alle uitgaven in vaste en variabele kosten"
                    ]
                },
                {
                    "id": 2,
                    "title": "Fase 2: Budget Opstellen en Beheersen", 
                    "description": "Implementeer bewezen budgetmethoden",
                    "steps": [
                        "50/30/20 regel toepassen",
                        "Envelop-methode of zero-based budgeting",
                        "Uitgaven beheersen",
                        "Impulsaankopen voorkomen"
                    ],
                    "tools": ["50/30/20 Calculator", "Budget Planner"],
                    "tips": [
                        "50% essentiële kosten, 30% persoonlijk, 20% sparen",
                        "Wachttijd: 24u voor €50+, 1 week voor €200+",
                        "Vergelijk jaarlijks: energie, verzekeringen, telecom"
                    ]
                },
                {
                    "id": 3,
                    "title": "Fase 3: Spaar Buffer en Noodfonds",
                    "description": "Bouw een sterke financiële basis op",
                    "steps": [
                        "Noodfonds opbouwen (3-6 maanden uitgaven)",
                        "Beste spaarrekening kiezen",
                        "Automatisch sparen instellen",
                        "Belastingvoordelen benutten"
                    ],
                    "tools": ["Noodfonds Calculator", "Spaarrente Vergelijker"],
                    "tips": [
                        "Eerste €1.050 rente per jaar is belastingvrij",
                        "Begin met €100/maand automatisch sparen",
                        "Betaal jezelf eerst na loondag"
                    ]
                },
                {
                    "id": 4,
                    "title": "Fase 4: Beleggen en Vermogensopbouw",
                    "description": "Start met langetermijn vermogensopbouw",
                    "steps": [
                        "ETF beleggen leren",
                        "Broker kiezen (DEGIRO aanbevolen)",
                        "Portfolio samenstellen",
                        "Maandelijks beleggen starten"
                    ],
                    "tools": ["ETF Portfolio Builder", "Rendement Calculator"],
                    "tips": [
                        "Accumulerende ETFs vermijden 30% dividendbelasting",
                        "Start vanaf €50-100 per maand",
                        "DEGIRO kernselectie: €1 transactiekosten"
                    ]
                },
                {
                    "id": 5,
                    "title": "Fase 5: Tools en Apps",
                    "description": "Gebruik technologie voor betere controle",
                    "steps": [
                        "Budget app kiezen",
                        "Automatisering instellen",
                        "Tracking systeem opzetten",
                        "Rapportage routine creëren"
                    ],
                    "tools": ["App Vergelijker"],
                    "tips": [
                        "WAKOSTA?! is gratis en Belgisch",
                        "YNAB kost €109/jaar maar is zeer uitgebreid",
                        "Money Lover heeft goede gratis versie"
                    ]
                },
                {
                    "id": 6,
                    "title": "Fase 6: Schulden Voorkomen en Afbouwen",
                    "description": "Bereik schuldenvrije status",
                    "steps": [
                        "Schulden inventariseren",
                        "Afbetalingstrategie kiezen",
                        "Preventie implementeren",
                        "Professionele hulp zoeken indien nodig"
                    ],
                    "tools": ["Schuld Calculator", "Afbetaling Planner"],
                    "tips": [
                        "Sneeuwbal methode: kleinste schuld eerst",
                        "Avalanche methode: hoogste rente eerst",
                        "Voorkom nieuwe schulden tijdens afbetaling"
                    ]
                },
                {
                    "id": 7,
                    "title": "Fase 7: Langetermijn Planning",
                    "description": "Plan voor financiële onafhankelijkheid",
                    "steps": [
                        "Levensdoelen bepalen",
                        "Inflatiebescherming",
                        "Belastingoptimalisatie",
                        "Estate planning"
                    ],
                    "tools": ["FIRE Calculator", "Pensioen Planner"],
                    "tips": [
                        "Pensioensparen: €1.310 aftrek (2024)",
                        "Langetermijnsparen: tot €2.560 aftrek",
                        "Reële activa voor inflatiebescherming"
                    ]
                }
            ],
            "resources": {
                "podcasts": [
                    {"name": "Money Time (VRT MAX)", "url": "https://www.vrt.be/vrtmax/podcasts/vrt-max/m/money-time/"},
                    {"name": "Fintastisch", "url": "https://podcasts.apple.com/be/podcast/fintastisch/id1720232418"},
                    {"name": "Vrolijke Vrekken", "url": "https://podcasts.apple.com/be/podcast/vrolijke-vrekken/id1670514979"},
                    {"name": "Geldwijs & Oog in Oog", "url": "https://www.crelan.be/nl/particulieren/podcasts"}
                ],
                "videos": [
                    {"name": "Budgetteren - Een begroting maken", "url": "https://www.youtube.com/watch?v=SXlMK_RPyRw"},
                    {"name": "Van €0 naar €100.000", "url": "https://www.youtube.com/watch?v=LUbkpkk1rbw"}
                ],
                "websites": [
                    {"name": "Curvo - Beste spaarrekening België", "url": "https://curvo.eu/nl/artikel/beste-spaarrekening-belgie"},
                    {"name": "Curvo - Beste ETF's België", "url": "https://curvo.eu/nl/artikel/beste-etf-belgie"},
                    {"name": "DEGIRO Kernselectie", "url": "https://www.degiro.nl/tarieven/etf-kernselectie"}
                ]
            },
            "immediate_actions": {
                "this_week": [
                    "Download bankafschriften laatste 6 maanden",
                    "Maak lijst van alle inkomsten en uitgaven", 
                    "Installeer budget app",
                    "Open hoogrentende spaarrekening"
                ],
                "first_month": [
                    "Implementeer 50/30/20 budget",
                    "Start €100/maand noodfonds sparen",
                    "Evalueer en schrap onnodige abonnementen",
                    "Begin uitgaven dagelijks bij te houden"
                ]
            },
            "banks": [
                {"name": "VDK Bank Ritme", "rate": "2.85%", "limit": "€500/maand"},
                {"name": "Belfius Flow", "rate": "2.60%", "limit": "€600/maand"},
                {"name": "MeDirect Essential", "rate": "1.30%", "limit": "€25.000"}
            ]
        };
    }

    setupNavigation() {
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                const page = e.target.dataset.page;
                this.showPage(page);
                
                // Update active nav link
                navLinks.forEach(l => l.classList.remove('active'));
                e.target.classList.add('active');
            });
        });
    }

    showPage(pageId) {
        const pages = document.querySelectorAll('.page');
        pages.forEach(page => page.classList.remove('active'));
        
        const targetPage = document.getElementById(`${pageId}-page`);
        if (targetPage) {
            targetPage.classList.add('active');
        }
    }

    setupModals() {
        // Phase modal setup
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('modal')) {
                this.closeAllModals();
            }
        });

        // Tool card clicks
        document.querySelectorAll('.tool-card').forEach(card => {
            card.addEventListener('click', (e) => {
                const tool = card.dataset.tool;
                if (tool) {
                    this.openTool(tool);
                }
            });
        });

        // Tab switching
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('tab-btn')) {
                const tabId = e.target.dataset.tab;
                this.switchTab(tabId);
            }
        });
    }

    switchTab(tabId) {
        // Remove active from all tabs and panes
        document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
        document.querySelectorAll('.tab-pane').forEach(pane => pane.classList.remove('active'));
        
        // Add active to clicked tab and corresponding pane
        event.target.classList.add('active');
        document.getElementById(`${tabId}-tab`).classList.add('active');
    }

    renderWelcomePage() {
        // Render immediate actions
        const thisWeekList = document.getElementById('this-week-actions');
        const firstMonthList = document.getElementById('first-month-actions');
        
        if (thisWeekList && this.phaseData.immediate_actions.this_week) {
            thisWeekList.innerHTML = this.phaseData.immediate_actions.this_week
                .map(action => `<li>${action}</li>`)
                .join('');
        }
        
        if (firstMonthList && this.phaseData.immediate_actions.first_month) {
            firstMonthList.innerHTML = this.phaseData.immediate_actions.first_month
                .map(action => `<li>${action}</li>`)
                .join('');
        }
    }

    renderPhases() {
        const phasesGrid = document.getElementById('phases-grid');
        if (!phasesGrid) return;

        phasesGrid.innerHTML = this.phaseData.phases.map(phase => {
            const isCompleted = this.completedPhases.includes(phase.id);
            return `
                <div class="phase-card ${isCompleted ? 'completed' : ''}" onclick="app.openPhaseModal(${phase.id})">
                    <div class="phase-number">${phase.id}</div>
                    <h4>${phase.title}</h4>
                    <p>${phase.description}</p>
                    ${isCompleted ? '<div class="completion-badge">Voltooid</div>' : ''}
                </div>
            `;
        }).join('');
    }

    openPhaseModal(phaseId) {
        const phase = this.phaseData.phases.find(p => p.id === phaseId);
        if (!phase) return;

        document.getElementById('modal-phase-title').textContent = phase.title;
        document.getElementById('modal-phase-description').textContent = phase.description;
        
        // Render steps
        const stepsList = document.getElementById('phase-steps');
        stepsList.innerHTML = phase.steps.map(step => `<li>${step}</li>`).join('');
        
        // Render tools
        const toolsDiv = document.getElementById('phase-tools');
        toolsDiv.innerHTML = phase.tools.map(tool => 
            `<div class="tool-item">
                <button class="btn btn--outline" onclick="app.openToolFromPhase('${tool}')">${tool}</button>
            </div>`
        ).join('');
        
        // Render checklist
        const checklistDiv = document.getElementById('phase-checklist');
        const isCompleted = this.completedPhases.includes(phaseId);
        checklistDiv.innerHTML = `
            <div class="checklist-item">
                <label class="checklist-label">
                    <input type="checkbox" ${isCompleted ? 'checked' : ''} 
                           onchange="app.togglePhaseCompletion(${phaseId}, this.checked)">
                    <span>Fase ${phaseId} voltooien</span>
                </label>
            </div>
            <div class="phase-tips">
                <h5>Tips:</h5>
                <ul>
                    ${phase.tips.map(tip => `<li>${tip}</li>`).join('')}
                </ul>
            </div>
        `;

        // Setup navigation buttons
        const prevBtn = document.getElementById('prev-phase-btn');
        const nextBtn = document.getElementById('next-phase-btn');
        
        prevBtn.style.display = phaseId === 1 ? 'none' : 'block';
        nextBtn.style.display = phaseId === 7 ? 'none' : 'block';
        
        prevBtn.onclick = () => this.openPhaseModal(phaseId - 1);
        nextBtn.onclick = () => this.openPhaseModal(phaseId + 1);

        document.getElementById('phase-modal').classList.remove('hidden');
    }

    closePhaseModal() {
        document.getElementById('phase-modal').classList.add('hidden');
    }

    togglePhaseCompletion(phaseId, completed) {
        if (completed) {
            if (!this.completedPhases.includes(phaseId)) {
                this.completedPhases.push(phaseId);
            }
        } else {
            this.completedPhases = this.completedPhases.filter(id => id !== phaseId);
        }
        
        this.saveCompletedPhases();
        this.renderPhases();
        this.updateProgress();
        this.renderProgress();
    }

    renderTools() {
        // Tools are already in HTML, just need to setup event listeners
        const toolCards = document.querySelectorAll('.tool-card');
        toolCards.forEach(card => {
            const button = card.querySelector('.btn');
            if (button) {
                button.addEventListener('click', (e) => {
                    e.stopPropagation();
                    const toolName = card.dataset.tool;
                    this.openTool(toolName);
                });
            }
        });
    }

    openTool(toolName) {
        const modal = document.getElementById(`${toolName}-modal`);
        if (modal) {
            modal.classList.remove('hidden');
        }
    }

    openToolFromPhase(toolName) {
        // Map phase tool names to actual tool modals
        const toolMap = {
            'Uitgaven Calculator': 'budget-calculator',
            'Inkomen Tracker': 'budget-calculator',
            '50/30/20 Calculator': 'budget-calculator',
            'Budget Planner': 'budget-calculator',
            'Noodfonds Calculator': 'emergency-fund',
            'Spaarrente Vergelijker': 'emergency-fund',
            'ETF Portfolio Builder': 'etf-portfolio',
            'Rendement Calculator': 'etf-portfolio',
            'App Vergelijker': 'savings-goal',
            'Schuld Calculator': 'savings-goal',
            'Afbetaling Planner': 'savings-goal',
            'FIRE Calculator': 'etf-portfolio',
            'Pensioen Planner': 'etf-portfolio'
        };
        
        const actualTool = toolMap[toolName] || 'budget-calculator';
        this.openTool(actualTool);
    }

    closeTool(toolName) {
        const modal = document.getElementById(`${toolName}-modal`);
        if (modal) {
            modal.classList.add('hidden');
        }
    }

    closeAllModals() {
        document.querySelectorAll('.modal').forEach(modal => {
            modal.classList.add('hidden');
        });
    }

    calculateBudget() {
        const incomeInput = document.getElementById('monthly-income');
        if (!incomeInput) {
            console.error('Income input not found');
            return;
        }

        const income = parseFloat(incomeInput.value);
        if (!income || income <= 0) {
            alert('Voer een geldig maandinkomen in');
            return;
        }

        const essential = Math.round(income * 0.5);
        const personal = Math.round(income * 0.3);
        const savings = Math.round(income * 0.2);

        const essentialElement = document.getElementById('essential-amount');
        const personalElement = document.getElementById('personal-amount');
        const savingsElement = document.getElementById('savings-amount');
        const resultsElement = document.getElementById('budget-results');

        if (essentialElement) essentialElement.textContent = `€${essential}`;
        if (personalElement) personalElement.textContent = `€${personal}`;
        if (savingsElement) savingsElement.textContent = `€${savings}`;

        if (resultsElement) {
            resultsElement.classList.remove('hidden');
        }
    }

    calculateEmergencyFund() {
        const expensesInput = document.getElementById('monthly-expenses');
        const monthsSelect = document.getElementById('buffer-months');
        
        if (!expensesInput || !monthsSelect) {
            console.error('Emergency fund inputs not found');
            return;
        }

        const expenses = parseFloat(expensesInput.value);
        const months = parseInt(monthsSelect.value);
        
        if (!expenses || expenses <= 0) {
            alert('Voer geldige maandelijkse uitgaven in');
            return;
        }

        const total = expenses * months;
        const timeMonths = Math.ceil(total / 100);

        const totalElement = document.getElementById('emergency-total');
        const timeElement = document.getElementById('emergency-time');
        const banksListElement = document.getElementById('banks-list');
        const resultsElement = document.getElementById('emergency-results');

        if (totalElement) totalElement.textContent = `€${total.toLocaleString()}`;
        if (timeElement) timeElement.textContent = `${timeMonths} maanden`;

        // Render banks
        if (banksListElement) {
            banksListElement.innerHTML = this.phaseData.banks.map(bank => 
                `<div class="bank-item">
                    <div class="bank-info">
                        <div class="bank-name">${bank.name}</div>
                        <div class="bank-limit">${bank.limit}</div>
                    </div>
                    <div class="bank-rate">${bank.rate}</div>
                </div>`
            ).join('');
        }

        if (resultsElement) {
            resultsElement.classList.remove('hidden');
        }
    }

    renderResources() {
        // Render podcasts
        const podcastsList = document.getElementById('podcasts-list');
        if (podcastsList) {
            podcastsList.innerHTML = this.phaseData.resources.podcasts.map(podcast => 
                `<div class="resource-item">
                    <a href="${podcast.url}" target="_blank" class="resource-link">${podcast.name}</a>
                    <span class="external-icon">↗</span>
                </div>`
            ).join('');
        }

        // Render videos
        const videosList = document.getElementById('videos-list');
        if (videosList) {
            videosList.innerHTML = this.phaseData.resources.videos.map(video => 
                `<div class="resource-item">
                    <a href="${video.url}" target="_blank" class="resource-link">${video.name}</a>
                    <span class="external-icon">↗</span>
                </div>`
            ).join('');
        }

        // Render websites
        const websitesList = document.getElementById('websites-list');
        if (websitesList) {
            websitesList.innerHTML = this.phaseData.resources.websites.map(website => 
                `<div class="resource-item">
                    <a href="${website.url}" target="_blank" class="resource-link">${website.name}</a>
                    <span class="external-icon">↗</span>
                </div>`
            ).join('');
        }
    }

    renderProgress() {
        const progressList = document.getElementById('phases-progress-list');
        if (!progressList) return;

        progressList.innerHTML = this.phaseData.phases.map(phase => {
            const isCompleted = this.completedPhases.includes(phase.id);
            return `
                <div class="progress-item ${isCompleted ? 'completed' : ''}">
                    <div class="progress-item-info">
                        <h5>${phase.title}</h5>
                        <p>${phase.description}</p>
                    </div>
                    <div class="progress-status">
                        <span class="status ${isCompleted ? 'status--success' : 'status--info'}">
                            ${isCompleted ? 'Voltooid' : 'Te doen'}
                        </span>
                    </div>
                </div>
            `;
        }).join('');
    }

    updateProgress() {
        const completedCount = this.completedPhases.length;
        const totalPhases = this.phaseData.phases.length;
        const percentage = Math.round((completedCount / totalPhases) * 100);

        // Update overall progress bar
        const progressFill = document.getElementById('overall-progress');
        const progressText = document.getElementById('progress-text');
        
        if (progressFill) {
            progressFill.style.width = `${percentage}%`;
        }
        
        if (progressText) {
            progressText.textContent = `${percentage}% voltooid`;
        }

        // Update progress page elements
        const mainProgressPercent = document.getElementById('main-progress-percent');
        const completedPhasesSpan = document.getElementById('completed-phases');
        const completedTasksSpan = document.getElementById('completed-tasks');
        const mainProgressCircle = document.getElementById('main-progress-circle');

        if (mainProgressPercent) {
            mainProgressPercent.textContent = `${percentage}%`;
        }
        
        if (completedPhasesSpan) {
            completedPhasesSpan.textContent = completedCount;
        }
        
        if (completedTasksSpan) {
            completedTasksSpan.textContent = completedCount * 4; // Assume 4 tasks per phase
        }

        if (mainProgressCircle) {
            const degrees = (percentage / 100) * 360;
            mainProgressCircle.style.background = `conic-gradient(var(--color-primary) ${degrees}deg, var(--color-secondary) ${degrees}deg)`;
        }
    }

    getCompletedPhases() {
        try {
            const saved = localStorage.getItem('completed-phases');
            return saved ? JSON.parse(saved) : [];
        } catch (e) {
            console.error('Error loading saved phases:', e);
            return [];
        }
    }

    saveCompletedPhases() {
        try {
            localStorage.setItem('completed-phases', JSON.stringify(this.completedPhases));
        } catch (e) {
            console.error('Error saving phases:', e);
        }
    }

    resetProgress() {
        if (confirm('Weet je zeker dat je alle voortgang wilt resetten?')) {
            this.completedPhases = [];
            this.saveCompletedPhases();
            this.renderPhases();
            this.updateProgress();
            this.renderProgress();
        }
    }

    exportProgress() {
        const data = {
            completedPhases: this.completedPhases,
            totalPhases: this.phaseData.phases.length,
            completionPercentage: Math.round((this.completedPhases.length / this.phaseData.phases.length) * 100),
            exportDate: new Date().toISOString()
        };

        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'budget-voortgang.json';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    }
}

// Global functions for HTML onclick handlers
function showPage(pageId) {
    if (window.app) {
        window.app.showPage(pageId);
    }
}

function closePhaseModal() {
    if (window.app) {
        window.app.closePhaseModal();
    }
}

function closeTool(toolName) {
    if (window.app) {
        window.app.closeTool(toolName);
    }
}

function calculateBudget() {
    if (window.app) {
        window.app.calculateBudget();
    }
}

function calculateEmergencyFund() {
    if (window.app) {
        window.app.calculateEmergencyFund();
    }
}

function resetProgress() {
    if (window.app) {
        window.app.resetProgress();
    }
}

function exportProgress() {
    if (window.app) {
        window.app.exportProgress();
    }
}

// Initialize the application
document.addEventListener('DOMContentLoaded', () => {
    window.app = new BudgetApp();
});