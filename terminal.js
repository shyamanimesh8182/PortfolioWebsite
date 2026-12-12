/* ==========================================================================
   CYBER SURVIVOR // HUD RUNTIME
   Handles: Tab Switching, Keyboard Shortcuts, Arsenal Filters,
   Animated Opening Scene Modal, Resume PDF Protocol, and Neural Manifesto.
   ========================================================================== */

const PROJECT_SCENES = {
    'zombie-td': {
        code: 'SYS-01 // PRIMARY COMBAT ARCHITECTURE',
        title: 'Zombie Tower Defense Game',
        tags: [
            { label: 'Unity', cls: 'tag-cyan' },
            { label: 'C#', cls: 'tag-cyan' },
            { label: 'Environment Query System', cls: 'tag-crimson' },
            { label: 'NavMesh Agent', cls: '' },
            { label: 'Object Pooling', cls: '' }
        ],
        summary: 'Zombie-themed tower defense built around autonomous AI target scoring, dynamic NavMesh routing, decoupled event messaging, and zero-GC object pooling.',
        highlights: [
            '<strong>EQS Target Scoring:</strong> Zombies evaluate targets & tactical positions dynamically.',
            '<strong>State Machine:</strong> Modular Idle &rarr; Chase &rarr; Attack transitions.',
            '<strong>Event-Driven Bus:</strong> Zero direct coupling between waves, towers, enemies, and UI.',
            '<strong>Object Pooling:</strong> Recycles zombies and projectiles for smooth frame times.'
        ],
        repoUrl: null
    },
    'state-machine': {
        code: 'SYS-02 // LOW-LEVEL C++ AI',
        title: 'Console State Machine',
        tags: [
            { label: 'C++', cls: 'tag-cyan' },
            { label: 'std::unique_ptr', cls: '' },
            { label: 'Abstract Interfaces', cls: '' },
            { label: 'Factory Pattern', cls: '' }
        ],
        summary: 'Deterministic C++ state machine (Idle, Follow, Attack, Quit) using abstract interfaces, factory creation, and strict smart-pointer ownership.',
        highlights: [
            '<strong>Ownership Semantics:</strong> <code>std::unique_ptr</code> guarantees leak-free transitions.',
            '<strong>Clean Separation:</strong> States return next state; machine executes transitions.',
            '<strong>Forced Transitions:</strong> Supports quit and mission-failed overrides with reporting.'
        ],
        repoUrl: 'https://github.com/shyamanimesh8182/Console_StateMachine_CPP'
    },
    '3d-platformer': {
        code: 'SYS-03 // DEPLOYED TITLE',
        title: '3D Platformer Game',
        tags: [
            { label: 'Unity', cls: 'tag-cyan' },
            { label: 'C#', cls: 'tag-cyan' },
            { label: 'ProBuilder', cls: '' },
            { label: 'Published on Itch.io', cls: 'tag-crimson' }
        ],
        summary: 'Designed and published a 3D platformer on Itch.io featuring custom player movement, tuned camera controllers, and ProBuilder 3D level geometry.',
        highlights: [
            '<strong>Custom Movement:</strong> Responsive 3D character controller with tuned jump physics.',
            '<strong>Camera Rig:</strong> Smooth follow &amp; framing controller.',
            '<strong>Level Design:</strong> Rapid-iterated 3D obstacle courses sculpted with ProBuilder.'
        ],
        repoUrl: 'https://github.com/shyamanimesh8182/3D-Platformer-Unity'
    },
    drone: {
        code: 'SYS-04 // RECON PHYSICS',
        title: 'Rigid-Body Drone Simulator',
        tags: [
            { label: 'Unity', cls: 'tag-cyan' },
            { label: 'Rigidbody Physics', cls: '' },
            { label: 'Force Vectors', cls: '' },
            { label: 'Torque Simulation', cls: '' }
        ],
        summary: 'Physics-driven drone flight simulation in Unity using Rigidbody forces and scripted upward thrust vectors to model lift, torque, and mass inertia.',
        highlights: [
            '<strong>Force-Based Flight:</strong> Scripted upward thrust vectors counteracting gravity.',
            '<strong>Torque &amp; Mass:</strong> Realistic banking, rotational inertia, and flight stability.',
            '<strong>Pure Simulation:</strong> Driven by physics math rather than animation overrides.'
        ],
        repoUrl: 'https://github.com/shyamanimesh8182/Basic-3D-Drone-Unity'
    },
    '2d-platformer': {
        code: 'SYS-05 // DEPLOYED TITLE',
        title: '2D Platformer Game',
        tags: [
            { label: 'Godot', cls: 'tag-cyan' },
            { label: 'GDScript', cls: '' },
            { label: 'Scene-Node Tree', cls: '' },
            { label: 'Published on Itch.io', cls: 'tag-crimson' }
        ],
        summary: '2D side-scrolling platformer built and published using Godot and GDScript, organizing game states and runtime logic with a hierarchical scene-node structure.',
        highlights: [
            '<strong>Scene-Node Architecture:</strong> Clean hierarchical state &amp; runtime organization.',
            '<strong>GDScript Gameplay:</strong> Custom 2D movement, pickups, and level progression.',
            '<strong>Shipped Build:</strong> Published and playable on Itch.io.'
        ],
        repoUrl: 'https://github.com/shyamanimesh8182/godot-2D-platformer'
    }
};

document.addEventListener('DOMContentLoaded', () => {
    // -------------------------------------------------------------
    // 1. TAB SWITCHING & HASH SYNC
    // -------------------------------------------------------------
    const navButtons = document.querySelectorAll('.nav-tab');
    const sections = document.querySelectorAll('.content-section');

    const tabMap = {
        updates: 'Updates',
        logs: 'Updates',
        devlogs: 'Updates',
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
            switchTab('Projects', false);
        }
    }

    handleInitialHash();
    window.addEventListener('hashchange', handleInitialHash);

    // -------------------------------------------------------------
    // 2. KEYBOARD SHORTCUTS [1, 2, 3, 4]
    // -------------------------------------------------------------
    window.addEventListener('keydown', (e) => {
        if (['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) return;
        const modal = document.getElementById('sceneModal');
        if (modal && modal.classList.contains('open')) {
            if (e.key === 'Escape') closeSceneModal();
            return;
        }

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
                    filterValue === 'all' || category.includes(filterValue) ? 'flex' : 'none';
            });
        });
    });

    // -------------------------------------------------------------
    // 4. ANIMATED OPENING SCENE MODAL
    // -------------------------------------------------------------
    const sceneModal = document.getElementById('sceneModal');
    const closeModalBtn = document.getElementById('closeSceneModal');
    const modalCode = document.getElementById('modalCode');
    const modalTitle = document.getElementById('modalTitle');
    const modalStage = document.getElementById('modalStage');
    const modalTags = document.getElementById('modalTags');
    const modalSummary = document.getElementById('modalSummary');
    const modalHighlights = document.getElementById('modalHighlights');
    const modalActions = document.getElementById('modalActions');

    function openSceneModal(card) {
        if (!sceneModal || !card) return;
        const key = card.getAttribute('data-project');
        const data = PROJECT_SCENES[key];
        if (!data) return;

        modalCode.textContent = data.code;
        modalTitle.textContent = data.title;
        modalSummary.textContent = data.summary;

        // Clone live animated SVG from the clicked card
        const svg = card.querySelector('.project-svg');
        modalStage.innerHTML = '';
        if (svg) {
            const clonedSvg = svg.cloneNode(true);
            modalStage.appendChild(clonedSvg);
        }

        // Render tags
        modalTags.innerHTML = data.tags
            .map((t) => `<span class="cyber-tag ${t.cls}">${t.label}</span>`)
            .join('');

        // Render concise highlights
        modalHighlights.innerHTML = data.highlights
            .map((item) => `<li>${item}</li>`)
            .join('');

        // Render GitHub action if present
        modalActions.innerHTML = data.repoUrl
            ? `<a href="${data.repoUrl}" target="_blank" rel="noopener" class="cyber-btn cyber-btn-primary">VIEW REPOSITORY ON GITHUB &rarr;</a>`
            : `<span class="cyber-pill cyber-pill-crimson">ACTIVE DEVELOPMENT // PRIVATE BUILD</span>`;

        sceneModal.classList.add('open');
        sceneModal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
    }

    function closeSceneModal() {
        if (!sceneModal) return;
        sceneModal.classList.remove('open');
        sceneModal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
    }

    document.querySelectorAll('.project-pic-card').forEach((card) => {
        card.addEventListener('click', () => openSceneModal(card));
        card.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                openSceneModal(card);
            }
        });
    });

    // Quick-jump links also smoothly open that project's scene
    document.querySelectorAll('.quick-link').forEach((link) => {
        link.addEventListener('click', (e) => {
            const targetId = link.getAttribute('href').replace('#', '');
            const targetCard = document.getElementById(targetId);
            if (targetCard) {
                e.preventDefault();
                openSceneModal(targetCard);
            }
        });
    });

    if (closeModalBtn) {
        closeModalBtn.addEventListener('click', closeSceneModal);
    }

    if (sceneModal) {
        sceneModal.addEventListener('click', (e) => {
            if (e.target === sceneModal) closeSceneModal();
        });
    }

    // -------------------------------------------------------------
    // 5. RESUME DOWNLOAD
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
    // 6. NEURAL TRANSMISSION TOGGLE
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
    // 7. SUBTLE EXO-SYNC TELEMETRY PULSE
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
