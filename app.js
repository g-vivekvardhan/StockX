// ============================================
// StockX — App Router & Initialization
// ============================================

let currentRoute = '/';

function navigateTo(path) {
    window.location.hash = path;
}

function getRoute() {
    const hash = window.location.hash.slice(1) || '/';
    return hash;
}

function renderCurrentPage() {
    const route = getRoute();
    currentRoute = route;
    const app = document.getElementById('app');
    const pageTitle = document.getElementById('page-title');

    let html = '';
    let title = 'Dashboard';

    if (route === '/' || route === '') {
        html = renderDashboard();
        title = 'Dashboard';
    } else if (route.startsWith('/stock/')) {
        const ticker = route.split('/stock/')[1];
        html = renderStockDetail(ticker);
        title = ticker;
    } else if (route === '/watchlist') {
        html = renderWatchlist();
        title = 'Watchlist';
    } else if (route === '/news') {
        html = renderNewsHub();
        title = 'News Hub';
    } else if (route === '/market') {
        html = renderMarketOverview();
        title = 'Market Overview';
    } else if (route === '/compare') {
        html = renderCompare();
        title = 'Compare Stocks';
    } else if (route === '/education') {
        html = renderEducation();
        title = 'Learn Investing';
    } else {
        html = renderDashboard();
        title = 'Dashboard';
    }

    app.innerHTML = html;
    if (pageTitle) pageTitle.textContent = title;

    // Update nav active states
    updateNavActiveState(route);

    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Animate health rings (trigger reflow)
    requestAnimationFrame(() => {
        document.querySelectorAll('.ring-fill').forEach(el => {
            el.style.strokeDashoffset = el.getAttribute('stroke-dashoffset') || el.style.strokeDashoffset;
        });
    });
}

function updateNavActiveState(route) {
    // Desktop sidebar
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.remove('active');
        const href = item.getAttribute('data-route');
        if (href === '/' && (route === '/' || route === '')) {
            item.classList.add('active');
        } else if (href !== '/' && route.startsWith(href)) {
            item.classList.add('active');
        }
    });

    // Mobile bottom nav
    document.querySelectorAll('.mobile-nav-item').forEach(item => {
        item.classList.remove('active');
        const href = item.getAttribute('data-route');
        if (href === '/' && (route === '/' || route === '')) {
            item.classList.add('active');
        } else if (href !== '/' && route.startsWith(href)) {
            item.classList.add('active');
        }
    });
}

// Search functionality
function initSearch() {
    const searchInput = document.getElementById('search-input');
    const searchResults = document.getElementById('search-results');

    if (!searchInput || !searchResults) return;

    searchInput.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase().trim();
        if (query.length < 1) {
            searchResults.classList.remove('visible');
            return;
        }

        const stocks = getStockList().filter(s =>
            s.name.toLowerCase().includes(query) ||
            s.ticker.toLowerCase().includes(query) ||
            s.sector.toLowerCase().includes(query)
        );

        if (stocks.length === 0) {
            searchResults.innerHTML = `
        <div style="padding: var(--space-lg); text-align: center; color: var(--text-tertiary); font-size: 14px">
          No stocks found for "${e.target.value}"
        </div>`;
        } else {
            searchResults.innerHTML = stocks.map(s => `
        <div class="search-result-item" onclick="navigateTo('/stock/${s.ticker}'); document.getElementById('search-input').value=''; document.getElementById('search-results').classList.remove('visible');">
          <div style="width: 32px; height: 32px; border-radius: 8px; background: ${s.color}; display: flex; align-items: center; justify-content: center; color: white; font-size: 11px; font-weight: 700; flex-shrink: 0">${s.ticker.slice(0, 2)}</div>
          <div style="flex: 1">
            <div style="font-weight: 600; font-size: 14px">${s.name}</div>
            <div style="font-size: 12px; color: var(--text-tertiary)">${s.ticker} · ${s.sector}</div>
          </div>
          <div style="text-align: right">
            <div style="font-weight: 700; font-size: 14px">${formatCurrency(s.price)}</div>
            <div class="stock-change ${s.change >= 0 ? 'positive' : 'negative'}" style="font-size: 12px">${s.change >= 0 ? '▲' : '▼'} ${formatChange(s.change)}</div>
          </div>
        </div>`).join('');
        }

        searchResults.classList.add('visible');
    });

    // Close search on outside click
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.search-container')) {
            searchResults.classList.remove('visible');
        }
    });

    // Close search on Escape
    searchInput.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            searchResults.classList.remove('visible');
            searchInput.blur();
        }
    });
}

// Theme toggle
function initTheme() {
    const saved = localStorage.getItem('stockx_theme') || 'light';
    document.documentElement.setAttribute('data-theme', saved);
}

function toggleTheme() {
    const current = document.documentElement.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('stockx_theme', next);
}

// Mobile menu
function toggleMobileMenu() {
    const sidebar = document.querySelector('.sidebar');
    const overlay = document.querySelector('.sidebar-overlay');
    sidebar.classList.toggle('open');
    overlay.classList.toggle('visible');
}

function closeMobileMenu() {
    const sidebar = document.querySelector('.sidebar');
    const overlay = document.querySelector('.sidebar-overlay');
    sidebar.classList.remove('open');
    overlay.classList.remove('visible');
}

// User menu
function toggleUserMenu() {
    const dropdown = document.getElementById('user-dropdown');
    if (dropdown) {
        dropdown.style.display = dropdown.style.display === 'none' ? 'block' : 'none';
    }
}

function updateUserUI() {
    const user = getCurrentUser();
    const avatar = document.getElementById('user-avatar');
    const sidebarUser = document.getElementById('sidebar-user');
    const dropdownHeader = document.getElementById('user-dropdown-header');

    if (avatar) {
        const initials = user.name ? user.name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2) : 'U';
        avatar.textContent = initials;
    }

    if (sidebarUser) {
        sidebarUser.innerHTML = `
            <div class="sidebar-user-info">
                <span style="font-weight: 600; font-size: 13px">${user.name || 'User'}</span>
                <span style="font-size: 11px; color: var(--text-tertiary)">${user.email || ''}</span>
            </div>`;
    }

    if (dropdownHeader) {
        dropdownHeader.innerHTML = `
            <div style="font-weight: 700">${user.name || 'User'}</div>
            <div style="font-size: 12px; color: var(--text-tertiary)">${user.email || ''}</div>`;
    }
}

// Initialize the main app (called after login)
function initApp() {
    const appLayout = document.getElementById('app-layout');
    const mobileNav = document.getElementById('mobile-nav');
    const tickerBar = document.getElementById('live-ticker-bar');

    if (appLayout) appLayout.style.display = '';
    if (mobileNav) mobileNav.style.display = '';
    if (tickerBar) tickerBar.style.display = '';

    initTheme();
    initSearch();
    updateUserUI();
    renderCurrentPage();
    startLiveUpdates();
    updateLiveTicker();

    // Close dropdown on outside click
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.btn-user-avatar') && !e.target.closest('.user-dropdown')) {
            const dropdown = document.getElementById('user-dropdown');
            if (dropdown) dropdown.style.display = 'none';
        }
    });
}

// Boot app
let appInitialized = false;

document.addEventListener('DOMContentLoaded', () => {
    initTheme();

    firebase.auth().onAuthStateChanged((user) => {
        if (user) {
            // Logged in
            const loginRoot = document.getElementById('login-root');
            if (loginRoot) loginRoot.innerHTML = ''; // Clear login form if it was showing

            if (!appInitialized) {
                initApp();
                appInitialized = true;
            } else {
                updateUserUI(); // Update UI in case user data changed
            }
        } else {
            // Not logged in
            const appLayout = document.getElementById('app-layout');
            const mobileNav = document.getElementById('mobile-nav');
            const tickerBar = document.getElementById('live-ticker-bar');

            if (appLayout) appLayout.style.display = 'none';
            if (mobileNav) mobileNav.style.display = 'none';
            if (tickerBar) tickerBar.style.display = 'none';

            const loginRoot = document.getElementById('login-root');
            if (loginRoot && !document.getElementById('login-overlay')) {
                loginRoot.innerHTML = renderLoginPage();
            }
            appInitialized = false;
        }
    });

    // Listen for hash changes
    window.addEventListener('hashchange', () => {
        if (!isLoggedIn()) return;
        closeMobileMenu();
        renderCurrentPage();
    });

    // Mobile nav clicks
    document.querySelectorAll('.nav-item').forEach(item => {
        item.addEventListener('click', () => {
            closeMobileMenu();
        });
    });
});
