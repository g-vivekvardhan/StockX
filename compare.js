// ============================================
// StockX — Stock Comparison Tool
// ============================================

function renderCompare() {
    const allStocks = getStockList();
    const savedComps = getCompareList();

    // Default selections
    const stock1Ticker = savedComps[0] || 'RELIANCE';
    const stock2Ticker = savedComps[1] || 'TCS';

    return `
    <div class="page-body">
      <!-- Stock Selector -->
      <div class="card animate-slide-up stagger-1 mb-lg">
        <div class="card-title mb-md">Select Stocks to Compare</div>
        <div class="compare-selectors">
          <div class="compare-select-group">
            <label class="form-label">Stock 1</label>
            <select class="form-select" id="compare-stock-1" onchange="refreshComparison()">
              ${allStocks.map(s => `<option value="${s.ticker}" ${s.ticker === stock1Ticker ? 'selected' : ''}>${s.name} (${s.ticker})</option>`).join('')}
            </select>
          </div>
          <div class="compare-vs">VS</div>
          <div class="compare-select-group">
            <label class="form-label">Stock 2</label>
            <select class="form-select" id="compare-stock-2" onchange="refreshComparison()">
              ${allStocks.map(s => `<option value="${s.ticker}" ${s.ticker === stock2Ticker ? 'selected' : ''}>${s.name} (${s.ticker})</option>`).join('')}
            </select>
          </div>
        </div>
      </div>

      <!-- Comparison Content -->
      <div id="comparison-content">
        ${renderComparisonContent(stock1Ticker, stock2Ticker)}
      </div>
    </div>`;
}

function renderComparisonContent(t1, t2) {
    const s1 = getStockByTicker(t1);
    const s2 = getStockByTicker(t2);
    if (!s1 || !s2) return '<div class="card empty-state"><div class="empty-state-title">Select two stocks to compare</div></div>';

    const sig1 = calculateSignal(s1);
    const sig2 = calculateSignal(s2);

    // Metrics comparison
    const metrics = [
        { name: 'Current Price', v1: formatCurrency(s1.price), v2: formatCurrency(s2.price), better: s1.change > s2.change ? 1 : 2 },
        { name: 'Daily Change', v1: formatChange(s1.change), v2: formatChange(s2.change), better: s1.change > s2.change ? 1 : 2 },
        { name: 'P/E Ratio', v1: s1.pe + 'x', v2: s2.pe + 'x', better: s1.pe < s2.pe ? 1 : 2 },
        { name: 'P/B Ratio', v1: s1.pb + 'x', v2: s2.pb + 'x', better: s1.pb < s2.pb ? 1 : 2 },
        { name: 'ROE', v1: s1.roe + '%', v2: s2.roe + '%', better: s1.roe > s2.roe ? 1 : 2 },
        { name: 'Debt/Equity', v1: s1.debtToEquity, v2: s2.debtToEquity, better: s1.debtToEquity < s2.debtToEquity ? 1 : 2 },
        { name: 'EPS', v1: '₹' + s1.eps, v2: '₹' + s2.eps, better: s1.eps > s2.eps ? 1 : 2 },
        { name: 'Health Score', v1: s1.fundamentals.healthScore + '/100', v2: s2.fundamentals.healthScore + '/100', better: s1.fundamentals.healthScore > s2.fundamentals.healthScore ? 1 : 2 },
        { name: 'Sentiment', v1: s1.sentiment.overall, v2: s2.sentiment.overall, better: s1.sentiment.socialScore > s2.sentiment.socialScore ? 1 : 2 },
        { name: 'Signal Score', v1: sig1.score + '/100', v2: sig2.score + '/100', better: sig1.score > sig2.score ? 1 : 2 },
    ];

    // Count advantages
    const s1Wins = metrics.filter(m => m.better === 1).length;
    const s2Wins = metrics.filter(m => m.better === 2).length;

    return `
    <!-- Head-to-Head Summary -->
    <div class="grid-2 animate-slide-up stagger-2 mb-lg">
      <div class="card compare-hero" style="border-top: 3px solid ${s1.color}">
        <div class="flex items-center gap-md mb-md">
          <div class="stock-icon" style="background: ${s1.color}">${s1.ticker.slice(0, 2)}</div>
          <div>
            <div style="font-weight:700;font-size:16px">${s1.name}</div>
            <div style="font-size:12px;color:var(--text-tertiary)">${s1.sector}</div>
          </div>
        </div>
        <div class="flex items-center gap-md">
          <span style="font-family:var(--font-heading);font-size:28px;font-weight:800">${formatCurrency(s1.price)}</span>
          <span class="stock-change ${s1.change >= 0 ? 'positive' : 'negative'}">${s1.change >= 0 ? '▲' : '▼'} ${formatChange(s1.change)}</span>
        </div>
        <div class="flex items-center gap-sm mt-md">
          <div class="signal-badge" style="background:${sig1.signalBg};color:${sig1.signalColor};padding:6px 14px;font-size:14px">
            ${sig1.signal === 'BUY' ? '🟢' : sig1.signal === 'HOLD' ? '🟡' : '🔴'} ${sig1.signal}
          </div>
          <span style="font-size:13px;color:var(--text-tertiary)">Score: ${sig1.score}/100</span>
        </div>
        <div style="font-size:14px;font-weight:700;margin-top:12px;color:var(--primary)">${s1Wins} metrics advantage</div>
      </div>

      <div class="card compare-hero" style="border-top: 3px solid ${s2.color}">
        <div class="flex items-center gap-md mb-md">
          <div class="stock-icon" style="background: ${s2.color}">${s2.ticker.slice(0, 2)}</div>
          <div>
            <div style="font-weight:700;font-size:16px">${s2.name}</div>
            <div style="font-size:12px;color:var(--text-tertiary)">${s2.sector}</div>
          </div>
        </div>
        <div class="flex items-center gap-md">
          <span style="font-family:var(--font-heading);font-size:28px;font-weight:800">${formatCurrency(s2.price)}</span>
          <span class="stock-change ${s2.change >= 0 ? 'positive' : 'negative'}">${s2.change >= 0 ? '▲' : '▼'} ${formatChange(s2.change)}</span>
        </div>
        <div class="flex items-center gap-sm mt-md">
          <div class="signal-badge" style="background:${sig2.signalBg};color:${sig2.signalColor};padding:6px 14px;font-size:14px">
            ${sig2.signal === 'BUY' ? '🟢' : sig2.signal === 'HOLD' ? '🟡' : '🔴'} ${sig2.signal}
          </div>
          <span style="font-size:13px;color:var(--text-tertiary)">Score: ${sig2.score}/100</span>
        </div>
        <div style="font-size:14px;font-weight:700;margin-top:12px;color:var(--primary)">${s2Wins} metrics advantage</div>
      </div>
    </div>

    <!-- Performance Chart -->
    <div class="animate-slide-up stagger-3 mb-lg">
      <h3 class="section-title mb-md">📈 Price Performance Comparison</h3>
      <div id="comparison-chart-area">
        ${renderComparisonChart(t1, t2, '1Y')}
      </div>
    </div>

    <!-- Metrics Table -->
    <div class="animate-slide-up stagger-4 mb-lg">
      <h3 class="section-title mb-md">📊 Head-to-Head Metrics</h3>
      <div class="card" style="padding: 0; overflow: hidden">
        <table class="data-table compare-table">
          <thead>
            <tr>
              <th>Metric</th>
              <th style="text-align:center;color:${s1.color}">${s1.ticker}</th>
              <th style="text-align:center;color:${s2.color}">${s2.ticker}</th>
              <th style="text-align:center">Better</th>
            </tr>
          </thead>
          <tbody>
            ${metrics.map(m => `
              <tr>
                <td style="font-weight:600">${m.name}</td>
                <td style="text-align:center;${m.better === 1 ? 'font-weight:700;color:var(--green)' : ''}">${m.v1}</td>
                <td style="text-align:center;${m.better === 2 ? 'font-weight:700;color:var(--green)' : ''}">${m.v2}</td>
                <td style="text-align:center">
                  <span class="badge badge-primary">${m.better === 1 ? s1.ticker : s2.ticker}</span>
                </td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </div>

    <!-- Fundamentals Comparison -->
    <div class="animate-slide-up stagger-5 mb-lg">
      <h3 class="section-title mb-md">💰 Revenue & Profit Comparison</h3>
      <div class="grid-2">
        <div class="card">
          <div class="card-title mb-md" style="color:${s1.color}">${s1.ticker} Revenue (₹ Cr)</div>
          ${renderBarChart(s1.fundamentals.revenue, s1.fundamentals.revenueYears, s1.color)}
        </div>
        <div class="card">
          <div class="card-title mb-md" style="color:${s2.color}">${s2.ticker} Revenue (₹ Cr)</div>
          ${renderBarChart(s2.fundamentals.revenue, s2.fundamentals.revenueYears, s2.color)}
        </div>
      </div>
    </div>

    <!-- Outlook Comparison -->
    <div class="animate-slide-up stagger-6 mb-lg">
      <h3 class="section-title mb-md">🔮 Outlook Comparison</h3>
      <div class="card" style="padding: 0; overflow: hidden">
        <table class="data-table compare-table">
          <thead>
            <tr><th>Timeframe</th><th style="text-align:center;color:${s1.color}">${s1.ticker}</th><th style="text-align:center;color:${s2.color}">${s2.ticker}</th></tr>
          </thead>
          <tbody>
            <tr>
              <td style="font-weight:600">Short Term</td>
              <td style="text-align:center"><span class="badge ${s1.outlook.shortTerm.label.includes('Positive') ? 'badge-green' : s1.outlook.shortTerm.label.includes('Cautious') || s1.outlook.shortTerm.label.includes('Neutral') ? 'badge-amber' : 'badge-red'}">${s1.outlook.shortTerm.label}</span></td>
              <td style="text-align:center"><span class="badge ${s2.outlook.shortTerm.label.includes('Positive') ? 'badge-green' : s2.outlook.shortTerm.label.includes('Cautious') || s2.outlook.shortTerm.label.includes('Neutral') ? 'badge-amber' : 'badge-red'}">${s2.outlook.shortTerm.label}</span></td>
            </tr>
            <tr>
              <td style="font-weight:600">Mid Term</td>
              <td style="text-align:center"><span class="badge ${s1.outlook.midTerm.label.includes('Positive') ? 'badge-green' : 'badge-amber'}">${s1.outlook.midTerm.label}</span></td>
              <td style="text-align:center"><span class="badge ${s2.outlook.midTerm.label.includes('Positive') ? 'badge-green' : 'badge-amber'}">${s2.outlook.midTerm.label}</span></td>
            </tr>
            <tr>
              <td style="font-weight:600">Long Term</td>
              <td style="text-align:center"><span class="badge ${s1.outlook.longTerm.label.includes('Positive') ? 'badge-green' : 'badge-amber'}">${s1.outlook.longTerm.label}</span></td>
              <td style="text-align:center"><span class="badge ${s2.outlook.longTerm.label.includes('Positive') ? 'badge-green' : 'badge-amber'}">${s2.outlook.longTerm.label}</span></td>
            </tr>
            <tr>
              <td style="font-weight:600">Risk Level</td>
              <td style="text-align:center"><span class="badge ${s1.outlook.riskLevel === 'Low' ? 'badge-green' : s1.outlook.riskLevel === 'High' ? 'badge-red' : 'badge-amber'}">${s1.outlook.riskLevel}</span></td>
              <td style="text-align:center"><span class="badge ${s2.outlook.riskLevel === 'Low' ? 'badge-green' : s2.outlook.riskLevel === 'High' ? 'badge-red' : 'badge-amber'}">${s2.outlook.riskLevel}</span></td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <div class="disclaimer">
      ⚠️ This app provides insights for educational purposes only and is not financial advice.
    </div>`;
}

function refreshComparison() {
    const t1 = document.getElementById('compare-stock-1')?.value;
    const t2 = document.getElementById('compare-stock-2')?.value;
    if (t1 && t2) {
        saveCompareList([t1, t2]);
        const content = document.getElementById('comparison-content');
        if (content) content.innerHTML = renderComparisonContent(t1, t2);
    }
}

function getCompareList() {
    try { return JSON.parse(localStorage.getItem('stockx_compare')) || []; }
    catch { return []; }
}

function saveCompareList(list) {
    localStorage.setItem('stockx_compare', JSON.stringify(list));
}
