// ============================================
// StockX — Market Overview Screen
// ============================================

function renderMarketOverview() {
    const gainers = getTopGainers();
    const losers = getTopLosers();
    const allStocks = getStockList();

    // Market breadth
    const advancing = allStocks.filter(s => s.change > 0).length;
    const declining = allStocks.filter(s => s.change < 0).length;
    const unchanged = allStocks.length - advancing - declining;
    const totalStocks = allStocks.length;

    return `
    <div class="page-body">
      <!-- Market Indices -->
      <div class="animate-slide-up stagger-1 mb-lg">
        <h3 class="section-title mb-md">📊 Market Indices</h3>
        <div class="grid-3">
          ${MARKET_INDICES.slice(0, 3).map(idx => `
            <div class="card" style="text-align: center; padding: var(--space-lg)">
              <div style="font-size: 14px; font-weight: 600; color: var(--text-secondary); margin-bottom: 8px">${idx.name}</div>
              <div style="font-family: var(--font-heading); font-size: 28px; font-weight: 800">${idx.value.toLocaleString('en-IN')}</div>
              <div class="flex items-center justify-between mt-md" style="justify-content: center; gap: 12px">
                <span class="${idx.change >= 0 ? 'text-green' : 'text-red'}" style="font-weight: 700; font-size: 16px">
                  ${idx.change >= 0 ? '▲' : '▼'} ${formatChange(idx.change)}
                </span>
                <span style="font-size: 13px; color: var(--text-tertiary)">${idx.points >= 0 ? '+' : ''}${idx.points.toFixed(1)} pts</span>
              </div>
            </div>`).join('')}
        </div>
        <div class="grid-2 mt-md">
          ${MARKET_INDICES.slice(3).map(idx => `
            <div class="card flex items-center justify-between" style="padding: var(--space-md) var(--space-lg)">
              <span style="font-weight: 600; font-size: 14px; color: var(--text-secondary)">${idx.name}</span>
              <div class="flex items-center gap-md">
                <span style="font-family: var(--font-heading); font-weight: 700">${idx.value.toLocaleString('en-IN')}</span>
                <span class="${idx.change >= 0 ? 'text-green' : 'text-red'}" style="font-weight: 600">${idx.change >= 0 ? '▲' : '▼'} ${formatChange(idx.change)}</span>
              </div>
            </div>`).join('')}
        </div>
      </div>

      <!-- Market Breadth -->
      <div class="animate-slide-up stagger-2 mb-lg">
        <h3 class="section-title mb-md">📈 Market Breadth</h3>
        <div class="card">
          <div class="breadth-bar mb-md">
            <div class="breadth-segment" style="width: ${(advancing / totalStocks) * 100}%; background: var(--green)"></div>
            <div class="breadth-segment" style="width: ${(unchanged / totalStocks) * 100}%; background: var(--text-tertiary)"></div>
            <div class="breadth-segment" style="width: ${(declining / totalStocks) * 100}%; background: var(--red)"></div>
          </div>
          <div class="flex justify-between" style="font-size: 13px">
            <span class="text-green" style="font-weight: 600">▲ ${advancing} Advancing</span>
            <span style="color: var(--text-tertiary); font-weight: 600">— ${unchanged} Unchanged</span>
            <span class="text-red" style="font-weight: 600">▼ ${declining} Declining</span>
          </div>
        </div>
      </div>

      <!-- Sector Performance -->
      <div class="animate-slide-up stagger-3 mb-lg">
        <h3 class="section-title mb-md">🏭 Sector Performance</h3>
        <div class="heatmap">
          ${SECTORS.map(s => {
        const bg = s.change >= 0
            ? `hsl(${140 + Math.min(s.change * 20, 30)}, 70%, ${35 - Math.min(s.change * 5, 15)}%)`
            : `hsl(${0 + Math.min(Math.abs(s.change) * 10, 20)}, 70%, ${35 - Math.min(Math.abs(s.change) * 5, 15)}%)`;
        return `
              <div class="heatmap-cell" style="background: ${bg}">
                <div class="sector-name">${s.name}</div>
                <div class="sector-change">${s.change >= 0 ? '+' : ''}${s.change.toFixed(2)}%</div>
              </div>`;
    }).join('')}
        </div>
      </div>

      <!-- Gainers & Losers -->
      <div class="grid-2 animate-slide-up stagger-4 mb-lg">
        <!-- Top Gainers Table -->
        <div>
          <div class="section-header">
            <h3 class="section-title">🟢 Top Gainers</h3>
          </div>
          <div class="card" style="padding: 0; overflow: hidden;">
            <table class="data-table">
              <thead>
                <tr><th>Stock</th><th>Price</th><th>Change</th><th>Sector</th></tr>
              </thead>
              <tbody>
                ${gainers.map(s => `
                  <tr onclick="navigateTo('/stock/${s.ticker}')">
                    <td>
                      <div class="flex items-center gap-sm">
                        <div style="width: 28px; height: 28px; border-radius: 6px; background: ${s.color}; display: flex; align-items: center; justify-content: center; color: white; font-size: 10px; font-weight: 700">${s.ticker.slice(0, 2)}</div>
                        <div>
                          <div style="font-weight: 600; font-size: 13px">${s.ticker}</div>
                        </div>
                      </div>
                    </td>
                    <td style="font-weight: 600">${formatCurrency(s.price)}</td>
                    <td class="text-green" style="font-weight: 600">▲ ${formatChange(s.change)}</td>
                    <td style="font-size:12px; color: var(--text-tertiary)">${s.sector}</td>
                  </tr>`).join('')}
              </tbody>
            </table>
          </div>
        </div>

        <!-- Top Losers Table -->
        <div>
          <div class="section-header">
            <h3 class="section-title">🔴 Top Losers</h3>
          </div>
          <div class="card" style="padding: 0; overflow: hidden;">
            <table class="data-table">
              <thead>
                <tr><th>Stock</th><th>Price</th><th>Change</th><th>Sector</th></tr>
              </thead>
              <tbody>
                ${losers.map(s => `
                  <tr onclick="navigateTo('/stock/${s.ticker}')">
                    <td>
                      <div class="flex items-center gap-sm">
                        <div style="width: 28px; height: 28px; border-radius: 6px; background: ${s.color}; display: flex; align-items: center; justify-content: center; color: white; font-size: 10px; font-weight: 700">${s.ticker.slice(0, 2)}</div>
                        <div>
                          <div style="font-weight: 600; font-size: 13px">${s.ticker}</div>
                        </div>
                      </div>
                    </td>
                    <td style="font-weight: 600">${formatCurrency(s.price)}</td>
                    <td class="text-red" style="font-weight: 600">▼ ${formatChange(s.change)}</td>
                    <td style="font-size:12px; color: var(--text-tertiary)">${s.sector}</td>
                  </tr>`).join('')}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <!-- All Stocks Table -->
      <div class="animate-slide-up stagger-5 mb-lg">
        <div class="section-header">
          <h3 class="section-title">📋 All Stocks</h3>
        </div>
        <div class="card" style="padding: 0; overflow: hidden;">
          <table class="data-table">
            <thead>
              <tr><th>Stock</th><th>Sector</th><th>Market Cap</th><th>Price</th><th>Change</th><th>P/E</th><th>ROE</th><th>Insight</th></tr>
            </thead>
            <tbody>
              ${allStocks.sort((a, b) => b.price - a.price).map(s => `
                <tr onclick="navigateTo('/stock/${s.ticker}')">
                  <td>
                    <div class="flex items-center gap-sm">
                      <div style="width: 28px; height: 28px; border-radius: 6px; background: ${s.color}; display: flex; align-items: center; justify-content: center; color: white; font-size: 10px; font-weight: 700">${s.ticker.slice(0, 2)}</div>
                      <div>
                        <div style="font-weight: 600; font-size: 13px">${s.name}</div>
                        <div style="font-size: 11px; color: var(--text-tertiary)">${s.ticker}</div>
                      </div>
                    </div>
                  </td>
                  <td style="font-size: 12px; color: var(--text-secondary)">${s.sector}</td>
                  <td><span class="badge badge-primary">${s.marketCap}</span></td>
                  <td style="font-weight: 700; font-family: var(--font-heading)">${formatCurrency(s.price)}</td>
                  <td class="${s.change >= 0 ? 'text-green' : 'text-red'}" style="font-weight: 600">${s.change >= 0 ? '▲' : '▼'} ${formatChange(s.change)}</td>
                  <td style="font-size: 13px">${s.pe}x</td>
                  <td style="font-size: 13px">${s.roe}%</td>
                  <td>
                    <span class="badge ${s.recommendation.label === 'Strong' ? 'badge-green' : s.recommendation.label === 'Moderate' ? 'badge-primary' : s.recommendation.label === 'Caution' ? 'badge-amber' : 'badge-red'}">
                      ${s.recommendation.label}
                    </span>
                  </td>
                </tr>`).join('')}
            </tbody>
          </table>
        </div>
      </div>

      <div class="disclaimer">
        ⚠️ This app provides insights for educational purposes only and is not financial advice.
      </div>
    </div>`;
}
