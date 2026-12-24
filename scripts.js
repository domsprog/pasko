
const card = document.getElementById('card');
const tree = document.getElementById('tree');
const hint = document.getElementById('hint');

tree.addEventListener('click', () => {
    const open = card.classList.toggle('open');

    tree.setAttribute('aria-expanded', open);

    hint.textContent = open
        ? 'Tap the tree again to close it'
        : 'Tap the tree to read your letter';

    if (open && innerWidth < 760) {
        document.getElementById('letter').scrollIntoView({
            behavior: 'smooth',
            block: 'nearest'
        });
    }
});

const canvas = document.getElementById('snow');
const ctx = canvas.getContext('2d');

const flakes = Array.from({ length: 90 }, () => ({
    x: Math.random(),
    y: Math.random(),
    r: Math.random() * 2.5 + 1,
    s: Math.random() * 0.0015 + 0.0005
}));

function size() {
    canvas.width = innerWidth;
    canvas.height = innerHeight;
}

addEventListener('resize', size);

size();

const still = matchMedia(
    '(prefers-reduced-motion: reduce)'
).matches;

(function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = '#ffffffcc';

    for (const f of flakes) {
        if (!still) {
            f.y = (f.y + f.s) % 1;
        }

        ctx.beginPath();

        ctx.arc(
            f.x * canvas.width + Math.sin(f.y * 12) * 12,
            f.y * canvas.height,
            f.r,
            0,
            7
        );

        ctx.fill();
    }

    if (!still) {
        requestAnimationFrame(draw);
    }
})();