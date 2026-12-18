// services.js

document.addEventListener('DOMContentLoaded', () => {
    initServicesCarousel();
});

function initServicesCarousel() {
    const container = document.querySelector('.carousel-container');
    if (!container) return;
    
    const viewport = container.querySelector('.carousel-viewport');
    const track = container.querySelector('.carousel-track');
    const originalCards = Array.from(track.querySelectorAll('.service-card'));
    if (originalCards.length === 0) return;
    
    const originalCount = originalCards.length;
    
    // Clonando os cards 2 vezes de cada lado para manter margem ampla de arraste com menos nós no DOM
    const repeatCount = 2;
    
    // Anexa clones 3 vezes
    for (let r = 0; r < repeatCount; r++) {
        originalCards.forEach(card => {
            const clone = card.cloneNode(true);
            clone.classList.add('clone-appended');
            track.appendChild(clone);
        });
    }
    
    // Prepara clones 3 vezes no início (mantendo a ordem sequencial reversa para inserção correta)
    for (let r = 0; r < repeatCount; r++) {
        originalCards.slice().reverse().forEach(card => {
            const clone = card.cloneNode(true);
            clone.classList.add('clone-prepended');
            track.insertBefore(clone, track.firstChild);
        });
    }
    
    const cards = container.querySelectorAll('.service-card');
    
    let isDragging = false;
    let startX = 0;
    let startY = 0;
    let isScrolling = false;
    let isDragStarted = false;
    
    // Posições e física do carrossel (controle via LERP)
    let currentTranslate = 0;
    let targetTranslate = 0;
    let prevTranslate = 0;
    let velocity = 0;
    let lastX = 0;
    
    // Cache de variáveis de layout para performance (evita getBoundingClientRect no loop RAF)
    let cardWidth = 0;
    let gap = 0;
    let paddingLeft = 0;
    let viewportLeft = 0;
    let viewportWidth = 0;
    let minTransCached = 0;
    const maxTransCached = 0;
    let rafId = null;
    
    // Configurações do Carrossel (calculadas dinamicamente)
    let parallaxStrength = 110; // amplitude do movimento parallax em px
    
    const updateLayoutCache = () => {
        const card = track.querySelector('.service-card');
        if (!card) return;
        const vRect = viewport.getBoundingClientRect();
        viewportLeft = vRect.left;
        viewportWidth = vRect.width;
        cardWidth = card.getBoundingClientRect().width;
        const style = window.getComputedStyle(track);
        gap = parseFloat(style.gap) || 0;
        paddingLeft = parseFloat(style.paddingLeft) || 0;

        const trackWidth = track.scrollWidth;
        minTransCached = trackWidth <= viewportWidth ? 0 : -(trackWidth - viewportWidth);
        
        // Ajusta a força do parallax com base na largura do card para evitar que a imagem saia das bordas
        if (window.innerWidth <= 600) {
            parallaxStrength = cardWidth * 0.32;
        } else if (window.innerWidth <= 991) {
            parallaxStrength = cardWidth * 0.35;
        } else {
            parallaxStrength = 110;
        }
    };
    
    updateLayoutCache();
    
    const getSetWidth = () => {
        return (cardWidth + gap) * originalCount;
    };
    
    // Limites absolutos de arraste (usando cache)
    const getMinTranslate = () => minTransCached;
    const getMaxTranslate = () => maxTransCached;
    
    // Posiciona inicialmente no começo do conjunto original de cards (após as 3 repetições iniciais)
    const initialSetWidth = getSetWidth();
    currentTranslate = -initialSetWidth * repeatCount;
    targetTranslate = currentTranslate;
    prevTranslate = currentTranslate;
    
    // Eventos de Mouse e Toque para Arraste
    viewport.addEventListener('mousedown', dragStart);
    viewport.addEventListener('touchstart', dragStart, { passive: true });
    
    window.addEventListener('mousemove', dragMove);
    window.addEventListener('touchmove', dragMove, { passive: false });
    
    window.addEventListener('mouseup', dragEnd);
    window.addEventListener('touchend', dragEnd);
    window.addEventListener('blur', dragEnd);
    
    // Redimensionamento da Tela
    let resizeTimer = null;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
            updateLayoutCache();
            const currentSetWidth = getSetWidth();
            currentTranslate = -currentSetWidth * repeatCount;
            targetTranslate = currentTranslate;
            prevTranslate = currentTranslate;
            updateTrackPosition();
            updateParallax();
        }, 100);
    });

    function dragStart(e) {
        // Permite arrastar apenas se o clique/toque for em cima de um card
        const card = e.target.closest('.service-card');
        if (!card) return;

        isDragging = true;
        isScrolling = false;
        isDragStarted = false;
        startX = getPositionX(e);
        startY = getPositionY(e);
        lastX = startX;
        velocity = 0;
        startAnimation();
    }

    function dragMove(e) {
        if (!isDragging) return;
        
        const currentX = getPositionX(e);
        const currentY = getPositionY(e);
        
        const diffX = currentX - startX;
        const diffY = currentY - startY;
        
        // Determina se é um scroll vertical ou arraste lateral nos primeiros pixels de movimento
        if (!isDragStarted && !isScrolling) {
            const absX = Math.abs(diffX);
            const absY = Math.abs(diffY);
            
            if (absY > absX && absY > 5) {
                isScrolling = true;
                isDragging = false;
                return;
            } else if (absX > absY && absX > 5) {
                isDragStarted = true;
            } else {
                return;
            }
        }
        
        if (isScrolling) {
            isDragging = false;
            return;
        }
        
        if (e.cancelable) {
            e.preventDefault();
        }
        
        const diff = currentX - startX;
        let target = prevTranslate + diff;
        
        // Efeito Elástico nos limites absolutos da lista estendida
        const minTrans = getMinTranslate();
        const maxTrans = getMaxTranslate();
        
        if (target > maxTrans) {
            const overflow = target - maxTrans;
            target = maxTrans + overflow * 0.35;
        } else if (target < minTrans) {
            const overflow = target - minTrans;
            target = minTrans + overflow * 0.35;
        }
        
        targetTranslate = target;
        
        // Calcula a velocidade do arraste
        velocity = currentX - lastX;
        lastX = currentX;
    }

    function dragEnd() {
        if (!isDragging) return;
        isDragging = false;
        
        // Adiciona inércia/glide baseada na velocidade do arraste
        targetTranslate += velocity * 8;
        
        // Garante os limites ao soltar
        const minTrans = getMinTranslate();
        const maxTrans = getMaxTranslate();
        if (targetTranslate > maxTrans) {
            targetTranslate = maxTrans;
        } else if (targetTranslate < minTrans) {
            targetTranslate = minTrans;
        }
        
        prevTranslate = targetTranslate;
    }

    function getPositionX(e) {
        return e.type.includes('mouse') ? e.clientX : e.touches[0].clientX;
    }

    function getPositionY(e) {
        return e.type.includes('mouse') ? e.clientY : e.touches[0].clientY;
    }
    
    function updateTrackPosition() {
        track.style.transform = `translate3d(${currentTranslate}px, 0, 0)`;
    }
    
    // Atualiza o efeito de Parallax Horizontal das imagens internas e aplica o deslocamento diagonal dos cards
    function updateParallax() {
        const viewportCenter = viewportLeft + viewportWidth / 2;
        const halfViewport = viewportWidth / 2 || 1;
        const stepSize = cardWidth + gap;
        const diagonalSlope = 0.055;
        
        for (let index = 0; index < cards.length; index++) {
            const cardEl = cards[index];
            const cardLeft = viewportLeft + paddingLeft + currentTranslate + index * stepSize;
            const cardCenter = cardLeft + cardWidth / 2;

            // Pula atualização de cards muito distantes fora da tela para economizar GPU/CPU
            if (cardLeft + cardWidth < viewportLeft - viewportWidth || cardLeft > viewportLeft + viewportWidth * 2) {
                continue;
            }
            
            let relativeDist = (cardCenter - viewportCenter) / halfViewport;
            if (relativeDist < -2.0) relativeDist = -2.0;
            else if (relativeDist > 2.0) relativeDist = 2.0;
            
            const parallaxOffset = -relativeDist * parallaxStrength;
            
            const img = cardEl.querySelector('.service-card-img');
            if (img) {
                img.style.transform = `translate3d(${parallaxOffset}px, 0, 0)`;
            }
            
            const distFromCenter = cardCenter - viewportCenter;
            const diagonalY = distFromCenter * diagonalSlope;
            cardEl.style.transform = `translate3d(0, ${diagonalY}px, 0)`;
        }
    }
    
    function startAnimation() {
        if (!rafId) {
            rafId = requestAnimationFrame(animate);
        }
    }

    // Loop de Animação sob demanda (para automaticamente quando o carrossel estabiliza)
    function animate() {
        const damping = isDragging ? 0.24 : 0.1;
        const diff = targetTranslate - currentTranslate;
        currentTranslate += diff * damping;
        
        if (!isDragging) {
            if (currentTranslate > maxTransCached) currentTranslate = maxTransCached;
            if (currentTranslate < minTransCached) currentTranslate = minTransCached;
        }
        
        updateTrackPosition();
        updateParallax();
        
        if (isDragging || Math.abs(targetTranslate - currentTranslate) > 0.15) {
            rafId = requestAnimationFrame(animate);
        } else {
            currentTranslate = targetTranslate;
            updateTrackPosition();
            updateParallax();
            rafId = null;
        }
    }
    
    // Posicionamento inicial único sem loop infinito ocioso
    updateTrackPosition();
    updateParallax();

    // Cria um IntersectionObserver dedicado para controlar a animação de entrada e saída repetitiva.
    // Sempre que o carrossel entra na tela, ativa as classes de reveal e remove após 2.2s.
    // Sempre que sai da tela, remove as classes para que a animação reinicie no próximo scroll.
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                container.classList.add('active');
                container.classList.remove('revealed');
                
                // Aguarda a conclusão da animação de entrada para liberar o hover
                setTimeout(() => {
                    if (container.classList.contains('active')) {
                        container.classList.add('revealed');
                    }
                }, 2200);
            } else {
                container.classList.remove('active');
                container.classList.remove('revealed');
            }
        });
    }, {
        root: null,
        threshold: 0.05, // Dispara com 5% de visibilidade
        rootMargin: "0px 0px -50px 0px"
    });
    
    revealObserver.observe(container);
}
