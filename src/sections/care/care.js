// care.js

document.addEventListener('DOMContentLoaded', () => {
    initCareScrollEffect();
});

/**
 * Efeito dinâmico no mobile para fazer os cartões sumirem em fade-out e blur-in
 * quando passam por trás das escritas fixas da coluna esquerda.
 */
function initCareScrollEffect() {
    const careSection = document.getElementById('cuidados');
    if (!careSection) return;

    const leftCol = careSection.querySelector('.care-left-col');
    const cards = careSection.querySelectorAll('.care-card');
    
    if (!leftCol || cards.length === 0) return;

    let ticking = false;

    const onScroll = () => {
        if (!ticking) {
            ticking = true;
            requestAnimationFrame(() => {
                handleCareScroll();
                ticking = false;
            });
        }
    };

    // Ativa/desativa o scroll listener dependendo se a seção está visível na tela
    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                window.addEventListener('scroll', onScroll, { passive: true });
                handleCareScroll();
            } else {
                window.removeEventListener('scroll', onScroll);
            }
        });
    }, { threshold: 0.05 });

    sectionObserver.observe(careSection);

    function handleCareScroll() {
        // Aplica o efeito somente em telas mobile (largura menor ou igual a 576px)
        if (window.innerWidth > 576) {
            cards.forEach(card => {
                card.style.opacity = '';
                card.style.transform = '';
            });
            return;
        }

        const leftRect = leftCol.getBoundingClientRect();
        const fadeStart = leftRect.bottom + 35; 
        const fadeDistance = 65;

        cards.forEach(card => {
            const cardRect = card.getBoundingClientRect();
            const distance = fadeStart - cardRect.top;

            if (distance > 0) {
                const ratio = Math.max(0, 1 - (distance / fadeDistance));
                card.style.opacity = ratio;
                card.style.transform = `scale(${0.96 + ratio * 0.04}) translate3d(0, ${-12 * (1 - ratio)}px, 0)`;
            } else {
                card.style.opacity = 1;
                card.style.transform = 'scale(1) translate3d(0, 0, 0)';
            }
        });
    }

    window.addEventListener('resize', onScroll, { passive: true });
}
