document.addEventListener('DOMContentLoaded', () => {
    let currentLang = 'id';
    let appData = null;
    let activeTab = 'skills';

    const init = () => {
        appData = window.MISSION_DATA;
        render();
        setupTabs();
    };

    const render = () => {
        if (!appData) return;

        // 1. Current Active Step
        let activeStep = null;
        let activePhaseIndex = 0;
        appData.timeline.forEach((phase, pIdx) => {
            phase.steps.forEach(step => {
                if (!step.completed && !activeStep) {
                    activeStep = step;
                    activePhaseIndex = pIdx;
                }
            });
        });

        // 2. Stepper
        const stepper = document.getElementById('phase-stepper');
        stepper.innerHTML = '';
        appData.timeline.forEach((phase, idx) => {
            const dot = document.createElement('div');
            dot.className = `step-dot ${idx === activePhaseIndex ? 'active' : ''}`;
            if (phase.steps.every(s => s.completed)) dot.classList.add('done');
            stepper.appendChild(dot);
        });

        // 3. Focus Area
        document.getElementById('focus-title').textContent = activeStep ? (currentLang === 'id' ? activeStep.task_id : activeStep.task_en) : "MISSION COMPLETE";
        document.getElementById('focus-instruction').textContent = activeStep ? (currentLang === 'id' ? activeStep.instruction_id : activeStep.instruction_en) : "Report progress in DAILY-REPORT.md";

        // 4. Revenue & Readiness
        const revPercent = Math.min(Math.round((appData.revenue.current / appData.revenue.target) * 100), 100);
        document.getElementById('rev-percent').textContent = `${revPercent}%`;
        document.getElementById('rev-fill').style.width = `${revPercent}%`;
        
        document.getElementById('val-readiness').textContent = `${appData.marketReadiness.score}%`;
        document.getElementById('meter-fill').style.width = `${appData.marketReadiness.score}%`;

        // 5. Strategic Advice
        const adv = appData.strategicAdvice;
        document.getElementById('advice-focus').textContent = currentLang === 'id' ? adv.focus_id : adv.focus_en;
        document.getElementById('advice-quickwin').textContent = currentLang === 'id' ? adv.quickWin_id : adv.quickWin_en;
        document.getElementById('advice-risk').textContent = currentLang === 'id' ? adv.risk_id : adv.risk_en;

        // 6. Tabs Content
        renderTabs();

        // 7. Status Bar
        document.getElementById('xp-val').textContent = `${appData.pillars.skills.reduce((acc, s) => acc + s.xp, 0)} XP`;

        lucide.createIcons();
    };

    const renderTabs = () => {
        const container = document.getElementById('tab-content');
        container.innerHTML = '';

        if (activeTab === 'history') {
            appData.achievements.slice().reverse().forEach(ach => {
                const div = document.createElement('div');
                div.className = 'history-item';
                div.innerHTML = `
                    <span class="history-title">${ach.title}</span>
                    <span class="history-desc">${ach.desc} (${ach.date})</span>
                `;
                container.appendChild(div);
            });
            return;
        }

        const data = appData.pillars[activeTab];
        data.forEach(item => {
            if (activeTab === 'skills') {
                const div = document.createElement('div');
                div.className = 'pillar-item';
                const levelXP = 500;
                const level = Math.floor(item.xp / levelXP) + 1;
                div.style.flexDirection = 'column';
                div.style.alignItems = 'flex-start';
                div.innerHTML = `
                    <div style="width:100%; display:flex; justify-content:space-between">
                        <span class="pillar-label">${item.name} <span style="font-size:0.5rem; opacity:0.5">LVL ${level}</span></span>
                        <span class="pillar-val">${item.xp} XP</span>
                    </div>
                    <div class="skill-line"><div class="skill-fill" style="width:${(item.xp%levelXP)/levelXP*100}%; background:${item.color}"></div></div>
                `;
                container.appendChild(div);
            } else if (activeTab === 'connections') {
                const card = document.createElement('div');
                card.className = 'contact-card';
                card.innerHTML = `
                    <div class="contact-avatar">${item.init}</div>
                    <div class="contact-info">
                        <div style="display:flex; justify-content:space-between; align-items:center">
                            <span class="contact-name">${item.name}</span>
                            <span class="contact-badge">${item.category}</span>
                        </div>
                        <span class="contact-role">${item.role}</span>
                    </div>
                `;
                container.appendChild(card);
            } else if (activeTab === 'assets') {
                const div = document.createElement('div');
                div.className = 'pillar-item';
                div.innerHTML = `<span class="pillar-label">${item.name}</span><span class="pillar-val">${item.val}</span>`;
                container.appendChild(div);
            }
        });
    };

    const setupTabs = () => {
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.onclick = () => {
                document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                activeTab = btn.getAttribute('data-tab');
                renderTabs();
            };
        });
    };

    document.getElementById('lang-toggle').onclick = () => {
        currentLang = currentLang === 'id' ? 'en' : 'id';
        render();
    };

    init();
});
