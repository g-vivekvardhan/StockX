// ============================================
// StockX — News Hub Screen
// ============================================

function renderNewsHub() {
    const allNews = getAllNews();

    return `
    <div class="page-body">
      <!-- Filter Bar -->
      <div class="filter-bar animate-slide-up stagger-1">
        <button class="chip active" onclick="filterNews('all', this)">All News</button>
        <button class="chip" onclick="filterNews('positive', this)">🟢 Positive</button>
        <button class="chip" onclick="filterNews('negative', this)">🔴 Negative</button>
        <button class="chip" onclick="filterNews('neutral', this)">⚪ Neutral</button>
        <button class="chip" onclick="filterNews('high', this)">🔥 High Impact</button>
      </div>

      <!-- News Count -->
      <div class="flex justify-between items-center mb-md animate-slide-up stagger-2">
        <span style="font-size: 14px; color: var(--text-tertiary)" id="news-count">${allNews.length} articles</span>
        <div class="flex gap-sm items-center">
          <span style="font-size: 12px; color: var(--text-tertiary)">Sentiment:</span>
          <span class="badge badge-green">${allNews.filter(n => n.sentiment === 'positive').length} Positive</span>
          <span class="badge badge-red">${allNews.filter(n => n.sentiment === 'negative').length} Negative</span>
          <span class="badge badge-neutral">${allNews.filter(n => n.sentiment === 'neutral').length} Neutral</span>
        </div>
      </div>

      <!-- Market News Section -->
      <div class="animate-slide-up stagger-3 mb-lg">
        <div class="section-header">
          <h3 class="section-title">🌍 Market & Economy</h3>
        </div>
        <div class="card" style="padding: 0; overflow: hidden;" id="market-news">
          ${allNews.filter(n => !n.stock).map(n => renderNewsCard(n)).join('')}
        </div>
      </div>

      <!-- Company News Section -->
      <div class="animate-slide-up stagger-4 mb-lg">
        <div class="section-header">
          <h3 class="section-title">🏢 Company News</h3>
        </div>
        <div class="card" style="padding: 0; overflow: hidden;" id="company-news">
          ${allNews.filter(n => n.stock).map(n => renderNewsCard(n)).join('')}
        </div>
      </div>

      <div class="disclaimer">
        ⚠️ This app provides insights for educational purposes only and is not financial advice.
      </div>
    </div>`;
}

function filterNews(filter, btn) {
    // Update chip active states
    document.querySelectorAll('.filter-bar .chip').forEach(c => c.classList.remove('active'));
    if (btn) btn.classList.add('active');

    const allNews = getAllNews();
    let filtered;

    if (filter === 'all') {
        filtered = allNews;
    } else if (filter === 'high') {
        filtered = allNews.filter(n => n.impact === 'high');
    } else {
        filtered = allNews.filter(n => n.sentiment === filter);
    }

    const marketFiltered = filtered.filter(n => !n.stock);
    const companyFiltered = filtered.filter(n => n.stock);

    const marketContainer = document.getElementById('market-news');
    const companyContainer = document.getElementById('company-news');
    const countEl = document.getElementById('news-count');

    if (marketContainer) {
        marketContainer.innerHTML = marketFiltered.length > 0
            ? marketFiltered.map(n => renderNewsCard(n)).join('')
            : '<div class="empty-state" style="padding: var(--space-lg)"><div style="font-size: 14px; color: var(--text-tertiary)">No market news matching this filter.</div></div>';
    }

    if (companyContainer) {
        companyContainer.innerHTML = companyFiltered.length > 0
            ? companyFiltered.map(n => renderNewsCard(n)).join('')
            : '<div class="empty-state" style="padding: var(--space-lg)"><div style="font-size: 14px; color: var(--text-tertiary)">No company news matching this filter.</div></div>';
    }

    if (countEl) {
        countEl.textContent = `${filtered.length} articles`;
    }
}
