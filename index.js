const canvas = document.getElementById('Matrix');
const context = canvas.getContext('2d');

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

// Post-apocalyptic themed characters — hazard symbols, broken text, radiation markers
const hazard = '☢☣⚠⚡✦✧◈◇▲△▽▼●○■□◆◇⬡⬢';
const binary = '01';
const latin = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const nums = '0123456789';
const glitch = '░▒▓█▀▄▌▐╔╗╚╝║═┃━┏┓┗┛';
const morse = '·—··—·—···——·';

const alphadet = hazard + binary + latin + nums + glitch + morse;

const fontSize = 16;
const columns = canvas.width / fontSize;
const rainDrops = [];
for (let x = 0; x < columns; x++) {
    rainDrops[x] = 1;
}

const draw = () => {
    context.fillStyle = 'rgba(0, 0, 0, 0.06)';
    context.fillRect(0, 0, canvas.width, canvas.height);
    
    // Post-apocalyptic amber/orange rain instead of green
    context.font = fontSize + 'px monospace';
    for (let i = 0; i < rainDrops.length; i++) {
        const text = alphadet.charAt(Math.floor(Math.random() * alphadet.length));
        
        // Mix of amber, dim orange, and occasional red
        const r = Math.random();
        if (r < 0.7) {
            context.fillStyle = '#8B4513'; // dim brown
        } else if (r < 0.9) {
            context.fillStyle = '#FF6A00'; // bright amber
        } else {
            context.fillStyle = '#CC3300'; // danger red
        }
        
        context.fillText(text, i * fontSize, rainDrops[i] * fontSize);
        if (rainDrops[i] * fontSize > canvas.height && Math.random() > 0.975) {
            rainDrops[i] = 0;
        }
        rainDrops[i]++;
    }
};

setInterval(draw, 35);

// Resize handler
window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});
