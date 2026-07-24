// Detect base path based on page location
function getBasePath() {
    const path = window.location.pathname;
    // If we're in root (index.html, cart.html, checkout.html)
    if (!path.includes('/pages/') && !path.includes('/collections/') && !path.includes('/products/')) {
        return '';
    }
    return '../';
}

// Header Template
function getHeaderHTML() {
    const base = getBasePath();
    return `
    <div class="header-top">
        <div class="header-social">
            <a href="https://www.facebook.com/albeiroafanadormoda" target="_blank" rel="noopener noreferrer">Facebook</a>
            <a href="https://co.pinterest.com/AlbeiroAfanadorModa/" target="_blank" rel="noopener noreferrer">Pinterest</a>
            <a href="https://www.instagram.com/albeiroafanadormoda/" target="_blank" rel="noopener noreferrer">Instagram</a>
        </div>
        <div class="header-country">
            <span data-i18n="header.country">País/región</span>
            <div class="language-switcher">
                <button class="lang-btn">
                    <span data-i18n="header.language">Idioma</span>
                    <svg width="10" height="6" viewBox="0 0 10 6" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M1 1L5 5L9 1" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                </button>
                <div class="lang-dropdown">
                    <button class="lang-option active" data-lang="es">ES</button>
                    <button class="lang-option" data-lang="en">EN</button>
                </div>
            </div>
        </div>
    </div>
    <header class="header">
        <div class="header-main">
            <a href="${base}index.html" class="logo">
                <img src="${base}images/social/logoAlbeiro.jpeg" alt="Albeiro Afanador Moda">
            </a>
            <nav class="nav">
                <div class="nav-item">
                    <a href="${base}collections/frontpage.html" data-i18n="nav.shop">SHOP</a>
                    <div class="nav-dropdown">
                        <a href="${base}collections/frontpage.html" data-i18n="nav.allProducts">ALL PRODUCTS</a>
                        <a href="${base}pages/ashari.html">ASHARI 25</a>
                        <a href="${base}pages/makani-ss-24.html">MAKANI SS'24</a>
                        <a href="${base}pages/estelle-23.html">ESTELLE SS'23</a>
                        <a href="${base}pages/genesis-ss-23.html">GENESIS SS'23</a>
                        <a href="${base}pages/primavera-eterna-ss-22.html">PRIMAVERA ETERNA SS'22</a>
                    </div>
                </div>
                <div class="nav-item">
                    <a href="${base}collections/frontpage.html" data-i18n="nav.collections">COLECCIONES</a>
                    <div class="nav-dropdown">
                        <a href="${base}collections/frontpage.html">ESSENZA´25</a>
                        <a href="${base}pages/la-cherie-25.html">LA CHÉRIE'25</a>
                        <a href="${base}pages/ashari.html">ASHARI 25</a>
                        <a href="${base}pages/adele-ss-24.html">ADELE SS'24</a>
                        <a href="${base}pages/makani-ss-24.html">MAKANI SS'24</a>
                        <a href="${base}pages/genesis-ss-23.html">GENESIS SS'23</a>
                        <a href="${base}pages/estelle-23.html">ESTELLE 23</a>
                        <a href="${base}pages/primavera-eterna-ss-22.html">ETERNA PRIMAVERA SS'22</a>
                    </div>
                </div>
                <div class="nav-item">
                    <a href="${base}pages/novias.html" data-i18n="nav.bridal">BRIDAL</a>
                </div>
                <div class="nav-item">
                    <a href="#" data-i18n="nav.brand">MARCA</a>
                    <div class="nav-dropdown">
                        <a href="${base}pages/atelier.html" data-i18n="nav.atelier">NUESTRO ATELIER</a>
                        <a href="${base}pages/la-marca.html" data-i18n="nav.brandName">ALBEIRO AFANADOR</a>
                        <a href="${base}pages/contacto.html" data-i18n="nav.appointment">AGENDA TU CITA</a>
                    </div>
                </div>
            </nav>
            <div class="header-icons">
                <a href="#" aria-label="Buscar"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="11" cy="11" r="7"/><line x1="16.5" y1="16.5" x2="21" y2="21"/></svg></a>
                <a href="${base}cart.html" aria-label="Carrito"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/></svg></a>
                <button class="menu-toggle" aria-label="Abrir menú">☰</button>
            </div>
        </div>
    </header>
    <div class="announcement-bar" data-i18n="announcement">
        THE SPRING 2026 COLLECTION "ESSENZA" - WORLDWIDE SHIPPING
    </div>
`;
}

// Footer Template
function getFooterHTML() {
    const base = getBasePath();
    return `
    <footer class="footer">
        <div class="footer-top">
            <div class="footer-brand">
                <div class="footer-logo">
                    <img src="${base}images/social/logoAlbeiro.jpeg" alt="Albeiro Afanador Moda">
                </div>
                <p data-i18n="footer.brandDescription">Albeiro Afanador Moda Diseñadora de Modas. Creamos vestidos a mano con detalles y los más exquisitos materiales.</p>
                <div class="social-links">
                    <a href="https://www.facebook.com/albeiroafanadormoda" target="_blank" rel="noopener noreferrer" aria-label="Facebook"><svg viewBox="0 0 24 24"><path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"/></svg></a>
                    <a href="https://www.instagram.com/albeiroafanadormoda/" target="_blank" rel="noopener noreferrer" aria-label="Instagram"><svg viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="17.5" cy="6.5" r="1.5"/></svg></a>
                    <a href="https://co.pinterest.com/AlbeiroAfanadorModa/" target="_blank" rel="noopener noreferrer" aria-label="Pinterest"><svg viewBox="0 0 24 24"><path d="M12 2C6.5 2 2 6.5 2 12c0 4.2 2.6 7.8 6.3 9.3-.1-.8-.2-2 0-2.9.2-.8 1.3-5.4 1.3-5.4s-.3-.7-.3-1.6c0-1.5.9-2.6 2-2.6.9 0 1.4.7 1.4 1.5 0 .9-.6 2.3-.9 3.6-.3 1.1.5 2 1.6 2 1.9 0 3.4-2 3.4-5 0-2.6-1.9-4.4-4.5-4.4-3.1 0-4.9 2.3-4.9 4.7 0 .9.4 1.9.8 2.4.1.1.1.2.1.3-.1.3-.3 1-.3 1.2-.1.2-.2.2-.3.1-1.3-.6-2.1-2.5-2.1-4 0-3.3 2.4-6.3 6.9-6.3 3.6 0 6.4 2.6 6.4 6 0 3.6-2.3 6.5-5.4 6.5-1.1 0-2.1-.6-2.4-1.2l-.7 2.5c-.2.9-.8 2-1.2 2.7.9.3 1.9.4 2.9.4 5.5 0 10-4.5 10-10S17.5 2 12 2z"/></svg></a>
                </div>
            </div>
            <div>
                <h4 data-i18n="footer.links">Enlaces</h4>
                <ul>
                    <li><a href="${base}pages/la-marca.html" data-i18n="footer.brand">Albeiro Afanador Moda</a></li>
                    <li><a href="${base}pages/atelier.html" data-i18n="footer.ourAtelier">Nuestro Atelier</a></li>
                    <li><a href="https://wa.me/573142526579?text=Cita" target="_blank" rel="noopener noreferrer" data-i18n="footer.bookAppointment">Agenda tu cita</a></li>
                </ul>
            </div>
            <div>
                <h4 data-i18n="footer.help">Ayuda</h4>
                <ul>
                    <li><a href="${base}pages/contacto.html" data-i18n="footer.contact">Contacto</a></li>
                    <li><a href="#" data-i18n="footer.terms">Terminos y Condiciones</a></li>
                </ul>
            </div>
            <div>
                <h4 data-i18n="footer.paymentMethods">Formas de pago</h4>
                <div class="footer-payments">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 38 24" width="38" height="24"><rect width="38" height="24" rx="3" fill="#016FD0"/><path d="M6 16.5V9h4.5l1 2.25L12.5 9H17v7.5h-3v-5l-1.5 3h-2l-1.5-3v5H6z" fill="#fff"/><path d="M18 9h5l1.5 3L26 9h5v7.5h-3v-5l-2 5h-2l-2-5v5h-4V9z" fill="#fff"/></svg>
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 38 24" width="38" height="24"><rect width="38" height="24" rx="3" fill="#fff" stroke="#e5e5e5"/><circle cx="15" cy="12" r="7" fill="none" stroke="#0079BE" stroke-width="1.5"/><path d="M12 7.5a7 7 0 000 9M15 6a7 7 0 010 12" fill="none" stroke="#0079BE" stroke-width="1.5"/></svg>
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 38 24" width="38" height="24"><rect width="38" height="24" rx="3" fill="#1A1F2B"/><circle cx="15" cy="12" r="7" fill="#EB001B"/><circle cx="23" cy="12" r="7" fill="#F79E1B"/><path d="M19 7.3a7 7 0 010 9.4 7 7 0 000-9.4z" fill="#FF5F00"/></svg>
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 38 24" width="38" height="24"><rect width="38" height="24" rx="3" fill="#1434CB"/><text x="19" y="15" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="9" fill="#fff" font-style="italic">VISA</text></svg>
                </div>
            </div>
        </div>
        <div class="footer-bottom">
            <p data-i18n="footer.copyright">© 2026, Albeiro Afanador Moda</p>
            <div class="footer-bottom-links">
                <a href="#" data-i18n="footer.refundPolicy">Política de reembolso</a>
                <a href="#" data-i18n="footer.privacyPolicy">Política de privacidad</a>
                <a href="#" data-i18n="footer.termsOfService">Términos del servicio</a>
            </div>
        </div>
    </footer>
`;
}

// Load header and footer
document.addEventListener('DOMContentLoaded', function() {
    const headerContainer = document.getElementById('header-container');
    const footerContainer = document.getElementById('footer-container');
    
    if (headerContainer) {
        headerContainer.innerHTML = getHeaderHTML();
    }
    if (footerContainer) {
        footerContainer.innerHTML = getFooterHTML();
    }
    
    // Initialize language switcher
    initLanguageSwitcher();
    
    // Apply translations
    if (typeof applyTranslations === 'function') {
        applyTranslations();
    }
});

// Initialize language switcher
function initLanguageSwitcher() {
    const langBtn = document.querySelector('.lang-btn');
    const langDropdown = document.querySelector('.lang-dropdown');
    const langOptions = document.querySelectorAll('.lang-option');
    
    if (langBtn && langDropdown) {
        // Toggle dropdown
        langBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            langDropdown.classList.toggle('show');
        });
        
        // Close on outside click
        document.addEventListener('click', () => {
            langDropdown.classList.remove('show');
        });
        
        // Language selection
        langOptions.forEach(option => {
            option.addEventListener('click', (e) => {
                e.stopPropagation();
                const lang = option.getAttribute('data-lang');
                changeLanguage(lang);
                langDropdown.classList.remove('show');
                
                // Update active state
                langOptions.forEach(opt => opt.classList.remove('active'));
                option.classList.add('active');
            });
        });
        
        // Set initial active state based on stored language
        const currentLang = localStorage.getItem('language') || 'es';
        langOptions.forEach(opt => {
            opt.classList.remove('active');
            if (opt.getAttribute('data-lang') === currentLang) {
                opt.classList.add('active');
            }
        });
    }
}
