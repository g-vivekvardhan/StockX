// ============================================
// StockX — Interactive SVG Chart Engine
// ============================================

// Generate realistic price history for stocks
function generatePriceHistory(basePrice, days, volatility = 0.02) {
    const data = [];
    let price = basePrice * (0.6 + Math.random() * 0.3);
    const now = new Date();
    for (let i = days; i >= 0; i--) {
        const date = new Date(now);
        date.setDate(date.getDate() - i);
        const change = (Math.random() - 0.48) * volatility * price;
        price = Math.max(price + change, price * 0.5);
        const volume = Math.floor(1000000 + Math.random() * 5000000);
        data.push({
            date: date.toISOString().slice(0, 10),
            open: +(price - Math.random() * price * 0.01).toFixed(2),
            high: +(price + Math.random() * price * 0.015).toFixed(2),
            low: +(price - Math.random() * price * 0.015).toFixed(2),
            close: +price.toFixed(2),
            volume: volume
        });
    }
    // Ensure the last price matches the stock's current price
    if (data.length > 0) {
        data[data.length - 1].close = basePrice;
    }
    return data;
}

// Cache price histories
const PRICE_HISTORY_CACHE = {};

function getPriceHistory(ticker, period = '1Y') {
    const key = `${ticker}_${period}`;
    if (PRICE_HISTORY_CACHE[key]) return PRICE_HISTORY_CACHE[key];

    const stock = getStockByTicker(ticker);
    if (!stock) return [];

    const daysMap = { '1W': 7, '1M': 30, '3M': 90, '6M': 180, '1Y': 365, '5Y': 1825 };
    const days = daysMap[period] || 365;
    const volMap = { '1W': 0.01, '1M': 0.015, '3M': 0.018, '6M': 0.02, '1Y': 0.02, '5Y': 0.025 };

    const data = generatePriceHistory(stock.price, days, volMap[period]);
    PRICE_HISTORY_CACHE[key] = data;
    return data;
}

// Render interactive SVG line chart
function renderPriceChart(ticker, period = '1Y', containerId = 'price-chart') {
    const data = getPriceHistory(ticker, period);
    if (data.length === 0) return '<div class="empty-state">No data available</div>';

    const stock = getStockByTicker(ticker);
    const prices = data.map(d => d.close);
    const volumes = data.map(d => d.volume);
    const dates = data.map(d => d.date);

    const width = 800;
    const height = 320;
    const chartPadding = { top: 20, right: 20, bottom: 50, left: 60 };
    const chartW = width - chartPadding.left - chartPadding.right;
    const chartH = height - chartPadding.top - chartPadding.bottom;

    const minPrice = Math.min(...prices) * 0.995;
    const maxPrice = Math.max(...prices) * 1.005;
    const priceRange = maxPrice - minPrice;
    const maxVol = Math.max(...volumes);

    // Calculate points
    const points = prices.map((p, i) => {
        const x = chartPadding.left + (i / (prices.length - 1)) * chartW;
        const y = chartPadding.top + (1 - (p - minPrice) / priceRange) * chartH;
        return { x, y, price: p, date: dates[i], volume: volumes[i] };
    });

    // Build path
    const linePath = points.map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
    const areaPath = linePath + ` L${points[points.length - 1].x.toFixed(1)},${chartPadding.top + chartH} L${points[0].x.toFixed(1)},${chartPadding.top + chartH} Z`;

    const isPositive = prices[prices.length - 1] >= prices[0];
    const lineColor = isPositive ? '#10b981' : '#ef4444';
    const gradientId = `grad_${ticker}_${period}`;

    // Y-axis labels
    const yLabels = [];
    for (let i = 0; i <= 4; i++) {
        const price = minPrice + (priceRange * i) / 4;
        const y = chartPadding.top + (1 - i / 4) * chartH;
        yLabels.push({ y, label: '₹' + price.toFixed(0) });
    }

    // X-axis labels
    const xLabels = [];
    const labelCount = Math.min(6, data.length);
    for (let i = 0; i < labelCount; i++) {
        const idx = Math.floor((i / (labelCount - 1)) * (data.length - 1));
        const x = points[idx].x;
        const d = new Date(dates[idx]);
        let label;
        if (period === '1W' || period === '1M') {
            label = d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
        } else if (period === '5Y') {
            label = d.toLocaleDateString('en-IN', { month: 'short', year: '2-digit' });
        } else {
            label = d.toLocaleDateString('en-IN', { month: 'short', year: '2-digit' });
        }
        xLabels.push({ x, label });
    }

    // Volume bars
    const volH = 40;
    const volBars = volumes.map((v, i) => {
        const x = chartPadding.left + (i / (volumes.length - 1)) * chartW;
        const h = (v / maxVol) * volH;
        return { x, h };
    });

    // Change stats
    const firstPrice = prices[0];
    const lastPrice = prices[prices.length - 1];
    const pctChange = ((lastPrice - firstPrice) / firstPrice * 100).toFixed(2);
    const absChange = (lastPrice - firstPrice).toFixed(2);

    return `
    <div class="chart-container" id="${containerId}">
      <div class="chart-header">
        <div class="chart-stats">
          <span class="chart-current-price">${formatCurrency(lastPrice)}</span>
          <span class="chart-change ${isPositive ? 'positive' : 'negative'}">
            ${isPositive ? '▲' : '▼'} ₹${Math.abs(absChange)} (${isPositive ? '+' : ''}${pctChange}%)
          </span>
        </div>
        <div class="chart-period-selector">
          ${['1W', '1M', '3M', '6M', '1Y', '5Y'].map(p => `
            <button class="chart-period-btn ${p === period ? 'active' : ''}" 
              onclick="updateChart('${ticker}', '${p}', '${containerId}')">
              ${p}
            </button>`).join('')}
        </div>
      </div>

      <div class="chart-svg-wrapper">
        <svg viewBox="0 0 ${width} ${height + volH + 10}" class="chart-svg" 
          onmousemove="handleChartHover(event, this)" onmouseleave="hideChartTooltip()">
          <defs>
            <linearGradient id="${gradientId}" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="${lineColor}" stop-opacity="0.3"/>
              <stop offset="100%" stop-color="${lineColor}" stop-opacity="0.02"/>
            </linearGradient>
          </defs>

          <!-- Grid lines -->
          ${yLabels.map(l => `
            <line x1="${chartPadding.left}" y1="${l.y}" x2="${width - chartPadding.right}" y2="${l.y}" 
              stroke="var(--border)" stroke-width="0.5" stroke-dasharray="4,4"/>
            <text x="${chartPadding.left - 8}" y="${l.y + 4}" text-anchor="end" 
              fill="var(--text-tertiary)" font-size="11" font-family="Inter">${l.label}</text>
          `).join('')}

          <!-- X-axis labels -->
          ${xLabels.map(l => `
            <text x="${l.x}" y="${chartPadding.top + chartH + 20}" text-anchor="middle" 
              fill="var(--text-tertiary)" font-size="11" font-family="Inter">${l.label}</text>
          `).join('')}

          <!-- Area fill -->
          <path d="${areaPath}" fill="url(#${gradientId})" class="chart-area"/>

          <!-- Line -->
          <path d="${linePath}" fill="none" stroke="${lineColor}" stroke-width="2" 
            stroke-linejoin="round" stroke-linecap="round" class="chart-line"/>

          <!-- Hover circles (data points stored in data attribute) -->
          ${points.filter((_, i) => i % Math.max(1, Math.floor(points.length / 60)) === 0 || i === points.length - 1).map(p => `
            <circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="3" fill="transparent" 
              data-price="${p.price}" data-date="${p.date}" data-volume="${p.volume}" 
              class="chart-point"/>
          `).join('')}

          <!-- Volume bars -->
          ${volBars.filter((_, i) => i % Math.max(1, Math.floor(volBars.length / 80)) === 0).map(b => `
            <rect x="${(b.x - 2).toFixed(1)}" y="${(height + 10 + volH - b.h).toFixed(1)}" 
              width="3" height="${b.h.toFixed(1)}" 
              fill="${lineColor}" opacity="0.3" rx="1"/>
          `).join('')}
          <text x="${chartPadding.left}" y="${height + 8}" fill="var(--text-tertiary)" font-size="10" font-family="Inter">Volume</text>

          <!-- Tooltip line -->
          <line id="chart-tooltip-line" x1="0" y1="${chartPadding.top}" x2="0" y2="${chartPadding.top + chartH}" 
            stroke="var(--text-tertiary)" stroke-width="1" stroke-dasharray="3,3" opacity="0"/>
          <circle id="chart-tooltip-dot" cx="0" cy="0" r="5" fill="${lineColor}" stroke="var(--bg-secondary)" stroke-width="2" opacity="0"/>
        </svg>

        <!-- Tooltip -->
        <div class="chart-tooltip" id="chart-tooltip" style="display: none">
          <div class="chart-tooltip-date" id="tooltip-date"></div>
          <div class="chart-tooltip-price" id="tooltip-price"></div>
          <div class="chart-tooltip-vol" id="tooltip-vol"></div>
        </div>
      </div>
    </div>`;
}

function updateChart(ticker, period, containerId) {
    // Clear cache for this combination to get fresh visualization
    delete PRICE_HISTORY_CACHE[`${ticker}_${period}`];
    const container = document.getElementById(containerId);
    if (container) {
        container.outerHTML = renderPriceChart(ticker, period, containerId);
    }
}

function handleChartHover(event, svg) {
    const rect = svg.getBoundingClientRect();
    const mouseX = ((event.clientX - rect.left) / rect.width) * svg.viewBox.baseVal.width;

    // Find closest data point
    const points = svg.querySelectorAll('.chart-point');
    let closest = null;
    let minDist = Infinity;

    points.forEach(p => {
        const cx = parseFloat(p.getAttribute('cx'));
        const dist = Math.abs(cx - mouseX);
        if (dist < minDist) {
            minDist = dist;
            closest = p;
        }
    });

    if (closest && minDist < 30) {
        const cx = parseFloat(closest.getAttribute('cx'));
        const cy = parseFloat(closest.getAttribute('cy'));
        const price = closest.getAttribute('data-price');
        const date = closest.getAttribute('data-date');
        const volume = closest.getAttribute('data-volume');

        // Update tooltip line and dot
        const line = svg.querySelector('#chart-tooltip-line');
        const dot = svg.querySelector('#chart-tooltip-dot');
        if (line) { line.setAttribute('x1', cx); line.setAttribute('x2', cx); line.setAttribute('opacity', '1'); }
        if (dot) { dot.setAttribute('cx', cx); dot.setAttribute('cy', cy); dot.setAttribute('opacity', '1'); }

        // Show tooltip
        const tooltip = svg.parentElement.querySelector('.chart-tooltip');
        if (tooltip) {
            tooltip.style.display = 'block';
            const tooltipX = (cx / svg.viewBox.baseVal.width) * 100;
            tooltip.style.left = `${Math.min(Math.max(tooltipX, 10), 85)}%`;
            tooltip.querySelector('#tooltip-date').textContent = new Date(date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
            tooltip.querySelector('#tooltip-price').textContent = '₹' + parseFloat(price).toLocaleString('en-IN', { minimumFractionDigits: 2 });
            tooltip.querySelector('#tooltip-vol').textContent = 'Vol: ' + parseInt(volume).toLocaleString('en-IN');
        }
    }
}

function hideChartTooltip() {
    document.querySelectorAll('#chart-tooltip-line, #chart-tooltip-dot').forEach(el => el.setAttribute('opacity', '0'));
    document.querySelectorAll('.chart-tooltip').forEach(el => el.style.display = 'none');
}

// Render comparison chart (overlay two stocks)
function renderComparisonChart(ticker1, ticker2, period = '1Y') {
    const data1 = getPriceHistory(ticker1, period);
    const data2 = getPriceHistory(ticker2, period);
    const stock1 = getStockByTicker(ticker1);
    const stock2 = getStockByTicker(ticker2);

    if (!data1.length || !data2.length || !stock1 || !stock2) return '';

    // Normalize prices to percentage change from start
    const normalize = (data) => {
        const first = data[0].close;
        return data.map(d => ((d.close - first) / first) * 100);
    };

    const norm1 = normalize(data1);
    const norm2 = normalize(data2);
    const len = Math.min(norm1.length, norm2.length);

    const width = 800;
    const height = 280;
    const pad = { top: 20, right: 20, bottom: 40, left: 60 };
    const cW = width - pad.left - pad.right;
    const cH = height - pad.top - pad.bottom;

    const allVals = [...norm1.slice(0, len), ...norm2.slice(0, len)];
    const minV = Math.min(...allVals);
    const maxV = Math.max(...allVals);
    const range = maxV - minV || 1;

    const toPath = (vals) => vals.slice(0, len).map((v, i) => {
        const x = pad.left + (i / (len - 1)) * cW;
        const y = pad.top + (1 - (v - minV) / range) * cH;
        return `${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`;
    }).join(' ');

    const path1 = toPath(norm1);
    const path2 = toPath(norm2);

    // Zero line
    const zeroY = pad.top + (1 - (0 - minV) / range) * cH;

    return `
    <div class="chart-container">
      <div class="chart-header">
        <div class="chart-stats" style="gap: 16px">
          <span style="display:flex;align-items:center;gap:6px">
            <span style="width:12px;height:3px;background:${stock1.color};border-radius:2px"></span>
            <span style="font-weight:600;font-size:14px">${stock1.ticker}</span>
            <span class="${norm1[len - 1] >= 0 ? 'text-green' : 'text-red'}" style="font-size:13px">${norm1[len - 1] >= 0 ? '+' : ''}${norm1[len - 1].toFixed(1)}%</span>
          </span>
          <span style="display:flex;align-items:center;gap:6px">
            <span style="width:12px;height:3px;background:${stock2.color};border-radius:2px"></span>
            <span style="font-weight:600;font-size:14px">${stock2.ticker}</span>
            <span class="${norm2[len - 1] >= 0 ? 'text-green' : 'text-red'}" style="font-size:13px">${norm2[len - 1] >= 0 ? '+' : ''}${norm2[len - 1].toFixed(1)}%</span>
          </span>
        </div>
        <div class="chart-period-selector">
          ${['1M', '3M', '6M', '1Y', '5Y'].map(p => `
            <button class="chart-period-btn ${p === period ? 'active' : ''}" 
              onclick="updateComparisonChart('${ticker1}', '${ticker2}', '${p}')">
              ${p}
            </button>`).join('')}
        </div>
      </div>
      <div class="chart-svg-wrapper">
        <svg viewBox="0 0 ${width} ${height}" class="chart-svg">
          <!-- Zero line -->
          <line x1="${pad.left}" y1="${zeroY}" x2="${width - pad.right}" y2="${zeroY}" stroke="var(--text-tertiary)" stroke-width="0.5" stroke-dasharray="4,4"/>
          <text x="${pad.left - 8}" y="${zeroY + 4}" text-anchor="end" fill="var(--text-tertiary)" font-size="10">0%</text>

          <!-- Lines -->
          <path d="${path1}" fill="none" stroke="${stock1.color}" stroke-width="2.5" stroke-linejoin="round" opacity="0.9"/>
          <path d="${path2}" fill="none" stroke="${stock2.color}" stroke-width="2.5" stroke-linejoin="round" opacity="0.9"/>
        </svg>
      </div>
    </div>`;
}

function updateComparisonChart(t1, t2, period) {
    delete PRICE_HISTORY_CACHE[`${t1}_${period}`];
    delete PRICE_HISTORY_CACHE[`${t2}_${period}`];
    const container = document.getElementById('comparison-chart-area');
    if (container) {
        container.innerHTML = renderComparisonChart(t1, t2, period);
    }
}

// Buy/Hold/Sell Signal Engine
function calculateSignal(stock) {
    const s = stock;
    let score = 50; // Neutral baseline

    // Momentum (price change)
    if (s.change > 2) score += 12;
    else if (s.change > 0.5) score += 7;
    else if (s.change > 0) score += 3;
    else if (s.change > -1) score -= 3;
    else score -= 10;

    // Value (PE)
    if (s.pe < 15) score += 12;
    else if (s.pe < 25) score += 6;
    else if (s.pe < 35) score += 0;
    else if (s.pe < 50) score -= 5;
    else score -= 10;

    // Quality (ROE)
    if (s.roe > 25) score += 10;
    else if (s.roe > 15) score += 5;
    else if (s.roe > 10) score += 2;
    else score -= 5;

    // Leverage
    if (s.debtToEquity < 0.3) score += 8;
    else if (s.debtToEquity < 1) score += 3;
    else if (s.debtToEquity < 2) score -= 2;
    else score -= 8;

    // Sentiment
    if (s.sentiment.overall === 'Bullish') score += 8;
    else if (s.sentiment.overall === 'Neutral') score += 0;
    else score -= 8;

    // Health score
    const health = s.fundamentals.healthScore;
    if (health > 80) score += 8;
    else if (health > 65) score += 3;
    else score -= 5;

    // Recommendation alignment
    if (s.recommendation.label === 'Strong') score += 5;
    else if (s.recommendation.label === 'Avoid') score -= 10;

    score = Math.max(0, Math.min(100, score));

    let signal, signalColor, signalBg, explanation;
    if (score >= 75) {
        signal = 'BUY';
        signalColor = '#10b981';
        signalBg = 'var(--green-bg)';
        explanation = 'Strong fundamentals, positive momentum, and favorable sentiment create a compelling entry point.';
    } else if (score >= 55) {
        signal = 'HOLD';
        signalColor = '#f59e0b';
        signalBg = 'var(--amber-bg)';
        explanation = 'Balanced metrics suggest maintaining current position. Monitor for breakout signals or deterioration.';
    } else {
        signal = 'SELL';
        signalColor = '#ef4444';
        signalBg = 'var(--red-bg)';
        explanation = 'Weak fundamentals or negative sentiment suggest reducing exposure. Consider reallocation.';
    }

    return { score, signal, signalColor, signalBg, explanation };
}

function renderSignalCard(stock) {
    const sig = calculateSignal(stock);

    // Score breakdown
    const factors = [
        { name: 'Momentum', value: stock.change >= 0 ? 'Positive' : 'Negative', good: stock.change >= 0 },
        { name: 'Valuation (PE)', value: stock.pe + 'x', good: stock.pe < 30 },
        { name: 'Quality (ROE)', value: stock.roe + '%', good: stock.roe > 15 },
        { name: 'Leverage', value: stock.debtToEquity + 'x D/E', good: stock.debtToEquity < 1 },
        { name: 'Sentiment', value: stock.sentiment.overall, good: stock.sentiment.overall === 'Bullish' },
        { name: 'Health Score', value: stock.fundamentals.healthScore + '/100', good: stock.fundamentals.healthScore > 70 },
    ];

    return `
    <div class="card signal-card">
      <div class="signal-header">
        <div class="signal-badge" style="background: ${sig.signalBg}; color: ${sig.signalColor}">
          <span class="signal-icon">${sig.signal === 'BUY' ? '🟢' : sig.signal === 'HOLD' ? '🟡' : '🔴'}</span>
          <span class="signal-text">${sig.signal}</span>
        </div>
        <div class="signal-score-ring">
          <svg viewBox="0 0 60 60" width="60" height="60">
            <circle cx="30" cy="30" r="25" fill="none" stroke="var(--bg-tertiary)" stroke-width="4"/>
            <circle cx="30" cy="30" r="25" fill="none" stroke="${sig.signalColor}" stroke-width="4"
              stroke-dasharray="${2 * Math.PI * 25}" 
              stroke-dashoffset="${2 * Math.PI * 25 * (1 - sig.score / 100)}"
              stroke-linecap="round" transform="rotate(-90 30 30)"
              style="transition: stroke-dashoffset 1s ease"/>
          </svg>
          <span class="signal-score-value" style="color: ${sig.signalColor}">${sig.score}</span>
        </div>
      </div>
      <p class="signal-explain">${sig.explanation}</p>
      <div class="signal-factors">
        ${factors.map(f => `
          <div class="signal-factor">
            <span class="signal-factor-name">${f.name}</span>
            <span class="signal-factor-value" style="color: ${f.good ? 'var(--green)' : 'var(--red)'}">
              ${f.good ? '✓' : '✗'} ${f.value}
            </span>
          </div>
        `).join('')}
      </div>
      <div style="font-size: 11px; color: var(--text-tertiary); margin-top: 12px; text-align: center">
        Signal generated from fundamental analysis • Not financial advice
      </div>
    </div>`;
}

// Live market simulation
let liveUpdateInterval = null;

function startLiveUpdates() {
    if (liveUpdateInterval) return;

    updateLivePrices(); // Initial
    liveUpdateInterval = setInterval(() => {
        updateLivePrices();
        updateLiveTicker();
    }, 5000); // Every 5 seconds
}

function updateLivePrices() {
    const stocks = getStockList();
    stocks.forEach(stock => {
        const delta = (Math.random() - 0.48) * 0.3;
        stock.price = +(stock.price * (1 + delta / 100)).toFixed(2);
        stock.change = +(stock.change + (Math.random() - 0.5) * 0.1).toFixed(2);
    });

    // Update indices
    MARKET_INDICES.forEach(idx => {
        const delta = (Math.random() - 0.48) * 0.05;
        idx.value = +(idx.value * (1 + delta / 100)).toFixed(2);
        idx.change = +(idx.change + (Math.random() - 0.5) * 0.02).toFixed(2);
        idx.points = +(idx.value * idx.change / 100).toFixed(1);
    });
}

function updateLiveTicker() {
    const ticker = document.getElementById('live-ticker');
    if (!ticker) return;

    const stocks = getStockList();
    const items = [...MARKET_INDICES, ...stocks.slice(0, 6)];
    ticker.innerHTML = items.map(item => {
        const name = item.ticker || item.name;
        const value = item.price ? formatCurrency(item.price) : item.value.toLocaleString('en-IN');
        const change = item.change;
        const cls = change >= 0 ? 'text-green' : 'text-red';
        return `<span class="ticker-item"><b>${name}</b> ${value} <span class="${cls}">${change >= 0 ? '▲' : '▼'}${Math.abs(change).toFixed(2)}%</span></span>`;
    }).join('');
}

function stopLiveUpdates() {
    if (liveUpdateInterval) {
        clearInterval(liveUpdateInterval);
        liveUpdateInterval = null;
    }
}
