// footer.js

document.addEventListener('DOMContentLoaded', () => {
    initFooterYear();
    window.addEventListener('vora:langchange', initFooterYear);
});

function initFooterYear() {
    const copyrightEl = document.querySelector('.main-footer-section .copyright');
    if (copyrightEl) {
        const currentYear = new Date().getFullYear();
        if (window.voraT) {
            copyrightEl.textContent = window.voraT('footer.copyright', { year: currentYear });
        } else {
            copyrightEl.innerHTML = `&copy; ${currentYear} VÖRA Lash Design. Todos los derechos reservados.`;
        }
    }
}
