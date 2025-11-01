const portal = document.querySelector('.portal');
for (let i = 0; i < 20; i++) {
const ring = document.createElement('div');
ring.className = 'ring';
ring.style.setProperty("--h", i * 18);
ring.style.animationDelay = `${i * 0.1}s`;
portal.appendChild(ring);
}