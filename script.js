document.addEventListener('DOMContentLoaded', () => {
    const message = `Eduarda,
Sabe aquela sensação de que tudo faz sentido quando estamos juntos? É exatamente isso que sinto com você.
Eu amo rir contigo, conversar sobre qualquer bobagem e, às vezes, nem precisar dizer nada, só sentir sua presença já basta.
Cada abraço seu me deixa leve, cada beijo acelera meu coração e, sinceramente, quero mais disso todos os dias.
A vida pode ter seus obstáculos, mas ao seu lado tudo parece mais fácil, mais bonito e mais intenso.
Quero continuar descobrindo você, te fazendo sorrir, te abraçando, te desejando… e vivendo tudo isso ao máximo, sempre.
Eu te amo, Eduarda, e nada se compara a estar com você.`.trim();

    const el = document.getElementById('typewriter');
    if (el) {
        let idx = 0;

        function typeTick() {
            el.textContent = message.slice(0, idx);
            if (idx <= message.length) {
                idx++;
                setTimeout(typeTick, 28 + Math.random() * 30);
            }
        }
        setTimeout(typeTick, 700);
    }

    const heartsRoot = document.getElementById('hearts');

    function makeHeart(x, y, size) {
        const h = document.createElement('div');
        h.className = 'heart';
        h.style.left = x + 'px';
        h.style.top = y + 'px';
        h.style.fontSize = size + 'px';
        h.textContent = '❤️';
        heartsRoot.appendChild(h);

        const duration = 1800 + Math.random() * 1000;
        h.animate([
            { transform: 'translateY(0) scale(0.6)', opacity: 1 },
            { transform: `translateY(-${120 + Math.random() * 140}px) scale(1)`, opacity: 0 }
        ], { duration: duration, easing: 'cubic-bezier(.2,.9,.3,1)' });

        setTimeout(() => h.remove(), duration + 50);
    }

    setTimeout(() => {
        for (let i = 0; i < 8; i++) {
            const x = Math.random() * window.innerWidth;
            const y = window.innerHeight - 120 - Math.random() * 200;
            const size = 18 + Math.random() * 24;
            setTimeout(() => makeHeart(x, y, size), i * 60);
        }
    }, 900);

    const videos = Array.from(document.querySelectorAll('.mem-video'));
    if (videos.length) {
        const io = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                const v = entry.target;
                if (entry.intersectionRatio > 0.35) {
                    v.play().catch(() => {});
                } else {
                    v.pause();
                }
            });
        }, { threshold: [0, 0.25, 0.35, 0.6, 1] });

        videos.forEach(v => {
            io.observe(v);
            v.addEventListener('click', () => {
                v.muted = !v.muted;
                v.animate([
                    { transform: 'scale(1)' },
                    { transform: 'scale(0.98)' },
                    { transform: 'scale(1)' }
                ], { duration: 250 });
            });
        });
    }
});