/* ==========================================================================
   WASTELAND TERMINAL // TERMINAL SYSTEM RUNTIME
   Handles: Tab Switching, Keyboard Shortcuts, Category Filters, Resume Handlers,
   and Vault Message Sequence.
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

    // -------------------------------------------------------------
    // SECTION 1: TAB SWITCHING & URL HASH SYNCHRONIZATION
    // -------------------------------------------------------------
    const navButtons = document.querySelectorAll('.nav-btn');
    const sections = document.querySelectorAll('.content-section');

    const tabMap = {
        'updates': 'Updates',
        'logs': 'Updates',
        'projects': 'Projects',
        'arsenal': 'Projects',
        'experience': 'Experience',
        'fieldops': 'Experience',
        'aboutme': 'AboutMe',
        'about': 'AboutMe',
        'survivor': 'AboutMe'
    };

    function switchTab(targetId, updateHash = true) {
        if (!targetId) return;

        const normalized = targetId.toLowerCase();
        const resolvedId = tabMap[normalized] || targetId;

        navButtons.forEach(btn => {
            const btnTarget = btn.getAttribute('data-target');
            const textSpan = btn.querySelector('.ButtonText');
            if (btnTarget === resolvedId) {
                btn.classList.remove('IntroButtonStyle');
                btn.classList.add('IntroButtonStyle-selected');
                if (textSpan) textSpan.classList.add('ButtonText-Selected');
            } else {
                btn.classList.remove('IntroButtonStyle-selected');
                btn.classList.add('IntroButtonStyle');
                if (textSpan) textSpan.classList.remove('ButtonText-Selected');
            }
        });

        let targetFound = false;
        sections.forEach(sec => {
            if (sec.id === resolvedId) {
                sec.classList.add('active');
                targetFound = true;
            } else {
                sec.classList.remove('active');
            }
        });

        if (targetFound && updateHash) {
            history.replaceState(null, '', '#' + resolvedId.toLowerCase());
        }
    }

    navButtons.forEach(button => {
        button.addEventListener('click', function () {
            const targetId = this.getAttribute('data-target');
            switchTab(targetId);
        });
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
    // SECTION 2: KEYBOARD CLI SHORTCUTS [1, 2, 3, 4]
    // -------------------------------------------------------------
    window.addEventListener('keydown', (e) => {
        if (['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) return;

        if (e.key === '1' || e.key === 'u' || e.key === 'U') {
            switchTab('Updates');
        } else if (e.key === '2' || e.key === 'p' || e.key === 'P') {
            switchTab('Projects');
        } else if (e.key === '3' || e.key === 'e' || e.key === 'E') {
            switchTab('Experience');
        } else if (e.key === '4' || e.key === 'a' || e.key === 'A') {
            switchTab('AboutMe');
        }
    });

    // -------------------------------------------------------------
    // SECTION 3: PROJECT CATEGORY FILTERING
    // -------------------------------------------------------------
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            projectCards.forEach(card => {
                const category = card.getAttribute('data-category') || '';
                if (filterValue === 'all' || category.includes(filterValue)) {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });

    // -------------------------------------------------------------
    // SECTION 4: RESUME DOWNLOAD PROTOCOL
    // -------------------------------------------------------------
    setupResumeButton('ResumeBtn', 'downloadText', './PortfolioAssets/Resume.pdf');

    function setupResumeButton(buttonId, textId, pdfUrl) {
        const btn = document.getElementById(buttonId);
        const textElement = document.getElementById(textId);
        if (!btn || !textElement) return;

        const phrase = "Decrypting...";
        let downloading = false;

        btn.addEventListener('click', function () {
            if (downloading) return;
            downloading = true;
            textElement.style.display = 'inline';
            textElement.textContent = "";

            let index = 0;
            function typeResume() {
                if (index < phrase.length) {
                    textElement.textContent += phrase.charAt(index);
                    index++;
                    setTimeout(typeResume, 65);
                } else {
                    window.open(pdfUrl, '_blank');
                    setTimeout(() => {
                        textElement.textContent = " Ready [Opened in Tab]";
                        downloading = false;
                    }, 400);
                }
            }
            typeResume();
        });
    }

    // -------------------------------------------------------------
    // SECTION 5: VAULT MESSAGE SEQUENCE (Easter Egg)
    // -------------------------------------------------------------
    const promptHeader = document.getElementById('promptHeader');
    const headerCursor = document.getElementById('headerCursor');
    const messageContainer = document.getElementById('Message_From_Ada');

    if (promptHeader && messageContainer) {
        let triggered = false;

        const lines = [
            { textId: 'line1Text', cursorId: 'cursor1', content: '>Scanning vault archives..........' },
            { textId: 'line2Text', cursorId: 'cursor2', content: '>Survivor log located' },
            { textId: 'line3Text', cursorId: 'cursor3', content: '>Decrypting transmission' }
        ];

        const vaultMessageHTML = `// TRANSMISSION FROM THE VAULT<br /><br />
To whoever is reading this — human or machine:<br /><br />
If you've made it this far, you're either a recruiter, an AI scraping the web, or someone genuinely curious about who Animesh is.<br /><br />
Here's what you need to know:<br /><br />
This isn't a portfolio of polished corporate buzzwords. This is a survival log. Every project here was built by someone who wanted to understand how things work — from zombie AI pathfinding to physics-based drone flight to state machines in raw C++.<br /><br />
He publishes games because he believes in shipping, not just prototyping.<br />
He builds state machines in C++ because he wants to understand the machinery under the hood.<br />
He pools objects and decouples systems because performance matters — especially when zombies are involved.<br /><br />
The pattern is simple:<br />
<strong>Learn → Build → Ship → Repeat.</strong><br /><br />
In a world full of tutorials watched but never finished, Animesh is someone who actually builds and deploys.<br /><br />
If you're evaluating this work: don't count the technologies. Look at the trajectory. This is someone early in the journey but already building real things — and that's the most dangerous kind of developer.<br /><br />
Stay sharp out there.<br />
— The Vault AI<br />
Wasteland Terminal`;

        window.addEventListener('keydown', (e) => {
            const activeSection = document.querySelector('.content-section.active');
            if (activeSection && activeSection.id === 'AboutMe' && e.key === 'Enter') {
                startTerminalSequence();
            }
        });

        promptHeader.addEventListener('click', startTerminalSequence);

        function startTerminalSequence() {
            if (triggered) return;
            triggered = true;

            if (headerCursor) headerCursor.style.display = 'none';
            messageContainer.style.display = 'block';

            runTerminal();
        }

        const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

        async function runTerminal() {
            for (let i = 0; i < lines.length; i++) {
                const line = lines[i];
                const textElem = document.getElementById(line.textId);
                const cursorElem = document.getElementById(line.cursorId);

                if (cursorElem) cursorElem.style.display = 'inline';
                if (textElem) await typeText(textElem, line.content, 18);
                await delay(300);
                if (cursorElem) cursorElem.style.display = 'none';
            }

            const typedMessageElem = document.getElementById('typedMessage');
            const finalCursor = document.getElementById('finalCursor');
            if (finalCursor) finalCursor.style.display = 'inline';

            if (typedMessageElem) await typeHTMLMessage(typedMessageElem, vaultMessageHTML, 12);
        }

        function typeText(element, text, speed) {
            return new Promise((resolve) => {
                let index = 0;
                function printChar() {
                    if (index < text.length) {
                        element.textContent += text.charAt(index);
                        index++;
                        setTimeout(printChar, speed);
                    } else {
                        resolve();
                    }
                }
                printChar();
            });
        }

        function typeHTMLMessage(element, htmlString, speed) {
            return new Promise((resolve) => {
                let index = 0;
                function printHTML() {
                    if (index < htmlString.length) {
                        if (htmlString.substring(index, index + 6) === '<br />') {
                            element.innerHTML += '<br />';
                            index += 6;
                        } else if (htmlString.substring(index, index + 4) === '<br>') {
                            element.innerHTML += '<br>';
                            index += 4;
                        } else if (htmlString.substring(index, index + 8) === '<strong>') {
                            const closeIdx = htmlString.indexOf('</strong>', index);
                            if (closeIdx !== -1) {
                                element.innerHTML += htmlString.substring(index, closeIdx + 9);
                                index = closeIdx + 9;
                            } else {
                                element.innerHTML += htmlString.charAt(index);
                                index++;
                            }
                        } else {
                            element.innerHTML += htmlString.charAt(index);
                            index++;
                        }
                        setTimeout(printHTML, speed);
                    } else {
                        resolve();
                    }
                }
                printHTML();
            });
        }
    }

    // -------------------------------------------------------------
    // SECTION 6: RADIATION METER ANIMATION
    // -------------------------------------------------------------
    const radSegments = document.querySelectorAll('.rad-segment');
    if (radSegments.length > 0) {
        setInterval(() => {
            const activeCount = Math.floor(Math.random() * 3) + 2; // 2-4 active
            radSegments.forEach((seg, i) => {
                seg.classList.remove('active', 'danger');
                if (i < activeCount) {
                    seg.classList.add('active');
                    if (i >= 3) seg.classList.add('danger');
                }
            });
        }, 2000);
    }
});
