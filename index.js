// ==========================================================================
// CYBER SURVIVOR // NEURAL GRID & PLASMA EMBER CANVAS
// Non-terminal futuristic tactical mesh with cyan & crimson combat embers
// ==========================================================================

const canvas = document.getElementById('CyberGrid');
if (canvas) {
    const ctx = canvas.getContext('2d');
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const particles = [];
    const PARTICLE_COUNT = Math.min(75, Math.floor((width * height) / 18000));

    class CyberParticle {
        constructor() {
            this.reset(true);
        }

        reset(initial = false) {
            this.x = Math.random() * width;
            this.y = initial ? Math.random() * height : height + 10;
            this.vx = (Math.random() - 0.5) * 0.45;
            this.vy = -(Math.random() * 0.7 + 0.25);
            this.size = Math.random() * 2.2 + 1;
            this.isCrimson = Math.random() < 0.35;
            this.alpha = Math.random() * 0.65 + 0.25;
        }

        update() {
            this.x += this.vx;
            this.y += this.vy;
            if (this.y < -20 || this.x < -20 || this.x > width + 20) {
                this.reset(false);
            }
        }

        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fillStyle = this.isCrimson
                ? `rgba(255, 30, 66, ${this.alpha})`
                : `rgba(0, 240, 255, ${this.alpha})`;
            ctx.fill();
        }
    }

    for (let i = 0; i < PARTICLE_COUNT; i++) {
        particles.push(new CyberParticle());
    }

    let scanY = 0;

    function drawPerspectiveGrid() {
        const horizon = height * 0.42;
        ctx.strokeStyle = 'rgba(0, 240, 255, 0.06)';
        ctx.lineWidth = 1;

        // Horizontal depth lines
        for (let i = 0; i < 14; i++) {
            const t = i / 13;
            const y = horizon + Math.pow(t, 1.85) * (height - horizon);
            ctx.beginPath();
            ctx.moveTo(0, y);
            ctx.lineTo(width, y);
            ctx.stroke();
        }

        // Perspective radial lines
        const centerX = width * 0.5;
        for (let i = -10; i <= 10; i++) {
            ctx.beginPath();
            ctx.moveTo(centerX + i * 38, horizon);
            ctx.lineTo(centerX + i * 240, height);
            ctx.stroke();
        }
    }

    function drawConnections() {
        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                if (dist < 125) {
                    const opacity = (1 - dist / 125) * 0.16;
                    ctx.strokeStyle =
                        particles[i].isCrimson || particles[j].isCrimson
                            ? `rgba(255, 30, 66, ${opacity})`
                            : `rgba(0, 240, 255, ${opacity})`;
                    ctx.lineWidth = 0.8;
                    ctx.beginPath();
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.stroke();
                }
            }
        }
    }

    function animate() {
        ctx.fillStyle = 'rgba(6, 7, 10, 0.32)';
        ctx.fillRect(0, 0, width, height);

        drawPerspectiveGrid();

        // Subtle sweeping HUD scanner line
        scanY = (scanY + 1.4) % height;
        const grad = ctx.createLinearGradient(0, scanY - 20, 0, scanY + 20);
        grad.addColorStop(0, 'rgba(0, 240, 255, 0)');
        grad.addColorStop(0.5, 'rgba(0, 240, 255, 0.05)');
        grad.addColorStop(1, 'rgba(0, 240, 255, 0)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, scanY - 20, width, 40);

        for (const p of particles) {
            p.update();
            p.draw();
        }
        drawConnections();

        requestAnimationFrame(animate);
    }

    animate();

    window.addEventListener('resize', () => {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
    });
}
