// ============================================
// StockX — Sample Data for Indian Stocks
// ============================================

const STOCKS = {
  RELIANCE: {
    ticker: "RELIANCE",
    name: "Reliance Industries",
    sector: "Energy & Petrochemicals",
    industry: "Conglomerate",
    marketCap: "Large Cap",
    price: 2487.35,
    change: +1.82,
    color: "#2563eb",
    pe: 28.4,
    pb: 2.8,
    roe: 9.8,
    debtToEquity: 0.39,
    eps: 87.6,
    summary: "Reliance Industries is India's largest private sector company with diverse interests spanning petrochemicals, refining, oil & gas, telecom (Jio), and retail. Under Mukesh Ambani's leadership, the company has pivoted aggressively toward digital and consumer businesses.",
    fundamentals: {
      revenue: [5410, 5940, 7920, 8790, 9750],
      profit: [490, 534, 670, 739, 790],
      revenueYears: ["FY20", "FY21", "FY22", "FY23", "FY24"],
      balanceSheet: { totalAssets: "₹15.2L Cr", totalDebt: "₹2.9L Cr", cashReserves: "₹1.8L Cr" },
      growth: { revenueGrowth: "10.9%", profitGrowth: "6.9%", assetGrowth: "8.2%" },
      dividends: [8.0, 8.0, 8.0, 9.0, 10.0],
      healthScore: 82
    },
    strengths: [
      "Dominant market position in telecom (Jio) and retail",
      "Strong cash flow generation from refining business",
      "Massive digital ecosystem with 450M+ Jio subscribers",
      "New energy transition with solar and hydrogen investments"
    ],
    weaknesses: [
      "High capital expenditure requirements for new ventures",
      "Dependence on volatile oil and gas prices",
      "Regulatory risks in the telecom sector",
      "Conglomerate discount due to diverse business portfolio"
    ],
    opportunities: [
      "5G rollout driving ARPU growth for Jio",
      "Retail segment scaling rapidly across India",
      "Green energy pivot with $10B+ investment commitment",
      "E-commerce integration with JioMart platforms"
    ],
    threats: [
      "Intense competition from Airtel in telecom",
      "Global crude oil price volatility",
      "Rising interest rates affecting debt servicing",
      "Government policy changes in energy sector"
    ],
    sentiment: {
      overall: "Bullish",
      summary: "Analysts and retail investors are largely positive due to strong Jio and Retail growth. Refining margins remain healthy. New energy bets seen as long-term value creators.",
      socialScore: 78
    },
    outlook: {
      shortTerm: { label: "Positive", description: "Strong quarterly results expected; Jio ARPU growth visible" },
      midTerm: { label: "Positive", description: "Retail IPO potential and 5G monetization to drive value" },
      longTerm: { label: "Very Positive", description: "Green energy pivot positions for next decade of growth" },
      riskLevel: "Medium"
    },
    recommendation: {
      label: "Strong",
      explanation: "Reliance offers a diversified growth story with multiple value unlocking triggers across telecom, retail, and new energy. Suitable for long-term portfolios."
    },
    news: [
      { title: "Jio Platforms reports 12% YoY revenue growth in Q3", source: "Economic Times", date: "2026-02-20", sentiment: "positive", impact: "high" },
      { title: "Reliance Retail crosses 18,000 stores milestone", source: "Mint", date: "2026-02-18", sentiment: "positive", impact: "medium" },
      { title: "Crude oil price surge may impact refining margins", source: "MoneyControl", date: "2026-02-15", sentiment: "negative", impact: "medium" },
      { title: "Reliance planning ₹75,000 Cr green energy complex in Gujarat", source: "Business Standard", date: "2026-02-12", sentiment: "positive", impact: "high" }
    ]
  },

  TCS: {
    ticker: "TCS",
    name: "Tata Consultancy Services",
    sector: "Information Technology",
    industry: "IT Services & Consulting",
    marketCap: "Large Cap",
    price: 3842.60,
    change: -0.54,
    color: "#0d9488",
    pe: 32.1,
    pb: 14.2,
    roe: 48.7,
    debtToEquity: 0.04,
    eps: 119.7,
    summary: "TCS is India's largest IT services company and a part of Tata Group. It provides consulting, technology, and digital services across 46 countries, serving clients across banking, manufacturing, retail, and telecom sectors.",
    fundamentals: {
      revenue: [1569, 1642, 1917, 2259, 2409],
      profit: [325, 338, 383, 424, 458],
      revenueYears: ["FY20", "FY21", "FY22", "FY23", "FY24"],
      balanceSheet: { totalAssets: "₹1.2L Cr", totalDebt: "₹420 Cr", cashReserves: "₹52,000 Cr" },
      growth: { revenueGrowth: "6.6%", profitGrowth: "8.0%", assetGrowth: "4.1%" },
      dividends: [73, 43, 75, 91, 115],
      healthScore: 91
    },
    strengths: [
      "Industry-leading margins consistently above 25%",
      "Strong brand and client relationships across Fortune 500",
      "Virtually debt-free balance sheet",
      "Robust talent pipeline of 600K+ employees"
    ],
    weaknesses: [
      "High dependence on BFSI sector for revenue",
      "Attrition rates remain above industry average",
      "Premium valuation limits upside potential",
      "Slower growth compared to mid-cap IT peers"
    ],
    opportunities: [
      "AI and GenAI services driving new deal wins",
      "Cloud migration deals worth multi-billion dollars",
      "Expansion in European and Japanese markets",
      "Growing demand for cybersecurity solutions"
    ],
    threats: [
      "US recession fears may delay client spending",
      "Rupee appreciation hurting export competitiveness",
      "Visa regulation changes in key markets",
      "Rising competition from cloud-native companies"
    ],
    sentiment: {
      overall: "Neutral",
      summary: "Mixed sentiment as deal wins are strong but growth has moderated. Investors await clarity on AI monetization and macro recovery in key markets.",
      socialScore: 65
    },
    outlook: {
      shortTerm: { label: "Neutral", description: "Seasonal weakness in Q4 expected; deal pipeline healthy" },
      midTerm: { label: "Positive", description: "Large deal momentum and AI services to accelerate growth" },
      longTerm: { label: "Positive", description: "Digital transformation tailwinds remain strong globally" },
      riskLevel: "Low"
    },
    recommendation: {
      label: "Moderate",
      explanation: "TCS is a quality compounder with defensive characteristics. Best suited for conservative investors seeking steady returns and robust dividends."
    },
    news: [
      { title: "TCS wins $2.5B deal with major European bank", source: "MoneyControl", date: "2026-02-21", sentiment: "positive", impact: "high" },
      { title: "Q3 results meet estimates; management guides cautious outlook", source: "Economic Times", date: "2026-02-16", sentiment: "neutral", impact: "medium" },
      { title: "TCS launches new AI-powered platform for healthcare", source: "Mint", date: "2026-02-14", sentiment: "positive", impact: "low" }
    ]
  },

  INFY: {
    ticker: "INFY",
    name: "Infosys",
    sector: "Information Technology",
    industry: "IT Services & Consulting",
    marketCap: "Large Cap",
    price: 1567.80,
    change: +2.14,
    color: "#2563eb",
    pe: 26.8,
    pb: 8.5,
    roe: 32.4,
    debtToEquity: 0.08,
    eps: 58.5,
    summary: "Infosys is the second-largest Indian IT company, founded by N.R. Narayana Murthy. It specializes in digital transformation, cloud, AI/ML services, and consulting, with a strong focus on automation and efficiency for global clients.",
    fundamentals: {
      revenue: [908, 1007, 1214, 1469, 1537],
      profit: [166, 193, 225, 263, 275],
      revenueYears: ["FY20", "FY21", "FY22", "FY23", "FY24"],
      balanceSheet: { totalAssets: "₹97,000 Cr", totalDebt: "₹480 Cr", cashReserves: "₹32,000 Cr" },
      growth: { revenueGrowth: "4.6%", profitGrowth: "4.6%", assetGrowth: "5.2%" },
      dividends: [21.5, 27, 31, 34, 36],
      healthScore: 88
    },
    strengths: [
      "Strong digital revenue mix at 62% of total revenue",
      "Best-in-class automation platform (Infosys Nia)",
      "Excellent free cash flow conversion above 85%",
      "Diversified client base with low concentration risk"
    ],
    weaknesses: [
      "Key executive attrition affecting continuity",
      "Growth guidance revisions impacting investor confidence",
      "Sub-contracting costs rising in specialized areas",
      "Limited presence in product-based revenue"
    ],
    opportunities: [
      "Generative AI deals gaining rapid traction",
      "Expansion in Latin America and Middle East",
      "Platform-led business model gaining momentum",
      "Strategic acquisitions in niche technology areas"
    ],
    threats: [
      "Macro headwinds in US and Europe",
      "Currency fluctuation impacting margins",
      "Client insourcing trend in some segments",
      "Increasing competition from GCC captive centers"
    ],
    sentiment: {
      overall: "Bullish",
      summary: "Positive sentiment driven by raised guidance and strong deal wins. AI services positioning viewed favorably. Investors upbeat on margin expansion.",
      socialScore: 74
    },
    outlook: {
      shortTerm: { label: "Positive", description: "Raised FY guidance supports near-term confidence" },
      midTerm: { label: "Positive", description: "AI and cloud deals expected to ramp up significantly" },
      longTerm: { label: "Positive", description: "Digital-first positioning and strong brand ensure relevance" },
      riskLevel: "Low"
    },
    recommendation: {
      label: "Strong",
      explanation: "Infosys combines growth with quality at a reasonable valuation compared to peers. Raised guidance shows management confidence in execution."
    },
    news: [
      { title: "Infosys raises FY26 guidance after strong Q3 performance", source: "Economic Times", date: "2026-02-19", sentiment: "positive", impact: "high" },
      { title: "Infosys partners with NVIDIA for AI-powered solutions", source: "Business Standard", date: "2026-02-17", sentiment: "positive", impact: "medium" },
      { title: "CFO departure raises governance questions", source: "Mint", date: "2026-02-10", sentiment: "negative", impact: "medium" }
    ]
  },

  HDFCBANK: {
    ticker: "HDFCBANK",
    name: "HDFC Bank",
    sector: "Banking & Finance",
    industry: "Private Sector Bank",
    marketCap: "Large Cap",
    price: 1689.45,
    change: +0.87,
    color: "#1d4ed8",
    pe: 19.2,
    pb: 2.9,
    roe: 16.4,
    debtToEquity: 7.2,
    eps: 88.0,
    summary: "HDFC Bank is India's largest private sector bank by market cap, formed after the landmark merger with HDFC Ltd. Known for its conservative lending, strong asset quality, and consistent profitability in a competitive banking landscape.",
    fundamentals: {
      revenue: [1320, 1470, 1580, 2480, 2870],
      profit: [262, 311, 369, 451, 520],
      revenueYears: ["FY20", "FY21", "FY22", "FY23", "FY24"],
      balanceSheet: { totalAssets: "₹36L Cr", totalDebt: "₹29L Cr", cashReserves: "₹3.2L Cr" },
      growth: { revenueGrowth: "15.7%", profitGrowth: "15.3%", assetGrowth: "20.1%" },
      dividends: [6.5, 6.5, 15.5, 19, 19.5],
      healthScore: 85
    },
    strengths: [
      "Best-in-class asset quality with low NPAs",
      "Post-merger scale creates significant competitive moat",
      "Industry-leading digital banking platform",
      "Strong branch network of 8000+ across India"
    ],
    weaknesses: [
      "Post-merger integration still ongoing",
      "Deposit growth lagging behind credit growth",
      "Elevated credit-deposit ratio raises concern",
      "Valuation premium compared to PSU bank peers"
    ],
    opportunities: [
      "Post-merger synergies yet to be fully realized",
      "Expansion in rural and semi-urban markets",
      "Wealth management and insurance cross-selling",
      "Digital payment ecosystem growth"
    ],
    threats: [
      "RBI regulatory tightening on unsecured lending",
      "Rising competition from fintech companies",
      "Interest rate cycle turning could pressure NIMs",
      "Global banking crisis contagion risk"
    ],
    sentiment: {
      overall: "Bullish",
      summary: "Strong investor confidence post HDFC merger. Asset quality remains pristine. Market expects deposit growth normalization in coming quarters.",
      socialScore: 80
    },
    outlook: {
      shortTerm: { label: "Positive", description: "Credit growth strong at 15%+; asset quality stable" },
      midTerm: { label: "Very Positive", description: "Merger synergies to boost RoA and earnings trajectory" },
      longTerm: { label: "Very Positive", description: "India's credit penetration story makes HDFC essential holding" },
      riskLevel: "Low"
    },
    recommendation: {
      label: "Strong",
      explanation: "HDFC Bank is the gold standard of Indian banking. Post-merger integration de-risking and steady growth make it a core portfolio holding."
    },
    news: [
      { title: "HDFC Bank deposit growth accelerates in Q3 to 16% YoY", source: "MoneyControl", date: "2026-02-20", sentiment: "positive", impact: "high" },
      { title: "RBI flags rising unsecured loan concerns for banking sector", source: "Economic Times", date: "2026-02-15", sentiment: "negative", impact: "medium" },
      { title: "HDFC Bank launches next-gen mobile banking app", source: "Business Standard", date: "2026-02-12", sentiment: "positive", impact: "low" }
    ]
  },

  ITC: {
    ticker: "ITC",
    name: "ITC Limited",
    sector: "FMCG & Tobacco",
    industry: "Conglomerate",
    marketCap: "Large Cap",
    price: 438.20,
    change: -0.32,
    color: "#b45309",
    pe: 26.5,
    pb: 7.8,
    roe: 28.6,
    debtToEquity: 0.01,
    eps: 16.5,
    summary: "ITC is a diversified Indian conglomerate with businesses spanning cigarettes, FMCG, hotels, paperboards, and agribusiness. The company is transforming from a tobacco-led business to an FMCG powerhouse.",
    fundamentals: {
      revenue: [467, 492, 607, 695, 710],
      profit: [152, 131, 156, 189, 200],
      revenueYears: ["FY20", "FY21", "FY22", "FY23", "FY24"],
      balanceSheet: { totalAssets: "₹82,000 Cr", totalDebt: "₹65 Cr", cashReserves: "₹22,000 Cr" },
      growth: { revenueGrowth: "2.2%", profitGrowth: "5.8%", assetGrowth: "3.1%" },
      dividends: [10.15, 10.75, 11.5, 13.25, 15.5],
      healthScore: 75
    },
    strengths: [
      "Near-zero debt with massive cash reserves",
      "Dominant market leader in cigarettes with 80% share",
      "Strong FMCG brands like Aashirvaad, Sunfeast, Bingo",
      "Highest dividend payout ratio among large caps"
    ],
    weaknesses: [
      "Heavy dependence on cigarette revenue (40%+)",
      "FMCG business still not independently profitable",
      "ESG concerns around tobacco segment",
      "Sluggish revenue growth compared to pure FMCG peers"
    ],
    opportunities: [
      "FMCG portfolio scaling with new product launches",
      "Hotel demerger to unlock value for shareholders",
      "Agri-tech innovations driving rural engagement",
      "Sustainability initiatives improving ESG ratings"
    ],
    threats: [
      "Increasing cigarette taxation burden",
      "Health awareness reducing tobacco consumption",
      "Intense competition in packaged foods from D2C brands",
      "Regulatory risks across multiple segments"
    ],
    sentiment: {
      overall: "Neutral",
      summary: "Divided opinion — cigarette business provides stability but growth skeptics remain. Hotel demerger and FMCG expansion are key catalysts to watch.",
      socialScore: 55
    },
    outlook: {
      shortTerm: { label: "Neutral", description: "Stable volumes but cigarette tax hike fears persist" },
      midTerm: { label: "Positive", description: "Hotel demerger and FMCG profitability improving" },
      longTerm: { label: "Positive", description: "Transformation from tobacco to FMCG can rerate stock" },
      riskLevel: "Medium"
    },
    recommendation: {
      label: "Moderate",
      explanation: "ITC offers a compelling dividend yield with a transformation story. Suitable for income-seeking investors with 2-3 year patience."
    },
    news: [
      { title: "ITC hotel demerger gets board approval, listing expected by Q2", source: "Mint", date: "2026-02-19", sentiment: "positive", impact: "high" },
      { title: "FMCG segment revenue crosses ₹20,000 Cr run rate", source: "Economic Times", date: "2026-02-14", sentiment: "positive", impact: "medium" },
      { title: "Government considers 10% cigarette tax hike in budget", source: "MoneyControl", date: "2026-02-10", sentiment: "negative", impact: "high" }
    ]
  },

  BHARTIARTL: {
    ticker: "BHARTIARTL",
    name: "Bharti Airtel",
    sector: "Telecommunications",
    industry: "Telecom Services",
    marketCap: "Large Cap",
    price: 1523.40,
    change: +1.45,
    color: "#dc2626",
    pe: 72.5,
    pb: 8.2,
    roe: 16.3,
    debtToEquity: 1.94,
    eps: 21.0,
    summary: "Bharti Airtel is India's second-largest telecom operator and one of the largest in Africa. The company has executed a premium strategy, focusing on high-ARPU customers and enterprise services.",
    fundamentals: {
      revenue: [878, 1008, 1166, 1390, 1530],
      profit: [-32, 29, 48, 82, 118],
      revenueYears: ["FY20", "FY21", "FY22", "FY23", "FY24"],
      balanceSheet: { totalAssets: "₹5L Cr", totalDebt: "₹2.1L Cr", cashReserves: "₹14,000 Cr" },
      growth: { revenueGrowth: "10.1%", profitGrowth: "43.9%", assetGrowth: "7.5%" },
      dividends: [2, 3, 4, 4, 8],
      healthScore: 72
    },
    strengths: [
      "Highest ARPU in Indian telecom industry",
      "Strong 5G rollout progress ahead of schedule",
      "Growing enterprise and data center business",
      "Africa operations providing diversification"
    ],
    weaknesses: [
      "High debt levels from spectrum acquisitions",
      "Capital-intensive nature of telecom business",
      "Market limited to 2-player oligopoly dynamics",
      "Africa operations carry geopolitical risks"
    ],
    opportunities: [
      "Tariff hikes driving ARPU expansion",
      "5G enterprise solutions in manufacturing and healthcare",
      "Digital services (Airtel Payments Bank, Wynk)",
      "Data center business scaling rapidly"
    ],
    threats: [
      "Jio's aggressive pricing strategy",
      "Spectrum costs and regulatory levies",
      "Technology disruption from satellite internet",
      "Currency depreciation in African markets"
    ],
    sentiment: {
      overall: "Bullish",
      summary: "Strong bullish sentiment driven by tariff hikes, 5G monetization, and improving profitability. Premium positioning strategy has been vindicated.",
      socialScore: 76
    },
    outlook: {
      shortTerm: { label: "Positive", description: "ARPU growth expected to continue with recent tariff hikes" },
      midTerm: { label: "Very Positive", description: "5G monetization and enterprise revenue scaling" },
      longTerm: { label: "Positive", description: "India's digital infrastructure growth beneficiary" },
      riskLevel: "Medium"
    },
    recommendation: {
      label: "Strong",
      explanation: "Bharti Airtel is well-positioned in a duopoly market with strong execution. High growth trajectory justifies premium valuation for long-term investors."
    },
    news: [
      { title: "Airtel ARPU crosses ₹240; management hints at further tariff hike", source: "Economic Times", date: "2026-02-21", sentiment: "positive", impact: "high" },
      { title: "Airtel 5G now live in 5000+ cities across India", source: "Mint", date: "2026-02-18", sentiment: "positive", impact: "medium" },
      { title: "Africa operations face currency headwinds", source: "Business Standard", date: "2026-02-13", sentiment: "negative", impact: "low" }
    ]
  },

  TATAMOTORS: {
    ticker: "TATAMOTORS",
    name: "Tata Motors",
    sector: "Automobile",
    industry: "Auto Manufacturer",
    marketCap: "Large Cap",
    price: 724.15,
    change: +3.28,
    color: "#1e40af",
    pe: 8.2,
    pb: 3.1,
    roe: 38.6,
    debtToEquity: 0.95,
    eps: 88.3,
    summary: "Tata Motors is India's largest automobile company by revenue, owning iconic brands including Jaguar Land Rover (JLR). The company is a leader in electric vehicles in India with its EV lineup.",
    fundamentals: {
      revenue: [2618, 2495, 2790, 3459, 4380],
      profit: [-99, -134, -115, 28, 320],
      revenueYears: ["FY20", "FY21", "FY22", "FY23", "FY24"],
      balanceSheet: { totalAssets: "₹3.4L Cr", totalDebt: "₹1.1L Cr", cashReserves: "₹42,000 Cr" },
      growth: { revenueGrowth: "26.6%", profitGrowth: "1042%", assetGrowth: "12.4%" },
      dividends: [0, 0, 0, 3, 6],
      healthScore: 68
    },
    strengths: [
      "Market leader in Indian EV passenger vehicles",
      "JLR luxury brand with global recognition",
      "Strong EV portfolio: Nexon EV, Tiago EV, Punch EV",
      "Massive turnaround in profitability"
    ],
    weaknesses: [
      "Historically volatile earnings and free cash flow",
      "High debt from JLR operations",
      "JLR operations exposed to UK/EU macro risks",
      "EV subsidies dependency for margins"
    ],
    opportunities: [
      "JLR demerger to unlock significant shareholder value",
      "EV penetration in India expected to reach 20% by 2030",
      "Commercial vehicle segment recovery",
      "New EV platform (Gen-3) launching globally"
    ],
    threats: [
      "Raw material cost inflation (lithium, steel)",
      "Chinese EV competition in Indian market",
      "Semiconductor shortage risks",
      "Regulatory changes in emission norms"
    ],
    sentiment: {
      overall: "Bullish",
      summary: "Extremely positive sentiment following record profitability and EV leadership in India. JLR demerger is a potential re-rating trigger.",
      socialScore: 82
    },
    outlook: {
      shortTerm: { label: "Positive", description: "Strong demand for EVs and improved JLR order book" },
      midTerm: { label: "Very Positive", description: "JLR demerger and EV ramp-up to drive value" },
      longTerm: { label: "Positive", description: "Well-positioned for India's EV transition" },
      riskLevel: "Medium"
    },
    recommendation: {
      label: "Strong",
      explanation: "Tata Motors offers a compelling turnaround story with EV leadership and JLR demerger optionality. Attractive valuation adds to the investment thesis."
    },
    news: [
      { title: "Tata Motors EV sales cross 75,000 units in Jan 2026", source: "MoneyControl", date: "2026-02-20", sentiment: "positive", impact: "high" },
      { title: "JLR Q3 revenue beats estimates with 19% growth", source: "Economic Times", date: "2026-02-16", sentiment: "positive", impact: "high" },
      { title: "Steel prices rise 8% impacting auto manufacturers", source: "Mint", date: "2026-02-14", sentiment: "negative", impact: "medium" }
    ]
  },

  SUNPHARMA: {
    ticker: "SUNPHARMA",
    name: "Sun Pharmaceutical",
    sector: "Healthcare",
    industry: "Pharmaceuticals",
    marketCap: "Large Cap",
    price: 1834.50,
    change: -0.92,
    color: "#f59e0b",
    pe: 38.5,
    pb: 6.7,
    roe: 17.5,
    debtToEquity: 0.12,
    eps: 47.6,
    summary: "Sun Pharma is India's largest pharma company by market cap, specializing in specialty and generic formulations globally. The company has a growing specialty portfolio in dermatology and oncology.",
    fundamentals: {
      revenue: [329, 346, 386, 441, 492],
      profit: [44, 56, 64, 86, 105],
      revenueYears: ["FY20", "FY21", "FY22", "FY23", "FY24"],
      balanceSheet: { totalAssets: "₹72,000 Cr", totalDebt: "₹2,800 Cr", cashReserves: "₹12,000 Cr" },
      growth: { revenueGrowth: "11.6%", profitGrowth: "22.1%", assetGrowth: "6.8%" },
      dividends: [3.5, 5.5, 7, 8.5, 10.5],
      healthScore: 80
    },
    strengths: [
      "Largest pharma company in India with strong distribution",
      "Growing specialty portfolio driving margin expansion",
      "Diversified geographic presence across 100+ countries",
      "Strong R&D pipeline with 100+ ANDA filings"
    ],
    weaknesses: [
      "US generic pricing pressure continues",
      "FDA compliance history with some warning letters",
      "High dependence on US market for generics",
      "Specialty ramp-up costs impacting near-term margins"
    ],
    opportunities: [
      "Specialty drugs Ilumya and Winlevi gaining market share",
      "Biosimilar portfolio development",
      "Emerging market expansion in Asia and Africa",
      "Complex generic launches in US pipeline"
    ],
    threats: [
      "US drug pricing reform legislation",
      "Generic competition in key molecules",
      "Currency volatility across markets",
      "Regulatory inspections and compliance risks"
    ],
    sentiment: {
      overall: "Bullish",
      summary: "Positive outlook as specialty business scales. R&D productivity improving. Market views Sun Pharma as the most de-risked large pharma play.",
      socialScore: 70
    },
    outlook: {
      shortTerm: { label: "Positive", description: "Specialty revenue grew 35% in last quarter" },
      midTerm: { label: "Positive", description: "New specialty launches to boost growth trajectory" },
      longTerm: { label: "Positive", description: "India pharma sector benefits from global supply shift" },
      riskLevel: "Medium"
    },
    recommendation: {
      label: "Moderate",
      explanation: "Sun Pharma's specialty transformation is progressing well. Valuation is fair — suitable for investors seeking pharma exposure with a quality bias."
    },
    news: [
      { title: "Sun Pharma specialty revenue crosses $800M annual run rate", source: "Economic Times", date: "2026-02-18", sentiment: "positive", impact: "high" },
      { title: "FDA approves Sun Pharma's new dermatology product", source: "MoneyControl", date: "2026-02-15", sentiment: "positive", impact: "medium" },
      { title: "US generics pricing pressure persists in Q3", source: "Business Standard", date: "2026-02-11", sentiment: "negative", impact: "low" }
    ]
  },

  WIPRO: {
    ticker: "WIPRO",
    name: "Wipro Limited",
    sector: "Information Technology",
    industry: "IT Services & Consulting",
    marketCap: "Large Cap",
    price: 467.85,
    change: +0.68,
    color: "#7c3aed",
    pe: 23.4,
    pb: 3.6,
    roe: 15.8,
    debtToEquity: 0.18,
    eps: 20.0,
    summary: "Wipro is a global IT services company focused on digital transformation, cloud, and consulting. Part of the Azim Premji family legacy, Wipro is known for its strong governance and ESG credentials.",
    fundamentals: {
      revenue: [610, 619, 792, 907, 895],
      profit: [95, 107, 122, 114, 110],
      revenueYears: ["FY20", "FY21", "FY22", "FY23", "FY24"],
      balanceSheet: { totalAssets: "₹88,000 Cr", totalDebt: "₹8,500 Cr", cashReserves: "₹28,000 Cr" },
      growth: { revenueGrowth: "-1.3%", profitGrowth: "-3.5%", assetGrowth: "2.1%" },
      dividends: [1, 6, 5, 6, 6],
      healthScore: 62
    },
    strengths: [
      "Strong consulting capability through Capco acquisition",
      "Improving large deal momentum under new leadership",
      "Solid ESG credentials and corporate governance",
      "Healthy cash reserves providing acquisition optionality"
    ],
    weaknesses: [
      "Revenue decline in recent quarters",
      "Lagging behind peers in growth rates",
      "Margin compression from acquisition integration",
      "Leadership changes creating uncertainty"
    ],
    opportunities: [
      "New CEO driving strategic transformation",
      "AI-led modernization deals expected to grow",
      "Margin recovery from operational restructuring",
      "Cross-sell opportunities from Capco's BFSI expertise"
    ],
    threats: [
      "Continued market share loss to peers",
      "Macro slowdown in consulting spending",
      "Integration challenges from acquisitions",
      "Client budget cuts in discretionary spending"
    ],
    sentiment: {
      overall: "Bearish",
      summary: "Cautious sentiment as growth challenges persist. Investors await positive signs from new leadership. Stock underperforming IT index.",
      socialScore: 42
    },
    outlook: {
      shortTerm: { label: "Cautious", description: "Revenue weakness expected to continue in near term" },
      midTerm: { label: "Neutral", description: "Turnaround efforts underway but results uncertain" },
      longTerm: { label: "Positive", description: "If transformation succeeds, stock could rerate" },
      riskLevel: "Medium"
    },
    recommendation: {
      label: "Caution",
      explanation: "Wipro faces structural challenges with revenue decline and margin pressure. Wait for visible signs of turnaround before building positions."
    },
    news: [
      { title: "Wipro Q3 revenue declines 1.2% QoQ; margins under pressure", source: "Economic Times", date: "2026-02-17", sentiment: "negative", impact: "high" },
      { title: "New strategic initiatives focus on AI and cloud", source: "MoneyControl", date: "2026-02-14", sentiment: "positive", impact: "low" },
      { title: "Wipro employees face second round of role restructuring", source: "Mint", date: "2026-02-11", sentiment: "negative", impact: "medium" }
    ]
  },

  ADANIENT: {
    ticker: "ADANIENT",
    name: "Adani Enterprises",
    sector: "Infrastructure",
    industry: "Conglomerate",
    marketCap: "Large Cap",
    price: 2847.90,
    change: +2.65,
    color: "#16a34a",
    pe: 68.2,
    pb: 7.9,
    roe: 12.5,
    debtToEquity: 1.42,
    eps: 41.8,
    summary: "Adani Enterprises is the flagship and incubation arm of the Adani Group, with businesses in airports, roads, data centers, green hydrogen, and more. It is the primary vehicle through which the group seeds new ventures.",
    fundamentals: {
      revenue: [437, 406, 696, 981, 960],
      profit: [12, 8, 18, 33, 39],
      revenueYears: ["FY20", "FY21", "FY22", "FY23", "FY24"],
      balanceSheet: { totalAssets: "₹95,000 Cr", totalDebt: "₹36,000 Cr", cashReserves: "₹7,200 Cr" },
      growth: { revenueGrowth: "-2.1%", profitGrowth: "18.2%", assetGrowth: "22.5%" },
      dividends: [1, 1, 1, 1.3, 1.3],
      healthScore: 55
    },
    strengths: [
      "India's most ambitious infrastructure builder",
      "Operating 8 airports including Mumbai hub",
      "Green hydrogen pioneer with Navi Mumbai plant",
      "Diversified new ventures reducing concentration"
    ],
    weaknesses: [
      "Elevated debt levels across the group",
      "Premium valuation with limited current earnings",
      "Governance concerns following Hindenburg report",
      "Incubation businesses yet to contribute meaningfully"
    ],
    opportunities: [
      "Green hydrogen export potential to Europe",
      "Data center boom in India driving demand",
      "Airport traffic growing at 15%+ annually",
      "Government infrastructure spending benefiting roads"
    ],
    threats: [
      "Regulatory scrutiny on group companies",
      "High debt servicing costs in rising rate environment",
      "Execution risk across multiple new businesses",
      "Reputational risks from past allegations"
    ],
    sentiment: {
      overall: "Neutral",
      summary: "Polarized sentiment. Bulls see enormous infrastructure optionality; bears worry about valuation and governance. Recovery from Hindenburg crisis ongoing.",
      socialScore: 52
    },
    outlook: {
      shortTerm: { label: "Neutral", description: "Airport and road businesses stable; coal trading volatile" },
      midTerm: { label: "Positive", description: "Green hydrogen and data center bets could pay off" },
      longTerm: { label: "Positive", description: "India's infra growth story directly benefits Adani" },
      riskLevel: "High"
    },
    recommendation: {
      label: "Caution",
      explanation: "Adani Enterprises has immense potential but carries high risk from leverage, governance perception, and premium valuation. For high-risk-appetite investors only."
    },
    news: [
      { title: "Adani's Navi Mumbai airport expected to begin operations by Dec 2026", source: "Economic Times", date: "2026-02-21", sentiment: "positive", impact: "high" },
      { title: "Green hydrogen production begins at first commercial plant", source: "Business Standard", date: "2026-02-16", sentiment: "positive", impact: "high" },
      { title: "Group debt levels under scrutiny amid rising interest rates", source: "MoneyControl", date: "2026-02-12", sentiment: "negative", impact: "medium" }
    ]
  },

  BAJFINANCE: {
    ticker: "BAJFINANCE",
    name: "Bajaj Finance",
    sector: "Banking & Finance",
    industry: "NBFC",
    marketCap: "Large Cap",
    price: 6945.20,
    change: -1.12,
    color: "#0369a1",
    pe: 31.5,
    pb: 6.8,
    roe: 22.1,
    debtToEquity: 3.4,
    eps: 220.5,
    summary: "Bajaj Finance is India's largest non-banking financial company (NBFC), known for its consumer lending prowess, digital-first approach, and best-in-class risk management. Part of the Bajaj Group.",
    fundamentals: {
      revenue: [282, 275, 332, 443, 560],
      profit: [52, 44, 72, 116, 145],
      revenueYears: ["FY20", "FY21", "FY22", "FY23", "FY24"],
      balanceSheet: { totalAssets: "₹3.3L Cr", totalDebt: "₹2.4L Cr", cashReserves: "₹18,000 Cr" },
      growth: { revenueGrowth: "26.4%", profitGrowth: "25.0%", assetGrowth: "28.7%" },
      dividends: [10, 10, 14, 24, 36],
      healthScore: 78
    },
    strengths: [
      "Unmatched distribution with 70M+ customer base",
      "Industry-leading AUM growth at 30%+ CAGR",
      "Best risk management practices in Indian NBFC space",
      "Super app strategy integrating lending and lifestyle"
    ],
    weaknesses: [
      "Rich valuation leaving limited near-term upside",
      "Rising credit costs as portfolio matures",
      "Unsecured lending concentration above 50%",
      "RBI regulatory tightening on consumer lending"
    ],
    opportunities: [
      "Credit card and EMI card user base expanding rapidly",
      "Gold loans and auto finance emerging segments",
      "Rural expansion unlocking new customer segments",
      "Co-lending partnerships with fintech platforms"
    ],
    threats: [
      "RBI risk weight increase on consumer credit",
      "Macro slowdown impacting consumer spending",
      "Fintech: BNPL competition from PayTM, Slice etc.",
      "Interest rate increases compressing spreads"
    ],
    sentiment: {
      overall: "Neutral",
      summary: "Previously a market darling, sentiment is now mixed. Regulatory headwinds on unsecured lending and premium valuation leading to investor caution.",
      socialScore: 58
    },
    outlook: {
      shortTerm: { label: "Neutral", description: "Credit cost normalization phase; AUM growth moderating" },
      midTerm: { label: "Positive", description: "New product verticals and rural expansion to boost growth" },
      longTerm: { label: "Very Positive", description: "India's credit penetration story strongly favors Bajaj" },
      riskLevel: "Medium"
    },
    recommendation: {
      label: "Moderate",
      explanation: "Bajaj Finance remains a quality franchise but near-term growth moderation and regulatory risks warrant measured allocation. Accumulate on dips."
    },
    news: [
      { title: "Bajaj Finance AUM crosses ₹3.3 lakh crore milestone", source: "MoneyControl", date: "2026-02-19", sentiment: "positive", impact: "high" },
      { title: "RBI increases risk weights on consumer credit — NBFCs impacted", source: "Economic Times", date: "2026-02-15", sentiment: "negative", impact: "high" },
      { title: "Bajaj Finance super app crosses 50M downloads", source: "Mint", date: "2026-02-12", sentiment: "positive", impact: "low" }
    ]
  },

  MARUTI: {
    ticker: "MARUTI",
    name: "Maruti Suzuki",
    sector: "Automobile",
    industry: "Auto Manufacturer",
    marketCap: "Large Cap",
    price: 10215.30,
    change: +0.42,
    color: "#0891b2",
    pe: 28.7,
    pb: 5.9,
    roe: 20.5,
    debtToEquity: 0.02,
    eps: 356.0,
    summary: "Maruti Suzuki is India's largest passenger vehicle manufacturer with a 42% market share. Known for its affordable cars, strong distribution, and dominance in the compact car segment.",
    fundamentals: {
      revenue: [756, 720, 838, 1179, 1410],
      profit: [57, 42, 37, 81, 117],
      revenueYears: ["FY20", "FY21", "FY22", "FY23", "FY24"],
      balanceSheet: { totalAssets: "₹78,000 Cr", totalDebt: "₹0 Cr", cashReserves: "₹42,000 Cr" },
      growth: { revenueGrowth: "19.6%", profitGrowth: "44.4%", assetGrowth: "11.2%" },
      dividends: [60, 25, 45, 90, 125],
      healthScore: 86
    },
    strengths: [
      "42% market share in Indian PV market — unmatched",
      "Zero debt with ₹42,000 Cr in cash reserves",
      "Strongest dealer and service network in India",
      "New SUV lineup (Grand Vitara, Fronx, Jimny) success"
    ],
    weaknesses: [
      "Late entrant in SUV and EV segments",
      "Premium positioning still nascent vs Hyundai/Tata",
      "Dependence on Suzuki for technology and platforms",
      "Margin pressure from rising input costs"
    ],
    opportunities: [
      "EV launch planned for 2025-26 with e Vitara",
      "Rural demand recovery driving growth",
      "CNG portfolio expanding rapidly",
      "Export markets in Africa and Middle East growing"
    ],
    threats: [
      "EV transition disrupting its ICE dominance",
      "Tata and Hyundai gaining SUV market share",
      "CAFE norms requiring heavy R&D investment",
      "Raw material cost volatility impacting margins"
    ],
    sentiment: {
      overall: "Bullish",
      summary: "Positive sentiment after SUV portfolio success and record margins. EV plans under close watch. Rural recovery and festival demand strong.",
      socialScore: 71
    },
    outlook: {
      shortTerm: { label: "Positive", description: "Strong festive and rural demand; margins at peak levels" },
      midTerm: { label: "Positive", description: "SUV mix improving; EV entry to open new segment" },
      longTerm: { label: "Neutral", description: "EV transition remains key risk to long-term dominance" },
      riskLevel: "Medium"
    },
    recommendation: {
      label: "Moderate",
      explanation: "Maruti is executing well on SUVs and margins are strong. EV transition is the key uncertainty. Good for investors who believe in ICE + hybrid staying power."
    },
    news: [
      { title: "Maruti Suzuki posts record monthly sales of 1.9L vehicles", source: "Economic Times", date: "2026-02-20", sentiment: "positive", impact: "high" },
      { title: "e Vitara EV bookings open — ₹15L-22L price range", source: "MoneyControl", date: "2026-02-17", sentiment: "positive", impact: "high" },
      { title: "Input cost inflation may impact Q4 margins", source: "Mint", date: "2026-02-12", sentiment: "negative", impact: "low" }
    ]
  }
};

// Market index data
const MARKET_INDICES = [
  { name: "NIFTY 50", value: 22847.50, change: +0.68, points: +154.3 },
  { name: "SENSEX", value: 75312.40, change: +0.72, points: +537.8 },
  { name: "BANK NIFTY", value: 48495.20, change: +0.94, points: +451.2 },
  { name: "NIFTY IT", value: 38210.60, change: -0.32, points: -123.4 },
  { name: "NIFTY MIDCAP", value: 52780.30, change: +1.15, points: +599.7 }
];

// Sector performance
const SECTORS = [
  { name: "IT", change: -0.32, color: "#ef4444" },
  { name: "Banking", change: +0.94, color: "#10b981" },
  { name: "Pharma", change: +0.45, color: "#10b981" },
  { name: "Auto", change: +1.82, color: "#10b981" },
  { name: "Energy", change: +0.68, color: "#10b981" },
  { name: "FMCG", change: -0.18, color: "#ef4444" },
  { name: "Metals", change: +2.14, color: "#10b981" },
  { name: "Realty", change: +1.56, color: "#10b981" },
  { name: "Infra", change: +0.92, color: "#10b981" },
  { name: "Telecom", change: +1.23, color: "#10b981" },
  { name: "Media", change: -0.67, color: "#ef4444" },
  { name: "PSU Bank", change: +1.48, color: "#10b981" }
];

// Global news feed
const MARKET_NEWS = [
  { title: "RBI keeps repo rate unchanged at 6.5% for the eighth consecutive meeting", source: "Economic Times", date: "2026-02-21", sentiment: "neutral", impact: "high", category: "macro" },
  { title: "FII outflows continue as US yields rise — ₹8,500 Cr sold in Feb", source: "MoneyControl", date: "2026-02-21", sentiment: "negative", impact: "high", category: "market" },
  { title: "India GDP growth expected at 6.8% for FY26 — IMF revises upward", source: "Mint", date: "2026-02-20", sentiment: "positive", impact: "high", category: "macro" },
  { title: "Nifty 50 crosses 22,800 for the first time — rally broad-based", source: "Economic Times", date: "2026-02-20", sentiment: "positive", impact: "medium", category: "market" },
  { title: "Auto sector posts 18% YoY growth in January dispatches", source: "Business Standard", date: "2026-02-19", sentiment: "positive", impact: "medium", category: "sector" },
  { title: "IT spending outlook cautious amid US recession concerns", source: "MoneyControl", date: "2026-02-19", sentiment: "negative", impact: "medium", category: "sector" },
  { title: "Government to announce ₹1.5L Cr infrastructure allocation in supplementary budget", source: "Mint", date: "2026-02-18", sentiment: "positive", impact: "high", category: "macro" },
  { title: "DII buying offsets FII selling — mutual fund inflows at ₹22,000 Cr in Feb", source: "Economic Times", date: "2026-02-18", sentiment: "positive", impact: "medium", category: "market" },
  { title: "Crude oil prices fall below $75 — positive for India's current account", source: "Business Standard", date: "2026-02-17", sentiment: "positive", impact: "medium", category: "macro" },
  { title: "SEBI introduces new framework for F&O margin requirements", source: "MoneyControl", date: "2026-02-17", sentiment: "neutral", impact: "medium", category: "regulation" },
  { title: "Pharma sector outperforms as FDA approvals accelerate", source: "Mint", date: "2026-02-16", sentiment: "positive", impact: "medium", category: "sector" },
  { title: "Banking sector NPA at decade low — RBI financial stability report", source: "Economic Times", date: "2026-02-16", sentiment: "positive", impact: "high", category: "sector" },
  { title: "Rupee weakens past 84.5 against US Dollar amid global headwinds", source: "Business Standard", date: "2026-02-15", sentiment: "negative", impact: "medium", category: "macro" },
  { title: "Green energy funds attract record ₹4,000 Cr investment in Jan", source: "MoneyControl", date: "2026-02-14", sentiment: "positive", impact: "low", category: "market" },
  { title: "Tesla confirms India entry talks for 2027 — impact on EV stocks", source: "Economic Times", date: "2026-02-13", sentiment: "neutral", impact: "high", category: "sector" }
];

// Learning snippets for beginners
const LEARNING_SNIPPETS = [
  { title: "What is PE Ratio?", content: "Price-to-Earnings ratio shows how much investors pay for ₹1 of earnings. A lower PE may indicate undervaluation, but always compare within the same sector." },
  { title: "Market Cap Categories", content: "Large Cap: >₹20,000 Cr — stable, lower risk. Mid Cap: ₹5,000-20,000 Cr — moderate growth + risk. Small Cap: <₹5,000 Cr — high growth + high risk." },
  { title: "What is ROE?", content: "Return on Equity measures how efficiently a company uses shareholder money to generate profits. Higher ROE (>15%) is generally considered good." },
  { title: "Bull vs Bear Market", content: "Bull Market: prices rising, optimism high. Bear Market: prices falling, pessimism dominant. Markets cycle between both — stay invested for the long term." },
  { title: "Why Diversify?", content: "Don't put all your eggs in one basket. Spread investments across sectors and market caps to reduce risk without sacrificing potential returns." }
];

// Helper functions
function getStockList() {
  return Object.values(STOCKS);
}

function getStockByTicker(ticker) {
  return STOCKS[ticker] || null;
}

function getTopGainers() {
  return getStockList().sort((a, b) => b.change - a.change).slice(0, 5);
}

function getTopLosers() {
  return getStockList().sort((a, b) => a.change - b.change).slice(0, 5);
}

function getAllNews() {
  const stockNews = getStockList().flatMap(s => s.news.map(n => ({ ...n, stock: s.ticker })));
  return [...MARKET_NEWS.map(n => ({ ...n, stock: null })), ...stockNews]
    .sort((a, b) => new Date(b.date) - new Date(a.date));
}

function formatCurrency(value) {
  return '₹' + value.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function formatChange(change) {
  const sign = change >= 0 ? '+' : '';
  return sign + change.toFixed(2) + '%';
}

function formatCompactNumber(num) {
  if (num >= 10000) return (num / 1000).toFixed(0) + 'K Cr';
  if (num >= 1000) return (num / 1000).toFixed(1) + 'K Cr';
  return '₹' + num + ' Cr';
}
