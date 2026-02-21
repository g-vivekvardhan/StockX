// ============================================
// StockX — Stock Detail Page
// ============================================

function renderStockDetail(ticker) {
  const stock = getStockByTicker(ticker);
  if (!stock) {
    return `
      <div class="page-body">
        <div class="card empty-state">
          <div class="empty-state-icon">🔍</div>
          <div class="empty-state-title">Stock not found</div>
          <div class="empty-state-text">The stock "${ticker}" could not be found. Please try another search.</div>
        </div>
      </div>`;
  }

  const changeClass = stock.change >= 0 ? 'positive' : 'negative';
  const changeIcon = stock.change >= 0 ? '▲' : '▼';
  const isWatched = isInWatchlist(stock.ticker);
  const f = stock.fundamentals;

  return `
    <div class="page-body">
      <!-- Header -->
      <div class="detail-header animate-slide-up">
        <div class="detail-icon" style="background: ${stock.color}">${stock.ticker.slice(0, 2)}</div>
        <div class="detail-info">
          <h1 class="detail-name">${stock.name}</h1>
          <div class="detail-meta">
            <span class="badge badge-primary">${stock.ticker}</span>
            <span class="badge badge-neutral">${stock.sector}</span>
            <span class="badge badge-neutral">${stock.marketCap}</span>
          </div>
          <div class="flex items-center gap-md mt-md">
            <span class="detail-price">${formatCurrency(stock.price)}</span>
            <span class="detail-change stock-change ${changeClass}">${changeIcon} ${formatChange(stock.change)}</span>
          </div>
        </div>
        <div class="detail-actions">
          <button class="watchlist-btn ${isWatched ? 'remove' : 'add'}" 
            onclick="toggleWatchlist('${stock.ticker}'); renderCurrentPage();">
            ${isWatched ? '★ Watchlisted' : '☆ Add to Watchlist'}
          </button>
        </div>
      </div>

      <!-- Company Summary -->
      <div class="card animate-slide-up stagger-1 mb-lg">
        <div class="card-title" style="margin-bottom: 8px">About ${stock.name}</div>
        <p style="font-size: 14px; color: var(--text-secondary); line-height: 1.7">${stock.summary}</p>
      </div>

      <!-- Interactive Price Chart -->
      <div class="animate-slide-up stagger-2 mb-lg">
        <h3 class="section-title mb-md">📈 Price Chart</h3>
        ${renderPriceChart(stock.ticker, '1Y', 'price-chart-' + stock.ticker)}
      </div>

      <!-- Buy/Hold/Sell Signal -->
      <div class="animate-slide-up stagger-2 mb-lg">
        <h3 class="section-title mb-md">🤖 AI Signal — Buy, Hold, or Sell?</h3>
        ${renderSignalCard(stock)}
      </div>

      <!-- Key Ratios -->
      <div class="animate-slide-up stagger-2 mb-lg">
        <h3 class="section-title mb-md">📊 Key Ratios</h3>
        <div class="grid-3">
          ${renderMetricBadge('P/E Ratio', stock.pe, 'x')}
          ${renderMetricBadge('P/B Ratio', stock.pb, 'x')}
          ${renderMetricBadge('ROE', stock.roe, '%')}
          ${renderMetricBadge('Debt/Equity', stock.debtToEquity, '')}
          ${renderMetricBadge('EPS', '₹' + stock.eps, '')}
          <div class="card metric-card">
            <div style="display: flex; justify-content: center">${renderHealthScore(f.healthScore)}</div>
            <div class="metric-label mt-md">Financial Health</div>
          </div>
        </div>
      </div>

      <!-- Fundamentals -->
      <div class="animate-slide-up stagger-3 mb-lg">
        <h3 class="section-title mb-md">📈 Fundamentals</h3>
        <div class="grid-2">
          <div class="card">
            <div class="card-title mb-md">Revenue Trend (₹ Cr)</div>
            ${renderBarChart(f.revenue, f.revenueYears, 'var(--primary)')}
          </div>
          <div class="card">
            <div class="card-title mb-md">Profit Trend (₹ Cr)</div>
            ${renderBarChart(f.profit, f.revenueYears, 'var(--green)')}
          </div>
        </div>
        <div class="grid-3 mt-md">
          <div class="card">
            <div class="card-title mb-md">Balance Sheet</div>
            <div class="flex flex-col gap-sm">
              <div class="flex justify-between" style="font-size:13px"><span style="color:var(--text-tertiary)">Total Assets</span><span style="font-weight:600">${f.balanceSheet.totalAssets}</span></div>
              <div class="flex justify-between" style="font-size:13px"><span style="color:var(--text-tertiary)">Total Debt</span><span style="font-weight:600">${f.balanceSheet.totalDebt}</span></div>
              <div class="flex justify-between" style="font-size:13px"><span style="color:var(--text-tertiary)">Cash Reserves</span><span style="font-weight:600">${f.balanceSheet.cashReserves}</span></div>
            </div>
          </div>
          <div class="card">
            <div class="card-title mb-md">Growth Metrics</div>
            <div class="flex flex-col gap-sm">
              <div class="flex justify-between" style="font-size:13px"><span style="color:var(--text-tertiary)">Revenue Growth</span><span style="font-weight:600; color: ${parseFloat(f.growth.revenueGrowth) >= 0 ? 'var(--green)' : 'var(--red)'}">${f.growth.revenueGrowth}</span></div>
              <div class="flex justify-between" style="font-size:13px"><span style="color:var(--text-tertiary)">Profit Growth</span><span style="font-weight:600; color: ${parseFloat(f.growth.profitGrowth) >= 0 ? 'var(--green)' : 'var(--red)'}">${f.growth.profitGrowth}</span></div>
              <div class="flex justify-between" style="font-size:13px"><span style="color:var(--text-tertiary)">Asset Growth</span><span style="font-weight:600; color: ${parseFloat(f.growth.assetGrowth) >= 0 ? 'var(--green)' : 'var(--red)'}">${f.growth.assetGrowth}</span></div>
            </div>
          </div>
          <div class="card">
            <div class="card-title mb-md">Dividend History (₹/share)</div>
            ${renderBarChart(f.dividends, f.revenueYears, 'var(--accent)')}
          </div>
        </div>
      </div>

      <!-- Strengths & Weaknesses (SWOT) -->
      <div class="animate-slide-up stagger-4 mb-lg">
        <h3 class="section-title mb-md">💡 Strengths & Weaknesses</h3>
        ${renderSWOT(stock)}
      </div>

      <!-- Sentiment -->
      <div class="animate-slide-up stagger-5 mb-lg">
        <h3 class="section-title mb-md">🎯 Sentiment & Public Opinion</h3>
        <div class="card">
          <div class="flex items-center gap-lg" style="flex-wrap: wrap">
            ${renderSentimentGauge(stock.sentiment.socialScore, stock.sentiment.overall)}
            <div style="flex: 1; min-width: 200px">
              <div class="flex items-center gap-sm mb-md">
                <span class="badge ${stock.sentiment.overall === 'Bullish' ? 'badge-green' : stock.sentiment.overall === 'Bearish' ? 'badge-red' : 'badge-amber'}" style="font-size: 14px; padding: 6px 16px">
                  ${stock.sentiment.overall === 'Bullish' ? '🐂' : stock.sentiment.overall === 'Bearish' ? '🐻' : '⚖️'} ${stock.sentiment.overall}
                </span>
                <span style="font-size: 13px; color: var(--text-tertiary)">Social Score: ${stock.sentiment.socialScore}/100</span>
              </div>
              <p style="font-size: 14px; color: var(--text-secondary); line-height: 1.6">${stock.sentiment.summary}</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Investment Outlook -->
      <div class="animate-slide-up stagger-5 mb-lg">
        <h3 class="section-title mb-md">🔮 Investment Outlook</h3>
        <div class="grid-3">
          ${renderOutlookCard('Short Term', stock.outlook.shortTerm, '⚡')}
          ${renderOutlookCard('Mid Term', stock.outlook.midTerm, '📅')}
          ${renderOutlookCard('Long Term', stock.outlook.longTerm, '🏔️')}
        </div>
        <div class="card mt-md flex items-center gap-md" style="padding: var(--space-md) var(--space-lg)">
          <span style="font-size: 14px; color: var(--text-tertiary); font-weight: 600">Risk Level:</span>
          <span class="badge ${stock.outlook.riskLevel === 'Low' ? 'badge-green' : stock.outlook.riskLevel === 'High' ? 'badge-red' : 'badge-amber'}" style="font-size: 13px; padding: 5px 14px">
            ${stock.outlook.riskLevel === 'Low' ? '🟢' : stock.outlook.riskLevel === 'High' ? '🔴' : '🟡'} ${stock.outlook.riskLevel} Risk
          </span>
        </div>
      </div>

      <!-- Recommendation -->
      <div class="animate-slide-up stagger-6 mb-lg">
        <h3 class="section-title mb-md">🏷️ Recommendation</h3>
        ${renderRecommendation(stock.recommendation)}
      </div>

      <!-- Company News -->
      <div class="animate-slide-up stagger-6 mb-lg">
        <h3 class="section-title mb-md">📰 Latest News</h3>
        <div class="card" style="padding: 0; overflow: hidden;">
          ${stock.news.map(n => renderNewsCard(n)).join('')}
        </div>
      </div>

      <!-- Disclaimer -->
      <div class="disclaimer">
        ⚠️ This app provides insights for educational purposes only and is not financial advice. Always consult a qualified financial advisor before making investment decisions.
      </div>
    </div>`;
}
