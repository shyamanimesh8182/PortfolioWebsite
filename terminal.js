/* ==========================================================================
   CYBER SURVIVOR // HUD RUNTIME
   Handles: Tab Switching, Keyboard Shortcuts, Arsenal Filters,
   Resume PDF Protocol, and Neural Manifesto Toggle.
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    // -------------------------------------------------------------
    // 1. TAB SWITCHING & HASH SYNC
    // -------------------------------------------------------------
    const navButtons = document.querySelectorAll('.nav-tab');
    const sections = document.querySelectorAll('.content-section');

    const tabMap = {
        updates: 'Updates',
        logs: 'Updates',
        projects: 'Projects',
        arsenal: 'Projects',
        experience: 'Experience',
        training: 'Experience',
        aboutme: 'AboutMe',
        about: 'AboutMe',
        operative: 'AboutMe'
    };

    function switchTab(targetId, updateHash = true) {
        if (!targetId) return;
        const resolvedId = tabMap[targetId.toLowerCase()] || targetId;

        navButtons.forEach((btn) => {
            btn.classList.toggle('active', btn.getAttribute('data-target') === resolvedId);
        });

        let found = false;
        sections.forEach((sec) => {
            const match = sec.id === resolvedId;
            sec.classList.toggle('active', match);
            if (match) found = true;
        });

        if (found && updateHash) {
            history.replaceState(null, '', '#' + resolvedId.toLowerCase());
        }
    }

    navButtons.forEach((btn) => {
        btn.addEventListener('click', () => switchTab(btn.getAttribute('data-target')));
    });

    function handleInitialHash() {
        const hash = window.location.hash.replace('#', '').toLowerCase();
        if (hash && tabMap[hash]) {
            switchTab(tabMap[hash], false);
        } else {
            switchTab('Updates', false);
        }
    }

    handleInitialHash();
    window.addEventListener('hashchange', handleInitialHash);

    // -------------------------------------------------------------
    // 2. KEYBOARD SHORTCUTS [1, 2, 3, 4]
    // -------------------------------------------------------------
    window.addEventListener('keydown', (e) => {
        if (['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) return;

        if (e.key === '1' || e.key === 'u' || e.key === 'U') switchTab('Updates');
        else if (e.key === '2' || e.key === 'p' || e.key === 'P') switchTab('Projects');
        else if (e.key === '3' || e.key === 'e' || e.key === 'E') switchTab('Experience');
        else if (e.key === '4' || e.key === 'a' || e.key === 'A') switchTab('AboutMe');
    });

    // -------------------------------------------------------------
    // 3. ARSENAL CATEGORY FILTERING
    // -------------------------------------------------------------
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterButtons.forEach((btn) => {
        btn.addEventListener('click', () => {
            filterButtons.forEach((b) => b.classList.remove('active'));
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');
            projectCards.forEach((card) => {
                const category = card.getAttribute('data-category') || '';
                card.style.display =
                    filterValue === 'all' || category.includes(filterValue) ? 'block' : 'none';
            });
        });
    });

    // -------------------------------------------------------------
    // 4. RESUME DOWNLOAD
    // -------------------------------------------------------------
    const resumeBtn = document.getElementById('ResumeBtn');
    const downloadText = document.getElementById('downloadText');
    if (resumeBtn && downloadText) {
        resumeBtn.addEventListener('click', () => {
            downloadText.textContent = 'OPENING DOSSIER PDF...';
            downloadText.classList.add('active');
            window.open('./PortfolioAssets/Resume.pdf', '_blank');
            setTimeout(() => {
                downloadText.textContent = 'PDF READY [OPENED IN TAB]';
            }, 400);
        });
    }

    // -------------------------------------------------------------
    // 5. NEURAL TRANSMISSION TOGGLE
    // -------------------------------------------------------------
    const promptHeader = document.getElementById('promptHeader');
    const transmissionBody = document.getElementById('transmissionBody');
    if (promptHeader && transmissionBody) {
        const toggleTransmission = () => {
            transmissionBody.classList.toggle('open');
        };
        promptHeader.addEventListener('click', toggleTransmission);
        promptHeader.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                toggleTransmission();
            }
        });
    }

    // -------------------------------------------------------------
    // 6. SUBTLE EXO-SYNC TELEMETRY PULSE
    // -------------------------------------------------------------
    const telemetryReadout = document.getElementById('telemetryReadout');
    if (telemetryReadout) {
        const values = ['EXO-SYNC 99.4%', 'EXO-SYNC 99.8%', 'THREAT: CONTAINED', 'HUD: ONLINE'];
        let idx = 0;
        setInterval(() => {
            idx = (idx + 1) % values.length;
            telemetryReadout.textContent = values[idx];
        }, 3200);
    }
});
