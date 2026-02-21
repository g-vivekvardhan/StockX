// ============================================
// StockX — Watchlist Screen
// ============================================

function renderWatchlist() {
    const tickers = getWatchlist();
    const stocks = tickers.map(t => getStockByTicker(t)).filter(Boolean);
    const allStocks = getStockList();

    return `
    <div class="page-body">
      ${stocks.length > 0 ? `
        <!-- Watchlist Performance Summary -->
        <div class="grid-4 animate-slide-up stagger-1 mb-lg">
          ${renderMetricBadge('Tracked', stocks.length, ' stocks')}
          ${renderMetricBadge('Up Today', stocks.filter(s => s.change >= 0).length, '')}
          ${renderMetricBadge('Down Today', stocks.filter(s => s.change < 0).length, '')}
          ${renderMetricBadge('Avg Change', (stocks.reduce((a, s) => a + s.change, 0) / stocks.length).toFixed(2), '%')}
        </div>

        <!-- Watchlist Stocks -->
        <div class="animate-slide-up stagger-2 mb-lg">
          <div class="section-header">
            <h3 class="section-title">Your Watchlist</h3>
            <span style="font-size: 13px; color: var(--text-tertiary)">${stocks.length} stocks</span>
          </div>
          <div class="card" style="padding: 0; overflow: hidden;">
            ${stocks.map(s => `
              <div class="stock-card card-clickable" style="border-bottom: 1px solid var(--border-light)" onclick="navigateTo('/stock/${s.ticker}')">
                <div class="stock-icon" style="background: ${s.color}">${s.ticker.slice(0, 2)}</div>
                <div class="stock-info">
                  <div class="stock-name">${s.name}</div>
                  <div class="stock-sector">${s.sector}</div>
                </div>
                <div style="margin-right: 12px">
                  ${renderSparkline(s.fundamentals.revenue, s.change >= 0 ? 'var(--green)' : 'var(--red)')}
                </div>
                <div class="stock-price-col">
                  <div class="stock-price">${formatCurrency(s.price)}</div>
                  <div class="stock-change ${s.change >= 0 ? 'positive' : 'negative'}">${s.change >= 0 ? '▲' : '▼'} ${formatChange(s.change)}</div>
                </div>
                <button class="watchlist-btn remove" onclick="event.stopPropagation(); toggleWatchlist('${s.ticker}'); renderCurrentPage();" title="Remove from watchlist">✕</button>
                ${s.news.some(n => n.impact === 'high') ? '<div class="alert-dot" title="Breaking news"></div>' : ''}
              </div>`).join('')}
          </div>
        </div>

        <!-- Watchlist News Alerts -->
        <div class="animate-slide-up stagger-3 mb-lg">
          <div class="section-header">
            <h3 class="section-title">🔔 News Alerts</h3>
          </div>
          <div class="card" style="padding: 0; overflow: hidden;">
            ${stocks.flatMap(s => s.news.filter(n => n.impact === 'high').map(n => ({ ...n, stock: s.ticker })))
                .sort((a, b) => new Date(b.date) - new Date(a.date))
                .slice(0, 8)
                .map(n => renderNewsCard(n)).join('') || `
                <div class="empty-state" style="padding: var(--space-lg)">
                  <div style="font-size: 14px; color: var(--text-tertiary)">No high-impact news alerts for your watchlist stocks.</div>
                </div>`}
          </div>
        </div>
      ` : `
        <div class="card empty-state animate-scale-in">
          <div class="empty-state-icon">⭐</div>
          <div class="empty-state-title">Your watchlist is empty</div>
          <div class="empty-state-text">Start adding stocks to track their performance, get news alerts, and monitor your favorite companies.</div>
        </div>`}

      <!-- Browse Stocks to Add -->
      <div class="animate-slide-up stagger-4 mb-lg">
        <div class="section-header">
          <h3 class="section-title">Browse Stocks</h3>
        </div>
        <div class="grid-auto">
          ${allStocks.map(s => {
                    const isWatched = tickers.includes(s.ticker);
                    return `
              <div class="card card-clickable" style="padding: var(--space-md)">
                <div class="flex items-center gap-md mb-md" onclick="navigateTo('/stock/${s.ticker}')">
                  <div class="stock-icon" style="background: ${s.color}; width: 36px; height: 36px; font-size: 12px; border-radius: 8px">${s.ticker.slice(0, 2)}</div>
                  <div>
                    <div style="font-weight: 600; font-size: 14px">${s.ticker}</div>
                    <div style="font-size: 12px; color: var(--text-tertiary)">${s.sector}</div>
                  </div>
                </div>
                <div class="flex justify-between items-center">
                  <div>
                    <span style="font-weight: 700; font-size: 15px">${formatCurrency(s.price)}</span>
                    <span class="stock-change ${s.change >= 0 ? 'positive' : 'negative'}" style="margin-left: 8px">${s.change >= 0 ? '▲' : '▼'} ${formatChange(s.change)}</span>
                  </div>
                  <button class="watchlist-btn ${isWatched ? 'remove' : 'add'}" onclick="event.stopPropagation(); toggleWatchlist('${s.ticker}'); renderCurrentPage();">
                    ${isWatched ? '★ Remove' : '☆ Add'}
                  </button>
                </div>
              </div>`;
                }).join('')}
        </div>
      </div>

      <div class="disclaimer">
        ⚠️ This app provides insights for educational purposes only and is not financial advice.
      </div>
    </div>`;
}
