// ============================================
// StockX — Reusable UI Components
// ============================================

function renderStockCard(stock, options = {}) {
    const changeClass = stock.change >= 0 ? 'positive' : 'negative';
    const changeIcon = stock.change >= 0 ? '▲' : '▼';
    const isWatchlisted = getWatchlist().includes(stock.ticker);

    return `
    <div class="card card-clickable stock-card animate-slide-up ${options.stagger || ''}" onclick="navigateTo('/stock/${stock.ticker}')">
      <div class="stock-icon" style="background: ${stock.color}">${stock.ticker.slice(0, 2)}</div>
      <div class="stock-info">
        <div class="stock-name">${stock.name}</div>
        <div class="stock-sector">${stock.sector}</div>
      </div>
      <div class="stock-price-col">
        <div class="stock-price">${formatCurrency(stock.price)}</div>
        <div class="stock-change ${changeClass}">${changeIcon} ${formatChange(stock.change)}</div>
      </div>
      ${options.showWatchlist ? `
        <button class="watchlist-btn ${isWatchlisted ? 'remove' : 'add'}" 
          onclick="event.stopPropagation(); toggleWatchlist('${stock.ticker}'); renderCurrentPage();" 
          title="${isWatchlisted ? 'Remove from watchlist' : 'Add to watchlist'}">
          ${isWatchlisted ? '★' : '☆'}
        </button>` : ''}
    </div>`;
}

function renderMetricBadge(label, value, suffix = '') {
    return `
    <div class="metric-card card">
      <div class="metric-value">${value}${suffix}</div>
      <div class="metric-label">${label}</div>
    </div>`;
}

function renderSentimentGauge(score, label) {
    // Score 0-100, maps to -90deg to +90deg
    const angle = ((score / 100) * 180) - 90;
    return `
    <div class="gauge-container">
      <div class="gauge">
        <div class="gauge-bg"></div>
        <div class="gauge-mask"></div>
        <div class="gauge-needle" style="transform: translateX(-50%) rotate(${angle}deg)"></div>
      </div>
      <div class="gauge-label">${label}</div>
    </div>`;
}

function renderHealthScore(score) {
    const circumference = 2 * Math.PI * 33;
    const offset = circumference - (score / 100) * circumference;
    let color = '#10b981';
    if (score < 60) color = '#ef4444';
    else if (score < 75) color = '#f59e0b';

    return `
    <div class="health-ring">
      <svg viewBox="0 0 80 80">
        <circle class="ring-bg" cx="40" cy="40" r="33"/>
        <circle class="ring-fill" cx="40" cy="40" r="33"
          stroke="${color}"
          stroke-dasharray="${circumference}"
          stroke-dashoffset="${offset}"/>
      </svg>
      <span class="ring-value" style="color: ${color}">${score}</span>
    </div>`;
}

function renderOutlookCard(term, outlook, icon) {
    const colorMap = {
        'Very Positive': 'var(--green)',
        'Positive': 'var(--green)',
        'Neutral': 'var(--amber)',
        'Cautious': 'var(--amber)',
        'Negative': 'var(--red)',
        'Very Negative': 'var(--red)'
    };
    const bgMap = {
        'Very Positive': 'var(--green-bg)',
        'Positive': 'var(--green-bg)',
        'Neutral': 'var(--amber-bg)',
        'Cautious': 'var(--amber-bg)',
        'Negative': 'var(--red-bg)',
        'Very Negative': 'var(--red-bg)'
    };
    const color = colorMap[outlook.label] || 'var(--text-secondary)';
    const bg = bgMap[outlook.label] || 'var(--bg-tertiary)';

    return `
    <div class="card outlook-card">
      <div class="outlook-icon" style="background: ${bg}; color: ${color}">${icon}</div>
      <div class="outlook-content">
        <div class="outlook-term">${term}</div>
        <div class="outlook-value" style="color: ${color}">${outlook.label}</div>
        <div class="outlook-desc">${outlook.description}</div>
      </div>
    </div>`;
}

function renderRecommendation(rec) {
    const classMap = { 'Strong': 'strong', 'Moderate': 'moderate', 'Caution': 'caution', 'Avoid': 'avoid' };
    return `
    <div class="card recommendation">
      <div class="rec-badge ${classMap[rec.label] || 'moderate'}">${rec.label}</div>
      <div class="rec-text">
        <div class="rec-label">Insight: ${rec.label}</div>
        <div class="rec-explain">${rec.explanation}</div>
      </div>
    </div>`;
}

function renderNewsCard(news) {
    return `
    <div class="news-card">
      <div class="news-sentiment-dot ${news.sentiment}"></div>
      <div class="news-content">
        <div class="news-title">${news.title}</div>
        <div class="news-meta">
          <span>${news.source}</span>
          <span>•</span>
          <span>${formatDate(news.date)}</span>
          ${news.stock ? `<span>•</span><span class="badge badge-primary" style="cursor:pointer" onclick="navigateTo('/stock/${news.stock}')">${news.stock}</span>` : ''}
          <span class="news-impact ${news.impact}">${news.impact.toUpperCase()}</span>
        </div>
      </div>
    </div>`;
}

function renderBarChart(values, labels, color = 'var(--primary)') {
    const max = Math.max(...values);
    return `
    <div class="bar-chart" style="margin-bottom: 28px;">
      ${values.map((v, i) => {
        const height = max > 0 ? (v / max) * 100 : 0;
        return `
          <div class="bar" style="height: ${height}%; background: ${color};">
            <span class="bar-value">${formatCompactNumber(v)}</span>
            <span class="bar-label">${labels[i]}</span>
          </div>`;
    }).join('')}
    </div>`;
}

function renderSparkline(values, color = 'var(--primary)') {
    const max = Math.max(...values);
    return `
    <div class="sparkline">
      ${values.map(v => {
        const height = max > 0 ? (v / max) * 100 : 5;
        return `<div class="sparkline-bar" style="height: ${height}%; background: ${color}; opacity: 0.7;"></div>`;
    }).join('')}
    </div>`;
}

function renderIndexBar() {
    return `
    <div class="index-bar">
      ${MARKET_INDICES.map(idx => `
        <div class="index-item">
          <span class="index-name">${idx.name}</span>
          <span class="index-value">${idx.value.toLocaleString('en-IN')}</span>
          <span class="index-change ${idx.change >= 0 ? 'text-green' : 'text-red'}">
            ${idx.change >= 0 ? '▲' : '▼'} ${formatChange(idx.change)}
          </span>
        </div>`).join('')}
    </div>`;
}

function renderSWOT(stock) {
    return `
    <div class="swot-grid">
      <div class="card swot-card">
        <div class="swot-title" style="color: var(--green)">💪 Strengths</div>
        <ul class="swot-list swot-strengths">
          ${stock.strengths.map(s => `<li>${s}</li>`).join('')}
        </ul>
      </div>
      <div class="card swot-card">
        <div class="swot-title" style="color: var(--red)">⚠️ Weaknesses</div>
        <ul class="swot-list swot-weaknesses">
          ${stock.weaknesses.map(s => `<li>${s}</li>`).join('')}
        </ul>
      </div>
      <div class="card swot-card">
        <div class="swot-title" style="color: var(--primary)">🚀 Opportunities</div>
        <ul class="swot-list swot-opportunities">
          ${stock.opportunities.map(s => `<li>${s}</li>`).join('')}
        </ul>
      </div>
      <div class="card swot-card">
        <div class="swot-title" style="color: var(--amber)">⛔ Threats</div>
        <ul class="swot-list swot-threats">
          ${stock.threats.map(s => `<li>${s}</li>`).join('')}
        </ul>
      </div>
    </div>`;
}

function renderLearningSnippet(snippet) {
    return `
    <div class="card" style="border-left: 3px solid var(--accent)">
      <div class="card-title" style="font-size: 14px; color: var(--accent); margin-bottom: 6px">💡 ${snippet.title}</div>
      <div style="font-size: 13px; color: var(--text-secondary); line-height: 1.6">${snippet.content}</div>
    </div>`;
}

// Utility
function formatDate(dateStr) {
    const d = new Date(dateStr);
    const now = new Date();
    const diff = Math.floor((now - d) / (1000 * 60 * 60 * 24));
    if (diff === 0) return 'Today';
    if (diff === 1) return 'Yesterday';
    if (diff < 7) return `${diff} days ago`;
    return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
}

// Watchlist helpers (localStorage)
function getWatchlist() {
    try {
        return JSON.parse(localStorage.getItem('stockx_watchlist')) || [];
    } catch { return []; }
}

function toggleWatchlist(ticker) {
    const wl = getWatchlist();
    const idx = wl.indexOf(ticker);
    if (idx > -1) {
        wl.splice(idx, 1);
    } else {
        wl.push(ticker);
    }
    localStorage.setItem('stockx_watchlist', JSON.stringify(wl));
}

function isInWatchlist(ticker) {
    return getWatchlist().includes(ticker);
}
