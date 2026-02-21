// ============================================
// StockX — Education Center
// ============================================

const EDUCATION_CONTENT = {
    beginner: {
        title: "Beginner",
        icon: "🌱",
        color: "#10b981",
        lessons: [
            {
                id: "what-is-stock",
                title: "What is a Stock?",
                duration: "3 min",
                content: `
          <h3>Understanding Stocks</h3>
          <p>A <strong>stock</strong> (or share) represents a small piece of ownership in a company. When you buy a stock of Reliance Industries, you become a part-owner of that company.</p>
          <h4>Why do companies issue stocks?</h4>
          <p>Companies sell stocks to raise money for growth — building new factories, launching products, or expanding to new markets. In return, investors get a share of the company's profits and growth.</p>
          <h4>How do you make money?</h4>
          <ul>
            <li><strong>Capital Gains:</strong> Buy at ₹100, sell at ₹150 = ₹50 profit</li>
            <li><strong>Dividends:</strong> Companies share profits directly with shareholders</li>
          </ul>
          <div class="edu-tip">💡 <strong>Live Example:</strong> ${getLiveExample('stock')}</div>
        `
            },
            {
                id: "stock-market-basics",
                title: "How the Stock Market Works",
                duration: "4 min",
                content: `
          <h3>The Stock Market</h3>
          <p>India has two major stock exchanges:</p>
          <ul>
            <li><strong>BSE (Bombay Stock Exchange)</strong> — Asia's oldest exchange, tracks SENSEX (30 stocks)</li>
            <li><strong>NSE (National Stock Exchange)</strong> — Tracks NIFTY 50 (50 top stocks)</li>
          </ul>
          <h4>Trading Hours</h4>
          <p>Indian markets are open <strong>Monday to Friday, 9:15 AM to 3:30 PM IST</strong>. No trading on weekends or national holidays.</p>
          <h4>Current Market Status</h4>
          <div class="edu-live-data">${getLiveMarketStatus()}</div>
          <div class="edu-tip">💡 The market moves based on supply and demand — more buyers push prices up, more sellers push prices down.</div>
        `
            },
            {
                id: "reading-stock-price",
                title: "Reading Stock Prices & Changes",
                duration: "3 min",
                content: `
          <h3>Understanding Price Movements</h3>
          <p>When you look at a stock, you'll see:</p>
          <ul>
            <li><strong>Current Price:</strong> What the stock is trading at right now</li>
            <li><strong>Change (%):</strong> How much it moved today compared to yesterday's close</li>
            <li><strong>🟢 Green / ▲:</strong> Price went UP (positive day)</li>
            <li><strong>🔴 Red / ▼:</strong> Price went DOWN (negative day)</li>
          </ul>
          <h4>Today's Examples</h4>
          <div class="edu-live-data">${getLiveExampleCards()}</div>
        `
            },
            {
                id: "what-is-portfolio",
                title: "Building Your First Portfolio",
                duration: "4 min",
                content: `
          <h3>What is a Portfolio?</h3>
          <p>A portfolio is your collection of investments. A well-built portfolio spreads risk across different types of stocks.</p>
          <h4>Diversification Rules</h4>
          <ul>
            <li><strong>Across sectors:</strong> Don't put everything in IT or Banking alone</li>
            <li><strong>Across market caps:</strong> Mix Large Cap (stable) + Mid Cap (growth) + Small Cap (high risk)</li>
            <li><strong>Across asset classes:</strong> Stocks + Bonds + Gold for balance</li>
          </ul>
          <div class="edu-tip">💡 <strong>The 60-30-10 Rule:</strong> 60% in stable large caps, 30% in growth mid caps, 10% in high-risk small caps.</div>
        `
            }
        ]
    },
    intermediate: {
        title: "Intermediate",
        icon: "📊",
        color: "#6366f1",
        lessons: [
            {
                id: "pe-ratio",
                title: "Understanding P/E Ratio",
                duration: "4 min",
                content: `
          <h3>Price-to-Earnings Ratio</h3>
          <p>P/E ratio tells you how much investors are paying for ₹1 of a company's earnings. It's the most common valuation metric.</p>
          <p><strong>Formula:</strong> P/E = Stock Price ÷ Earnings Per Share (EPS)</p>
          <h4>What's a "good" P/E?</h4>
          <ul>
            <li><strong>Below 15:</strong> Potentially undervalued (but check why!)</li>
            <li><strong>15-25:</strong> Fairly valued for most sectors</li>
            <li><strong>25-40:</strong> Growth premium — high expectations priced in</li>
            <li><strong>Above 40:</strong> Very expensive — company better deliver exceptional growth</li>
          </ul>
          <h4>Live P/E Comparison</h4>
          <div class="edu-live-data">${getLivePEComparison()}</div>
          <div class="edu-tip">⚠️ Always compare P/E within the same sector. IT companies naturally trade at higher P/E than Banks.</div>
        `
            },
            {
                id: "reading-charts",
                title: "How to Read Stock Charts",
                duration: "5 min",
                content: `
          <h3>Chart Analysis Basics</h3>
          <p>Charts show how a stock's price has moved over time. Here's what to look for:</p>
          <h4>Key Patterns</h4>
          <ul>
            <li><strong>Uptrend:</strong> Higher highs and higher lows — bullish signal</li>
            <li><strong>Downtrend:</strong> Lower highs and lower lows — bearish signal</li>
            <li><strong>Sideways:</strong> Price moving in a range — consolidation phase</li>
            <li><strong>Volume Spike:</strong> Big volume with price move = strong conviction</li>
          </ul>
          <h4>Try It Live</h4>
          <p>Go to any stock's detail page and switch between 1W, 1M, 3M, 1Y, and 5Y timeframes to see different trends. Notice how short-term volatility smooths out in longer timeframes.</p>
          <div class="edu-tip">💡 <strong>Tip:</strong> Use the Compare tool to overlay two stocks and spot which one performed better over any period.</div>
        `
            },
            {
                id: "fundamental-analysis",
                title: "Fundamental Analysis 101",
                duration: "5 min",
                content: `
          <h3>Analyzing Company Fundamentals</h3>
          <p>Fundamental analysis looks at a company's financial health to determine if the stock is worth buying.</p>
          <h4>Key Metrics to Check</h4>
          <ul>
            <li><strong>Revenue Growth:</strong> Is the company growing its sales?</li>
            <li><strong>Profit Margins:</strong> How efficiently is it making money?</li>
            <li><strong>ROE (Return on Equity):</strong> How well is it using shareholders' money? (>15% is good)</li>
            <li><strong>Debt-to-Equity:</strong> Is the company overleveraged? (<1 is comfortable)</li>
            <li><strong>Free Cash Flow:</strong> Is the company generating real cash?</li>
          </ul>
          <div class="edu-tip">💡 A company with high ROE, low debt, and growing revenue is a strong fundamental pick.</div>
        `
            },
            {
                id: "buy-hold-sell",
                title: "When to Buy, Hold, or Sell",
                duration: "5 min",
                content: `
          <h3>Making Smart Decisions</h3>
          <p>StockX uses a multi-factor signal system to suggest Buy, Hold, or Sell. Here's how each factor matters:</p>
          <h4>Buy Signals 🟢</h4>
          <ul>
            <li>Strong fundamentals (high ROE, low debt)</li>
            <li>Positive momentum (price trending up)</li>
            <li>Bullish sentiment from analysts and investors</li>
            <li>Reasonable valuation (P/E not stretched)</li>
          </ul>
          <h4>Hold Signals 🟡</h4>
          <ul>
            <li>Mixed signals — some metrics good, others weak</li>
            <li>Stock in consolidation (moving sideways)</li>
            <li>Upcoming events that could be catalyst (earnings, launches)</li>
          </ul>
          <h4>Sell Signals 🔴</h4>
          <ul>
            <li>Deteriorating fundamentals</li>
            <li>Negative momentum + bearish sentiment</li>
            <li>Overvaluation (P/E far above peers)</li>
            <li>Better opportunities available elsewhere</li>
          </ul>
          <div class="edu-live-data">${getLiveSignalExamples()}</div>
        `
            }
        ]
    },
    advanced: {
        title: "Advanced",
        icon: "🎓",
        color: "#f59e0b",
        lessons: [
            {
                id: "sector-rotation",
                title: "Sector Rotation Strategy",
                duration: "5 min",
                content: `
          <h3>Understanding Sector Cycles</h3>
          <p>Different sectors outperform at different stages of the economic cycle. Smart investors rotate between sectors accordingly.</p>
          <h4>Economic Cycle Stages</h4>
          <ul>
            <li><strong>Early Recovery:</strong> Financials, Consumer Discretionary, Real Estate</li>
            <li><strong>Mid Expansion:</strong> IT, Industrials, Materials</li>
            <li><strong>Late Expansion:</strong> Energy, Healthcare, Commodities</li>
            <li><strong>Recession:</strong> FMCG, Utilities, Healthcare (defensive)</li>
          </ul>
          <h4>Current Sector Performance</h4>
          <div class="edu-live-data">${getLiveSectorData()}</div>
        `
            },
            {
                id: "risk-management",
                title: "Portfolio Risk Management",
                duration: "5 min",
                content: `
          <h3>Managing Your Risk</h3>
          <p>Risk management is what separates successful investors from the rest. Never risk more than you can afford to lose.</p>
          <h4>Key Rules</h4>
          <ul>
            <li><strong>Position Sizing:</strong> No single stock should be >10% of your portfolio</li>
            <li><strong>Stop Loss:</strong> Set a maximum loss threshold (e.g., sell if stock drops 15%)</li>
            <li><strong>Rebalancing:</strong> Review and rebalance quarterly</li>
            <li><strong>Emergency Fund:</strong> Keep 6 months expenses in cash before investing</li>
            <li><strong>SIP Approach:</strong> Invest regularly via Systematic Investment Plans</li>
          </ul>
          <div class="edu-tip">💡 <strong>Warren Buffett's #1 Rule:</strong> "Never lose money." The #2 Rule: "Never forget Rule #1."</div>
        `
            },
            {
                id: "valuation-methods",
                title: "Stock Valuation Methods",
                duration: "6 min",
                content: `
          <h3>How to Value a Stock</h3>
          <p>There are multiple ways to determine if a stock is cheap or expensive:</p>
          <h4>1. P/E Ratio Method</h4>
          <p>Compare with historical average and sector peers. If current PE is below the 5-year average, it might be attractively valued.</p>
          <h4>2. PEG Ratio</h4>
          <p>P/E divided by growth rate. A PEG < 1 means the stock is undervalued relative to its growth.</p>
          <h4>3. Price-to-Book (P/B)</h4>
          <p>Useful for banks and asset-heavy companies. P/B < 1 means the stock is trading below its book value.</p>
          <h4>4. Discounted Cash Flow (DCF)</h4>
          <p>Projects future cash flows and discounts them to present value. The most rigorous method but requires assumptions.</p>
          <div class="edu-tip">💡 No single valuation method is perfect. Use multiple methods for a more reliable assessment.</div>
        `
            }
        ]
    }
};

// Live data helpers for education
function getLiveExample(type) {
    const stocks = getStockList();
    const top = stocks.sort((a, b) => b.change - a.change)[0];
    return `Right now, <strong>${top.name} (${top.ticker})</strong> is trading at <strong>${formatCurrency(top.price)}</strong>, ${top.change >= 0 ? 'up' : 'down'} <strong>${formatChange(top.change)}</strong> today.`;
}

function getLiveMarketStatus() {
    return MARKET_INDICES.slice(0, 3).map(idx => `
    <div class="edu-index-card">
      <span style="font-weight:600">${idx.name}</span>
      <span style="font-family:var(--font-heading);font-weight:700">${idx.value.toLocaleString('en-IN')}</span>
      <span class="${idx.change >= 0 ? 'text-green' : 'text-red'}" style="font-weight:600">${idx.change >= 0 ? '▲' : '▼'} ${formatChange(idx.change)}</span>
    </div>
  `).join('');
}

function getLiveExampleCards() {
    const stocks = getStockList().slice(0, 4);
    return stocks.map(s => `
    <div class="edu-stock-mini" onclick="navigateTo('/stock/${s.ticker}')" style="cursor:pointer">
      <div style="width:28px;height:28px;border-radius:6px;background:${s.color};display:flex;align-items:center;justify-content:center;color:white;font-size:10px;font-weight:700">${s.ticker.slice(0, 2)}</div>
      <span style="font-weight:600;font-size:13px">${s.ticker}</span>
      <span style="font-weight:700">${formatCurrency(s.price)}</span>
      <span class="stock-change ${s.change >= 0 ? 'positive' : 'negative'}">${s.change >= 0 ? '▲' : '▼'} ${formatChange(s.change)}</span>
    </div>
  `).join('');
}

function getLivePEComparison() {
    const stocks = getStockList().sort((a, b) => a.pe - b.pe);
    return `<div class="edu-pe-bar">` + stocks.slice(0, 6).map(s => `
    <div class="edu-pe-item">
      <div class="edu-pe-fill" style="width:${Math.min(s.pe / 80 * 100, 100)}%;background:${s.pe < 20 ? 'var(--green)' : s.pe < 35 ? 'var(--primary)' : 'var(--amber)'}"></div>
      <span class="edu-pe-label">${s.ticker} — ${s.pe}x</span>
    </div>
  `).join('') + `</div>`;
}

function getLiveSignalExamples() {
    const stocks = getStockList().slice(0, 4);
    return stocks.map(s => {
        const sig = calculateSignal(s);
        return `
      <div class="edu-signal-mini" onclick="navigateTo('/stock/${s.ticker}')" style="cursor:pointer">
        <span style="font-weight:600">${s.ticker}</span>
        <span class="signal-badge" style="background:${sig.signalBg};color:${sig.signalColor};padding:3px 10px;font-size:12px">${sig.signal}</span>
        <span style="font-size:12px;color:var(--text-tertiary)">Score: ${sig.score}</span>
      </div>`;
    }).join('');
}

function getLiveSectorData() {
    return `<div class="edu-sector-grid">` + SECTORS.slice(0, 8).map(s => `
    <div class="edu-sector-item" style="background:${s.change >= 0 ? 'var(--green-bg)' : 'var(--red-bg)'}">
      <span style="font-weight:600;font-size:13px">${s.name}</span>
      <span class="${s.change >= 0 ? 'text-green' : 'text-red'}" style="font-weight:700">${s.change >= 0 ? '+' : ''}${s.change.toFixed(2)}%</span>
    </div>
  `).join('') + `</div>`;
}

// Render Education Center
function renderEducation() {
    return `
    <div class="page-body">
      <div class="edu-hero animate-slide-up stagger-1 mb-lg">
        <div class="card" style="background: linear-gradient(135deg, var(--primary), var(--accent)); color: white; padding: var(--space-xl)">
          <h2 style="font-size: 28px; font-weight: 800; color: white">🎓 Learn Investing</h2>
          <p style="font-size: 16px; opacity: 0.9; margin-top: 8px; color: rgba(255,255,255,0.9)">Master the stock market from beginner to advanced with live market examples and real data.</p>
          <div class="flex gap-md mt-lg" style="flex-wrap: wrap">
            <div class="edu-stat-pill">
              <span style="font-weight: 800; font-size: 20px">${Object.values(EDUCATION_CONTENT).reduce((a, c) => a + c.lessons.length, 0)}</span>
              <span style="font-size: 12px; opacity: 0.8">Lessons</span>
            </div>
            <div class="edu-stat-pill">
              <span style="font-weight: 800; font-size: 20px">3</span>
              <span style="font-size: 12px; opacity: 0.8">Levels</span>
            </div>
            <div class="edu-stat-pill">
              <span style="font-weight: 800; font-size: 20px">Live</span>
              <span style="font-size: 12px; opacity: 0.8">Data</span>
            </div>
          </div>
        </div>
      </div>

      ${Object.entries(EDUCATION_CONTENT).map(([level, data], idx) => `
        <div class="animate-slide-up stagger-${idx + 2} mb-lg">
          <div class="section-header">
            <h3 class="section-title">${data.icon} ${data.title}</h3>
            <span style="font-size: 13px; color: var(--text-tertiary)">${data.lessons.length} lessons</span>
          </div>
          <div class="grid-2">
            ${data.lessons.map(lesson => `
              <div class="card card-clickable edu-lesson-card" onclick="openLesson('${level}', '${lesson.id}')" style="border-left: 3px solid ${data.color}">
                <div class="flex justify-between items-center">
                  <div class="card-title">${lesson.title}</div>
                  <span class="badge badge-neutral">${lesson.duration}</span>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      `).join('')}

      <!-- Quick Tips -->
      <div class="animate-slide-up stagger-5 mb-lg">
        <div class="section-header">
          <h3 class="section-title">💡 Quick Market Tips</h3>
        </div>
        <div class="grid-auto">
          ${LEARNING_SNIPPETS.map(s => renderLearningSnippet(s)).join('')}
        </div>
      </div>

      <div class="disclaimer">
        ⚠️ This app provides insights for educational purposes only and is not financial advice.
      </div>
    </div>`;
}

function openLesson(level, lessonId) {
    const data = EDUCATION_CONTENT[level];
    const lesson = data.lessons.find(l => l.id === lessonId);
    if (!lesson) return;

    // Find prev/next
    const idx = data.lessons.indexOf(lesson);
    const prev = idx > 0 ? data.lessons[idx - 1] : null;
    const next = idx < data.lessons.length - 1 ? data.lessons[idx + 1] : null;

    const app = document.getElementById('app');
    app.innerHTML = `
    <div class="page-body">
      <div class="edu-breadcrumb animate-fade-in mb-md">
        <span class="form-link" onclick="navigateTo('/education')">← Education</span>
        <span style="color: var(--text-tertiary); margin: 0 8px">›</span>
        <span style="color: var(--text-tertiary)">${data.title}</span>
      </div>

      <div class="card animate-slide-up edu-lesson-content">
        <div class="flex items-center gap-sm mb-lg">
          <span class="badge" style="background: ${data.color}20; color: ${data.color}">${data.icon} ${data.title}</span>
          <span class="badge badge-neutral">${lesson.duration} read</span>
        </div>
        <h2 style="font-size: 24px; font-weight: 800; margin-bottom: 20px">${lesson.title}</h2>
        <div class="edu-content-body">${lesson.content}</div>
      </div>

      <div class="flex justify-between mt-lg animate-slide-up stagger-2">
        ${prev ? `<button class="btn-outline" onclick="openLesson('${level}', '${prev.id}')">← ${prev.title}</button>` : '<div></div>'}
        ${next ? `<button class="btn-primary" onclick="openLesson('${level}', '${next.id}')">${next.title} →</button>` : '<div></div>'}
      </div>
    </div>`;

    window.scrollTo({ top: 0, behavior: 'smooth' });
}
