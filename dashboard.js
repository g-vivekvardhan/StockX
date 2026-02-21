// ============================================
// StockX — Dashboard Screen
// ============================================

function renderDashboard() {
    const gainers = getTopGainers();
    const losers = getTopLosers();
    const watchlist = getWatchlist();
    const watchlistStocks = watchlist.map(t => getStockByTicker(t)).filter(Boolean);
    const recentNews = getAllNews().slice(0, 6);
    const randomSnippet = LEARNING_SNIPPETS[Math.floor(Math.random() * LEARNING_SNIPPETS.length)];

    return `
    <div class="page-body">
      <!-- Market Indices -->
      <div class="animate-slide-up stagger-1">
        ${renderIndexBar()}
      </div>

      <!-- Quick Stats Row -->
      <div class="grid-4 mt-lg animate-slide-up stagger-2">
        ${renderMetricBadge('Nifty 50', '22,847', '')}
        ${renderMetricBadge('Stocks Up', '35', '')}
        ${renderMetricBadge('Stocks Down', '15', '')}
        ${renderMetricBadge('Market Mood', 'Bullish', '')}
      </div>

      <!-- Trending Stocks & Watchlist -->
      <div class="grid-2 mt-lg">
        <!-- Top Gainers -->
        <div class="animate-slide-up stagger-3">
          <div class="section-header">
            <h3 class="section-title">🔥 Top Gainers</h3>
            <span class="section-action" onclick="navigateTo('/market')">View All</span>
          </div>
          <div class="card" style="padding: 0; overflow: hidden;">
            ${gainers.map((s, i) => renderStockCard(s, { stagger: `stagger-${i + 1}` })).join('')}
          </div>
        </div>

        <!-- Top Losers -->
        <div class="animate-slide-up stagger-4">
          <div class="section-header">
            <h3 class="section-title">📉 Top Losers</h3>
            <span class="section-action" onclick="navigateTo('/market')">View All</span>
          </div>
          <div class="card" style="padding: 0; overflow: hidden;">
            ${losers.map((s, i) => renderStockCard(s, { stagger: `stagger-${i + 1}` })).join('')}
          </div>
        </div>
      </div>

      <!-- Watchlist Preview -->
      <div class="mt-lg animate-slide-up stagger-5">
        <div class="section-header">
          <h3 class="section-title">⭐ Your Watchlist</h3>
          <span class="section-action" onclick="navigateTo('/watchlist')">Manage</span>
        </div>
        ${watchlistStocks.length > 0 ? `
          <div class="card" style="padding: 0; overflow: hidden;">
            ${watchlistStocks.map(s => renderStockCard(s)).join('')}
          </div>
        ` : `
          <div class="card empty-state">
            <div class="empty-state-icon">⭐</div>
            <div class="empty-state-title">No stocks in watchlist</div>
            <div class="empty-state-text">Browse stocks and add them to your watchlist to track their performance here.</div>
          </div>`}
      </div>

      <!-- News & Learning -->
      <div class="grid-2 mt-lg">
        <div class="animate-slide-up stagger-5">
          <div class="section-header">
            <h3 class="section-title">📰 Latest News</h3>
            <span class="section-action" onclick="navigateTo('/news')">All News</span>
          </div>
          <div class="card" style="padding: 0; overflow: hidden;">
            ${recentNews.map(n => renderNewsCard(n)).join('')}
          </div>
        </div>

        <div class="animate-slide-up stagger-6">
          <div class="section-header">
            <h3 class="section-title">🧠 Learn & Grow</h3>
          </div>
          <div class="flex flex-col gap-md">
            ${LEARNING_SNIPPETS.slice(0, 3).map(s => renderLearningSnippet(s)).join('')}
          </div>
        </div>
      </div>

      <!-- Disclaimer -->
      <div class="disclaimer">
        ⚠️ This app provides insights for educational purposes only and is not financial advice. Always consult a qualified financial advisor before making investment decisions.
      </div>
    </div>`;
}
