// Belgian Budget Management Application
class BudgetApp {
    showPage(pageId) {
        // Hide all pages
        document.querySelectorAll('.page').forEach(page => {
            page.classList.remove('active');
        });
        // Show the selected page
        const page = document.getElementById(`${pageId}-page`);
        if (page) {
            page.classList.add('active');
        }
        // Update nav-link active state
        document.querySelectorAll('.nav-link').forEach(btn => {
            if (btn.dataset.page === pageId) {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }
        });
        // Render dynamic content if needed
        if (pageId === 'tools') {
            this.renderTools();
        } else if (pageId === 'resources') {
            this.renderResources();
        } else if (pageId === 'progress') {
            this.renderProgress();
            this.updateProgress();
        } else if (pageId === 'phases') {
            if (typeof this.renderPhases === 'function') this.renderPhases();
        }
    }
    constructor() {
        this.currentPhase = 1;
        this.completedPhases = this.getCompletedPhases();

        // Prefer program data provided via getProgramData() (from src/programData.js)
        try {
            if (typeof window !== 'undefined' && typeof window.getProgramData === 'function') {
                this.phaseData = window.getProgramData();
            } else if (typeof require === 'function') {
                // Node environment (for unit tests)
                try {
                    const pd = require('./src/programData');
                    if (pd && typeof pd.getProgramData === 'function') {
                        this.phaseData = pd.getProgramData();
                    }
                } catch (e) {
                    // ignore, will fall back
                }
            }
        } catch (e) {
            // ignore and fall back
        }

        // Fallback default data if none provided
        if (!this.phaseData) {
            this.phaseData = {
                phases: Array.from({ length: 7 }).map((_, i) => ({
                    id: i + 1,
                    title: `Fase ${i + 1}`,
                    description: `Beschrijving van fase ${i + 1}`,
                    steps: [`Stap 1 voor fase ${i + 1}`, `Stap 2 voor fase ${i + 1}`],
                    tools: []
                })),
                resources: { podcasts: [], videos: [], websites: [] },
                banks: []
            };
        }
    }

    renderPhases() {
        const grid = document.getElementById('phases-grid');
        if (!grid) return;
        grid.innerHTML = this.phaseData.phases.map(phase => `
            <div class="phase-card" data-phase-id="${phase.id}">
                <h4>${phase.title}</h4>
                <p>${phase.description}</p>
                <button class="btn btn--outline open-phase" data-phase-id="${phase.id}">Open</button>
            </div>
        `).join('');

        // Bind open buttons
        grid.querySelectorAll('.open-phase').forEach(btn => {
            btn.addEventListener('click', () => this.openPhaseModal(parseInt(btn.dataset.phaseId)));
        });
    }

    openPhaseModal(phaseId) {
        const phase = this.phaseData.phases.find(p => p.id === phaseId);
        if (!phase) return;
        this.currentPhase = phaseId;
        const modal = document.getElementById('phase-modal');
        if (!modal) return;
        const titleEl = document.getElementById('modal-phase-title');
        const descEl = document.getElementById('modal-phase-description');
        const stepsEl = document.getElementById('phase-steps');
        const toolsEl = document.getElementById('phase-tools');
        const checklistEl = document.getElementById('phase-checklist');

        if (titleEl) titleEl.textContent = phase.title;
        if (descEl) descEl.textContent = phase.description;
        if (stepsEl) stepsEl.innerHTML = phase.steps.map(s => `<li>${s}</li>`).join('');
        if (toolsEl) toolsEl.innerHTML = (phase.tools || []).map(t => `<div>${t}</div>`).join('');
        if (checklistEl) checklistEl.innerHTML = '';

        modal.classList.remove('hidden');
    }

    closePhaseModal() {
        const modal = document.getElementById('phase-modal');
        if (modal) modal.classList.add('hidden');
    }

    // --- Calculator Methods (merged from calculator-methods.js, deduplicated) ---
    // (All duplicate and misplaced code removed. Only valid, deduplicated methods remain below.)

    renderTools() {
        const toolsPage = document.getElementById('tools-page');
        toolsPage.innerHTML = `
            <div class="container">
                <h2>Financiële Tools</h2>
                <div class="tool-search">
                    <input type="text" id="tool-search" placeholder="Zoek tools..." 
                           onkeyup="app.searchTools(this.value)">
                </div>
                <div class="tool-grid">
                    <div class="tool-category">
                        <h3>Budget & Uitgaven</h3>
                        <div class="tool-cards">
                            <div class="tool-card" data-tool="budget-calculator-modal">
                                <h4>Budget Calculator</h4>
                                <p>Krijg inzicht in je uitgavenpatroon met de 50/30/20 methode</p>
                                <button class="btn btn--primary">Start Tool</button>
                            </div>
                            <div class="tool-card" data-tool="emergency-fund-modal">
                                <h4>Noodfonds Calculator</h4>
                                <p>Bereken hoeveel buffer je nodig hebt voor onverwachte uitgaven</p>
                                <button class="btn btn--primary">Start Tool</button>
                            </div>
                        </div>
                    </div>
                    <div class="tool-category">
                        <h3>Sparen & Investeren</h3>
                        <div class="tool-cards">
                            <div class="tool-card" data-tool="savings-goal-modal">
                                <h4>Spaardoel Calculator</h4>
                                <p>Plan je spaardoelen en bereken hoeveel je moet sparen</p>
                                <button class="btn btn--primary">Start Tool</button>
                            </div>
                            <div class="tool-card" data-tool="etf-portfolio-modal">
                                <h4>ETF Portfolio Calculator</h4>
                                <p>Bereken de groei van je ETF investeringen</p>
                                <button class="btn btn--primary">Start Tool</button>
                            </div>
                        </div>
                    </div>
                    <div class="tool-category">
                        <h3>Schuld & Aflossing</h3>
                                <div class="tool-cards">
                                <div class="tool-card" data-tool="debt-calculator-modal">
                                    <h4>Schuld Calculator</h4>
                                    <p>Bereken je optimale aflossingstrategie met sneeuwbal of lawine methode</p>
                                    <button class="btn btn--primary">Start Tool</button>
                                </div>
                        </div>
                    <div class="tool-category">
                        <h3>FIRE & Pensioen</h3>
                        <div class="tool-cards">
                            <div class="tool-card" data-tool="fire-calculator-modal">
                                <h4>FIRE Calculator</h4>
                                <p>Plan je weg naar financiële onafhankelijkheid</p>
                                <button class="btn btn--primary">Start Tool</button>
                            </div>
                        </div>
                    </div>
                    <div class="tool-category">
                        <h3>Apps & Vergelijking</h3>
                        <div class="tool-cards">
                            <div class="tool-card" data-tool="app-compare-modal">
                                <h4>Budget App Vergelijker</h4>
                                <p>Vind de beste budgettering apps voor jouw situatie</p>
                                <button class="btn btn--primary">Start Tool</button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;

        // Setup event listeners for tool cards
        const toolCards = document.querySelectorAll('.tool-card');
        toolCards.forEach(card => {
            card.addEventListener('click', (e) => {
                const toolName = card.dataset.tool;
                this.openTool(toolName);
            });
        });
    }

    openTool(toolName) {
        // Close any open modals first
        this.closeAllModals();

        const modal = document.getElementById(toolName);
        if (!modal) {
            console.error(`Tool modal ${toolName} not found`);
            return;
        }
        
        // Clear any previous results
        const results = modal.querySelector('.calculator-results');
        if (results) {
            results.classList.add('hidden');
        }
        
        // Clear input fields
        const inputs = modal.querySelectorAll('input');
        inputs.forEach(input => {
            if (input.type === 'number' && input.hasAttribute('value')) {
                // Keep default values if specified
                return;
            }
            input.value = '';
        });

        // Show the modal
        modal.classList.remove('hidden');
    }

    openToolFromPhase(toolName) {
        // Map phase tool names to actual tool modals
        const toolMap = {
            'Uitgaven Calculator': 'budget-calculator-modal',
            'Inkomen Tracker': 'budget-calculator-modal',
            '50/30/20 Calculator': 'budget-calculator-modal',
            'Budget Planner': 'budget-calculator-modal',
            'Noodfonds Calculator': 'savings-goal-modal',
            'Spaarrente Vergelijker': 'savings-goal-modal',
            'ETF Portfolio Builder': 'etf-portfolio-modal',
            'Rendement Calculator': 'etf-portfolio-modal',
            'App Vergelijker': 'app-compare-modal',
            'Schuld Calculator': 'debt-calculator-modal',
            'Afbetaling Planner': 'debt-calculator-modal',
            'FIRE Calculator': 'fire-calculator-modal',
            'Pensioen Planner': 'fire-calculator-modal'
        };
        
        const actualTool = toolMap[toolName] || 'budget-calculator';
        this.openTool(actualTool);
    }

    closeTool(toolName) {
        if (!toolName) return;
        // Accept either the id (e.g. 'budget-calculator-modal') or the base name ('budget-calculator')
        let modal = document.getElementById(toolName);
        if (!modal) {
            // try with suffix
            modal = document.getElementById(`${toolName}-modal`);
        }
        if (!modal && toolName.endsWith('-modal')) {
            // try removing suffix
            const base = toolName.replace(/-modal$/, '');
            modal = document.getElementById(base) || document.getElementById(`${base}-modal`);
        }
        if (modal) {
            modal.classList.add('hidden');
        }
    }

    closeAllModals() {
        document.querySelectorAll('.modal').forEach(modal => {
            modal.classList.add('hidden');
        });
    }

    // calculateEmergencyFund is implemented once below (keeps canonical IDs used in HTML)

    calculateBudget() {
        const monthlyIncome = parseFloat(document.getElementById('monthly-income')?.value);
        if (!monthlyIncome || monthlyIncome <= 0) {
            alert('Voer een geldig maandinkomen in');
            return;
        }

        // Prefer the pure function if available
        const calc = (window && window.Calculators && window.Calculators.calculateBudgetSplit)
            ? window.Calculators.calculateBudgetSplit
            : (val) => ({ essentials: Math.round(val * 0.5), personal: Math.round(val * 0.3), savings: Math.round(val * 0.2) });

        const { essentials, personal, savings } = calc(monthlyIncome);

        // Update canonical result elements
        const essentialsEl = document.getElementById('budget-essentials');
        const personalEl = document.getElementById('budget-personal');
        const savingsEl = document.getElementById('budget-savings');
        if (essentialsEl) essentialsEl.textContent = '€' + essentials.toLocaleString('nl-BE');
        if (personalEl) personalEl.textContent = '€' + personal.toLocaleString('nl-BE');
        if (savingsEl) savingsEl.textContent = '€' + savings.toLocaleString('nl-BE');

        const results = document.getElementById('budget-results');
        if (results) results.classList.remove('hidden');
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

        const calc = (window && window.Calculators && window.Calculators.calculateEmergencyFund)
            ? window.Calculators.calculateEmergencyFund
            : (e, m) => ({ total: Math.round(e * m), monthly: Math.ceil((e * m) / 6) });

        const { total, monthly } = calc(expenses, months, 6);

        const totalElement = document.getElementById('emergency-fund-amount');
        const monthlyElement = document.getElementById('monthly-savings-needed');
        const resultsElement = document.getElementById('emergency-fund-results');

        if (totalElement) totalElement.textContent = `€${total.toLocaleString('nl-BE')}`;
        if (monthlyElement) monthlyElement.textContent = `€${monthly.toLocaleString('nl-BE')}`;
        if (resultsElement) resultsElement.classList.remove('hidden');
    }

    calculateETFPortfolio() {
        const monthlyInvestment = parseFloat(document.getElementById('etf-monthly-amount').value) || 0;
        const years = parseInt(document.getElementById('etf-years').value) || 0;
        const expectedReturn = parseFloat(document.getElementById('etf-return').value) || 7; // Default 7%

        if (!monthlyInvestment || !years) {
            alert('Voer geldige bedragen in voor maandelijkse inleg en looptijd');
            return;
        }
        // Prefer the pure function from src/calculators.js (browser or Node)
        let futureValue = 0, totalInvested = 0, returns = 0;
        if (typeof window !== 'undefined' && window.Calculators && typeof window.Calculators.calculateETFFuture === 'function') {
            const res = window.Calculators.calculateETFFuture(monthlyInvestment, years, expectedReturn);
            futureValue = res.futureValue || 0;
            totalInvested = res.totalInvested || 0;
            returns = res.returns || 0;
        } else if (typeof require === 'function') {
            try {
                const calc = require('./src/calculators');
                if (calc && typeof calc.calculateETFFuture === 'function') {
                    const res = calc.calculateETFFuture(monthlyInvestment, years, expectedReturn);
                    futureValue = res.futureValue || 0;
                    totalInvested = res.totalInvested || 0;
                    returns = res.returns || 0;
                }
            } catch (e) {
                // fallback to minimal defensive behavior below
            }
        }

        // Defensive fallback (should not be needed when calculators module is present)
        if (!totalInvested) {
            const monthlyRate = expectedReturn / 100 / 12;
            const months = years * 12;
            totalInvested = monthlyInvestment * months;
            if (monthlyRate === 0) {
                futureValue = totalInvested;
            } else {
                futureValue = monthlyInvestment * ((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate);
            }
            returns = futureValue - totalInvested;
        }

        // Update results
        document.getElementById('etf-future-value').textContent = `€${Math.round(futureValue).toLocaleString()}`;
        document.getElementById('etf-total-invested').textContent = `€${Math.round(totalInvested).toLocaleString()}`;
        document.getElementById('etf-total-return').textContent = `€${Math.round(returns).toLocaleString()}`;
        document.getElementById('etf-results').classList.remove('hidden');
    }

    calculateFIRE() {
        const currentAge = parseInt(document.getElementById('fire-current-age').value) || 0;
        const targetAge = parseInt(document.getElementById('fire-target-age').value) || 0;
        const monthlyExpenses = parseFloat(document.getElementById('fire-monthly-expenses').value) || 0;
        const currentSavings = parseFloat(document.getElementById('fire-current-savings').value) || 0;
        const monthlySavings = parseFloat(document.getElementById('fire-monthly-savings').value) || 0;
        const expectedReturn = parseFloat(document.getElementById('fire-return-rate').value) || 4; // Conservative 4% rule

        if (!currentAge || !targetAge || !monthlyExpenses || !monthlySavings) {
            alert('Vul alle velden in voor een FIRE berekening');
            return;
        }

        // Calculate required nest egg using 4% rule
        const yearlyExpenses = monthlyExpenses * 12;
        const requiredNestEgg = yearlyExpenses * 25; // 4% rule = multiply yearly expenses by 25

        // Calculate how long it will take to reach the nest egg
        // Prefer the pure function from src/calculators.js when available
        let yearsToFI;
        if (typeof window !== 'undefined' && window.Calculators && typeof window.Calculators.calculateYearsToTarget === 'function') {
            yearsToFI = window.Calculators.calculateYearsToTarget(currentSavings, monthlySavings, requiredNestEgg, expectedReturn);
        } else if (typeof require === 'function') {
            try {
                const calc = require('./src/calculators');
                if (calc && typeof calc.calculateYearsToTarget === 'function') {
                    yearsToFI = calc.calculateYearsToTarget(currentSavings, monthlySavings, requiredNestEgg, expectedReturn);
                }
            } catch (e) {
                // ignore, will fall back to class helper
            }
        }
        if (typeof yearsToFI !== 'number') {
            yearsToFI = this.calculateYearsToTarget(currentSavings, monthlySavings, requiredNestEgg, expectedReturn);
        }
        const achievableAge = currentAge + yearsToFI;

        // Update results
        document.getElementById('fire-nest-egg').textContent = `€${Math.round(requiredNestEgg).toLocaleString()}`;
        document.getElementById('fire-years-needed').textContent = Math.round(yearsToFI);
        document.getElementById('fire-achievable-age').textContent = Math.round(achievableAge);
        document.getElementById('fire-results').classList.remove('hidden');
    }

    calculateSavingsGoal() {
        const targetAmount = parseFloat(document.getElementById('savings-target-amount').value) || 0;
        const timeframe = parseInt(document.getElementById('savings-timeframe').value) || 0;
        const currentSavings = parseFloat(document.getElementById('savings-current-amount').value) || 0;
        const interestRate = parseFloat(document.getElementById('savings-interest-rate').value) || 1; // Default 1%

        if (!targetAmount || !timeframe) {
            alert('Voer een geldig doelbedrag en tijdsperiode in');
            return;
        }

        // Calculate required monthly savings
        // Prefer the pure function from src/calculators.js when available
        let monthlyPayment = 0;
        let totalInterest = 0;
        if (typeof window !== 'undefined' && window.Calculators && typeof window.Calculators.calculateSavingsMonthly === 'function') {
            const res = window.Calculators.calculateSavingsMonthly(targetAmount, timeframe, currentSavings, interestRate);
            monthlyPayment = res.monthlyPayment || 0;
            totalInterest = res.totalInterest || 0;
        } else if (typeof require === 'function') {
            try {
                const calc = require('./src/calculators');
                if (calc && typeof calc.calculateSavingsMonthly === 'function') {
                    const res = calc.calculateSavingsMonthly(targetAmount, timeframe, currentSavings, interestRate);
                    monthlyPayment = res.monthlyPayment || 0;
                    totalInterest = res.totalInterest || 0;
                }
            } catch (e) {
                // fallback to inline calculation below
            }
        }

        // If calculators didn't provide a result, fallback to inline PMT
        if (!monthlyPayment) {
            const monthlyRate = interestRate / 100 / 12;
            const months = timeframe * 12;
            const amountNeeded = targetAmount - (currentSavings * Math.pow(1 + monthlyRate, months));
            if (monthlyRate === 0) {
                monthlyPayment = amountNeeded / months;
            } else {
                monthlyPayment = (amountNeeded * monthlyRate) / (Math.pow(1 + monthlyRate, months) - 1);
            }
            totalInterest = Math.round(targetAmount - currentSavings - (monthlyPayment * months));
        }

        // Update results
        document.getElementById('savings-monthly-amount').textContent = `€${Math.round(monthlyPayment).toLocaleString()}`;
        document.getElementById('savings-total-interest').textContent = `€${Math.round(totalInterest).toLocaleString()}`;
        document.getElementById('savings-results').classList.remove('hidden');
    }

    // Simple debt calculation: sum debts and estimate months to payoff
    calculateDebt() {
        const amounts = Array.from(document.querySelectorAll('.debt-amount')).map(i => parseFloat(i.value) || 0);
        const payments = Array.from(document.querySelectorAll('.debt-payment')).map(i => parseFloat(i.value) || 0);
        const extraPayment = parseFloat(document.getElementById('extra-payment')?.value) || 0;
        const totalElement = document.getElementById('total-debt');
        const timeElement = document.getElementById('debt-free-time');
        const resultsElement = document.getElementById('debt-results');

        if (window && window.Calculators && typeof window.Calculators.calculateDebtSummary === 'function') {
            const summary = window.Calculators.calculateDebtSummary(amounts, payments, extraPayment);
            if (totalElement) totalElement.textContent = `€${Math.round(summary.totalDebt).toLocaleString('nl-BE')}`;
            if (timeElement) timeElement.textContent = summary.monthsToPayoff === null ? 'Onbekend (geen betaling)' : `${summary.monthsToPayoff} maanden`;
            if (resultsElement) resultsElement.classList.remove('hidden');
            return;
        }

        // Fallback (previous inline logic)
        const totalDebt = amounts.reduce((s, v) => s + v, 0);
        const monthlyPayment = payments.reduce((s, v) => s + v, 0) + extraPayment;
        if (totalElement) totalElement.textContent = `€${Math.round(totalDebt).toLocaleString('nl-BE')}`;
        if (monthlyPayment <= 0) {
            if (timeElement) timeElement.textContent = `Onbekend (geen betaling)`;
            if (resultsElement) resultsElement.classList.remove('hidden');
            return;
        }
        const months = Math.ceil(totalDebt / monthlyPayment);
        if (timeElement) timeElement.textContent = `${months} maanden`;
        if (resultsElement) resultsElement.classList.remove('hidden');
    }

    // Helper function for FIRE calculations
    calculateYearsToTarget(currentSavings, monthlySavings, target, returnRate) {
        const monthlyRate = returnRate / 100 / 12;
        let balance = currentSavings;
        let months = 0;

        while (balance < target && months < 1200) { // Max 100 years
            balance = balance * (1 + monthlyRate) + monthlySavings;
            months++;
        }

        return months / 12;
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
// Global functions for HTML onclick handlers (safe wrappers)
function _missingAppWarn(fnName) {
    console.warn(`window.app is not initialized - ${fnName}() call ignored`);
}

function showPage(pageId) {
    if (typeof window !== 'undefined' && window.app) {
        return window.app.showPage(pageId);
    }
    _missingAppWarn('showPage');
}

function closePhaseModal() {
    if (typeof window !== 'undefined' && window.app) {
        return window.app.closePhaseModal();
    }
    _missingAppWarn('closePhaseModal');
}

function closeTool(toolName) {
    if (typeof window !== 'undefined' && window.app) {
        return window.app.closeTool(toolName);
    }
    _missingAppWarn('closeTool');
}

function calculateBudget() {
    if (typeof window !== 'undefined' && window.app) {
        return window.app.calculateBudget();
    }
    _missingAppWarn('calculateBudget');
}

function calculateEmergencyFund() {
    if (typeof window !== 'undefined' && window.app) {
        return window.app.calculateEmergencyFund();
    }
    _missingAppWarn('calculateEmergencyFund');
}

function resetProgress() {
    if (typeof window !== 'undefined' && window.app) {
        return window.app.resetProgress();
    }
    _missingAppWarn('resetProgress');
}

function exportProgress() {
    if (typeof window !== 'undefined' && window.app) {
        return window.app.exportProgress();
    }
    _missingAppWarn('exportProgress');
}

// Export BudgetApp for Node tests and attach to window in browser
if (typeof module !== 'undefined' && module.exports) {
    module.exports.BudgetApp = BudgetApp;
}

if (typeof window !== 'undefined') {
    window.BudgetApp = BudgetApp;
}

// Initialize the application
document.addEventListener('DOMContentLoaded', () => {
    window.app = new BudgetApp();
    // Add nav-link event listeners for navigation
    document.querySelectorAll('.nav-link').forEach(btn => {
        btn.addEventListener('click', () => {
            window.app.showPage(btn.dataset.page);
        });
    });

    // Bind calculator buttons in static modals
    const budgetBtn = document.getElementById('calculate-budget');
    if (budgetBtn) budgetBtn.addEventListener('click', () => window.app.calculateBudget());

    const emergencyBtn = document.getElementById('calculate-emergency');
    if (emergencyBtn) emergencyBtn.addEventListener('click', () => window.app.calculateEmergencyFund());

    const etfBtn = document.getElementById('calculate-etf');
    if (etfBtn) etfBtn.addEventListener('click', () => window.app.calculateETFPortfolio());

    const fireBtn = document.getElementById('calculate-fire');
    if (fireBtn) fireBtn.addEventListener('click', () => window.app.calculateFIRE());

    const savingsBtn = document.getElementById('calculate-savings');
    if (savingsBtn) savingsBtn.addEventListener('click', () => window.app.calculateSavingsGoal());

    const debtBtn = document.getElementById('calculate-debt');
    if (debtBtn) debtBtn.addEventListener('click', () => window.app.calculateDebt());
});