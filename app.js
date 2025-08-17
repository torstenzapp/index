// HomeOffice Planer v4 - KORRIGIERTE finale Version mit allen Funktionen
class HomeOfficePlanner {
    constructor() {
        // Feiertage Saarland 2025-2030 aus den bereitgestellten Daten
        this.holidays = {
            "2025": [
                {"datum": "2025-01-01", "name": "Neujahr"},
                {"datum": "2025-04-18", "name": "Karfreitag"},
                {"datum": "2025-04-21", "name": "Ostermontag"},
                {"datum": "2025-05-01", "name": "Tag der Arbeit"},
                {"datum": "2025-05-29", "name": "Christi Himmelfahrt"},
                {"datum": "2025-06-09", "name": "Pfingstmontag"},
                {"datum": "2025-06-19", "name": "Fronleichnam"},
                {"datum": "2025-08-15", "name": "Mariä Himmelfahrt"},
                {"datum": "2025-10-03", "name": "Tag der Deutschen Einheit"},
                {"datum": "2025-11-01", "name": "Allerheiligen"},
                {"datum": "2025-12-25", "name": "1. Weihnachtsfeiertag"},
                {"datum": "2025-12-26", "name": "2. Weihnachtsfeiertag"}
            ],
            "2026": [
                {"datum": "2026-01-01", "name": "Neujahr"},
                {"datum": "2026-04-03", "name": "Karfreitag"},
                {"datum": "2026-04-06", "name": "Ostermontag"},
                {"datum": "2026-05-01", "name": "Tag der Arbeit"},
                {"datum": "2026-05-14", "name": "Christi Himmelfahrt"},
                {"datum": "2026-05-25", "name": "Pfingstmontag"},
                {"datum": "2026-06-04", "name": "Fronleichnam"},
                {"datum": "2026-08-15", "name": "Mariä Himmelfahrt"},
                {"datum": "2026-10-03", "name": "Tag der Deutschen Einheit"},
                {"datum": "2026-11-01", "name": "Allerheiligen"},
                {"datum": "2026-12-25", "name": "1. Weihnachtsfeiertag"},
                {"datum": "2026-12-26", "name": "2. Weihnachtsfeiertag"}
            ],
            "2027": [
                {"datum": "2027-01-01", "name": "Neujahr"},
                {"datum": "2027-03-26", "name": "Karfreitag"},
                {"datum": "2027-03-29", "name": "Ostermontag"},
                {"datum": "2027-05-01", "name": "Tag der Arbeit"},
                {"datum": "2027-05-06", "name": "Christi Himmelfahrt"},
                {"datum": "2027-05-17", "name": "Pfingstmontag"},
                {"datum": "2027-05-27", "name": "Fronleichnam"},
                {"datum": "2027-08-15", "name": "Mariä Himmelfahrt"},
                {"datum": "2027-10-03", "name": "Tag der Deutschen Einheit"},
                {"datum": "2027-11-01", "name": "Allerheiligen"},
                {"datum": "2027-12-25", "name": "1. Weihnachtsfeiertag"},
                {"datum": "2027-12-26", "name": "2. Weihnachtsfeiertag"}
            ],
            "2028": [
                {"datum": "2028-01-01", "name": "Neujahr"},
                {"datum": "2028-04-14", "name": "Karfreitag"},
                {"datum": "2028-04-17", "name": "Ostermontag"},
                {"datum": "2028-05-01", "name": "Tag der Arbeit"},
                {"datum": "2028-05-25", "name": "Christi Himmelfahrt"},
                {"datum": "2028-06-05", "name": "Pfingstmontag"},
                {"datum": "2028-06-15", "name": "Fronleichnam"},
                {"datum": "2028-08-15", "name": "Mariä Himmelfahrt"},
                {"datum": "2028-10-03", "name": "Tag der Deutschen Einheit"},
                {"datum": "2028-11-01", "name": "Allerheiligen"},
                {"datum": "2028-12-25", "name": "1. Weihnachtsfeiertag"},
                {"datum": "2028-12-26", "name": "2. Weihnachtsfeiertag"}
            ],
            "2029": [
                {"datum": "2029-01-01", "name": "Neujahr"},
                {"datum": "2029-03-30", "name": "Karfreitag"},
                {"datum": "2029-04-02", "name": "Ostermontag"},
                {"datum": "2029-05-01", "name": "Tag der Arbeit"},
                {"datum": "2029-05-10", "name": "Christi Himmelfahrt"},
                {"datum": "2029-05-21", "name": "Pfingstmontag"},
                {"datum": "2029-05-31", "name": "Fronleichnam"},
                {"datum": "2029-08-15", "name": "Mariä Himmelfahrt"},
                {"datum": "2029-10-03", "name": "Tag der Deutschen Einheit"},
                {"datum": "2029-11-01", "name": "Allerheiligen"},
                {"datum": "2029-12-25", "name": "1. Weihnachtsfeiertag"},
                {"datum": "2029-12-26", "name": "2. Weihnachtsfeiertag"}
            ],
            "2030": [
                {"datum": "2030-01-01", "name": "Neujahr"},
                {"datum": "2030-04-19", "name": "Karfreitag"},
                {"datum": "2030-04-22", "name": "Ostermontag"},
                {"datum": "2030-05-01", "name": "Tag der Arbeit"},
                {"datum": "2030-05-30", "name": "Christi Himmelfahrt"},
                {"datum": "2030-06-10", "name": "Pfingstmontag"},
                {"datum": "2030-06-20", "name": "Fronleichnam"},
                {"datum": "2030-08-15", "name": "Mariä Himmelfahrt"},
                {"datum": "2030-10-03", "name": "Tag der Deutschen Einheit"},
                {"datum": "2030-11-01", "name": "Allerheiligen"},
                {"datum": "2030-12-25", "name": "1. Weihnachtsfeiertag"},
                {"datum": "2030-12-26", "name": "2. Weihnachtsfeiertag"}
            ]
        };

        this.statusTypes = {
            "homeoffice": {"name": "Home-Office", "color": "#FF8C00", "symbol": "🏠"},
            "buero": {"name": "Büro", "color": "#4169E1", "symbol": "🏢"},
            "urlaub": {"name": "Urlaub", "color": "#32CD32", "symbol": "🏖️"},
            "az": {"name": "AZ", "color": "#808080", "symbol": "⏰"}
        };

        // Authentifizierung und Benutzer-System
        this.userAuth = {}; // username -> hashedPassword
        this.userQuotas = {}; // username -> quota (40 or 60)
        this.currentUser = null;
        this.userRole = null; // 'colleague' or 'teamleader'
        this.isLoggedIn = false;
        this.isInitialized = false;

        // Teamleiter-Passwort
        this.teamleaderPassword = "teamleiter123";

        // App-Zustand
        this.colleagues = ["Torsten", "Anna", "Michael", "Sarah", "Thomas"];
        this.currentDate = new Date();
        this.planningData = {}; // username -> date -> status
        this.selectedDateForStatus = null;
        this.currentView = 'personal'; // 'personal', 'teamleader', 'team'

        this.init();
    }

    async init() {
        // Initiale Passwörter für bestehende Kollegen (Demo-Zwecke)
        await this.initializeDemoUsers();
        this.showLoginScreen();
        this.setupEventListeners();
        this.isInitialized = true;
    }

    async initializeDemoUsers() {
        // Demo-Passwörter für bestehende Kollegen (alle verwenden "password123")
        const demoPassword = "password123";
        const hashedDemo = await this.hashPassword(demoPassword);
        
        for (const colleague of this.colleagues) {
            this.userAuth[colleague] = hashedDemo;
            this.userQuotas[colleague] = 40; // Standard-Quote 40%
            this.planningData[colleague] = {};
        }

        console.log('Demo users initialized. Login with any of:', this.colleagues.join(', '), 'using password: password123');
        console.log('Teamleader password: teamleiter123');
    }

    // SHA-256 Hash-Funktion
    async hashPassword(password) {
        const encoder = new TextEncoder();
        const data = encoder.encode(password);
        const hashBuffer = await crypto.subtle.digest('SHA-256', data);
        const hashArray = Array.from(new Uint8Array(hashBuffer));
        return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
    }

    showLoginScreen() {
        const loginScreen = document.getElementById('loginScreen');
        const appContainer = document.getElementById('appContainer');
        
        if (loginScreen) loginScreen.style.display = 'flex';
        if (appContainer) appContainer.classList.add('hidden');
        
        this.isLoggedIn = false;
        this.currentUser = null;
        this.userRole = null;
        this.currentView = 'personal';
        this.showRoleSelection();
    }

    showRoleSelection() {
        // Hide all forms and show role selection
        this.hideAllLoginForms();
        const roleSelection = document.getElementById('roleSelection');
        if (roleSelection) roleSelection.style.display = 'block';
    }

    hideAllLoginForms() {
        document.getElementById('roleSelection').style.display = 'none';
        document.getElementById('colleagueLoginForm').classList.add('hidden');
        document.getElementById('teamleaderLoginForm').classList.add('hidden');
        document.getElementById('newColleagueForm').classList.add('hidden');
    }

    showMainApp() {
        const loginScreen = document.getElementById('loginScreen');
        const appContainer = document.getElementById('appContainer');
        
        if (loginScreen) loginScreen.style.display = 'none';
        if (appContainer) appContainer.classList.remove('hidden');
        
        this.updateCurrentMonth();
        this.updateUserInfo();
        this.updateControlButtons();
        this.showPersonalView();
    }

    updateUserInfo() {
        const currentUserName = document.getElementById('currentUserName');
        const userRole = document.getElementById('userRole');
        
        if (currentUserName && this.currentUser) {
            currentUserName.textContent = this.currentUser;
        }
        
        if (userRole) {
            userRole.textContent = this.userRole === 'teamleader' ? 'Teamleiter' : 'Kollege';
        }
    }

    updateControlButtons() {
        const teamViewBtn = document.getElementById('teamViewBtn');
        const personalViewBtn = document.getElementById('personalViewBtn');
        const teamleaderViewBtn = document.getElementById('teamleaderViewBtn');

        // Reset all buttons
        [teamViewBtn, personalViewBtn, teamleaderViewBtn].forEach(btn => {
            if (btn) btn.classList.add('hidden');
        });

        if (this.userRole === 'teamleader') {
            // Teamleiter sieht alle Buttons
            if (teamViewBtn) teamViewBtn.classList.remove('hidden');
            if (teamleaderViewBtn) teamleaderViewBtn.classList.remove('hidden');
        } else {
            // Normale Kollegen sehen nur Team-Übersicht
            if (teamViewBtn) teamViewBtn.classList.remove('hidden');
        }

        // Show personal view button when not in personal view
        if (this.currentView !== 'personal' && personalViewBtn) {
            personalViewBtn.classList.remove('hidden');
        }
    }

    setupEventListeners() {
        // Role Selection
        const colleagueRoleBtn = document.getElementById('colleagueRoleBtn');
        const teamleaderRoleBtn = document.getElementById('teamleaderRoleBtn');
        const newColleagueRoleBtn = document.getElementById('newColleagueRoleBtn');

        if (colleagueRoleBtn) {
            colleagueRoleBtn.addEventListener('click', () => this.showColleagueLogin());
        }
        if (teamleaderRoleBtn) {
            teamleaderRoleBtn.addEventListener('click', () => this.showTeamleaderLogin());
        }
        if (newColleagueRoleBtn) {
            newColleagueRoleBtn.addEventListener('click', () => this.showNewColleagueForm());
        }

        // Back buttons
        const backButtons = ['backFromColleagueLogin', 'backFromTeamleaderLogin', 'backFromNewColleague'];
        backButtons.forEach(id => {
            const btn = document.getElementById(id);
            if (btn) {
                btn.addEventListener('click', () => this.showRoleSelection());
            }
        });

        // Login Forms
        const colleagueLoginForm = document.getElementById('colleagueLoginForm');
        const teamleaderLoginForm = document.getElementById('teamleaderLoginForm');
        const newColleagueForm = document.getElementById('newColleagueForm');

        if (colleagueLoginForm) {
            colleagueLoginForm.addEventListener('submit', async (e) => {
                e.preventDefault();
                await this.handleColleagueLogin();
            });
        }

        if (teamleaderLoginForm) {
            teamleaderLoginForm.addEventListener('submit', async (e) => {
                e.preventDefault();
                await this.handleTeamleaderLogin();
            });
        }

        if (newColleagueForm) {
            newColleagueForm.addEventListener('submit', async (e) => {
                e.preventDefault();
                await this.handleNewColleagueRegistration();
            });
        }

        // Logout
        const logoutBtn = document.getElementById('logoutBtn');
        if (logoutBtn) {
            logoutBtn.addEventListener('click', (e) => {
                e.preventDefault();
                this.handleLogout();
            });
        }

        // Navigation
        const prevBtn = document.getElementById('prevMonth');
        const nextBtn = document.getElementById('nextMonth');
        if (prevBtn) prevBtn.addEventListener('click', () => this.navigateMonth(-1));
        if (nextBtn) nextBtn.addEventListener('click', () => this.navigateMonth(1));

        // Quota Selector (only for personal view)
        const quotaSelect = document.getElementById('quotaSelect');
        if (quotaSelect) {
            quotaSelect.addEventListener('change', (e) => {
                this.handleQuotaChange(parseInt(e.target.value));
            });
        }

        // View Controls
        const teamViewBtn = document.getElementById('teamViewBtn');
        const personalViewBtn = document.getElementById('personalViewBtn');
        const teamleaderViewBtn = document.getElementById('teamleaderViewBtn');
        const backFromTeamView = document.getElementById('backFromTeamView');

        if (teamViewBtn) {
            teamViewBtn.addEventListener('click', (e) => {
                e.preventDefault();
                this.showTeamOverview();
            });
        }

        if (personalViewBtn) {
            personalViewBtn.addEventListener('click', (e) => {
                e.preventDefault();
                this.showPersonalView();
            });
        }

        if (teamleaderViewBtn) {
            teamleaderViewBtn.addEventListener('click', (e) => {
                e.preventDefault();
                this.showTeamleaderDashboard();
            });
        }

        if (backFromTeamView) {
            backFromTeamView.addEventListener('click', (e) => {
                e.preventDefault();
                if (this.userRole === 'teamleader') {
                    this.showTeamleaderDashboard();
                } else {
                    this.showPersonalView();
                }
            });
        }

        // Status Modal
        const cancelStatusBtn = document.getElementById('cancelStatusChange');
        if (cancelStatusBtn) {
            cancelStatusBtn.addEventListener('click', (e) => {
                e.preventDefault();
                this.hideStatusModal();
            });
        }

        // Status Buttons
        document.querySelectorAll('.status-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                const status = e.currentTarget.dataset.status;
                this.setStatus(status);
            });
        });

        // Modal Overlays
        document.querySelectorAll('.modal__overlay').forEach(overlay => {
            overlay.addEventListener('click', (e) => {
                if (e.target === overlay) {
                    this.hideAllModals();
                }
            });
        });
    }

    showColleagueLogin() {
        this.hideAllLoginForms();
        const form = document.getElementById('colleagueLoginForm');
        if (form) {
            form.classList.remove('hidden');
            const usernameInput = document.getElementById('colleagueUsername');
            if (usernameInput) usernameInput.focus();
        }
    }

    showTeamleaderLogin() {
        this.hideAllLoginForms();
        const form = document.getElementById('teamleaderLoginForm');
        if (form) {
            form.classList.remove('hidden');
            const passwordInput = document.getElementById('teamleaderPassword');
            if (passwordInput) passwordInput.focus();
        }
    }

    showNewColleagueForm() {
        this.hideAllLoginForms();
        const form = document.getElementById('newColleagueForm');
        if (form) {
            form.classList.remove('hidden');
            const nameInput = document.getElementById('newColleagueName');
            if (nameInput) nameInput.focus();
        }
    }

    async handleColleagueLogin() {
        const username = document.getElementById('colleagueUsername').value.trim();
        const password = document.getElementById('colleaguePassword').value;
        
        if (!username || !password) {
            alert('Bitte Benutzername und Passwort eingeben!');
            return;
        }

        try {
            const hashedPassword = await this.hashPassword(password);
            
            if (this.userAuth[username] === hashedPassword) {
                this.currentUser = username;
                this.userRole = 'colleague';
                this.isLoggedIn = true;
                
                // Set user's quota
                const quotaSelect = document.getElementById('quotaSelect');
                if (quotaSelect && this.userQuotas[username]) {
                    quotaSelect.value = this.userQuotas[username];
                }
                
                this.showMainApp();
                console.log(`Colleague ${username} logged in successfully`);
            } else {
                alert('Benutzername oder Passwort falsch!');
            }
        } catch (error) {
            console.error('Login error:', error);
            alert('Fehler beim Anmelden. Bitte versuchen Sie es erneut.');
        }
        
        // Clear form
        document.getElementById('colleagueUsername').value = '';
        document.getElementById('colleaguePassword').value = '';
    }

    async handleTeamleaderLogin() {
        const password = document.getElementById('teamleaderPassword').value;
        
        if (!password) {
            alert('Bitte Teamleiter-Passwort eingeben!');
            return;
        }

        if (password === this.teamleaderPassword) {
            this.currentUser = 'Teamleiter';
            this.userRole = 'teamleader';
            this.isLoggedIn = true;
            
            this.showMainApp();
            console.log('Teamleader logged in successfully');
        } else {
            alert('Teamleiter-Passwort falsch!');
        }
        
        // Clear form
        document.getElementById('teamleaderPassword').value = '';
    }

    async handleNewColleagueRegistration() {
        const name = document.getElementById('newColleagueName').value.trim();
        const password = document.getElementById('newColleaguePassword').value;
        const confirmPass = document.getElementById('newColleagueConfirm').value;
        
        if (!name || !password || !confirmPass) {
            alert('Bitte alle Felder ausfüllen!');
            return;
        }
        
        if (password !== confirmPass) {
            alert('Passwörter stimmen nicht überein!');
            return;
        }
        
        if (password.length < 6) {
            alert('Passwort muss mindestens 6 Zeichen haben!');
            return;
        }
        
        if (this.userAuth[name]) {
            alert('Benutzername bereits vergeben!');
            return;
        }

        try {
            // Register new user
            const hashedPassword = await this.hashPassword(password);
            this.userAuth[name] = hashedPassword;
            this.userQuotas[name] = 40; // Standard-Quote
            this.planningData[name] = {};
            
            if (!this.colleagues.includes(name)) {
                this.colleagues.push(name);
            }
            
            // Auto login after registration
            this.currentUser = name;
            this.userRole = 'colleague';
            this.isLoggedIn = true;
            
            this.showMainApp();
            console.log(`New colleague registered and logged in: ${name}`);
        } catch (error) {
            console.error('Registration error:', error);
            alert('Fehler bei der Registrierung. Bitte versuchen Sie es erneut.');
        }
    }

    handleLogout() {
        this.currentUser = null;
        this.userRole = null;
        this.isLoggedIn = false;
        this.currentView = 'personal';
        this.showLoginScreen();
        console.log('User logged out');
    }

    showPersonalView() {
        this.currentView = 'personal';
        
        // Show/hide sections
        document.getElementById('personalDashboard').classList.remove('hidden');
        document.getElementById('teamleaderDashboard').classList.add('hidden');
        document.getElementById('teamView').classList.add('hidden');
        
        this.updateControlButtons();
        this.renderCalendar();
        this.updatePersonalDashboard();
    }

    showTeamleaderDashboard() {
        if (this.userRole !== 'teamleader') return;
        
        this.currentView = 'teamleader';
        
        // Show/hide sections
        document.getElementById('personalDashboard').classList.add('hidden');
        document.getElementById('teamleaderDashboard').classList.remove('hidden');
        document.getElementById('teamView').classList.add('hidden');
        
        this.updateControlButtons();
        this.renderCalendar();
        this.updateTeamleaderDashboard();
    }

    showTeamOverview() {
        this.currentView = 'team';
        
        // Show/hide sections
        document.getElementById('personalDashboard').classList.add('hidden');
        document.getElementById('teamleaderDashboard').classList.add('hidden');
        document.getElementById('teamView').classList.remove('hidden');
        
        this.updateControlButtons();
        this.renderTeamOverview();
        this.renderCalendar();
    }

    handleQuotaChange(newQuota) {
        if (!this.currentUser || this.userRole !== 'colleague') return;
        
        this.userQuotas[this.currentUser] = newQuota;
        
        // Update target display
        const statTarget = document.getElementById('statTarget');
        if (statTarget) {
            statTarget.textContent = `Ziel: ≤ ${newQuota}%`;
        }
        
        this.updatePersonalDashboard();
    }

    navigateMonth(direction) {
        this.currentDate.setMonth(this.currentDate.getMonth() + direction);
        this.updateCurrentMonth();
        this.renderCalendar();
        
        if (this.currentView === 'personal') {
            this.updatePersonalDashboard();
        } else if (this.currentView === 'teamleader') {
            this.updateTeamleaderDashboard();
        } else if (this.currentView === 'team') {
            this.renderTeamOverview();
        }
    }

    updateCurrentMonth() {
        const monthNames = [
            'Januar', 'Februar', 'März', 'April', 'Mai', 'Juni',
            'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'
        ];
        const currentMonthSpan = document.getElementById('currentMonth');
        if (currentMonthSpan) {
            currentMonthSpan.textContent = 
                `${monthNames[this.currentDate.getMonth()]} ${this.currentDate.getFullYear()}`;
        }
    }

    renderCalendar() {
        const calendar = document.getElementById('calendar');
        if (!calendar) return;
        
        const grid = calendar.querySelector('.calendar__grid');
        if (!grid) return;
        
        // Clear existing days
        const existingDays = grid.querySelectorAll('.calendar__day');
        existingDays.forEach(day => day.remove());

        const year = this.currentDate.getFullYear();
        const month = this.currentDate.getMonth();
        
        const firstDay = new Date(year, month, 1);
        const lastDay = new Date(year, month + 1, 0);
        const startDate = new Date(firstDay);
        
        // Adjust to Monday start (German standard)
        const dayOfWeek = (firstDay.getDay() + 6) % 7;
        startDate.setDate(firstDay.getDate() - dayOfWeek);

        const endDate = new Date(startDate);
        endDate.setDate(startDate.getDate() + 41); // 6 weeks

        const currentDate = new Date(startDate);

        while (currentDate <= endDate) {
            const dayElement = this.createDayElement(currentDate, month);
            grid.appendChild(dayElement);
            currentDate.setDate(currentDate.getDate() + 1);
        }
    }

    createDayElement(date, currentMonth) {
        const dayDiv = document.createElement('div');
        dayDiv.className = 'calendar__day';
        
        const dateStr = this.formatDate(date);
        const isCurrentMonth = date.getMonth() === currentMonth;
        const isWeekend = date.getDay() === 0 || date.getDay() === 6;
        const holiday = this.getHoliday(dateStr);

        if (!isCurrentMonth) {
            dayDiv.classList.add('other-month');
        }
        if (isWeekend) {
            dayDiv.classList.add('weekend');
        }
        if (holiday) {
            dayDiv.classList.add('holiday');
        }

        // Day number
        const dayNumber = document.createElement('div');
        dayNumber.className = 'day-number';
        dayNumber.textContent = date.getDate();
        dayDiv.appendChild(dayNumber);

        // Holiday name
        if (holiday) {
            const holidayName = document.createElement('div');
            holidayName.className = 'holiday-name';
            holidayName.textContent = holiday.name;
            dayDiv.appendChild(holidayName);
        }

        // Status display and interactions
        if (isCurrentMonth && !holiday && !isWeekend) {
            if (this.currentView === 'team') {
                // Team view: show all colleague statuses
                this.colleagues.forEach(colleague => {
                    const status = this.getStatus(colleague, dateStr);
                    if (status) {
                        const statusRow = document.createElement('div');
                        statusRow.className = 'team-status-row';
                        
                        const dot = document.createElement('div');
                        dot.className = `team-status-dot ${status}`;
                        
                        const nameSpan = document.createElement('span');
                        nameSpan.textContent = colleague.charAt(0);
                        nameSpan.style.fontSize = 'var(--font-size-xs)';
                        
                        statusRow.appendChild(dot);
                        statusRow.appendChild(nameSpan);
                        statusRow.title = `${colleague}: ${this.statusTypes[status].name}`;
                        
                        dayDiv.appendChild(statusRow);
                    }
                });
            } else if (this.currentView === 'personal' && this.userRole === 'colleague') {
                // Personal view: show only own status
                const status = this.getStatus(this.currentUser, dateStr);
                if (status) {
                    const statusDiv = document.createElement('div');
                    statusDiv.className = `day-status ${status}`;
                    statusDiv.textContent = `${this.statusTypes[status].symbol} ${this.statusTypes[status].name}`;
                    dayDiv.appendChild(statusDiv);
                }

                // Click handler for status setting (only in personal view)
                dayDiv.style.cursor = 'pointer';
                dayDiv.addEventListener('click', (e) => {
                    e.preventDefault();
                    this.showStatusModal(dateStr);
                });
            } else if (this.currentView === 'teamleader') {
                // Teamleader view: show overview of all statuses
                const statusSummary = {};
                this.colleagues.forEach(colleague => {
                    const status = this.getStatus(colleague, dateStr);
                    if (status) {
                        statusSummary[status] = (statusSummary[status] || 0) + 1;
                    }
                });

                Object.keys(statusSummary).forEach(status => {
                    const count = statusSummary[status];
                    const statusDiv = document.createElement('div');
                    statusDiv.className = `day-status ${status}`;
                    statusDiv.textContent = `${this.statusTypes[status].symbol} ${count}`;
                    statusDiv.title = `${this.statusTypes[status].name}: ${count} Kollege${count > 1 ? 'n' : ''}`;
                    dayDiv.appendChild(statusDiv);
                });
            }
        }

        return dayDiv;
    }

    formatDate(date) {
        return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
    }

    getHoliday(dateStr) {
        const year = dateStr.split('-')[0];
        const holidays = this.holidays[year] || [];
        return holidays.find(h => h.datum === dateStr);
    }

    getStatus(colleague, date) {
        return this.planningData[colleague]?.[date];
    }

    setStatus(status) {
        if (!this.currentUser || this.userRole !== 'colleague' || !this.selectedDateForStatus) return;

        if (status === 'clear') {
            if (this.planningData[this.currentUser]) {
                delete this.planningData[this.currentUser][this.selectedDateForStatus];
            }
        } else {
            if (!this.planningData[this.currentUser]) {
                this.planningData[this.currentUser] = {};
            }
            this.planningData[this.currentUser][this.selectedDateForStatus] = status;
        }

        this.hideStatusModal();
        this.renderCalendar();
        if (this.currentView === 'personal') {
            this.updatePersonalDashboard();
        }
    }

    showStatusModal(dateStr) {
        if (!this.currentUser || this.userRole !== 'colleague' || this.currentView !== 'personal') return;

        this.selectedDateForStatus = dateStr;
        const date = new Date(dateStr);
        const formattedDate = date.toLocaleDateString('de-DE', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });

        const statusModalDate = document.getElementById('statusModalDate');
        const statusModal = document.getElementById('statusModal');
        
        if (statusModalDate) statusModalDate.textContent = formattedDate;
        if (statusModal) statusModal.classList.remove('hidden');
    }

    hideStatusModal() {
        const statusModal = document.getElementById('statusModal');
        if (statusModal) statusModal.classList.add('hidden');
        this.selectedDateForStatus = null;
    }

    hideAllModals() {
        document.querySelectorAll('.modal').forEach(modal => {
            modal.classList.add('hidden');
        });
    }

    updatePersonalDashboard() {
        if (!this.currentUser || this.userRole !== 'colleague') return;

        const stats = this.calculateMonthlyStats(this.currentUser);
        const userQuota = this.userQuotas[this.currentUser] || 40;
        
        // Update progress bar
        const progressFill = document.getElementById('progressFill');
        const percentSpan = document.getElementById('homeofficePercent');
        
        if (progressFill) {
            progressFill.style.width = `${Math.min(stats.homeofficePercent, 100)}%`;
            
            // Color coding for progress bar based on user's quota
            progressFill.className = 'progress-fill';
            if (stats.homeofficePercent > userQuota + 10) {
                progressFill.classList.add('danger');
            } else if (stats.homeofficePercent > userQuota) {
                progressFill.classList.add('warning');
            }
        }
        
        if (percentSpan) {
            percentSpan.textContent = `${stats.homeofficePercent.toFixed(1)}%`;
        }

        // Update month stats
        const workDaysSpan = document.getElementById('workDays');
        const homeOfficeDaysSpan = document.getElementById('homeOfficeDays');
        const officeDaysSpan = document.getElementById('officeDays');
        const vacationDaysSpan = document.getElementById('vacationDays');
        
        if (workDaysSpan) workDaysSpan.textContent = stats.totalWorkDays;
        if (homeOfficeDaysSpan) homeOfficeDaysSpan.textContent = stats.homeofficeDays;
        if (officeDaysSpan) officeDaysSpan.textContent = stats.officeDays;
        if (vacationDaysSpan) vacationDaysSpan.textContent = stats.vacationDays;

        // Update target display
        const statTarget = document.getElementById('statTarget');
        if (statTarget) {
            statTarget.textContent = `Ziel: ≤ ${userQuota}%`;
        }

        // Warning message
        const warningMessage = document.getElementById('warningMessage');
        if (warningMessage) {
            if (stats.homeofficePercent > userQuota) {
                warningMessage.style.display = 'block';
            } else {
                warningMessage.style.display = 'none';
            }
        }
    }

    updateTeamleaderDashboard() {
        if (this.userRole !== 'teamleader') return;

        const teamleaderStats = document.getElementById('teamleaderStats');
        if (!teamleaderStats) return;
        
        teamleaderStats.innerHTML = '';

        this.colleagues.forEach(colleague => {
            const stats = this.calculateMonthlyStats(colleague);
            const userQuota = this.userQuotas[colleague] || 40;
            
            const memberDiv = document.createElement('div');
            memberDiv.className = 'team-leader-member';
            
            // Color coding für Quote
            let quoteClass = 'success';
            if (stats.homeofficePercent > userQuota + 10) {
                quoteClass = 'danger';
            } else if (stats.homeofficePercent > userQuota) {
                quoteClass = 'warning';
            }
            
            memberDiv.innerHTML = `
                <h4>${colleague}</h4>
                <div class="team-leader-member-stats">
                    <div class="team-leader-stat">
                        <h5>HomeOffice Quote</h5>
                        <div class="value ${quoteClass}"><strong>${stats.homeofficePercent.toFixed(1)}%</strong></div>
                    </div>
                    <div class="team-leader-stat">
                        <h5>Ziel-Quote</h5>
                        <div class="value">≤ ${userQuota}%</div>
                    </div>
                    <div class="team-leader-stat">
                        <h5>HomeOffice</h5>
                        <div class="value"><strong>${stats.homeofficeDays}</strong></div>
                    </div>
                    <div class="team-leader-stat">
                        <h5>Büro</h5>
                        <div class="value"><strong>${stats.officeDays}</strong></div>
                    </div>
                    <div class="team-leader-stat">
                        <h5>Urlaub</h5>
                        <div class="value"><strong>${stats.vacationDays}</strong></div>
                    </div>
                    <div class="team-leader-stat">
                        <h5>Arbeitstage</h5>
                        <div class="value">${stats.totalWorkDays}</div>
                    </div>
                </div>
            `;

            teamleaderStats.appendChild(memberDiv);
        });
    }

    renderTeamOverview() {
        const teamGrid = document.getElementById('teamGrid');
        if (!teamGrid) return;
        
        teamGrid.innerHTML = '';

        this.colleagues.forEach(colleague => {
            const stats = this.calculateMonthlyStats(colleague);
            
            const memberDiv = document.createElement('div');
            memberDiv.className = 'team-member';
            
            // Normale Kollegen sehen keine fremden Prozentzahlen, nur ihre eigenen
            const showPercentage = (this.userRole === 'teamleader') || (colleague === this.currentUser);
            
            let statsHTML = `
                <div class="team-stat">
                    <div>HomeOffice</div>
                    <div><strong>${stats.homeofficeDays}</strong></div>
                </div>
                <div class="team-stat">
                    <div>Büro</div>
                    <div><strong>${stats.officeDays}</strong></div>
                </div>
                <div class="team-stat">
                    <div>Urlaub</div>
                    <div><strong>${stats.vacationDays}</strong></div>
                </div>
            `;

            if (showPercentage) {
                const userQuota = this.userQuotas[colleague] || 40;
                let quoteStyle = '';
                if (stats.homeofficePercent > userQuota + 10) {
                    quoteStyle = 'color: var(--color-error);';
                } else if (stats.homeofficePercent > userQuota) {
                    quoteStyle = 'color: var(--color-warning);';
                } else {
                    quoteStyle = 'color: var(--color-success);';
                }
                
                statsHTML += `
                    <div class="team-stat">
                        <div>Quote</div>
                        <div style="${quoteStyle}"><strong>${stats.homeofficePercent.toFixed(1)}%</strong></div>
                    </div>
                `;
            }
            
            memberDiv.innerHTML = `
                <h4>${colleague}</h4>
                <div class="team-member-stats">
                    ${statsHTML}
                </div>
            `;

            teamGrid.appendChild(memberDiv);
        });
    }

    calculateMonthlyStats(colleague) {
        const year = this.currentDate.getFullYear();
        const month = this.currentDate.getMonth();
        
        let homeofficeDays = 0;
        let officeDays = 0;
        let vacationDays = 0;
        let azDays = 0;
        let totalWorkDays = 0;

        // Iterate through all days of the current month
        const firstDay = new Date(year, month, 1);
        const lastDay = new Date(year, month + 1, 0);

        for (let date = new Date(firstDay); date <= lastDay; date.setDate(date.getDate() + 1)) {
            const dateStr = this.formatDate(date);
            const isWeekend = date.getDay() === 0 || date.getDay() === 6;
            const isHoliday = this.getHoliday(dateStr);
            
            if (!isWeekend && !isHoliday) {
                const status = this.getStatus(colleague, dateStr);
                
                if (status === 'urlaub') {
                    vacationDays++;
                } else {
                    totalWorkDays++;
                    
                    switch (status) {
                        case 'homeoffice':
                            homeofficeDays++;
                            break;
                        case 'buero':
                            officeDays++;
                            break;
                        case 'az':
                            azDays++;
                            break;
                    }
                }
            }
        }

        const homeofficePercent = totalWorkDays > 0 ? (homeofficeDays / totalWorkDays) * 100 : 0;

        return {
            homeofficeDays,
            officeDays,
            vacationDays,
            azDays,
            totalWorkDays,
            homeofficePercent
        };
    }
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new HomeOfficePlanner();
});