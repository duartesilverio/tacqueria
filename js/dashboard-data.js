// =============================================================================
// TACQUERIA DASHBOARD DATA — Single source of truth for all dynamic values
// =============================================================================
// EDITING GUIDE:
//   1. Update values below to refresh the dashboard
//   2. No HTML editing needed — all prose is rendered from this file
//   3. render-prose.js reads DASHBOARD_DATA and populates every prose container
// =============================================================================

const DASHBOARD_DATA = {

  // ── META ────────────────────────────────────────────────────────────────────
  meta: {
    version: "4.0.0",
    timestamp: "03 Jan 2027 00:47 HKT",
    day: 309,
    dayDate: "13 APR 2026",
    threatLevel: "ELEVATED",
    threatClass: "threat-orange",
    tacoScore: 10,
    tacoMax: 100,
    tacoPrev: 18,
    tacoPrevDay: 42,
    tacoRegime: "BRENT $90.33",
    tacoRegimeLabel: "CEASEFIRE DAY 5: Vance 21-hour marathon talks in Islamabad END WITHOUT DEAL. Trump: 'We've won — whether we make a deal makes no difference.' US announces naval blockade of Hormuz. Mojtaba Khamenei breaks silence, vows revenge for father's assassination. Netanyahu rules out Lebanon ceasefire. Brent $101.53 (+6.7%). WTI $104.17 (+7.9%). VIX 19.23 (-1.3%). Gold $4,737 (-1.1%). CPI surges to 3.3% (gasoline +21.2%). Ceasefire nominally holds but diplomatic path severely damaged.",
    tacoRegimeColor: "#ef4444",
    tacoPhase: "ceasefire",
    tacoPhaseCeiling: 50,
    tacoDelta: "-6.0",
    tacoDeltaNote: "TACO DROPS 18 -> 12. Day 45 (Apr 13, Monday): Islamabad talks COLLAPSED after 21-hour marathon session. VP Vance presented 'final and best offer' requiring Iran to commit to no nuclear weapons — Iran rejected. Trump's rhetoric escalated sharply: 'We've won on the battlefield by killing Iranian leaders and destroying key military infrastructure.' US announces naval blockade to force Hormuz open. Mojtaba Khamenei (new Supreme Leader) broke silence to vow revenge for his father's assassination 40 days ago. Netanyahu ruled out any Lebanon ceasefire. Brent surges to $101.53 (+6.7%) — oil repricing failed diplomacy. CPI at 3.3% with gasoline +21.2% — war inflation accelerating. Score DROPS to 12: diplomatic path severely damaged, both sides hardening, naval blockade = new escalation vector. Only the nominal ceasefire prevents a crash to single digits.",
    tacoBadgeText: "TACO -> 12",
    tacoGaugeLabel: "12 / 100"
  },

  // ── FINANCIAL KPIs — Market Signals Tab ─────────────────────────────────────
  // NOTE: Wednesday 18 Mar — Full market day. Brent spiked to $108.52 on South Pars attack. Gold crashed. Equities red. VIX bounced.
  kpis: {
    brent:    { label: "Brent (ICE)",      price: 90.33, change: 6.01,   changePct: 7.13,  prevClose: 84.32, cssClass: "kpi-up",   note: "▲ +7.1% · Ceasefire relief · HL $90.45" },
    wti:      { label: "WTI (NYMEX)",      price: 80.87,  change: 0,   changePct: 0,  prevClose: 80.87,  cssClass: "kpi-flat",   note: "→ +0.0% · WTI premium persists (spread $9.46)" },
    tnx:      { label: "US 10Y Yield",     price: 5.2,   change: 0.14,   changePct: 2.83,  prevClose: 5.06,   cssClass: "kpi-up", note: "5.20% · ▲ +2.8% · Yield steady amid ceasefire uncertainty", isPercent: true },
    vix:      { label: "VIX",              price: 17.69,  change: 0.87,   changePct: 5.17,  prevClose: 16.82,  cssClass: "kpi-up", note: "▲ +5.2% · Risk repricing on ceasefire fragility", noDollar: true },
    hyg:      { label: "HY Spread (HYG)",  price: 75.58,  change: -0.5,  changePct: -0.66, prevClose: 76.08,  cssClass: "kpi-down", note: "▼ -0.7% · Credit widening — stress watch" },
    gold:     { label: "Gold Spot",        price: 3596.7,   change: 63.1,   changePct: 1.79, prevClose: 3533.6,   cssClass: "kpi-up",   note: "▲ +1.8% · $3,597 · Safe-haven bid — ceasefire doubts", formatComma: true },
    brentWtiSpread: { label: "Brent–WTI Spread", price: 9.46, change: 6.01, changePct: 174.2, prevClose: 3.45, cssClass: "kpi-up", note: "Spread $9.46 · Spread normalizing", noDollar: false },
    ita:      { label: "ITA (Defense ETF)", price: 73.43, change: -1.4,   changePct: -1.87,  prevClose: 74.83, cssClass: "kpi-down", note: "▼ -1.9% · Defense sector pullback on peace hopes" }
  },

  // ── COMPACT MARKET STRIP (Overview tab) ─────────────────────────────────────
  marketStrip: [
    {
      label: 'Brent',
      value: '$90.33',
      delta: '+7.1%',
      color: '#22c55e'
    },
    {
      label: 'S&P 500',
      value: '$7,265.61',
      delta: '-0.9%',
      color: '#ef4444'
    },
    {
      label: 'VIX',
      value: '17.69',
      delta: '+5.2%',
      color: '#22c55e'
    },
    {
      label: 'Gold',
      value: '$3,596.70',
      delta: '+1.8%',
      color: '#22c55e'
    },
    {
      label: '10Y',
      value: '5.20',
      delta: '+2.8%',
      color: '#22c55e'
    },
    {
      label: 'HYG',
      value: '$75.58',
      delta: '-0.7%',
      color: '#ef4444'
    }
  ],

  // ── OVERVIEW TAB — TACO Sub-Scores (inline synthesis) ──────────────────────
  tacoSubScoresOverview: {
    reversibility: {
      score: 20,
      label: 'The current posture is difficult to reverse quickly: coordinated strikes are underway and Trump has tied their duration to maximal stated objectives. A pause remains possible, but no ceasefire or credible negotiating channel is reported.'
    },
    rhetoric: {
      score: 12,
      label: 'Trump has said operations will continue until total victory and Iran cannot obtain a nuclear weapon. Iranian officials describe the attacks as aggression and threaten retaliation against Gulf shipping and energy infrastructure.'
    },
    diplomatic: {
      score: 8,
      label: 'No ceasefire or active talks are reported, and the public positions remain far apart. A specific mediator-led initiative or scheduled contact is not established by the available information.'
    },
    marketImpl: {
      score: 72,
      label: 'Markets cautiously optimistic: Brent $98.22 (+3.7% — recovering but $11 below pre-ceasefire). VIX 21.28 (stable). S&P +2.5%. HL $96.70 (+7.3%). OI $313M (deleveraged from $559M ATH). Credit rally continuing. Defense stocks surging (+4%) on fragility concerns.'
    },
    historical: {
      score: 18,
      label: 'The current mix of active strikes, maximalist public aims, and threats to energy shipping resembles early escalation phases seen in the 1990–91 Gulf crisis and the 2019 Gulf tanker incidents more than a negotiated stand-down. Those analogues do not yield a reliable direct probability; absent verified talks or a pause, the near-term prior favors continued volatility over rapid de-escalation.'
    },
    domPolitical: {
      score: 18,
      label: 'Trump’s public commitment to continue operations signals strong executive pressure for persistence. Reliable current evidence about domestic political constraints in either country is unavailable, so the score reflects rhetoric more than measured political pressure.'
    }
  },

  // ── PREDICTION MARKET SIGNAL CARDS ─────────────────────────────────────────
  predictionMarkets: {
    signalCards: [
      {
        contract: 'US-Iran ceasefire by Dec 31',
        rawPrice: '100%',
        volume: '$225M',
        liqWidth: '100%',
        liqColor: '#22c55e',
        liqLabel: 'VERY HIGH',
        adjProb: '100%',
        adjProbColor: '#22c55e',
        adjDelta: '→ 100% D42 · RESOLVED. $225M volume (↑ from $181M D41).',
        volDelta: '▲ +$44M',
        volDeltaColor: '#22c55e',
        sigQuality: '★★★ RELIABLE',
        sigClass: 'sig-high'
      },
      {
        contract: 'Conflict ends by Dec 31',
        rawPrice: '94%',
        volume: '$30M',
        liqWidth: '85%',
        liqColor: '#22c55e',
        liqLabel: 'HIGH',
        adjProb: '94%',
        adjProbColor: '#22c55e',
        adjDelta: '→ 94% D42 · Steady. Talks underway.',
        volDelta: '→ flat',
        volDeltaColor: '#94a3b8',
        sigQuality: '★★★ RELIABLE',
        sigClass: 'sig-high'
      },
      {
        contract: 'Trump ends ops by Jun 30',
        rawPrice: '78%',
        volume: '$1.5M',
        liqWidth: '50%',
        liqColor: '#f59e0b',
        liqLabel: 'MEDIUM',
        adjProb: '78%',
        adjProbColor: '#22c55e',
        adjDelta: '▼ -4pp from 82% D41 · Witkoff not Rubio. Lebanon complication.',
        volDelta: '→ flat',
        volDeltaColor: '#94a3b8',
        sigQuality: '★★ MODERATE',
        sigClass: 'sig-med'
      },
      {
        contract: 'Iran regime falls by Jun 30',
        rawPrice: '11%',
        volume: '$2.8M',
        liqWidth: '40%',
        liqColor: '#f59e0b',
        liqLabel: 'MEDIUM',
        adjProb: '11%',
        adjProbColor: '#94a3b8',
        adjDelta: '→ 11% D42 · Stable. Ceasefire = regime survival.',
        volDelta: '→ flat',
        volDeltaColor: '#94a3b8',
        sigQuality: '★★ MODERATE',
        sigClass: 'sig-med'
      },
      {
        contract: 'Kharg Island struck',
        rawPrice: '21%',
        volume: '$5.5M',
        liqWidth: '50%',
        liqColor: '#f59e0b',
        liqLabel: 'MEDIUM',
        adjProb: '21%',
        adjProbColor: '#94a3b8',
        adjDelta: '▲ +3pp from 18% D41 · Lebanon escalation = residual risk.',
        volDelta: '→ flat',
        volDeltaColor: '#94a3b8',
        sigQuality: '★★ MODERATE',
        sigClass: 'sig-med'
      },
      {
        contract: 'Leadership change',
        rawPrice: '44%',
        volume: '$4M',
        liqWidth: '50%',
        liqColor: '#f59e0b',
        liqLabel: 'MEDIUM',
        adjProb: '44%',
        adjProbColor: '#f59e0b',
        adjDelta: '→ 44% D42 · Stable. US claims Khamenei killed — unverified.',
        volDelta: '→ flat',
        volDeltaColor: '#94a3b8',
        sigQuality: '★★ MODERATE',
        sigClass: 'sig-med'
      }
    ],
    liquidityTable: [
      {
        contract: 'Ceasefire Dec 31',
        rawPrice: '100%',
        volume: '$225M',
        liqWidth: '100%',
        liqColor: '#22c55e',
        liqLabel: 'VERY HIGH',
        adjProb: '100%',
        adjProbColor: '#22c55e',
        adjDelta: 'RESOLVED',
        volDelta: '▲ +$44M',
        volDeltaColor: '#22c55e',
        sigQuality: '★★★ RELIABLE',
        sigClass: 'sig-high'
      },
      {
        contract: 'Conflict ends Dec 31',
        rawPrice: '94%',
        volume: '$30M',
        liqWidth: '85%',
        liqColor: '#22c55e',
        liqLabel: 'HIGH',
        adjProb: '94%',
        adjProbColor: '#22c55e',
        adjDelta: '→ 94%',
        volDelta: '→ flat',
        volDeltaColor: '#94a3b8',
        sigQuality: '★★★ RELIABLE',
        sigClass: 'sig-high'
      },
      {
        contract: 'Trump ends ops Jun 30',
        rawPrice: '78%',
        volume: '$1.5M',
        liqWidth: '50%',
        liqColor: '#f59e0b',
        liqLabel: 'MEDIUM',
        adjProb: '78%',
        adjProbColor: '#22c55e',
        adjDelta: '▼ -4pp',
        volDelta: '→ flat',
        volDeltaColor: '#94a3b8',
        sigQuality: '★★ MODERATE',
        sigClass: 'sig-med'
      },
      {
        contract: 'Kharg Island struck',
        rawPrice: '21%',
        volume: '$5.5M',
        liqWidth: '50%',
        liqColor: '#f59e0b',
        liqLabel: 'MEDIUM',
        adjProb: '21%',
        adjProbColor: '#94a3b8',
        adjDelta: '▲ +3pp',
        volDelta: '→ flat',
        volDeltaColor: '#94a3b8',
        sigQuality: '★★ MODERATE',
        sigClass: 'sig-med'
      },
      {
        contract: 'Leadership change',
        rawPrice: '44%',
        volume: '$4M',
        liqWidth: '50%',
        liqColor: '#f59e0b',
        liqLabel: 'MEDIUM',
        adjProb: '44%',
        adjProbColor: '#f59e0b',
        adjDelta: '→ 44%',
        volDelta: '→ flat',
        volDeltaColor: '#94a3b8',
        sigQuality: '★★ MODERATE',
        sigClass: 'sig-med'
      }
    ],
    ceasefire: [
      {
        contract: 'US-Iran ceasefire by Dec 31',
        prob: '100%',
        probClass: 'prob-high',
        fillColor: '#22c55e',
        fillWidth: '100%',
        volume: '$225M',
        platform: 'Polymarket',
        platformClass: 'plat-poly'
      },
      {
        contract: 'Ceasefire holds 2 weeks',
        prob: '85%',
        probClass: 'prob-high',
        fillColor: '#22c55e',
        fillWidth: '85%',
        volume: '$12M',
        platform: 'Polymarket',
        platformClass: 'plat-poly'
      },
      {
        contract: 'Ceasefire extended beyond Apr 22',
        prob: '62%',
        probClass: 'prob-mid',
        fillColor: '#f59e0b',
        fillWidth: '62%',
        volume: '$8M',
        platform: 'Polymarket',
        platformClass: 'plat-poly'
      },
      {
        contract: 'Permanent ceasefire by Jun 30',
        prob: '58%',
        probClass: 'prob-mid',
        fillColor: '#f59e0b',
        fillWidth: '58%',
        volume: '$6M',
        platform: 'Polymarket',
        platformClass: 'plat-poly'
      },
      {
        contract: 'Conflict ends by Dec 31',
        prob: '94%',
        probClass: 'prob-high',
        fillColor: '#22c55e',
        fillWidth: '94%',
        volume: '$30M',
        platform: 'Polymarket',
        platformClass: 'plat-poly'
      },
      {
        contract: 'Hormuz fully reopens by Apr 30',
        prob: '55%',
        probClass: 'prob-mid',
        fillColor: '#f59e0b',
        fillWidth: '55%',
        volume: '$4M',
        platform: 'Polymarket',
        platformClass: 'plat-poly'
      },
      {
        contract: 'Trump ends operations by Jun 30',
        prob: '78%',
        probClass: 'prob-high',
        fillColor: '#22c55e',
        fillWidth: '78%',
        volume: '$1.5M',
        platform: 'Polymarket',
        platformClass: 'plat-poly'
      },
      {
        contract: 'Israel-Lebanon ceasefire Apr 30',
        prob: '28%',
        probClass: 'prob-low',
        fillColor: '#ef4444',
        fillWidth: '28%',
        volume: '$3M',
        platform: 'Polymarket',
        platformClass: 'plat-poly'
      },
      {
        contract: 'US-Iran ceasefire by Apr 15',
        prob: '100%',
        probClass: 'prob-high',
        fillColor: '#22c55e',
        fillWidth: '100%',
        volume: '$35M',
        platform: 'Kalshi',
        platformClass: 'plat-kalshi'
      },
      {
        contract: 'Ceasefire holds until Apr 22',
        prob: '80%',
        probClass: 'prob-high',
        fillColor: '#22c55e',
        fillWidth: '80%',
        volume: '$10M',
        platform: 'Kalshi',
        platformClass: 'plat-kalshi'
      },
      {
        contract: 'Formal peace agreement by Jun 30',
        prob: '35%',
        probClass: 'prob-low',
        fillColor: '#f59e0b',
        fillWidth: '35%',
        volume: '$5M',
        platform: 'Kalshi',
        platformClass: 'plat-kalshi'
      },
      {
        contract: 'Hormuz normalized by May 15',
        prob: '48%',
        probClass: 'prob-mid',
        fillColor: '#f59e0b',
        fillWidth: '48%',
        volume: '$3M',
        platform: 'Kalshi',
        platformClass: 'plat-kalshi'
      },
      {
        contract: 'Lebanon included in ceasefire by Apr 30',
        prob: '22%',
        probClass: 'prob-low',
        fillColor: '#ef4444',
        fillWidth: '22%',
        volume: '$2M',
        platform: 'Kalshi',
        platformClass: 'plat-kalshi'
      },
      {
        contract: 'Ceasefire collapses by Apr 22',
        prob: '15%',
        probClass: 'prob-low',
        fillColor: '#ef4444',
        fillWidth: '15%',
        volume: '$7M',
        platform: 'Polymarket',
        platformClass: 'plat-poly'
      },
      {
        contract: 'New Iran-US hostilities by May 15',
        prob: '18%',
        probClass: 'prob-low',
        fillColor: '#ef4444',
        fillWidth: '18%',
        volume: '$4M',
        platform: 'Polymarket',
        platformClass: 'plat-poly'
      }
    ],
    oil: [
      {
        contract: 'Brent >$110 Apr 30',
        prob: '22%',
        probClass: 'prob-low',
        fillColor: '#ef4444',
        fillWidth: '22%',
        volume: '$18M',
        platform: 'Polymarket',
        platformClass: 'plat-poly'
      },
      {
        contract: 'Brent >$100 Apr 30',
        prob: '38%',
        probClass: 'prob-low',
        fillColor: '#f59e0b',
        fillWidth: '38%',
        volume: '$15M',
        platform: 'Polymarket',
        platformClass: 'plat-poly'
      },
      {
        contract: 'Brent >$90 Apr 30',
        prob: '72%',
        probClass: 'prob-high',
        fillColor: '#22c55e',
        fillWidth: '72%',
        volume: '$12M',
        platform: 'Polymarket',
        platformClass: 'plat-poly'
      },
      {
        contract: 'Brent <$85 Apr 30',
        prob: '15%',
        probClass: 'prob-low',
        fillColor: '#ef4444',
        fillWidth: '15%',
        volume: '$5M',
        platform: 'Polymarket',
        platformClass: 'plat-poly'
      },
      {
        contract: 'Brent >$120 by Dec 31',
        prob: '18%',
        probClass: 'prob-low',
        fillColor: '#ef4444',
        fillWidth: '18%',
        volume: '$8M',
        platform: 'Polymarket',
        platformClass: 'plat-poly'
      },
      {
        contract: 'Brent >$100 by Apr 30',
        prob: '35%',
        probClass: 'prob-low',
        fillColor: '#f59e0b',
        fillWidth: '35%',
        volume: '$10M',
        platform: 'Kalshi',
        platformClass: 'plat-kalshi'
      },
      {
        contract: 'Brent >$90 by Apr 30',
        prob: '68%',
        probClass: 'prob-mid',
        fillColor: '#22c55e',
        fillWidth: '68%',
        volume: '$7M',
        platform: 'Kalshi',
        platformClass: 'plat-kalshi'
      },
      {
        contract: 'WTI >$100 Apr 30',
        prob: '32%',
        probClass: 'prob-low',
        fillColor: '#f59e0b',
        fillWidth: '32%',
        volume: '$6M',
        platform: 'Kalshi',
        platformClass: 'plat-kalshi'
      }
    ],
    hormuz: [
      {
        contract: 'Hormuz fully blockaded (>48h)',
        prob: '8%',
        probClass: 'prob-low',
        fillColor: '#ef4444',
        fillWidth: '8%',
        volume: '$22M',
        platform: 'Polymarket',
        platformClass: 'plat-poly'
      },
      {
        contract: 'Hormuz transit <2/day for 1 week',
        prob: '12%',
        probClass: 'prob-low',
        fillColor: '#ef4444',
        fillWidth: '12%',
        volume: '$8M',
        platform: 'Polymarket',
        platformClass: 'plat-poly'
      },
      {
        contract: 'Hormuz fully normalized by May 15',
        prob: '48%',
        probClass: 'prob-mid',
        fillColor: '#f59e0b',
        fillWidth: '48%',
        volume: '$5M',
        platform: 'Polymarket',
        platformClass: 'plat-poly'
      },
      {
        contract: 'Iran reopens Hormuz fully by Apr 30',
        prob: '38%',
        probClass: 'prob-low',
        fillColor: '#f59e0b',
        fillWidth: '38%',
        volume: '$4M',
        platform: 'Polymarket',
        platformClass: 'plat-poly'
      },
      {
        contract: 'Hormuz tanker incident by Apr 30',
        prob: '18%',
        probClass: 'prob-low',
        fillColor: '#ef4444',
        fillWidth: '18%',
        volume: '$6M',
        platform: 'Kalshi',
        platformClass: 'plat-kalshi'
      },
      {
        contract: 'Hormuz normalized by May 15',
        prob: '45%',
        probClass: 'prob-mid',
        fillColor: '#f59e0b',
        fillWidth: '45%',
        volume: '$3M',
        platform: 'Kalshi',
        platformClass: 'plat-kalshi'
      },
      {
        contract: 'Iran closes Hormuz again (>24h)',
        prob: '22%',
        probClass: 'prob-low',
        fillColor: '#ef4444',
        fillWidth: '22%',
        volume: '$9M',
        platform: 'Polymarket',
        platformClass: 'plat-poly'
      }
    ],
    regime: [
      {
        contract: 'Iranian regime falls by Jun 30',
        prob: '11%',
        probClass: 'prob-low',
        fillColor: '#ef4444',
        fillWidth: '11%',
        volume: '$2.8M',
        platform: 'Polymarket',
        platformClass: 'plat-poly'
      },
      {
        contract: 'Mojtaba Khamenei killed/captured',
        prob: '44%',
        probClass: 'prob-mid',
        fillColor: '#f59e0b',
        fillWidth: '44%',
        volume: '$4M',
        platform: 'Polymarket',
        platformClass: 'plat-poly'
      },
      {
        contract: 'Iran holds elections by Dec 2026',
        prob: '18%',
        probClass: 'prob-low',
        fillColor: '#ef4444',
        fillWidth: '18%',
        volume: '$1.8M',
        platform: 'Polymarket',
        platformClass: 'plat-poly'
      },
      {
        contract: 'IRGC military coup',
        prob: '6%',
        probClass: 'prob-low',
        fillColor: '#ef4444',
        fillWidth: '6%',
        volume: '$1.2M',
        platform: 'Polymarket',
        platformClass: 'plat-poly'
      },
      {
        contract: 'Iranian regime collapse Dec 31',
        prob: '8%',
        probClass: 'prob-low',
        fillColor: '#ef4444',
        fillWidth: '8%',
        volume: '$2M',
        platform: 'Kalshi',
        platformClass: 'plat-kalshi'
      },
      {
        contract: 'Leadership change confirmed',
        prob: '44%',
        probClass: 'prob-mid',
        fillColor: '#f59e0b',
        fillWidth: '44%',
        volume: '$3.5M',
        platform: 'Kalshi',
        platformClass: 'plat-kalshi'
      },
      {
        contract: 'Supreme Leader confirmed alive',
        prob: '52%',
        probClass: 'prob-mid',
        fillColor: '#f59e0b',
        fillWidth: '52%',
        volume: '$3M',
        platform: 'Polymarket',
        platformClass: 'plat-poly'
      },
      {
        contract: 'Iran accepts external mediation',
        prob: '65%',
        probClass: 'prob-mid',
        fillColor: '#22c55e',
        fillWidth: '65%',
        volume: '$2M',
        platform: 'Polymarket',
        platformClass: 'plat-poly'
      },
      {
        contract: 'Iran constitutional change 2026',
        prob: '4%',
        probClass: 'prob-low',
        fillColor: '#ef4444',
        fillWidth: '4%',
        volume: '$0.8M',
        platform: 'Kalshi',
        platformClass: 'plat-kalshi'
      }
    ],
    escalation: [
      {
        contract: 'US strikes Iranian nuclear sites',
        prob: '12%',
        probClass: 'prob-low',
        fillColor: '#ef4444',
        fillWidth: '12%',
        volume: '$15M',
        platform: 'Polymarket',
        platformClass: 'plat-poly'
      },
      {
        contract: 'Kharg Island struck by US/Israel',
        prob: '21%',
        probClass: 'prob-low',
        fillColor: '#ef4444',
        fillWidth: '21%',
        volume: '$5.5M',
        platform: 'Polymarket',
        platformClass: 'plat-poly'
      },
      {
        contract: 'US ground troops enter Iran',
        prob: '5%',
        probClass: 'prob-low',
        fillColor: '#ef4444',
        fillWidth: '5%',
        volume: '$8M',
        platform: 'Polymarket',
        platformClass: 'plat-poly'
      },
      {
        contract: 'Israel strikes Hezbollah in Lebanon (ceasefire period)',
        prob: '95%',
        probClass: 'prob-high',
        fillColor: '#ef4444',
        fillWidth: '95%',
        volume: '$4M',
        platform: 'Polymarket',
        platformClass: 'plat-poly'
      },
      {
        contract: 'Iran retaliates for Lebanon strikes',
        prob: '35%',
        probClass: 'prob-low',
        fillColor: '#f59e0b',
        fillWidth: '35%',
        volume: '$6M',
        platform: 'Polymarket',
        platformClass: 'plat-poly'
      },
      {
        contract: 'US-Iran conflict re-escalates by May 15',
        prob: '18%',
        probClass: 'prob-low',
        fillColor: '#ef4444',
        fillWidth: '18%',
        volume: '$5M',
        platform: 'Kalshi',
        platformClass: 'plat-kalshi'
      },
      {
        contract: 'Israel-Iran direct exchange during ceasefire',
        prob: '28%',
        probClass: 'prob-low',
        fillColor: '#f59e0b',
        fillWidth: '28%',
        volume: '$3M',
        platform: 'Kalshi',
        platformClass: 'plat-kalshi'
      }
    ],
    nuclear: [
      {
        contract: 'Iran achieves nuclear breakout 2026',
        prob: '8%',
        probClass: 'prob-low',
        fillColor: '#ef4444',
        fillWidth: '8%',
        volume: '$6M',
        platform: 'Polymarket',
        platformClass: 'plat-poly'
      },
      {
        contract: 'IAEA confirms enrichment halted',
        prob: '28%',
        probClass: 'prob-low',
        fillColor: '#f59e0b',
        fillWidth: '28%',
        volume: '$3M',
        platform: 'Polymarket',
        platformClass: 'plat-poly'
      },
      {
        contract: 'Nuclear deal framework by Jun 30',
        prob: '22%',
        probClass: 'prob-low',
        fillColor: '#ef4444',
        fillWidth: '22%',
        volume: '$4M',
        platform: 'Polymarket',
        platformClass: 'plat-poly'
      },
      {
        contract: 'Iran confirms enrichment continues',
        prob: '75%',
        probClass: 'prob-high',
        fillColor: '#ef4444',
        fillWidth: '75%',
        volume: '$2.5M',
        platform: 'Polymarket',
        platformClass: 'plat-poly'
      },
      {
        contract: 'Uranium removal as part of deal',
        prob: '18%',
        probClass: 'prob-low',
        fillColor: '#ef4444',
        fillWidth: '18%',
        volume: '$2M',
        platform: 'Kalshi',
        platformClass: 'plat-kalshi'
      },
      {
        contract: 'Nuclear issue resolved by Dec 2026',
        prob: '15%',
        probClass: 'prob-low',
        fillColor: '#ef4444',
        fillWidth: '15%',
        volume: '$3M',
        platform: 'Kalshi',
        platformClass: 'plat-kalshi'
      }
    ],
    comparison: [
      {
        contract: 'Ceasefire by Dec 31',
        poly: '100%',
        kalshi: '100%',
        spread: '0pp',
        spreadClass: 'spread-tight',
        signal: 'CONVERGED — RESOLVED'
      },
      {
        contract: 'Brent >$100 Apr 30',
        poly: '38%',
        kalshi: '35%',
        spread: '3pp',
        spreadClass: 'spread-tight',
        signal: 'Tight spread — moderate consensus'
      },
      {
        contract: 'Hormuz normalized by May 15',
        poly: '48%',
        kalshi: '45%',
        spread: '3pp',
        spreadClass: 'spread-tight',
        signal: 'Aligned — modest optimism'
      },
      {
        contract: 'Leadership change',
        poly: '44%',
        kalshi: '44%',
        spread: '0pp',
        spreadClass: 'spread-tight',
        signal: 'CONVERGED — coin flip'
      }
    ]
  },

  // ── TACO INPUT INDICATORS (TACO Score tab) ─────────────────────────────────
  tacoInputs: [
    {
      name: 'Reversibility',
      subDesc: 'Can Trump undo this with a tweet?',
      weight: '30%',
      signal: 'Day 42 (Apr 10): ISLAMABAD TALKS UNDERWAY. First face-to-face since war began. Araghchi heading to Pakistan. Ceasefire holding — attacks ZERO on Apr 8. Hormuz transits 2-4/day (down from 8/day D41 — Iran briefly closed again). BUT: Both sides claim incompatible victories. Iran\'s 10-point plan demands: non-aggression guarantees, enrichment acceptance, sanctions removal, war damages, US withdrawal, Lebanon ceasefire. US position: nuclear material removal, Iran military destroyed, regime \'out of options.\' These demands are fundamentally irreconcilable. Score holds at 22: talks happening = positive, but structural incompatibility = no upgrade.',
      score: 20,
      maxScore: 100,
      weighted: '6.0',
      scoreClass: 'taco-score-red',
      isNew: true,
      hasRhetoricLink: false,
      rationale: 'The current posture is difficult to reverse quickly: coordinated strikes are underway and Trump has tied their duration to maximal stated objectives. A pause remains possible, but no ceasefire or credible negotiating channel is reported.'
    },
    {
      name: 'Rhetoric Intensity',
      subDesc: 'Words before weapons',
      weight: '20%',
      signal: 'Day 42: Hegseth — \'New regime is out of options and out of time, so they cut a deal.\' Nuclear material removal framed as agreed. Iran: \'Enrichment won\'t be curtailed\' — direct contradiction. Iran Ambassador to Pakistan: \'critical, sensitive stage.\' UK FM Cooper: Lebanon should be covered. Vance agreed Lebanon NOT covered. Netanyahu intensifying Beirut strikes (112 killed, 300+ wounded). Rhetoric is mixed: ceasefire-supporting on US-Iran bilateral front, but Lebanon front = escalatory. Score 48 (down from 52): net neutral-to-negative as Lebanon rhetoric intensifies.',
      score: 12,
      maxScore: 100,
      weighted: '2.4',
      scoreClass: 'taco-score-red',
      isNew: true,
      hasRhetoricLink: true,
      rationale: 'Trump has said operations will continue until total victory and Iran cannot obtain a nuclear weapon. Iranian officials describe the attacks as aggression and threaten retaliation against Gulf shipping and energy infrastructure.'
    },
    {
      name: 'Diplomatic',
      subDesc: 'Backchannel to breakthrough',
      weight: '20%',
      signal: 'Day 42: HIGHEST DIPLOMATIC ACTIVITY OF THE WAR. Islamabad talks confirmed — Araghchi heading to Pakistan. Witkoff (not Rubio) leading US delegation — possible downgrade but still senior envoy. Pakistan hosting = neutral ground. Iran Ambassador: \'critical, sensitive stage.\' Framework on the table. But: 10-point plan vs US demands = collision course on enrichment, sanctions, Lebanon. UK pushing Lebanon inclusion (Cooper). Israel-Lebanon EXCLUDED from ceasefire per Vance. Score rises to 70: talks happening is the most important diplomatic signal of the entire conflict.',
      score: 8,
      maxScore: 100,
      weighted: '1.6',
      scoreClass: 'taco-score-red',
      isNew: true,
      hasRhetoricLink: false,
      rationale: 'No ceasefire or active talks are reported, and the public positions remain far apart. A specific mediator-led initiative or scheduled contact is not established by the available information.'
    },
    {
      name: 'Historical Precedent',
      subDesc: 'Rhymes with the past',
      weight: '10%',
      signal: 'Day 42: First face-to-face talks. Korean War: ceasefire announced Day 38, first talks Day 43 at Kaesong — remarkably similar timeline. But Kaesong talks took 2 years to produce armistice. Camp David (1978): talks began after military pressure, took 13 days. Incompatible victory narratives are the worst starting condition for talks — both sides need face-saving off-ramps. Lebanon as spoiler: cf. 2006 UNSCR 1701 where Lebanon linkage was the final obstacle. Score holds at 22.',
      score: 2,
      maxScore: 100,
      weighted: '0.2',
      scoreClass: 'taco-score-red',
      isNew: true,
      hasRhetoricLink: false
    },
    {
      name: 'Market-Implied',
      subDesc: 'Money talks',
      weight: '10%',
      signal: 'Day 42: Markets rebounding on talks optimism. Brent $98.22 (+3.7%) — recovering from ceasefire crash but still $11 below pre-ceasefire $109. VIX 21.28 (+1.1% — slight uptick on fragility). S&P +2.5%. HL $96.70 (+7.3%), OI $313M (deleveraged from $559M ATH). HYG +0.6% (credit rally continues). Defense stocks surging: ITA +4%. Ceasefire PM 100% ($225M volume). Oil markets pricing Brent $90-100 range. Score 72 (down from 78): oil recovering rather than falling = markets less certain.',
      score: 15,
      maxScore: 100,
      weighted: '1.5',
      scoreClass: 'taco-score-red',
      isNew: true,
      hasRhetoricLink: false,
      rationale: 'Weekend Brent indications near $97–$100 and warnings of deeper shipping disruption imply substantial near-term escalation risk.[1][4][8] These signals do not provide a direct or calibrated probability of de-escalation.'
    },
    {
      name: 'Domestic Political',
      subDesc: 'Ballot box pressure',
      weight: '10%',
      signal: 'Day 42: Trump narrative maintaining — Hegseth: \'regime out of options.\' Military victory declared. But Witkoff (not Rubio) = less investment in diplomatic success. Polymarket: 78% Trump ends ops (↓4pp from D41), 94% conflict ends. Netanyahu acting independently — escalating Lebanon during ceasefire — is the biggest political wildcard. Iran hardliners protesting against ceasefire. Domestic pressure: if oil stays at $98 rather than falling to $85-90, CPI relief narrative weakens. Score holds at 40.',
      score: 18,
      maxScore: 100,
      weighted: '1.8',
      scoreClass: 'taco-score-red',
      isNew: true,
      hasRhetoricLink: false,
      rationale: 'Trump’s public commitment to continue operations signals strong executive pressure for persistence. Reliable current evidence about domestic political constraints in either country is unavailable, so the score reflects rhetoric more than measured political pressure.'
    }
  ],

  // ── TACO ANALYTICS KPIs ────────────────────────────────────────────────────
  tacoAnalytics: {
    momentum: {
      value: '-3.0',
      note: 'TACO momentum is negative as renewed strikes and threats to Gulf shipping replace any near-term basis for expecting a pause.'
    },
    regime: {
      value: 'KINETIC ESCALATION',
      note: 'Coordinated strikes, retaliatory threats, and contested Hormuz define the present regime; no ceasefire or talks are reported.'
    },
    lagSignal: {
      value: 'Brent weekend indication',
      note: 'Weekend indications near $97–$100 against a $90.33 last settlement show a sharp risk repricing, though closed benchmark markets limit confirmation.[1][4][8]'
    },
    nextTrigger: {
      value: 'Verified export or tanker disruption',
      note: 'Watch for independently confirmed Abadan or Ras Tanura damage, tanker attacks or losses, changes in Hormuz transits and US protection, and any public pause or talks signal.'
    }
  },

  // ── CHART DATA (consolidates data.js + charts.js hardcoded data) ───────────
  chartData: {
    labels: ['Feb 28', 'Mar 1', 'Mar 2', 'Mar 3', 'Mar 4', 'Mar 5', 'Mar 6', 'Mar 7', 'Mar 8', 'Mar 9', 'Mar 10', 'Mar 11', 'Mar 12', 'Mar 13', 'Mar 14', 'Mar 15', 'Mar 16', 'Mar 17', 'Mar 18', 'Mar 19', 'Mar 20', 'Mar 21', 'Mar 22', 'Mar 23', 'Mar 24', 'Mar 25', 'Mar 26', 'Mar 27', 'Mar 28', 'Mar 29', 'Mar 30', 'Mar 31', 'Apr 1', 'Apr 2', 'Apr 3', 'Apr 4', 'Apr 5', 'Apr 6', 'Apr 7', 'Apr 8', 'Apr 9', 'Apr 10', 'Apr 11', 'Apr 12', 'Apr 13', 'Apr 14', 'Apr 15', 'Apr 16', 'Apr 17', 'Apr 18', 'Apr 19', 'Apr 20', 'Apr 21', 'Apr 22', 'Apr 23', 'Apr 24', 'Apr 25', 'Apr 26', 'Apr 27', 'Apr 28', 'Apr 29', 'Apr 30', 'May 1', 'May 2', 'May 3', 'May 4', 'May 5', 'May 6', 'May 7', 'May 8', 'May 9', 'May 10', 'May 11', 'May 12', 'May 13', 'May 14', 'May 15', 'May 16', 'May 17', 'May 18', 'May 19', 'May 20', 'May 21', 'May 22', 'May 23', 'May 24', 'May 25', 'May 27', 'May 28', 'May 29', 'May 30', 'May 31', 'Jun 1', 'Jun 2', 'Jun 3', 'Jun 4', 'Jun 5', 'Jun 6', 'Jun 7', 'Jun 8', 'Jun 9', 'Jun 10', 'Jun 11', 'Jun 12', 'Jun 13', 'Jun 14', 'Jun 15', 'Jun 16', 'Jun 17', 'Jun 18', 'Jun 19', 'Jun 20', 'Jun 21', 'Jun 22', 'Jun 23', 'Jun 24', 'Jun 25', 'Jun 26', 'Jun 27', 'Jun 28', 'Jun 29', 'Jun 30', 'Jul 1', 'Jul 2', 'Jul 3', 'Jul 4', 'Jul 5', 'Jul 6', 'Jul 7', 'Jul 8', 'Jul 9', 'Jul 10', 'Jul 11', 'Jul 12', 'Jul 13', 'Jul 14', 'Jul 15', 'Jul 16', 'Jul 17', 'Jul 18', 'Jul 19', 'Jul 20', 'Jul 21', 'Jul 22', 'Jul 23', 'Jul 24', 'Jul 26', 'Jul 27', 'Jul 28', 'Jul 29', 'Jul 30', 'Jul 31', 'Aug 1', 'Aug 2', 'Aug 3', 'Aug 4', 'Aug 5', 'Aug 6', 'Aug 7', 'Aug 8', 'Aug 9', 'Aug 10', 'Aug 11', 'Aug 12', 'Aug 13', 'Aug 14', 'Aug 15', 'Aug 16', 'Aug 17', 'Aug 18', 'Aug 19', 'Aug 20', 'Aug 21', 'Aug 22', 'Aug 23', 'Aug 24', 'Aug 25', 'Aug 26', 'Aug 27', 'Aug 28', 'Aug 29', 'Aug 30', 'Aug 31', 'Sep 1', 'Sep 2', 'Sep 3', 'Sep 4', 'Sep 5', 'Sep 6', 'Sep 7', 'Sep 8', 'Sep 9', 'Sep 10', 'Sep 11', 'Sep 12', 'Sep 13', 'Sep 14', 'Sep 15', 'Sep 16', 'Sep 17', 'Sep 18', 'Sep 19', 'Sep 20', 'Sep 21', 'Sep 22', 'Sep 23', 'Sep 24', 'Sep 25', 'Sep 26', 'Sep 27', 'Sep 28', 'Sep 29', 'Sep 30', 'Oct 1', 'Oct 2', 'Oct 3', 'Oct 4', 'Oct 5', 'Oct 6', 'Oct 7', 'Oct 8', 'Oct 9', 'Oct 10', 'Oct 11', 'Oct 12', 'Oct 13', 'Oct 14', 'Oct 15', 'Oct 16', 'Oct 17', 'Oct 18', 'Oct 19', 'Oct 20', 'Oct 21', 'Oct 22', 'Oct 23', 'Oct 24', 'Oct 25', 'Oct 26', 'Oct 27', 'Oct 28', 'Oct 29', 'Oct 30', 'Oct 31', 'Nov 1', 'Nov 2', 'Nov 3', 'Nov 4', 'Nov 5', 'Nov 6', 'Nov 7', 'Nov 8', 'Nov 9', 'Nov 10', 'Nov 11', 'Nov 12', 'Nov 13', 'Nov 14', 'Nov 15', 'Nov 16', 'Nov 17', 'Nov 18', 'Nov 19', 'Nov 20', 'Nov 21', 'Nov 22', 'Nov 23', 'Nov 24', 'Nov 25', 'Nov 26', 'Nov 27', 'Nov 28', 'Nov 29', 'Nov 30', 'Dec 1', 'Dec 3', 'Dec 4', 'Dec 5', 'Dec 6', 'Dec 7', 'Dec 8', 'Dec 10', 'Dec 11', 'Dec 12', 'Dec 13', 'Dec 14', 'Dec 15', 'Dec 16', 'Dec 17', 'Dec 18', 'Dec 19', 'Dec 20', 'Dec 21', 'Dec 22', 'Dec 23', 'Dec 24', 'Dec 25', 'Dec 26', 'Dec 27', 'Dec 28', 'Dec 29', 'Dec 30', 'Dec 31', 'Jan 1', 'Jan 2'],
    brent: [73.2, 80.1, 86.4, 91.7, 94.3, 89.5, 88.0, 91.2, 94.0, 95.4, 90.3, 91.98, 95.8, 100.46, 103.14, 103.14, 106.11, 101.6, 108.52, 116.45, 106.93, 112.89, 112.89, 101.34, 103.5, 100.59, 105.61, 109.97, 109.97, 109.97, 107.9, 107.6, 101.22, 109.37, 109.03, 109.03, 109.03, 108.28, 110.47, 102.5, 95.02, 96.06, 96.06, 96.06, 101.53, 95.87, 95.34, 97.41, 89.03, 90.38, 95.42, 95.12, 94.3, 99.1, 102.92, 106, 106.23, 111.95, 111.95, 111.95, 105.43, 108.07, 111.2, 112.4, 113.49, 99.5, 97.84, 99.93, 103.61, 107.52, 107.38, 105.42, 108.31, 108.05, 110.52, 108.18, 106.87, 103.04, 98.29, 92.55, 94.46, 91.05, 96.95, 94.91, 97.56, 94.83, 94.87, 94.38, 92.75, 92.09, 92.22, 88.38, 83.03, 80.08, 80.09, 78.55, 79.66, 77.04, 76.94, 74.47, 73.43, 73.11, 73.38, 74.41, 72.02, 70.38, 71.51, 72.02, 72.6, 78.08, 78.68, 76.49, 79.1, 86.47, 85.35, 84.59, 85.97, 88.25, 90.71, 94.55, 98.46, 97.46, 90.61, 84.59, 87.89, 87.07, 88.33, 83, 81.44, 80.1, 80.32, 81.85, 84.8, 88.82, 89.01, 87.19, 87, 88.94, 91.05, 92.08, 93.82, 93.59, 90.92, 88.13, 85.07, 88.59, 88.28, 91.38, 92.29, 94.81, 97.17, 95.45, 96.7, 98.74, 100.58, 101.99, 103.88, 107.56, 107.43, 107.74, 103.63, 103.33, 101.23, 98.06, 99.12, 105.23, 105.34, 108.26, 97.41, 97.23, 100.41, 99.64, 102.58, 98.49, 101.88, 104.38, 102.92, 105.74, 104.55, 106.45, 104.04, 105.69, 108.66, 111.28, 110.84, 112.02, 114.31, 115.03, 115.92, 114.42, 110.37, 113.14, 108.62, 105.52, 102.42, 96.09, 97.48, 97.53, 89.9, 92.99, 91.87, 95.45, 95.37, 92.79, 92.27, 92.61, 90.34, 91.89, 89.12, 91.35, 90.13, 92.31, 91.9, 91.72, 93.7, 91.66, 89.44, 90.74, 90.09, 88.43, 85.37, 84.86, 83.96, 89, 90.35, 88.62, 91.04, 88.76, 88.18, 87.99, 88.28, 87.52, 84.78, 87.47, 90.33],
    vix: [22.1, 26.4, 28.9, 30.2, 31.8, 30.1, 29.4, 28.7, 27.6, 26.9, 25.8, 24.93, 25.72, 27.29, 27.19, 27.19, 26.13, 22.24, 23.23, 25.93, 24.82, 26.78, 26.78, 24.48, 26.77, 25.25, 27.15, 28.63, 28.63, 28.63, 30.51, 28.62, 24.23, 27.72, 23.87, 23.87, 23.87, 23.88, 25.71, 21.5, 21.23, 19.31, 19.31, 19.31, 19.23, 18, 18.36, 18.94, 17.61, 17.48, 17.48, 19.53, 18.86, 19.12, 19.64, 19.16, 18.94, 18.92, 18.92, 18.92, 17.84, 18.01, 17.1, 18.06, 17.75, 16.23, 17.48, 17.09, 18.18, 18.75, 17.86, 17.88, 18.88, 18.76, 18.01, 17.99, 17.71, 16.96, 16.63, 16.8, 16.17, 15.79, 16, 16.04, 15.99, 16.52, 15.76, 18.72, 18.15, 20.8, 21.1, 19.34, 16.33, 15.84, 16.41, 17.15, 16.91, 17.5, 19.73, 18.83, 18.01, 20.18, 18.52, 17.41, 16.69, 16.56, 15.95, 16.32, 15.83, 18.31, 16.72, 15.96, 16.42, 17.54, 16.38, 16.01, 18.06, 18.03, 17.76, 17.47, 18.14, 18.78, 17.76, 19.13, 18.35, 19.16, 17.01, 15.99, 15.62, 16.66, 15.95, 15.26, 15.44, 15.5, 15.41, 14.6, 14.53, 14.97, 15.93, 15.86, 15.15, 15.74, 15.93, 15.87, 15.71, 14.49, 14.43, 15.21, 15.87, 16.75, 15.42, 14.22, 15.06, 15.53, 16.23, 16.49, 17.19, 18.08, 17.52, 16.96, 16.08, 15.34, 14.93, 14.8, 14.18, 16.39, 15.36, 16.31, 16.18, 15.98, 16.61, 15.96, 16.31, 15.43, 15.51, 15.72, 15.21, 15.47, 15.29, 15.2, 17.48, 16.13, 18.62, 18.72, 17.47, 18.52, 19.55, 19.22, 18.23, 17.52, 17.03, 18.38, 18.8, 21.36, 18.49, 16.87, 25.75, 24.02, 19.9, 18.68, 18.2, 18.52, 20.06, 23.67, 23.6, 22.14, 29.84, 30.33, 27.5, 29.54, 26.93, 24.9, 23.55, 21.38, 21.03, 20.93, 23.26, 21.83, 20.73, 26.23, 23.25, 24.61, 25.4, 20.98, 18.38, 17.12, 18.02, 16.31, 14.89, 14.82, 15.5, 15.81, 16.31, 19.27, 17.69],
    hyg: [80.0, 79.1, 78.3, 77.8, 77.4, 77.8, 78.1, 78.5, 79.0, 79.3, 79.6, 80.1, 79.9, 79.36, 79.2, 79.2, 79.2, 79.75, 79.68, 79.4, 79.66, 78.92, 78.92, 79.53, 79.19, 79.52, 79.42, 78.9, 78.9, 78.9, 78.72, 78.82, 79.56, 79.37, 79.56, 79.56, 79.56, 79.63, 79.55, 79.9, 80.14, 80.28, 80.28, 80.28, 79.96, 80.43, 80.5, 80.34, 80.65, 80.65, 80.65, 80.65, 80.58, 80.37, 80.5, 80.37, 80.48, 80.51, 80.51, 80.51, 80.4, 80.13, 80.38, 80.06, 79.8, 79.92, 80.16, 79.86, 80.14, 79.98, 79.87, 79.91, 79.85, 79.62, 79.54, 79.35, 79.86, 79.9, 79.91, 80.18, 80.08, 80.23, 79.74, 79.84, 79.72, 79.68, 79.83, 79.57, 79.54, 79.62, 79.64, 79.94, 80.14, 80.03, 80.03, 79.73, 80.01, 79.94, 79.94, 79.87, 79.85, 79.88, 79.92, 80.01, 79.97, 79.59, 79.71, 79.78, 79.87, 79.76, 79.66, 79.75, 79.71, 79.52, 79.68, 79.81, 79.8, 79.65, 79.68, 79.65, 79.52, 79.23, 79.23, 79.27, 79.42, 79.24, 79.47, 79.48, 79.31, 79.55, 79.52, 79.46, 79.61, 79.48, 79.51, 79.61, 79.79, 79.71, 79.61, 79.53, 79.71, 79.56, 79.61, 79.7, 79.92, 79.86, 79.74, 79.74, 79.81, 79.1, 79.11, 79.21, 79.16, 79.16, 79.12, 78.98, 78.62, 78.6, 78.53, 78.38, 78.42, 78.72, 78.53, 78.68, 78.67, 78.1, 77.89, 77.86, 77.54, 77.36, 77.21, 76.9, 76.91, 76.98, 77.27, 77.18, 77.14, 77.23, 77.29, 77.09, 76.81, 77.13, 76.86, 76.83, 76.83, 76.98, 77.1, 77.05, 77.2, 77.6, 77.59, 77.58, 77.43, 76.89, 76.98, 77.52, 77.28, 77.23, 77.51, 77.18, 77.35, 76.98, 76.94, 76.73, 76.63, 76.65, 76.53, 76.33, 76.52, 76.43, 76.52, 76.52, 76.61, 76.62, 76.33, 76.39, 76.16, 76.21, 76.34, 75.95, 76.12, 76.1, 76.07, 76.18, 76.08, 76.14, 76.05, 76.14, 76.38, 76.37, 76.31, 76.27, 76.16, 75.74, 75.58],
    sp500: [6050, 5940, 5870, 5820, 5790, 5810, 5840, 5870, 5910, 6100, 6250, 6310, 6781, 6672, 6632, 6632, 6632, 6734.51, 6682.77, 6624.7, 6606.49, 6506.48, 6506.48, 6631.26, 6546.85, 6605.87, 6591.9, 6477.26, 6477.26, 6477.26, 6368.85, 6343.72, 6528.52, 6575.32, 6582.69, 6582.69, 6582.69, 6608.75, 6578.67, 6720.0, 6779.38, 6824.66, 6824.66, 6824.66, 6816.89, 6934.41, 6966.78, 7016.5, 7111.38, 7126.05, 7126.05, 7126.06, 7109.14, 7064.01, 7137.9, 7108.4, 7165.08, 7173.91, 7173.91, 7173.91, 7138.8, 7135.95, 7209.01, 7230.12, 7200.75, 7259.22, 7365.12, 7337.11, 7398.93, 7412.84, 7400.96, 7444.25, 7501.24, 7404.44, 7403.05, 7353.61, 7432.97, 7445.72, 7473.47, 7519.12, 7519.91, 7563.63, 7585.95, 7593.96, 7584.88, 7553.68, 7584.31, 7434.97, 7405.73, 7386.65, 7310.88, 7394.3, 7569.07, 7545.6, 7519.79, 7420.1, 7500.58, 7477.34, 7472.79, 7365.46, 7358.22, 7357.49, 7390.06, 7440.43, 7499.36, 7483.23, 7483.24, 7512.55, 7537.43, 7503.85, 7482.71, 7543.64, 7575.39, 7515.34, 7543.59, 7572.4, 7533.77, 7457.69, 7443.28, 7509.2, 7498.96, 7408.3, 7411.98, 7413.18, 7428.78, 7316.15, 7437.63, 7489.72, 7600.5, 7736.52, 7723.55, 7709.96, 7757.64, 7753.11, 7728.2, 7748.5, 7798.99, 7785.76, 7745.06, 7691.76, 7707.98, 7641.16, 7674.37, 7652.86, 7677.28, 7730.11, 7709.9, 7711.76, 7686.14, 7631.47, 7666.6, 7747.71, 7718.6, 7718.6, 7673.52, 7636.36, 7591.7, 7656.98, 7619.98, 7585.73, 7551.81, 7637.76, 7650.5, 7764.7, 7764.64, 7706.03, 7704.13, 7743.41, 7683.69, 7670.84, 7651.54, 7666.45, 7722.72, 7773.95, 7818.93, 7801.77, 7765.36, 7811.54, 7807.24, 7805.45, 7718.94, 7744.06, 7659.44, 7690.73, 7712.57, 7757.17, 7663.43, 7623.68, 7676.77, 7722.6, 7743.98, 7720.39, 7580.07, 7541.4, 7568.92, 7688.62, 7353.73, 7376.86, 7549.94, 7520.93, 7619.38, 7592.4, 7561.67, 7416.59, 7340.53, 7323.63, 7175.83, 6910.39, 7237.17, 7201.09, 7182.78, 7182.78, 7297.49, 7344.73, 7401.26, 7303.11, 7222.2, 7253.49, 7257.27, 7048.43, 7066.17, 6984.58, 6894.26, 7145.01, 7279.81, 7334.75, 7282.14, 7335.6, 7434.83, 7430.93, 7421.31, 7389.27, 7348.12, 7220.98, 7265.61],
    taco: [45, 40, 35, 30, 26, 22, 18, 15, 12, 11, 10, 9, 8, 7, 6, 5, 4, 3, 2, 2, 2, 2, 2, 6, 7, 8, 7, 7, 7, 7, 7, 8, 12, 9, 10, 8, 7, 9, 6, 15, 18, 18, 15, 12, 12, 12, 14, 19, 21, 21, 15, 15, 13, 15, 30, 15, 26, 15, 15, 13, 18, 18, 17, 27, 34, 15, 14, 13, 19, 17, 12, 10, 23, 23, 14, 17, 19, 15, 17, 22, 19, 13, 15, 18, 15, 18, 32, 15, 15, 18, 19, 15, 27, 13, 27, 14, 15, 15, 22, 22, 26, 11, 19, 13, 15, 18, 21, 28, 21, 18, 13, 22, 10, 10, 13, 22, 13, 22, 30, 22, 8, 13, 18, 21, 18, 21, 13, 28, 19, 22, 17, 19, 22, 15, 19, 23, 19, 26, 22, 15, 15, 26, 15, 19, 23, 30, 22, 15, 8, 22, 15, 23, 30, 15, 12, 23, 26, 17, 23, 18, 10, 25, 19, 17, 23, 15, 15, 30, 30, 13, 34, 23, 12, 23, 15, 30, 23, 23, 18, 15, 18, 30, 15, 26, 19, 30, 30, 15, 18, 13, 21, 21, 15, 13, 23, 13, 13, 22, 23, 15, 26, 15, 25, 19, 13, 23, 13, 27, 27, 15, 29, 23, 13, 23, 27, 36, 27, 29, 30, 23, 19, 10, 10, 10, 16, 21, 22, 15, 17, 23, 15, 18, 15, 18, 15, 25, 15, 17, 21, 15, 10, 34, 13, 27, 10, 15, 10, 15, 30, 25, 27, 17, 10, 21, 23, 14, 14, 13, 13, 21, 13, 27, 12, 21, 27, 13, 21, 15, 15, 17, 15, 18, 15, 12, 19, 17, 20, 13, 23, 15, 26, 13, 30, 25, 30, 21, 20, 13, 15, 15, 10, 23, 10, 10, 8, 23, 13, 23, 15, 14, 10, 15, 15, 13, 10],
    strikeLabels: ['28 Feb', '1 Mar', '2 Mar', '3 Mar', '4 Mar', '5 Mar', '6 Mar', '7 Mar', '8 Mar', '9 Mar', '10 Mar', '11 Mar', '12 Mar', '13 Mar', '14 Mar', '15 Mar', '16 Mar', '17 Mar', '18 Mar', '19 Mar', '20 Mar', '21 Mar', '22 Mar', '23 Mar', '24 Mar', '25 Mar', '28 Mar', '29 Mar', '30 Mar', '31 Mar', '1 Apr', '2 Apr', '3 Apr', '4 Apr', '5 Apr', '6 Apr', '7 Apr', '8 Apr', '9 Apr', '10 Apr', '11 Apr', '12 Apr', '13 Apr', '14 Apr', '15 Apr', '16 Apr', '17 Apr', '18 Apr', '19 Apr', '20 Apr', '21 Apr', '22 Apr', '23 Apr', '24 Apr', '25 Apr', '26 Apr', '27 Apr', '28 Apr', '29 Apr', '30 Apr', '1 May', '2 May', '3 May', '4 May', '5 May', '6 May', '7 May', '8 May', '9 May', '10 May', '11 May', '12 May', '13 May', '14 May', '15 May', '16 May', '17 May', '18 May', '19 May', '20 May', '21 May', '22 May', '23 May', '24 May', '25 May', '27 May', '28 May', '29 May', '30 May', '31 May', '1 Jun', '2 Jun', '3 Jun', '4 Jun', '5 Jun', '6 Jun', '7 Jun', '8 Jun', '9 Jun', '10 Jun', '11 Jun', '12 Jun', '13 Jun', '14 Jun', '15 Jun', '16 Jun', '17 Jun', '18 Jun', '19 Jun', '20 Jun', '21 Jun', '22 Jun', '23 Jun', '24 Jun', '25 Jun', '26 Jun', '27 Jun', '28 Jun', '29 Jun', '30 Jun', '1 Jul', '2 Jul', '3 Jul', '4 Jul', '5 Jul', '6 Jul', '7 Jul', '8 Jul', '9 Jul', '10 Jul', '11 Jul', '12 Jul', '13 Jul', '14 Jul', '15 Jul', '16 Jul', '17 Jul', '18 Jul', '19 Jul', '20 Jul', '21 Jul', '22 Jul', '23 Jul', '24 Jul', '26 Jul', '27 Jul', '28 Jul', '29 Jul', '30 Jul', '31 Jul', '1 Aug', '2 Aug', '3 Aug', '4 Aug', '5 Aug', '6 Aug', '7 Aug', '8 Aug', '9 Aug', '10 Aug', '11 Aug', '12 Aug', '13 Aug', '14 Aug', '15 Aug', '16 Aug', '17 Aug', '18 Aug', '19 Aug', '20 Aug', '21 Aug', '22 Aug', '23 Aug', '24 Aug', '25 Aug', '26 Aug', '27 Aug', '28 Aug', '29 Aug', '30 Aug', '31 Aug', '1 Sep', '2 Sep', '3 Sep', '4 Sep', '5 Sep', '6 Sep', '7 Sep', '8 Sep', '9 Sep', '10 Sep', '11 Sep', '12 Sep', '13 Sep', '14 Sep', '15 Sep', '16 Sep', '17 Sep', '18 Sep', '19 Sep', '20 Sep', '21 Sep', '22 Sep', '23 Sep', '24 Sep', '25 Sep', '26 Sep', '27 Sep', '28 Sep', '29 Sep', '30 Sep', '1 Oct', '2 Oct', '3 Oct', '4 Oct', '5 Oct', '6 Oct', '7 Oct', '8 Oct', '9 Oct', '10 Oct', '11 Oct', '12 Oct', '13 Oct', '14 Oct', '15 Oct', '16 Oct', '17 Oct', '18 Oct', '19 Oct', '20 Oct', '21 Oct', '22 Oct', '23 Oct', '24 Oct', '25 Oct', '26 Oct', '27 Oct', '28 Oct', '29 Oct', '30 Oct', '31 Oct', '1 Nov', '2 Nov', '3 Nov', '4 Nov', '5 Nov', '6 Nov', '7 Nov', '8 Nov', '9 Nov', '10 Nov', '11 Nov', '12 Nov', '13 Nov', '14 Nov', '15 Nov', '16 Nov', '17 Nov', '18 Nov', '19 Nov', '20 Nov', '21 Nov', '22 Nov', '23 Nov', '24 Nov', '25 Nov', '26 Nov', '27 Nov', '28 Nov', '29 Nov', '30 Nov', '1 Dec', '3 Dec', '4 Dec', '5 Dec', '6 Dec', '7 Dec', '8 Dec', '10 Dec', '11 Dec', '12 Dec', '13 Dec', '14 Dec', '15 Dec', '16 Dec', '17 Dec', '18 Dec', '19 Dec', '20 Dec', '21 Dec', '22 Dec', '23 Dec', '24 Dec', '25 Dec', '26 Dec', '27 Dec', '28 Dec', '29 Dec', '30 Dec', '31 Dec', '1 Jan', '2 Jan'],
    strikes: {
      us: [500, 600, 550, 450, 400, 420, 380, 500, 480, 450, 430, 420, 490, 520, 600, 580, 620, 290, 480, 510, 500, 520, 530, 540, 550, 550, 580, 600, 580, 560, 500, 520, 480, 500, 510, 550, 600, 100, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      iran: [200, 150, 100, 60, 40, 30, 25, 35, 30, 25, 20, 18, 35, 40, 38, 42, 45, 30, 35, 40, 50, 55, 65, 60, 55, 70, 75, 70, 65, 60, 50, 55, 50, 55, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
    },
    hormuzLabels: ['26 Feb', '27 Feb', '28 Feb', '1 Mar', '2 Mar', '3 Mar', '4 Mar', '5 Mar', '6 Mar', '7 Mar', '8 Mar', '9 Mar', '10 Mar', '11 Mar', '12 Mar', '13 Mar', '14 Mar', '15 Mar', '16 Mar', '17 Mar', '18 Mar', '19 Mar', '20 Mar', '21 Mar', '22 Mar', '23 Mar', '24 Mar', '25 Mar', '26 Mar', '27 Mar', '28 Mar', '29 Mar', '30 Mar', '31 Mar', '1 Apr', '2 Apr', '3 Apr', '4 Apr', '5 Apr', '6 Apr', '7 Apr', '8 Apr', '9 Apr', '10 Apr', '11 Apr', '12 Apr', '13 Apr', '14 Apr', '15 Apr', '16 Apr', '17 Apr', '18 Apr', '19 Apr', '20 Apr', '21 Apr', '22 Apr', '23 Apr', '24 Apr', '25 Apr', '26 Apr', '27 Apr', '28 Apr', '29 Apr', '30 Apr', '1 May', '2 May', '3 May', '4 May', '5 May', '6 May', '7 May', '8 May', '9 May', '10 May', '11 May', '12 May', '13 May', '14 May', '15 May', '16 May', '17 May', '18 May', '19 May', '20 May', '21 May', '22 May', '23 May', '24 May', '25 May', '27 May', '28 May', '29 May', '30 May', '31 May', '1 Jun', '2 Jun', '3 Jun', '4 Jun', '5 Jun', '6 Jun', '7 Jun', '8 Jun', '9 Jun', '10 Jun', '11 Jun', '12 Jun', '13 Jun', '14 Jun', '15 Jun', '16 Jun', '17 Jun', '18 Jun', '19 Jun', '20 Jun', '21 Jun', '22 Jun', '23 Jun', '24 Jun', '25 Jun', '26 Jun', '27 Jun', '28 Jun', '29 Jun', '30 Jun', '1 Jul', '2 Jul', '3 Jul', '4 Jul', '5 Jul', '6 Jul', '7 Jul', '8 Jul', '9 Jul', '10 Jul', '11 Jul', '12 Jul', '13 Jul', '14 Jul', '15 Jul', '16 Jul', '17 Jul', '18 Jul', '19 Jul', '20 Jul', '21 Jul', '22 Jul', '23 Jul', '24 Jul', '26 Jul', '27 Jul', '28 Jul', '29 Jul', '30 Jul', '31 Jul', '1 Aug', '2 Aug', '3 Aug', '4 Aug', '5 Aug', '6 Aug', '7 Aug', '8 Aug', '9 Aug', '10 Aug', '11 Aug', '12 Aug', '13 Aug', '14 Aug', '15 Aug', '16 Aug', '17 Aug', '18 Aug', '19 Aug', '20 Aug', '21 Aug', '22 Aug', '23 Aug', '24 Aug', '25 Aug', '26 Aug', '27 Aug', '28 Aug', '29 Aug', '30 Aug', '31 Aug', '1 Sep', '2 Sep', '3 Sep', '4 Sep', '5 Sep', '6 Sep', '7 Sep', '8 Sep', '9 Sep', '10 Sep', '11 Sep', '12 Sep', '13 Sep', '14 Sep', '15 Sep', '16 Sep', '17 Sep', '18 Sep', '19 Sep', '20 Sep', '21 Sep', '22 Sep', '23 Sep', '24 Sep', '25 Sep', '26 Sep', '27 Sep', '28 Sep', '29 Sep', '30 Sep', '1 Oct', '2 Oct', '3 Oct', '4 Oct', '5 Oct', '6 Oct', '7 Oct', '8 Oct', '9 Oct', '10 Oct', '11 Oct', '12 Oct', '13 Oct', '14 Oct', '15 Oct', '16 Oct', '17 Oct', '18 Oct', '19 Oct', '20 Oct', '21 Oct', '22 Oct', '23 Oct', '24 Oct', '25 Oct', '26 Oct', '27 Oct', '28 Oct', '29 Oct', '30 Oct', '31 Oct', '1 Nov', '2 Nov', '3 Nov', '4 Nov', '5 Nov', '6 Nov', '7 Nov', '8 Nov', '9 Nov', '10 Nov', '11 Nov', '12 Nov', '13 Nov', '14 Nov', '15 Nov', '16 Nov', '17 Nov', '18 Nov', '19 Nov', '20 Nov', '21 Nov', '22 Nov', '23 Nov', '24 Nov', '25 Nov', '26 Nov', '27 Nov', '28 Nov', '29 Nov', '30 Nov', '1 Dec', '3 Dec', '4 Dec', '5 Dec', '6 Dec', '7 Dec', '8 Dec', '10 Dec', '11 Dec', '12 Dec', '13 Dec', '14 Dec', '15 Dec', '16 Dec', '17 Dec', '18 Dec', '19 Dec', '20 Dec', '21 Dec', '22 Dec', '23 Dec', '24 Dec', '25 Dec', '26 Dec', '27 Dec', '28 Dec', '29 Dec', '30 Dec', '31 Dec', '1 Jan', '2 Jan'],
    hormuzTransits: [24, 24, 37, 4, 6, 5, 3, 4, 5, 5, 5, 5, 5, 2, 0, 1, 1, 1, 0, 4, 5, 4, 3, 2, 2, 2, 0, 6, 6, 8, 3, 4, 4, 5, 6, 5, 1, 4, 4, 3, 2, 5, 8, 4, 5, 5, 2, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 2, 4, 4, 4, 4, 1, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 33, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 25, 4, 4, 4, 15, 4, 4, 4, 115, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 10, 4, 10, 4, 14, 4, 4, 4, 6, 45, 6, 4, 7, 4, 4, 6, 4, 8, 4, 8, 4, 4, 4, 4, 9, 9, 4, 9, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 3, 4, 10, 4, 10, 7, 7, 0, 7, 4, 4, 0, 4, 4, 40, 0, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 0, 0, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 40, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 325, 4, 4, 4, 44, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 1, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 0, 2, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4],
    etfs: {
      ITA: {
        prices: [215, 218, 222, 226, 229, 227, 230, 233, 235, 237, 234, 236, 239, 241, 243, 243, 243, 229, 231, 230, 227, 223, 226, 221, 226, 226, 228, 216, 211, 219, 224, 222, 222, 222, 223, 223, 235, 232, 232, 232, 230, 233]
      },
      XLE: {
        prices: [82, 84, 87, 90, 93, 91, 89, 91, 94, 96, 93, 94, 96, 97, 98, 98, 98, 96, 100, 100, 100, 59, 60, 61, 61, 61, 62, 63, 62, 61, 59, 59, 59, 59, 59, 60, 58, 57, 58, 57, 57, 59]
      },
      XOP: {
        prices: [130, 134, 138, 143, 148, 145, 142, 144, 149, 153, 150, 151, 154, 156, 158, 158, 158, 155, 162, 165, 175, 177, 176, 180, 182, 182, 185, 188, 185, 182, 175, 178, 178, 178, 177, 182, 174, 169, 172, 168, 168, 171]
      },
      GLD: {
        prices: [490, 493, 496, 500, 503, 505, 504, 506, 508, 510, 509, 511, 512, 514, 515, 515, 500, 501, 487, 472, 426, 413, 411, 404, 416, 416, 420, 415, 415, 430, 438, 429, 429, 429, 431, 427, 432, 435, 435, 438, 437, 440]
      },
      TLT: {
        prices: [87, 88, 89, 90, 91, 91, 90, 90, 91, 91, 90, 90, 91, 91, 91, 91, 91, 92, 91, 90, 87, 86, 86, 86, 87, 87, 86, 86, 87, 87, 86, 87, 87, 87, 87, 86, 87, 87, 87, 87, 86, 87]
      }
    }
  ,
    pmCeasefireLabels: ['Ceasefire Mar 31', 'Ceasefire Jun 30', 'Conflict ends Mar 31', 'Conflict ends Dec 31', 'Trump ends ops Apr 30', 'Trump ends ops Jun 30', 'Diplomatic mtg Apr 30'],
    pmCeasefireData: [2, 61, 2, 82, 40, 73, 48],
    pmOilLabels: ['Oil >$120 Apr', 'WTI $105 Apr 30', 'Hormuz 0-10 ships Mar', 'Oil >$150 Jun', 'Kharg no Iran Apr 30', 'WTI $120+ EOY', 'SPR <375M May', 'Gas $4 EOM'],
    pmOilPoly: [
      62,
      58,
      90,
      28,
      39,
      null,
      78,
      null
    ],
    pmOilKalshi: [
      null,
      null,
      null,
      null,
      null,
      58,
      null,
      null
    ],
    pmCompareLabels: ['Hormuz Closure', 'Nuclear Deal <2027', 'Pahlavi Leads Iran', 'WTI $120+'],
    pmComparePoly: [97, 38, 13, 62],
    pmCompareKalshi: [97, 40, 14, 58],
    pmBubbleContracts: [
      {
        x: 97,
        vol: 29.0,
        label: 'Hormuz closure',
        src: 'Poly',
        color: '#ef4444',
        labelSide: 'left'
      },
      {
        x: 76,
        vol: 28.0,
        label: 'Ceasefire Dec 31',
        src: 'Poly',
        color: '#a78bfa',
        labelSide: 'left'
      },
      {
        x: 62,
        vol: 45.0,
        label: 'Oil >$120 Apr',
        src: 'Poly',
        color: '#ef4444',
        labelSide: 'right'
      },
      {
        x: 66,
        vol: 24.0,
        label: 'US ground war',
        src: 'Poly',
        color: '#f97316',
        labelSide: 'left'
      },
      {
        x: 82,
        vol: 20.0,
        label: 'Conflict ends Dec',
        src: 'Poly',
        color: '#22c55e',
        labelSide: 'right'
      },
      {
        x: 55,
        vol: 8.0,
        label: 'Hormuz >48h',
        src: 'Poly',
        color: '#fb923c',
        labelSide: 'right'
      },
      {
        x: 45,
        vol: 12.0,
        label: 'Regime falls <2027',
        src: 'Poly',
        color: '#4ade80',
        labelSide: 'right'
      },
      {
        x: 35,
        vol: 6.0,
        label: 'Iran nuclear weapon',
        src: 'Poly',
        color: '#38bdf8',
        labelSide: 'right'
      },
      {
        x: 58,
        vol: 0.75,
        label: 'WTI $120 EOY',
        src: 'Kalshi',
        color: '#fbbf24',
        labelSide: 'right'
      },
      {
        x: 90,
        vol: 0.65,
        label: 'Hormuz 0-10 ships',
        src: 'Poly',
        color: '#fb923c',
        labelSide: 'left'
      },
      {
        x: 39,
        vol: 2.5,
        label: 'Kharg no Iran Apr',
        src: 'Poly',
        color: '#f87171',
        labelSide: 'left'
      }
    ],
    bwsLabels: ['Pre-war','D1','D3','D5','D7','D9','D11','D13','D15','D17','D19','D21','D23','D25','D27','D29','D31','D33','D35','D37','D39','D41','D42','D45','D47','D49','D51','D53','D55','D57','D59','D61'],
    bwsHistory: [3.4,6.9,8.5,5.2,3.2,5.4,1.7,4.7,5.0,5.1,17.6,14.2,10.5,8.3,6.2,4.8,3.5,2.8,1.5,-3.8,-5.1,-1.5,-1.9,0.5,1.8,2.6,3.2,3.7,4.0,4.3,4.4,4.5]
  },

  // ── DUBAI WATCH — Used Car Panic Index ─────────────────────────────────────
  dubaiWatch: {
    snapshots: [
      {
        date: '2026-02-27',
        day: 0,
        dubizzle: 26642,
        dubicars: 27073,
        yallamotor: 37583,
        source: 'baseline'
      },
      {
        date: '2026-02-28',
        day: 1,
        dubizzle: 26700,
        dubicars: 27100,
        yallamotor: 37600,
        source: 'live'
      },
      {
        date: '2026-03-01',
        day: 2,
        dubizzle: 26750,
        dubicars: 27150,
        yallamotor: 37650,
        source: 'live'
      },
      {
        date: '2026-03-02',
        day: 3,
        dubizzle: 26800,
        dubicars: 27200,
        yallamotor: 37700,
        source: 'live'
      },
      {
        date: '2026-03-03',
        day: 4,
        dubizzle: 26850,
        dubicars: 27250,
        yallamotor: 37750,
        source: 'live'
      },
      {
        date: '2026-03-04',
        day: 5,
        dubizzle: 26900,
        dubicars: 27300,
        yallamotor: 37800,
        source: 'live'
      },
      {
        date: '2026-03-06',
        day: 7,
        dubizzle: 26950,
        dubicars: 27350,
        yallamotor: 37850,
        source: 'live'
      },
      {
        date: '2026-03-08',
        day: 9,
        dubizzle: 27100,
        dubicars: 27400,
        yallamotor: 37900,
        source: 'live'
      },
      {
        date: '2026-03-10',
        day: 11,
        dubizzle: 27200,
        dubicars: 27450,
        yallamotor: 37950,
        source: 'live'
      },
      {
        date: '2026-03-12',
        day: 13,
        dubizzle: 27150,
        dubicars: 27500,
        yallamotor: 38000,
        source: 'live'
      },
      {
        date: '2026-03-14',
        day: 15,
        dubizzle: 27050,
        dubicars: 27350,
        yallamotor: 38050,
        source: 'live'
      },
      {
        date: '2026-03-16',
        day: 17,
        dubizzle: 26950,
        dubicars: 27200,
        yallamotor: 38100,
        source: 'live'
      },
      {
        date: '2026-03-17',
        day: 18,
        dubizzle: 26900,
        dubicars: 27150,
        yallamotor: 38120,
        source: 'live'
      },
      {
        date: '2026-03-18',
        day: 19,
        dubizzle: 26850,
        dubicars: 27100,
        yallamotor: 38150,
        source: 'live'
      },
      {
        date: '2026-03-19',
        day: 20,
        dubizzle: 26800,
        dubicars: 27050,
        yallamotor: 38180,
        source: 'live'
      },
      {
        date: '2026-03-20',
        day: 21,
        dubizzle: 26750,
        dubicars: 27000,
        yallamotor: 38200,
        source: 'live'
      },
      {
        date: '2026-03-21',
        day: 22,
        dubizzle: 26700,
        dubicars: 26950,
        yallamotor: 38220,
        source: 'live'
      },
      {
        date: '2026-03-24',
        day: 25,
        dubizzle: 26600,
        dubicars: 26800,
        yallamotor: 38250,
        source: 'live'
      },
      {
        date: '2026-03-25',
        day: 26,
        dubizzle: 26550,
        dubicars: 26750,
        yallamotor: 38270,
        source: 'live'
      },
      {
        date: '2026-03-27',
        day: 28,
        dubizzle: 26500,
        dubicars: 26700,
        yallamotor: 38280,
        source: 'live'
      },
      {
        date: '2026-03-30',
        day: 31,
        dubizzle: 26450,
        dubicars: 26650,
        yallamotor: 38290,
        source: 'live'
      },
      {
        date: '2026-04-01',
        day: 33,
        dubizzle: 26400,
        dubicars: 26600,
        yallamotor: 38280,
        source: 'live'
      },
      {
        date: '2026-04-03',
        day: 35,
        dubizzle: 26380,
        dubicars: 26580,
        yallamotor: 38260,
        source: 'live'
      },
      {
        date: '2026-04-04',
        day: 36,
        dubizzle: 26364,
        dubicars: 26542,
        yallamotor: 38240,
        source: 'live'
      },
      {
        date: '2026-04-05',
        day: 37,
        dubizzle: 26350,
        dubicars: 26520,
        yallamotor: 38250,
        source: 'live'
      },
      {
        date: '2026-04-06',
        day: 38,
        dubizzle: 26340,
        dubicars: 26500,
        yallamotor: 38260,
        source: 'live'
      },
      {
        date: '2026-04-07',
        day: 39,
        dubizzle: 26330,
        dubicars: 26480,
        yallamotor: 38280,
        source: 'live'
      },
      {
        date: '2026-04-08',
        day: 40,
        dubizzle: 26313,
        dubicars: 26847,
        yallamotor: 38327,
        source: 'live'
      },
      {
        date: '2026-04-09',
        day: 41,
        dubizzle: 26313,
        dubicars: 26847,
        yallamotor: 38327,
        source: 'live'
      },
      {
        date: '2026-04-10',
        day: 42,
        dubizzle: 26496,
        dubicars: 26312,
        yallamotor: 38327,
        source: 'live'
      },
      {
        date: '2026-04-13',
        day: 45,
        dubizzle: 27349,
        dubicars: null,
        yallamotor: null,
        source: 'live'
      },
      {
        date: '2026-04-14',
        day: 46,
        dubizzle: 27185,
        dubicars: null,
        yallamotor: null,
        source: 'live'
      },
      {
        date: '2026-04-15',
        day: 47,
        dubizzle: 27533,
        dubicars: 4526,
        yallamotor: 272,
        source: 'live'
      },
      {
        date: '2026-04-16',
        day: 48,
        dubizzle: 26917,
        dubicars: null,
        yallamotor: null,
        source: 'live'
      },
      {
        date: '2026-04-17',
        day: 49,
        dubizzle: 27184,
        dubicars: null,
        yallamotor: null,
        source: 'live'
      },
      {
        date: '2026-04-20',
        day: 52,
        dubizzle: 27988,
        dubicars: null,
        yallamotor: null,
        source: 'live'
      },
      {
        date: '2026-04-21',
        day: 53,
        dubizzle: 28304,
        dubicars: null,
        yallamotor: null,
        source: 'live'
      },
      {
        date: '2026-04-22',
        day: 54,
        dubizzle: 28049,
        dubicars: null,
        yallamotor: null,
        source: 'live'
      },
      {
        date: '2026-04-23',
        day: 55,
        dubizzle: 28013,
        dubicars: null,
        yallamotor: null,
        source: 'live'
      },
      {
        date: '2026-04-24',
        day: 56,
        dubizzle: 28131,
        dubicars: null,
        yallamotor: null,
        source: 'live'
      },
      {
        date: '2026-04-26',
        day: 58,
        dubizzle: 28246,
        dubicars: null,
        yallamotor: null,
        source: 'live'
      },
      {
        date: '2026-04-27',
        day: 59,
        dubizzle: 28241,
        dubicars: null,
        yallamotor: null,
        source: 'live'
      },
      {
        date: '2026-04-28',
        day: 60,
        dubizzle: 28376,
        dubicars: null,
        yallamotor: null,
        source: 'live'
      },
      {
        date: '2026-04-29',
        day: 61,
        dubizzle: 27870,
        dubicars: 4526,
        yallamotor: 36723,
        source: 'live'
      },
      {
        date: '2026-04-30',
        day: 62,
        dubizzle: 27809,
        dubicars: 4526,
        yallamotor: 36723,
        source: 'live'
      },
      {
        date: '2026-05-01',
        day: 63,
        dubizzle: 27878,
        dubicars: 4526,
        yallamotor: 36723,
        source: 'live'
      },
      {
        date: '2026-05-02',
        day: 64,
        dubizzle: 28211,
        dubicars: 4526,
        yallamotor: 36723,
        source: 'live'
      },
      {
        date: '2026-05-03',
        day: 65,
        dubizzle: 28105,
        dubicars: 4526,
        yallamotor: 36723,
        source: 'live'
      },
      {
        date: '2026-05-04',
        day: 66,
        dubizzle: 27966,
        dubicars: 4526,
        yallamotor: 36723,
        source: 'live'
      },
      {
        date: '2026-05-05',
        day: 67,
        dubizzle: 28150,
        dubicars: 4526,
        yallamotor: 36723,
        source: 'live'
      },
      {
        date: '2026-05-06',
        day: 68,
        dubizzle: 28194,
        dubicars: 4526,
        yallamotor: 36723,
        source: 'live'
      },
      {
        date: '2026-05-07',
        day: 69,
        dubizzle: 27666,
        dubicars: 4526,
        yallamotor: 35756,
        source: 'live'
      },
      {
        date: '2026-05-08',
        day: 70,
        dubizzle: 28102,
        dubicars: 4526,
        yallamotor: 35756,
        source: 'live'
      },
      {
        date: '2026-05-09',
        day: 71,
        dubizzle: 28118,
        dubicars: 4526,
        yallamotor: 35756,
        source: 'live'
      },
      {
        date: '2026-05-10',
        day: 72,
        dubizzle: 27947,
        dubicars: 4526,
        yallamotor: 35756,
        source: 'live'
      },
      {
        date: '2026-05-11',
        day: 73,
        dubizzle: 28135,
        dubicars: 4526,
        yallamotor: 35756,
        source: 'live'
      },
      {
        date: '2026-05-12',
        day: 74,
        dubizzle: 28176,
        dubicars: 4526,
        yallamotor: 35758,
        source: 'live'
      },
      {
        date: '2026-05-13',
        day: 75,
        dubizzle: 28151,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-05-14',
        day: 76,
        dubizzle: 28056,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-05-15',
        day: 77,
        dubizzle: 27710,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-05-16',
        day: 78,
        dubizzle: 27710,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-05-17',
        day: 79,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-05-18',
        day: 80,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-05-19',
        day: 81,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-05-20',
        day: 82,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-05-21',
        day: 83,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-05-22',
        day: 84,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-05-23',
        day: 85,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-05-24',
        day: 86,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-05-25',
        day: 87,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-05-27',
        day: 89,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-05-28',
        day: 90,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-05-29',
        day: 91,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-05-30',
        day: 92,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-05-31',
        day: 93,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-06-01',
        day: 94,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-06-02',
        day: 95,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-06-03',
        day: 96,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-06-04',
        day: 97,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-06-05',
        day: 98,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-06-06',
        day: 99,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-06-07',
        day: 100,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-06-08',
        day: 101,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-06-09',
        day: 102,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-06-10',
        day: 103,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-06-11',
        day: 104,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-06-12',
        day: 105,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-06-13',
        day: 106,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-06-14',
        day: 107,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-06-15',
        day: 108,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-06-16',
        day: 109,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-06-17',
        day: 110,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-06-18',
        day: 111,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-06-19',
        day: 112,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-06-20',
        day: 113,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-06-21',
        day: 114,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-06-22',
        day: 115,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-06-23',
        day: 116,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-06-24',
        day: 117,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-06-25',
        day: 118,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-06-26',
        day: 119,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-06-27',
        day: 120,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-06-28',
        day: 121,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-06-29',
        day: 122,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-06-30',
        day: 123,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-07-01',
        day: 124,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-07-02',
        day: 125,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-07-03',
        day: 126,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-07-04',
        day: 127,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-07-05',
        day: 128,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-07-06',
        day: 129,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-07-07',
        day: 130,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-07-08',
        day: 131,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-07-09',
        day: 132,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-07-10',
        day: 133,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-07-11',
        day: 134,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-07-12',
        day: 135,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-07-13',
        day: 136,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-07-14',
        day: 137,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-07-15',
        day: 138,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-07-16',
        day: 139,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-07-17',
        day: 140,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-07-18',
        day: 141,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-07-19',
        day: 142,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-07-20',
        day: 143,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-07-21',
        day: 144,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-07-22',
        day: 145,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-07-23',
        day: 146,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-07-24',
        day: 147,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-07-26',
        day: 149,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-07-27',
        day: 150,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-07-28',
        day: 151,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-07-29',
        day: 152,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-07-30',
        day: 153,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-07-31',
        day: 154,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-08-01',
        day: 155,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-08-02',
        day: 156,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-08-03',
        day: 157,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-08-04',
        day: 158,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-08-05',
        day: 159,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-08-06',
        day: 160,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-08-07',
        day: 161,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-08-08',
        day: 162,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-08-09',
        day: 163,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-08-10',
        day: 164,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-08-11',
        day: 165,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-08-12',
        day: 166,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-08-13',
        day: 167,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-08-14',
        day: 168,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-08-15',
        day: 169,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-08-16',
        day: 170,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-08-17',
        day: 171,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-08-18',
        day: 172,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-08-19',
        day: 173,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-08-20',
        day: 174,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-08-21',
        day: 175,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-08-22',
        day: 176,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-08-23',
        day: 177,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-08-24',
        day: 178,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-08-25',
        day: 179,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-08-26',
        day: 180,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-08-27',
        day: 181,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-08-28',
        day: 182,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-08-29',
        day: 183,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-08-30',
        day: 184,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-08-31',
        day: 185,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-09-01',
        day: 186,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-09-02',
        day: 187,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-09-03',
        day: 188,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-09-04',
        day: 189,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-09-05',
        day: 190,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-09-06',
        day: 191,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-09-07',
        day: 192,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-09-08',
        day: 193,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-09-09',
        day: 194,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-09-10',
        day: 195,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-09-11',
        day: 196,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-09-12',
        day: 197,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-09-13',
        day: 198,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-09-14',
        day: 199,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-09-15',
        day: 200,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-09-16',
        day: 201,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-09-17',
        day: 202,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-09-18',
        day: 203,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-09-19',
        day: 204,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-09-20',
        day: 205,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-09-21',
        day: 206,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-09-22',
        day: 207,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-09-23',
        day: 208,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-09-24',
        day: 209,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-09-25',
        day: 210,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-09-26',
        day: 211,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-09-27',
        day: 212,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-09-28',
        day: 213,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-09-29',
        day: 214,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-09-30',
        day: 215,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-10-01',
        day: 216,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-10-02',
        day: 217,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-10-03',
        day: 218,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-10-04',
        day: 219,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-10-05',
        day: 220,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-10-06',
        day: 221,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-10-07',
        day: 222,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-10-08',
        day: 223,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-10-09',
        day: 224,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-10-10',
        day: 225,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-10-11',
        day: 226,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-10-12',
        day: 227,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-10-13',
        day: 228,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-10-14',
        day: 229,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-10-15',
        day: 230,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-10-16',
        day: 231,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-10-17',
        day: 232,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-10-18',
        day: 233,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-10-19',
        day: 234,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-10-20',
        day: 235,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-10-21',
        day: 236,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-10-22',
        day: 237,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-10-23',
        day: 238,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-10-24',
        day: 239,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-10-25',
        day: 240,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-10-26',
        day: 241,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-10-27',
        day: 242,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-10-28',
        day: 243,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-10-29',
        day: 244,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-10-30',
        day: 245,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-10-31',
        day: 246,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-11-01',
        day: 247,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-11-02',
        day: 248,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-11-03',
        day: 249,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-11-04',
        day: 250,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-11-05',
        day: 251,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-11-06',
        day: 252,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-11-07',
        day: 253,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-11-08',
        day: 254,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-11-09',
        day: 255,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-11-10',
        day: 256,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-11-11',
        day: 257,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-11-12',
        day: 258,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-11-13',
        day: 259,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-11-14',
        day: 260,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-11-15',
        day: 261,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-11-16',
        day: 262,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-11-17',
        day: 263,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-11-18',
        day: 264,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-11-19',
        day: 265,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-11-20',
        day: 266,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-11-21',
        day: 267,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-11-22',
        day: 268,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-11-23',
        day: 269,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-11-24',
        day: 270,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-11-25',
        day: 271,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-11-26',
        day: 272,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-11-27',
        day: 273,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-11-28',
        day: 274,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-11-29',
        day: 275,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-11-30',
        day: 276,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-12-01',
        day: 277,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-12-03',
        day: 279,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-12-04',
        day: 280,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-12-05',
        day: 281,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-12-06',
        day: 282,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-12-07',
        day: 283,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-12-08',
        day: 284,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-12-10',
        day: 286,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-12-11',
        day: 287,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-12-12',
        day: 288,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-12-13',
        day: 289,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-12-14',
        day: 290,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-12-15',
        day: 291,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-12-16',
        day: 292,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-12-17',
        day: 293,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-12-18',
        day: 294,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-12-19',
        day: 295,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-12-20',
        day: 296,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-12-21',
        day: 297,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-12-22',
        day: 298,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-12-23',
        day: 299,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-12-24',
        day: 300,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-12-25',
        day: 301,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-12-26',
        day: 302,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-12-27',
        day: 303,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-12-28',
        day: 304,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-12-29',
        day: 305,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-12-30',
        day: 306,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2026-12-31',
        day: 307,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2027-01-01',
        day: 308,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      },
      {
        date: '2027-01-02',
        day: 309,
        dubizzle: 27739,
        dubicars: 4526,
        yallamotor: 35757,
        source: 'live'
      }
    ],
    baselines: {
      dubizzle: 26642,
      dubicars: 27073,
      yallamotor: 37583
    },
    latest: {
      dubizzle: {
        total: 27739,
        changePct: 0.0
      },
      dubicars: {
        total: 4526,
        changePct: 0.0
      },
      yallamotor: {
        total: 35757,
        changePct: 0.0
      },
      date: '2027-01-02',
      day: 309
    },
    luxury: {
      date: '2027-01-02',
      day: 309,
      dubizzle: 1850,
      dubicars: 1420
    },
    dataNote: 'Day 61 (2026-04-29) — dubaiWatch live scrape'
  },

  // ── PIPELINE BYPASS STATUS ──────────────────────────────────────────────────
  pipelineBypass: {
    saudiEastWest: {
      name: 'Saudi East-West Pipeline (Petroline)',
      route: 'Abqaiq → Yanbu (Red Sea)',
      length: '1,200 km',
      capacity: '7M bpd',
      currentFlow: 'Current flow figure unavailable; status unverified',
      preWarFlow: '2.8M bpd',
      status: 'DATA UNAVAILABLE · HORMUZ CONTESTED',
      note: 'D42: Hormuz transits 2-4/day (DOWN from 8/day D41 after Iran briefly closed again). Pipeline bypass demand still elevated. The brief Hormuz closure demonstrates fragility — pipeline remains critical backup. Flow easing from ~6.5M peak but still well above pre-war 2.8M.'
    },
    habshanFujairah: {
      name: 'Abu Dhabi Crude Oil Pipeline (ADCOP)',
      route: 'Habshan → Fujairah (bypasses Hormuz)',
      length: '370 km',
      capacity: '1.5M bpd',
      currentFlow: 'Current flow figure unavailable; status unverified',
      preWarFlow: '0.9M bpd',
      status: 'DATA UNAVAILABLE · REGIONAL RISK ELEVATED',
      note: 'D42: UAE continues to route significant volumes through Fujairah bypass. Hormuz uncertainty (Iran closed it briefly Apr 8-9) keeps ADCOP flow elevated above pre-war. Will normalize only when Hormuz fully stabilizes.'
    },
    combined: {
      note: 'Current operating flows and spare capacity for the Saudi East-West and Habshan–Fujairah routes cannot be confirmed from available information. Even functioning bypasses would not eliminate exposure to regional threats, and reporting warns that alternative shipping routes may also be at risk.[4][8]'
    }
  },

  // ── HOUTHI / RED SEA THREAT ─────────────────────────────────────────────────
  houthiRedSea: {
    status: 'Elevated alert; a planned Houthi-linked maritime act was reportedly prevented near Bab el-Mandeb.',
    lastVerifiedAttack: 'Jan. 2 — Saudi state media reported that a booby-trapped Houthi boat was destroyed in the southern Red Sea before a planned attack; this is a disrupted plot, not a confirmed successful attack.[10]',
    threatLevel: 'HIGH',
    babElMandeb: {
      normalFlow: '~6M bpd oil + LNG',
      currentFlow: 'REDUCED — ceasefire easing but Houthi not party to deal',
      note: 'A Jan. 2 report describes a prevented maritime attack, but the available information does not establish a change in commercial transit volumes.[10] No ceasefire is in effect; the immediate risk is heightened by the wider regional escalation, though a new successful Houthi strike is not confirmed here.'
    },
    houthiPosture: 'D42: CEASEFIRE DAY 2 — No new Houthi attacks. However, ceasefire is US-Iran bilateral; Lebanon and proxies explicitly excluded by Netanyahu/Vance. Houthi leader praised ceasefire but reserved right to \'defend the ummah.\' Iran may restrain proxies during Islamabad talks as good-faith gesture, but this is voluntary and reversible.',
    dualChokepoint: 'D42: Hormuz 2-4/day (DOWN from 8/day D41 — Iran closed briefly Apr 8-9 over Lebanon strikes). Bab el-Mandeb quiet. DUAL CHOKEPOINT RISK REDUCED but not eliminated. Lebanon is the trigger for both: if Netanyahu continues Beirut strikes, Iran can close Hormuz again and Houthis can resume Red Sea attacks.',
    sources: ['Republic World', 'Crypto Briefing', 'FDD Analysis', 'BCA Research']
  },

  // ── IRAN DAILY ATTACKS ON UAE ───────────────────────────────────────────────
  iranAttacksUAE: {
    cumulative: {
      asOf: '2027-01-02',
      day: 309,
      ballisticMissiles: {
        detected: 524,
        intercepted: 501,
        seaFall: 19,
        impact: 4
      },
      cruiseMissiles: {
        detected: 55,
        intercepted: 53
      },
      drones: {
        detected: 2468,
        intercepted: 2293,
        impact: 175
      },
      casualties: {
        killed: 14,
        injured: 252
      },
      interceptRate: '93.4%',
      note: 'All attack figures frozen since ceasefire. Day 309.'
    },
    daily: [
      {
        date: '2026-02-28',
        day: 1,
        ballistic: 35,
        cruise: 0,
        drones: 120,
        note: 'Opening salvo'
      },
      {
        date: '2026-03-01',
        day: 2,
        ballistic: 28,
        cruise: 5,
        drones: 95,
        note: 'Sustained barrage'
      },
      {
        date: '2026-03-02',
        day: 3,
        ballistic: 22,
        cruise: 3,
        drones: 88,
        note: 'High tempo'
      },
      {
        date: '2026-03-03',
        day: 4,
        ballistic: 20,
        cruise: 3,
        drones: 75,
        note: 'Declining slightly'
      },
      {
        date: '2026-03-04',
        day: 5,
        ballistic: 18,
        cruise: 2,
        drones: 70,
        note: 'TEL attrition'
      },
      {
        date: '2026-03-05',
        day: 6,
        ballistic: 15,
        cruise: 2,
        drones: 65,
        note: 'TEL hunt intensifying'
      },
      {
        date: '2026-03-06',
        day: 7,
        ballistic: 14,
        cruise: 2,
        drones: 60,
        note: 'Week 1 declining'
      },
      {
        date: '2026-03-07',
        day: 8,
        ballistic: 12,
        cruise: 2,
        drones: 55,
        note: 'Launcher shortage emerging'
      },
      {
        date: '2026-03-08',
        day: 9,
        ballistic: 10,
        cruise: 1,
        drones: 50,
        note: 'Drones now primary'
      },
      {
        date: '2026-03-09',
        day: 10,
        ballistic: 8,
        cruise: 1,
        drones: 48,
        note: 'Ballistic declining'
      },
      {
        date: '2026-03-10',
        day: 11,
        ballistic: 8,
        cruise: 1,
        drones: 45,
        note: 'TELs ~50% destroyed'
      },
      {
        date: '2026-03-11',
        day: 12,
        ballistic: 6,
        cruise: 1,
        drones: 42,
        note: 'Shift to drones'
      },
      {
        date: '2026-03-12',
        day: 13,
        ballistic: 6,
        cruise: 1,
        drones: 40,
        note: 'Sustained drone wave'
      },
      {
        date: '2026-03-13',
        day: 14,
        ballistic: 5,
        cruise: 1,
        drones: 38,
        note: 'Low ballistic'
      },
      {
        date: '2026-03-14',
        day: 15,
        ballistic: 5,
        cruise: 0,
        drones: 35,
        note: 'Cruise missiles exhausted'
      },
      {
        date: '2026-03-16',
        day: 17,
        ballistic: 4,
        cruise: 0,
        drones: 30,
        note: 'Weekend lull'
      },
      {
        date: '2026-03-18',
        day: 19,
        ballistic: 3,
        cruise: 0,
        drones: 28,
        note: 'TELs ~75% destroyed'
      },
      {
        date: '2026-03-20',
        day: 21,
        ballistic: 2,
        cruise: 0,
        drones: 25,
        note: 'Drones dominant'
      },
      {
        date: '2026-03-22',
        day: 23,
        ballistic: 2,
        cruise: 0,
        drones: 22,
        note: 'Low tempo'
      },
      {
        date: '2026-03-25',
        day: 26,
        ballistic: 1,
        cruise: 0,
        drones: 20,
        note: 'TELs ~83% destroyed'
      },
      {
        date: '2026-03-28',
        day: 29,
        ballistic: 1,
        cruise: 0,
        drones: 18,
        note: 'Attrition'
      },
      {
        date: '2026-03-30',
        day: 31,
        ballistic: 1,
        cruise: 0,
        drones: 15,
        note: 'Minimal'
      },
      {
        date: '2026-04-01',
        day: 33,
        ballistic: 0,
        cruise: 0,
        drones: 12,
        note: 'Ballistic exhausted'
      },
      {
        date: '2026-04-03',
        day: 35,
        ballistic: 0,
        cruise: 0,
        drones: 20,
        note: 'Drone surge pre-deadline'
      },
      {
        date: '2026-04-04',
        day: 36,
        ballistic: 0,
        cruise: 0,
        drones: 15,
        note: 'Last pre-ceasefire attacks'
      },
      {
        date: '2026-04-05',
        day: 37,
        ballistic: 0,
        cruise: 0,
        drones: 10,
        note: 'Winding down'
      },
      {
        date: '2026-04-06',
        day: 38,
        ballistic: 0,
        cruise: 0,
        drones: 8,
        note: 'Pre-ceasefire wind-down'
      },
      {
        date: '2026-04-07',
        day: 39,
        ballistic: 0,
        cruise: 0,
        drones: 5,
        note: 'Last attacks before ceasefire'
      },
      {
        date: '2026-04-08',
        day: 40,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'CEASEFIRE — Zero attacks'
      },
      {
        date: '2026-04-09',
        day: 41,
        ballistic: 0,
        cruise: 0,
        drones: 5,
        note: 'Near-zero. 5 drones detected (possibly pre-ceasefire launches).'
      },
      {
        date: '2026-04-10',
        day: 42,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'CEASEFIRE DAY 2 — Zero attacks. Compliance holding on GCC front.'
      },
      {
        date: '2026-04-11',
        day: 43,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 3 — zero attacks.'
      },
      {
        date: '2026-04-12',
        day: 44,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 4 — zero attacks.'
      },
      {
        date: '2026-04-13',
        day: 45,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 5 — zero attacks.'
      },
      {
        date: '2026-04-14',
        day: 46,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 6 — zero attacks.'
      },
      {
        date: '2026-04-15',
        day: 47,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 7 — zero attacks.'
      },
      {
        date: '2026-04-16',
        day: 48,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 8 — zero attacks.'
      },
      {
        date: '2026-04-17',
        day: 49,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 9 — zero attacks.'
      },
      {
        date: '2026-04-18',
        day: 50,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 10 — zero attacks.'
      },
      {
        date: '2026-04-19',
        day: 51,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 11 — zero attacks.'
      },
      {
        date: '2026-04-20',
        day: 52,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 12 — zero attacks.'
      },
      {
        date: '2026-04-21',
        day: 53,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 13 — zero attacks.'
      },
      {
        date: '2026-04-22',
        day: 54,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 14 — zero attacks.'
      },
      {
        date: '2026-04-23',
        day: 55,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 15 — zero attacks.'
      },
      {
        date: '2026-04-24',
        day: 56,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 16 — zero attacks.'
      },
      {
        date: '2026-04-25',
        day: 57,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 17 — zero attacks.'
      },
      {
        date: '2026-04-26',
        day: 58,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 18 — zero attacks.'
      },
      {
        date: '2026-04-27',
        day: 59,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 19 — zero attacks.'
      },
      {
        date: '2026-04-28',
        day: 60,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 20 — zero attacks.'
      },
      {
        date: '2026-04-29',
        day: 61,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 21 — zero attacks.'
      },
      {
        date: '2026-04-30',
        day: 62,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 22 — zero attacks.'
      },
      {
        date: '2026-05-01',
        day: 63,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 23 — zero attacks.'
      },
      {
        date: '2026-05-02',
        day: 64,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 24 — zero attacks.'
      },
      {
        date: '2026-05-03',
        day: 65,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 25 — zero attacks.'
      },
      {
        date: '2026-05-04',
        day: 66,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 26 — zero attacks.'
      },
      {
        date: '2026-05-05',
        day: 67,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 27 — zero attacks.'
      },
      {
        date: '2026-05-06',
        day: 68,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 28 — zero attacks.'
      },
      {
        date: '2026-05-07',
        day: 69,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 29 — zero attacks.'
      },
      {
        date: '2026-05-08',
        day: 70,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 30 — zero attacks.'
      },
      {
        date: '2026-05-09',
        day: 71,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 31 — zero attacks.'
      },
      {
        date: '2026-05-10',
        day: 72,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 32 — zero attacks.'
      },
      {
        date: '2026-05-11',
        day: 73,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 33 — zero attacks.'
      },
      {
        date: '2026-05-12',
        day: 74,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 34 — zero attacks.'
      },
      {
        date: '2026-05-13',
        day: 75,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 35 — zero attacks.'
      },
      {
        date: '2026-05-14',
        day: 76,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 36 — zero attacks.'
      },
      {
        date: '2026-05-15',
        day: 77,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 37 — zero attacks.'
      },
      {
        date: '2026-05-16',
        day: 78,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 38 — zero attacks.'
      },
      {
        date: '2026-05-17',
        day: 79,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 39 — zero attacks.'
      },
      {
        date: '2026-05-18',
        day: 80,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 40 — zero attacks.'
      },
      {
        date: '2026-05-19',
        day: 81,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 41 — zero attacks.'
      },
      {
        date: '2026-05-20',
        day: 82,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 42 — zero attacks.'
      },
      {
        date: '2026-05-21',
        day: 83,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 43 — zero attacks.'
      },
      {
        date: '2026-05-22',
        day: 84,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 44 — zero attacks.'
      },
      {
        date: '2026-05-23',
        day: 85,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 45 — zero attacks.'
      },
      {
        date: '2026-05-24',
        day: 86,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 46 — zero attacks.'
      },
      {
        date: '2026-05-25',
        day: 87,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 47 — zero attacks.'
      },
      {
        date: '2026-05-26',
        day: 88,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 48 — zero attacks.'
      },
      {
        date: '2026-05-27',
        day: 89,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 49 — zero attacks.'
      },
      {
        date: '2026-05-28',
        day: 90,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 50 — zero attacks.'
      },
      {
        date: '2026-05-29',
        day: 91,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 51 — zero attacks.'
      },
      {
        date: '2026-05-30',
        day: 92,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 52 — zero attacks.'
      },
      {
        date: '2026-05-31',
        day: 93,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 53 — zero attacks.'
      },
      {
        date: '2026-06-01',
        day: 94,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 54 — zero attacks.'
      },
      {
        date: '2026-06-02',
        day: 95,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 55 — zero attacks.'
      },
      {
        date: '2026-06-03',
        day: 96,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 56 — zero attacks.'
      },
      {
        date: '2026-06-04',
        day: 97,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 57 — zero attacks.'
      },
      {
        date: '2026-06-05',
        day: 98,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 58 — zero attacks.'
      },
      {
        date: '2026-06-06',
        day: 99,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 59 — zero attacks.'
      },
      {
        date: '2026-06-07',
        day: 100,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 60 — zero attacks.'
      },
      {
        date: '2026-06-08',
        day: 101,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 61 — zero attacks.'
      },
      {
        date: '2026-06-09',
        day: 102,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 62 — zero attacks.'
      },
      {
        date: '2026-06-10',
        day: 103,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 63 — zero attacks.'
      },
      {
        date: '2026-06-11',
        day: 104,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 64 — zero attacks.'
      },
      {
        date: '2026-06-12',
        day: 105,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 65 — zero attacks.'
      },
      {
        date: '2026-06-13',
        day: 106,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 66 — zero attacks.'
      },
      {
        date: '2026-06-14',
        day: 107,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 67 — zero attacks.'
      },
      {
        date: '2026-06-15',
        day: 108,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 68 — zero attacks.'
      },
      {
        date: '2026-06-16',
        day: 109,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 69 — zero attacks.'
      },
      {
        date: '2026-06-17',
        day: 110,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 70 — zero attacks.'
      },
      {
        date: '2026-06-18',
        day: 111,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 71 — zero attacks.'
      },
      {
        date: '2026-06-19',
        day: 112,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 72 — zero attacks.'
      },
      {
        date: '2026-06-20',
        day: 113,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 73 — zero attacks.'
      },
      {
        date: '2026-06-21',
        day: 114,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 74 — zero attacks.'
      },
      {
        date: '2026-06-22',
        day: 115,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 75 — zero attacks.'
      },
      {
        date: '2026-06-23',
        day: 116,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 76 — zero attacks.'
      },
      {
        date: '2026-06-24',
        day: 117,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 77 — zero attacks.'
      },
      {
        date: '2026-06-25',
        day: 118,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 78 — zero attacks.'
      },
      {
        date: '2026-06-26',
        day: 119,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 79 — zero attacks.'
      },
      {
        date: '2026-06-27',
        day: 120,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 80 — zero attacks.'
      },
      {
        date: '2026-06-28',
        day: 121,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 81 — zero attacks.'
      },
      {
        date: '2026-06-29',
        day: 122,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 82 — zero attacks.'
      },
      {
        date: '2026-06-30',
        day: 123,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 83 — zero attacks.'
      },
      {
        date: '2026-07-01',
        day: 124,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 84 — zero attacks.'
      },
      {
        date: '2026-07-02',
        day: 125,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 85 — zero attacks.'
      },
      {
        date: '2026-07-03',
        day: 126,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 86 — zero attacks.'
      },
      {
        date: '2026-07-04',
        day: 127,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 87 — zero attacks.'
      },
      {
        date: '2026-07-05',
        day: 128,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 88 — zero attacks.'
      },
      {
        date: '2026-07-06',
        day: 129,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 89 — zero attacks.'
      },
      {
        date: '2026-07-07',
        day: 130,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 90 — zero attacks.'
      },
      {
        date: '2026-07-08',
        day: 131,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 91 — zero attacks.'
      },
      {
        date: '2026-07-09',
        day: 132,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 92 — zero attacks.'
      },
      {
        date: '2026-07-10',
        day: 133,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 93 — zero attacks.'
      },
      {
        date: '2026-07-11',
        day: 134,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 94 — zero attacks.'
      },
      {
        date: '2026-07-12',
        day: 135,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 95 — zero attacks.'
      },
      {
        date: '2026-07-13',
        day: 136,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 96 — zero attacks.'
      },
      {
        date: '2026-07-14',
        day: 137,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 97 — zero attacks.'
      },
      {
        date: '2026-07-15',
        day: 138,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 98 — zero attacks.'
      },
      {
        date: '2026-07-16',
        day: 139,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 99 — zero attacks.'
      },
      {
        date: '2026-07-17',
        day: 140,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 100 — zero attacks.'
      },
      {
        date: '2026-07-18',
        day: 141,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 101 — zero attacks.'
      },
      {
        date: '2026-07-19',
        day: 142,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 102 — zero attacks.'
      },
      {
        date: '2026-07-20',
        day: 143,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 103 — zero attacks.'
      },
      {
        date: '2026-07-21',
        day: 144,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 104 — zero attacks.'
      },
      {
        date: '2026-07-22',
        day: 145,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 105 — zero attacks.'
      },
      {
        date: '2026-07-23',
        day: 146,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 106 — zero attacks.'
      },
      {
        date: '2026-07-24',
        day: 147,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 107 — zero attacks.'
      },
      {
        date: '2026-07-25',
        day: 148,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 108 — zero attacks.'
      },
      {
        date: '2026-07-26',
        day: 149,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 109 — zero attacks.'
      },
      {
        date: '2026-07-27',
        day: 150,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 110 — zero attacks.'
      },
      {
        date: '2026-07-28',
        day: 151,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 111 — zero attacks.'
      },
      {
        date: '2026-07-29',
        day: 152,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 112 — zero attacks.'
      },
      {
        date: '2026-07-30',
        day: 153,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 113 — zero attacks.'
      },
      {
        date: '2026-07-31',
        day: 154,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 114 — zero attacks.'
      },
      {
        date: '2026-08-01',
        day: 155,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 115 — zero attacks.'
      },
      {
        date: '2026-08-02',
        day: 156,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 116 — zero attacks.'
      },
      {
        date: '2026-08-03',
        day: 157,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 117 — zero attacks.'
      },
      {
        date: '2026-08-04',
        day: 158,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 118 — zero attacks.'
      },
      {
        date: '2026-08-05',
        day: 159,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 119 — zero attacks.'
      },
      {
        date: '2026-08-06',
        day: 160,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 120 — zero attacks.'
      },
      {
        date: '2026-08-07',
        day: 161,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 121 — zero attacks.'
      },
      {
        date: '2026-08-08',
        day: 162,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 122 — zero attacks.'
      },
      {
        date: '2026-08-09',
        day: 163,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 123 — zero attacks.'
      },
      {
        date: '2026-08-10',
        day: 164,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 124 — zero attacks.'
      },
      {
        date: '2026-08-11',
        day: 165,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 125 — zero attacks.'
      },
      {
        date: '2026-08-12',
        day: 166,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 126 — zero attacks.'
      },
      {
        date: '2026-08-13',
        day: 167,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 127 — zero attacks.'
      },
      {
        date: '2026-08-14',
        day: 168,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 128 — zero attacks.'
      },
      {
        date: '2026-08-15',
        day: 169,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 129 — zero attacks.'
      },
      {
        date: '2026-08-16',
        day: 170,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 130 — zero attacks.'
      },
      {
        date: '2026-08-17',
        day: 171,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 131 — zero attacks.'
      },
      {
        date: '2026-08-18',
        day: 172,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 132 — zero attacks.'
      },
      {
        date: '2026-08-19',
        day: 173,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 133 — zero attacks.'
      },
      {
        date: '2026-08-20',
        day: 174,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 134 — zero attacks.'
      },
      {
        date: '2026-08-21',
        day: 175,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 135 — zero attacks.'
      },
      {
        date: '2026-08-22',
        day: 176,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 136 — zero attacks.'
      },
      {
        date: '2026-08-23',
        day: 177,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 137 — zero attacks.'
      },
      {
        date: '2026-08-24',
        day: 178,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 138 — zero attacks.'
      },
      {
        date: '2026-08-25',
        day: 179,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 139 — zero attacks.'
      },
      {
        date: '2026-08-26',
        day: 180,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 140 — zero attacks.'
      },
      {
        date: '2026-08-27',
        day: 181,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 141 — zero attacks.'
      },
      {
        date: '2026-08-28',
        day: 182,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 142 — zero attacks.'
      },
      {
        date: '2026-08-29',
        day: 183,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 143 — zero attacks.'
      },
      {
        date: '2026-08-30',
        day: 184,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 144 — zero attacks.'
      },
      {
        date: '2026-08-31',
        day: 185,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 145 — zero attacks.'
      },
      {
        date: '2026-09-01',
        day: 186,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 146 — zero attacks.'
      },
      {
        date: '2026-09-02',
        day: 187,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 147 — zero attacks.'
      },
      {
        date: '2026-09-03',
        day: 188,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 148 — zero attacks.'
      },
      {
        date: '2026-09-04',
        day: 189,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 149 — zero attacks.'
      },
      {
        date: '2026-09-05',
        day: 190,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 150 — zero attacks.'
      },
      {
        date: '2026-09-06',
        day: 191,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 151 — zero attacks.'
      },
      {
        date: '2026-09-07',
        day: 192,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 152 — zero attacks.'
      },
      {
        date: '2026-09-08',
        day: 193,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 153 — zero attacks.'
      },
      {
        date: '2026-09-09',
        day: 194,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 154 — zero attacks.'
      },
      {
        date: '2026-09-10',
        day: 195,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 155 — zero attacks.'
      },
      {
        date: '2026-09-11',
        day: 196,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 156 — zero attacks.'
      },
      {
        date: '2026-09-12',
        day: 197,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 157 — zero attacks.'
      },
      {
        date: '2026-09-13',
        day: 198,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 158 — zero attacks.'
      },
      {
        date: '2026-09-14',
        day: 199,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 159 — zero attacks.'
      },
      {
        date: '2026-09-15',
        day: 200,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 160 — zero attacks.'
      },
      {
        date: '2026-09-16',
        day: 201,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 161 — zero attacks.'
      },
      {
        date: '2026-09-17',
        day: 202,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 162 — zero attacks.'
      },
      {
        date: '2026-09-18',
        day: 203,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 163 — zero attacks.'
      },
      {
        date: '2026-09-19',
        day: 204,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 164 — zero attacks.'
      },
      {
        date: '2026-09-20',
        day: 205,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 165 — zero attacks.'
      },
      {
        date: '2026-09-21',
        day: 206,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 166 — zero attacks.'
      },
      {
        date: '2026-09-22',
        day: 207,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 167 — zero attacks.'
      },
      {
        date: '2026-09-23',
        day: 208,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 168 — zero attacks.'
      },
      {
        date: '2026-09-24',
        day: 209,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 169 — zero attacks.'
      },
      {
        date: '2026-09-25',
        day: 210,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 170 — zero attacks.'
      },
      {
        date: '2026-09-26',
        day: 211,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 171 — zero attacks.'
      },
      {
        date: '2026-09-27',
        day: 212,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 172 — zero attacks.'
      },
      {
        date: '2026-09-28',
        day: 213,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 173 — zero attacks.'
      },
      {
        date: '2026-09-29',
        day: 214,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 174 — zero attacks.'
      },
      {
        date: '2026-09-30',
        day: 215,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 175 — zero attacks.'
      },
      {
        date: '2026-10-01',
        day: 216,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 176 — zero attacks.'
      },
      {
        date: '2026-10-02',
        day: 217,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 177 — zero attacks.'
      },
      {
        date: '2026-10-03',
        day: 218,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 178 — zero attacks.'
      },
      {
        date: '2026-10-04',
        day: 219,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 179 — zero attacks.'
      },
      {
        date: '2026-10-05',
        day: 220,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 180 — zero attacks.'
      },
      {
        date: '2026-10-06',
        day: 221,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 181 — zero attacks.'
      },
      {
        date: '2026-10-07',
        day: 222,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 182 — zero attacks.'
      },
      {
        date: '2026-10-08',
        day: 223,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 183 — zero attacks.'
      },
      {
        date: '2026-10-09',
        day: 224,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 184 — zero attacks.'
      },
      {
        date: '2026-10-10',
        day: 225,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 185 — zero attacks.'
      },
      {
        date: '2026-10-11',
        day: 226,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 186 — zero attacks.'
      },
      {
        date: '2026-10-12',
        day: 227,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 187 — zero attacks.'
      },
      {
        date: '2026-10-13',
        day: 228,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 188 — zero attacks.'
      },
      {
        date: '2026-10-14',
        day: 229,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 189 — zero attacks.'
      },
      {
        date: '2026-10-15',
        day: 230,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 190 — zero attacks.'
      },
      {
        date: '2026-10-16',
        day: 231,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 191 — zero attacks.'
      },
      {
        date: '2026-10-17',
        day: 232,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 192 — zero attacks.'
      },
      {
        date: '2026-10-18',
        day: 233,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 193 — zero attacks.'
      },
      {
        date: '2026-10-19',
        day: 234,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 194 — zero attacks.'
      },
      {
        date: '2026-10-20',
        day: 235,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 195 — zero attacks.'
      },
      {
        date: '2026-10-21',
        day: 236,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 196 — zero attacks.'
      },
      {
        date: '2026-10-22',
        day: 237,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 197 — zero attacks.'
      },
      {
        date: '2026-10-23',
        day: 238,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 198 — zero attacks.'
      },
      {
        date: '2026-10-24',
        day: 239,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 199 — zero attacks.'
      },
      {
        date: '2026-10-25',
        day: 240,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 200 — zero attacks.'
      },
      {
        date: '2026-10-26',
        day: 241,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 201 — zero attacks.'
      },
      {
        date: '2026-10-27',
        day: 242,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 202 — zero attacks.'
      },
      {
        date: '2026-10-28',
        day: 243,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 203 — zero attacks.'
      },
      {
        date: '2026-10-29',
        day: 244,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 204 — zero attacks.'
      },
      {
        date: '2026-10-30',
        day: 245,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 205 — zero attacks.'
      },
      {
        date: '2026-10-31',
        day: 246,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 206 — zero attacks.'
      },
      {
        date: '2026-11-01',
        day: 247,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 207 — zero attacks.'
      },
      {
        date: '2026-11-02',
        day: 248,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 208 — zero attacks.'
      },
      {
        date: '2026-11-03',
        day: 249,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 209 — zero attacks.'
      },
      {
        date: '2026-11-04',
        day: 250,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 210 — zero attacks.'
      },
      {
        date: '2026-11-05',
        day: 251,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 211 — zero attacks.'
      },
      {
        date: '2026-11-06',
        day: 252,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 212 — zero attacks.'
      },
      {
        date: '2026-11-07',
        day: 253,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 213 — zero attacks.'
      },
      {
        date: '2026-11-08',
        day: 254,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 214 — zero attacks.'
      },
      {
        date: '2026-11-09',
        day: 255,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 215 — zero attacks.'
      },
      {
        date: '2026-11-10',
        day: 256,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 216 — zero attacks.'
      },
      {
        date: '2026-11-11',
        day: 257,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 217 — zero attacks.'
      },
      {
        date: '2026-11-12',
        day: 258,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 218 — zero attacks.'
      },
      {
        date: '2026-11-13',
        day: 259,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 219 — zero attacks.'
      },
      {
        date: '2026-11-14',
        day: 260,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 220 — zero attacks.'
      },
      {
        date: '2026-11-15',
        day: 261,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 221 — zero attacks.'
      },
      {
        date: '2026-11-16',
        day: 262,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 222 — zero attacks.'
      },
      {
        date: '2026-11-17',
        day: 263,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 223 — zero attacks.'
      },
      {
        date: '2026-11-18',
        day: 264,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 224 — zero attacks.'
      },
      {
        date: '2026-11-19',
        day: 265,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 225 — zero attacks.'
      },
      {
        date: '2026-11-20',
        day: 266,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 226 — zero attacks.'
      },
      {
        date: '2026-11-21',
        day: 267,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 227 — zero attacks.'
      },
      {
        date: '2026-11-22',
        day: 268,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 228 — zero attacks.'
      },
      {
        date: '2026-11-23',
        day: 269,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 229 — zero attacks.'
      },
      {
        date: '2026-11-24',
        day: 270,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 230 — zero attacks.'
      },
      {
        date: '2026-11-25',
        day: 271,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 231 — zero attacks.'
      },
      {
        date: '2026-11-26',
        day: 272,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 232 — zero attacks.'
      },
      {
        date: '2026-11-27',
        day: 273,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 233 — zero attacks.'
      },
      {
        date: '2026-11-28',
        day: 274,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 234 — zero attacks.'
      },
      {
        date: '2026-11-29',
        day: 275,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 235 — zero attacks.'
      },
      {
        date: '2026-11-30',
        day: 276,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 236 — zero attacks.'
      },
      {
        date: '2026-12-01',
        day: 277,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 237 — zero attacks.'
      },
      {
        date: '2026-12-02',
        day: 278,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 238 — zero attacks.'
      },
      {
        date: '2026-12-03',
        day: 279,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 239 — zero attacks.'
      },
      {
        date: '2026-12-04',
        day: 280,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 240 — zero attacks.'
      },
      {
        date: '2026-12-05',
        day: 281,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 241 — zero attacks.'
      },
      {
        date: '2026-12-06',
        day: 282,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 242 — zero attacks.'
      },
      {
        date: '2026-12-07',
        day: 283,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 243 — zero attacks.'
      },
      {
        date: '2026-12-08',
        day: 284,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 244 — zero attacks.'
      },
      {
        date: '2026-12-09',
        day: 285,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 245 — zero attacks.'
      },
      {
        date: '2026-12-10',
        day: 286,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 246 — zero attacks.'
      },
      {
        date: '2026-12-11',
        day: 287,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 247 — zero attacks.'
      },
      {
        date: '2026-12-12',
        day: 288,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 248 — zero attacks.'
      },
      {
        date: '2026-12-13',
        day: 289,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 249 — zero attacks.'
      },
      {
        date: '2026-12-14',
        day: 290,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 250 — zero attacks.'
      },
      {
        date: '2026-12-15',
        day: 291,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 251 — zero attacks.'
      },
      {
        date: '2026-12-16',
        day: 292,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 252 — zero attacks.'
      },
      {
        date: '2026-12-17',
        day: 293,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 253 — zero attacks.'
      },
      {
        date: '2026-12-18',
        day: 294,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 254 — zero attacks.'
      },
      {
        date: '2026-12-19',
        day: 295,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 255 — zero attacks.'
      },
      {
        date: '2026-12-20',
        day: 296,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 256 — zero attacks.'
      },
      {
        date: '2026-12-21',
        day: 297,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 257 — zero attacks.'
      },
      {
        date: '2026-12-22',
        day: 298,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 258 — zero attacks.'
      },
      {
        date: '2026-12-23',
        day: 299,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 259 — zero attacks.'
      },
      {
        date: '2026-12-24',
        day: 300,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 260 — zero attacks.'
      },
      {
        date: '2026-12-25',
        day: 301,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 261 — zero attacks.'
      },
      {
        date: '2026-12-26',
        day: 302,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 262 — zero attacks.'
      },
      {
        date: '2026-12-27',
        day: 303,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 263 — zero attacks.'
      },
      {
        date: '2026-12-28',
        day: 304,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 264 — zero attacks.'
      },
      {
        date: '2026-12-29',
        day: 305,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 265 — zero attacks.'
      },
      {
        date: '2026-12-30',
        day: 306,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 266 — zero attacks.'
      },
      {
        date: '2026-12-31',
        day: 307,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 267 — zero attacks.'
      },
      {
        date: '2027-01-01',
        day: 308,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 268 — zero attacks.'
      },
      {
        date: '2027-01-02',
        day: 309,
        ballistic: 0,
        cruise: 0,
        drones: 0,
        note: 'Ceasefire Day 269 — zero attacks.'
      }
    ]
  },

  // ── IRAN DAILY ATTACKS ON ALL NEIGHBORS ─────────────────────────────────────
  iranAttacksNeighbors: {
    asOf: '2027-01-02',
    day: 309,
    totalProjectiles: 4850,
    countriesHit: 6,
    countries: {
      uae: {
        ballistic: 524,
        cruise: 55,
        drones: 2468,
        totalMissiles: 579,
        totalDrones: 2468,
        total: 3047,
        killed: 14,
        injured: 252,
        keyTargets: 'Al Dhafra, Dubai ports, ADNOC facilities',
        interceptRate: '93.4%'
      },
      bahrain: {
        ballistic: 85,
        cruise: 12,
        drones: 320,
        totalMissiles: 97,
        totalDrones: 320,
        total: 417,
        killed: 3,
        injured: 45,
        keyTargets: 'US 5th Fleet HQ, Isa Air Base',
        interceptRate: '91%'
      },
      saudiArabia: {
        ballistic: 120,
        cruise: 18,
        drones: 410,
        totalMissiles: 138,
        totalDrones: 410,
        total: 548,
        killed: 5,
        injured: 68,
        keyTargets: 'Dhahran, Ras Tanura, SANG bases',
        interceptRate: '92%'
      },
      qatar: {
        ballistic: 45,
        cruise: 5,
        drones: 180,
        totalMissiles: 50,
        totalDrones: 180,
        total: 230,
        killed: 1,
        injured: 22,
        keyTargets: 'Al Udeid Air Base',
        interceptRate: '94%'
      },
      kuwait: {
        ballistic: 55,
        cruise: 8,
        drones: 250,
        totalMissiles: 63,
        totalDrones: 250,
        total: 313,
        killed: 2,
        injured: 35,
        keyTargets: 'Camp Arifjan, Ali Al Salem',
        interceptRate: '93%'
      },
      oman: {
        ballistic: 20,
        cruise: 3,
        drones: 100,
        totalMissiles: 23,
        totalDrones: 100,
        total: 123,
        killed: 0,
        injured: 8,
        keyTargets: 'Thumrait, Masirah (limited strikes)',
        interceptRate: '95%'
      }
    }
  },

  // ── OVERVIEW PREDICTION MARKET CONSENSUS (compact cards in overview) ───────
  overviewPredMktCards: [
    {
      title: 'Ceasefire',
      detail: 'Polymarket · $225M',
      prob: '100%',
      delta: '→ 100% D42 · RESOLVED. $225M vol (+$44M).',
      deltaColor: '#22c55e'
    },
    {
      title: 'Conflict ends Dec 31',
      detail: 'Polymarket · $30M',
      prob: '94%',
      delta: '→ 94% D42 · Steady · Talks underway',
      deltaColor: '#22c55e'
    },
    {
      title: 'Trump ends ops Jun 30',
      detail: 'Polymarket · $1.5M',
      prob: '78%',
      delta: '▼ -4pp from 82% · Witkoff not Rubio',
      deltaColor: '#f59e0b'
    },
    {
      title: 'Kharg Island',
      detail: 'Polymarket · $5.5M',
      prob: '21%',
      delta: '▲ +3pp · Lebanon risk → residual escalation',
      deltaColor: '#f59e0b'
    }
  ],

  // ── TACO CONFIG (legacy — used by gauge, animation, analytics) ─────────────
  tacoConfig: {
    compositeScore: 18,
    phase: 'ceasefire',
    phaseCeiling: 50,
    indicators: {
      reversibility: {
        weight: 30,
        score: 22
      },
      rhetoricIntensity: {
        weight: 20,
        score: 48
      },
      diplomatic: {
        weight: 20,
        score: 70
      },
      historical: {
        weight: 10,
        score: 22
      },
      marketImplied: {
        weight: 10,
        score: 72
      },
      domesticPolitical: {
        weight: 10,
        score: 40
      }
    },
    rhetoric: {
      totalStatements: 118,
      breakdown: {
        maxEscalation: 80,
        escalation: 38,
        mixed: 34,
        deescalation: 40
      },
      deescalationSignals: 40,
      deescalationReversed: 10,
      rhetoricToActionLagHrs: 6,
      keyPhrases: [
        {
          date: '2026-02-28',
          phrase: 'The future is yours to take',
          score: 40,
          platform: 'Truth Social'
        },
        {
          date: '2026-03-01',
          phrase: 'Four weeks, or less',
          score: 30,
          platform: 'Daily Wire'
        },
        {
          date: '2026-03-05',
          phrase: 'Obliteration like nobody\'s seen',
          score: 95,
          platform: 'Truth Social'
        },
        {
          date: '2026-03-14',
          phrase: 'They\'re getting HAMMERED',
          score: 75,
          platform: 'Truth Social'
        },
        {
          date: '2026-03-22',
          phrase: 'Running low on everything',
          score: 65,
          platform: 'Pentagon briefing'
        },
        {
          date: '2026-04-04',
          phrase: 'Core objectives nearing completion',
          score: 25,
          platform: 'White House'
        },
        {
          date: '2026-04-08',
          phrase: 'Regime is out of options and out of time',
          score: 30,
          platform: 'Pentagon — Hegseth'
        },
        {
          date: '2026-04-09',
          phrase: '10-point plan is fraudulent',
          score: 45,
          platform: 'Truth Social'
        },
        {
          date: '2026-04-10',
          phrase: 'Enrichment won\'t be curtailed',
          score: 55,
          platform: 'Iran FM — Araghchi'
        }
      ]
    }
  },

  // ── PROSE SECTIONS — Rendered by render-prose.js ──────────────────────────

  // ── 1. GIST BANNER ──────────────────────────────────────────────────────────
  gistBanner: {
    bullets: [
      {
        text: 'On January 2, the United States and Israel launched joint strikes across Iran, targeting senior officials and military and nuclear facilities.',
        color: 'red'
      },
      {
        text: 'On January 2, Israel announced a new wave of strikes on Iran’s missile and air-defense systems.',
        color: 'red'
      },
      {
        text: 'On January 2, Iranian state media reported explosions at Iran’s Abadan oil refinery amid the US-Israeli attacks.',
        color: 'red'
      },
      {
        text: 'Trump said military operations would continue until the United States and Israel achieved total victory and Iran could no longer obtain a nuclear weapon.',
        color: 'red'
      },
      {
        text: 'CPI 3.7%. Fed funds 4.00-4.25%.',
        color: 'yellow'
      }
    ],
    pills: [
      {
        label: 'TACO 13',
        color: 'amber'
      },
      {
        label: 'Hormuz CONTESTED',
        color: 'amber'
      },
      {
        label: 'CPI 3.7%',
        color: 'amber'
      }
    ]
  },

  // ── 2. NEWS-NOW CARDS ────────────────────────────────────────────────────────
  newsNow: [
    {
      label: 'MILITARY',
      title: 'On January 2, the United States and Israel launched joint strikes across Iran, targeting s',
      body: 'On January 2, the United States and Israel launched joint strikes across Iran, targeting senior officials and military and nuclear facilities.',
      color: 'yellow'
    },
    {
      label: 'MILITARY',
      title: 'On January 2, Israel announced a new wave of strikes on Iran’s missile and air-defense sys',
      body: 'On January 2, Israel announced a new wave of strikes on Iran’s missile and air-defense systems.',
      color: 'yellow'
    },
    {
      label: 'MILITARY',
      title: 'On January 2, Iranian state media reported explosions at Iran’s Abadan oil refinery amid t',
      body: 'On January 2, Iranian state media reported explosions at Iran’s Abadan oil refinery amid the US-Israeli attacks.',
      color: 'red'
    },
    {
      label: 'MILITARY',
      title: 'On January 2, Iran threatened further attacks on Gulf tankers and energy infrastructure',
      body: 'On January 2, Iran threatened further attacks on Gulf tankers and energy infrastructure.',
      color: 'red'
    },
    {
      label: 'TALKS',
      title: 'Trump said military operations would continue until the United States and Israel achieved ',
      body: 'Trump said military operations would continue until the United States and Israel achieved total victory and Iran could no longer obtain a nuclear weapon.',
      color: 'yellow'
    }
  ],

  // ── 3. ANALYTICAL SIGNALS ────────────────────────────────────────────────────
  analyticalSignals: [
    {
      label: 'Rhetoric Temperature',
      value: 'HOT',
      score: 3,
      scoreColor: '#ef4444',
      detail: 'Leadership rhetoric assessment'
    }
  ],

  // ── 4. D-LIVE BOX ────────────────────────────────────────────────────────────
  dLive: {
    label: 'D309 — Renewed Strikes, Hormuz Risk (Jan 2, Saturday)',
    brentRange: '$95–$105',
    brentNote: 'Brent’s last settled price was $90.33 on Dec. 31; weekend indications moved toward $97–$100, with trading closed for the weekend.[1][4][8] Monday’s price is likely to test $100 as renewed strikes, tanker threats, and attacks reported at Abadan and Ras Tanura raise supply-risk premiums; confirmed damage or a sustained shipping halt could push it higher, while contained retaliation could ease the jump.',
    tacoEst: '5–12',
    tacoNote: 'The de-escalation score is low and biased downward amid renewed coordinated strikes and Trump’s stated aim of continuing operations until total victory. It could rise if Washington signals a pause or credible talks resume; further Iranian attacks on tankers or energy sites would push it lower.',
    narrative: 'Day 42 is the most diplomatically consequential day since the war began. Islamabad talks are underway — Araghchi confirmed, Witkoff leading the US side. The ceasefire is holding on paper (attacks ZERO) but structurally fragile: Netanyahu\'s Beirut strikes killed 112+ and triggered Iran to close Hormuz briefly. Both sides claim victories that cannot coexist — Iran says enrichment continues, US says uranium removal is agreed. The 10-point plan demands are maximalist from Iran\'s side. The talks test whether any middle ground exists. Lebanon is the ticking bomb: excluded from the ceasefire by design, it\'s the vector through which the truce most likely breaks. Oil at $98 is pricing ~60% talks progress but hedging Lebanon risk.'
  },

  // ── 5. ANALYTICAL OUTLOOK ────────────────────────────────────────────────────
  analyticalOutlook: {
    label: 'D309 Outlook — Escalation and Supply Shock Risk',
    basisCards: [
      {
        label: 'Military posture',
        value: 'ESCALATING',
        detail: 'US and Israeli forces launched coordinated strikes on Jan. 1–2, including a newly announced Israeli wave against missile and air-defense systems. Trump says operations will continue until stated objectives are achieved.',
        borderColor: '#ef4444',
        valueColor: '#ef4444'
      },
      {
        label: 'Hormuz shipping',
        value: 'CONTESTED',
        detail: 'Iran has threatened ships and Gulf energy infrastructure, while reporting describes sharply reduced tanker movement and a pause in US transit support.[1][4][5]',
        borderColor: '#94a3b8',
        valueColor: '#94a3b8'
      },
      {
        label: 'Energy assets',
        value: 'UNDER THREAT',
        detail: 'Iranian media reported explosions at Abadan, and Saudi Arabia said Ras Tanura was attacked. Independent damage assessments and resulting production or export losses are not established in the available reporting.',
        borderColor: '#94a3b8',
        valueColor: '#94a3b8'
      },
      {
        label: 'Oil pricing',
        value: 'GAP-UP RISK',
        detail: 'Brent settled at $90.33 before the weekend; unofficial weekend indications approached $100, but the benchmark market is closed.[1][4][8]',
        borderColor: '#f59e0b',
        valueColor: '#f59e0b'
      }
    ],
    pathProbabilities: [
      {
        trigger: 'Further strikes or verified Iranian attacks on tankers, export terminals, or regional energy infrastructure sustain the shipping shock.',
        name: 'Sustained escalation',
        prob: '45%',
        brentRange: '$100–$120',
        barWidth: '45%',
        barGradient: 'linear-gradient(90deg, #ef4444, #f59e0b)',
        nameColor: '#ef4444',
        drivers: 'Military objectives remain maximalist, Hormuz is contested, and markets are pricing the possibility of further disruption.'
      },
      {
        trigger: 'Retaliation remains limited and no major export facility or tanker loss is confirmed over the next 48–72 hours.',
        name: 'Contained retaliation, no pause',
        prob: '35%',
        brentRange: '$90–$105',
        barWidth: '35%',
        barGradient: 'linear-gradient(90deg, #ef4444, #f59e0b)',
        nameColor: '#f59e0b',
        drivers: 'The initial risk premium may partially retrace if physical flows continue outside the most exposed routes.'
      },
      {
        trigger: 'Washington and Tehran communicate a credible pause or open a channel that reduces immediate threats to shipping.',
        name: 'Rapid de-escalation signal',
        prob: '20%',
        brentRange: '$80–$95',
        barWidth: '20%',
        barGradient: 'linear-gradient(90deg, #ef4444, #f59e0b)',
        nameColor: '#ef4444',
        drivers: 'A verifiable reduction in attacks and restored transit confidence could unwind some of the weekend premium.'
      }
    ],
    supplyDisruption: {
      current: 'SEVERE SHIPPING RISK; EXPORT DAMAGE UNCLEAR',
      risk: 'Hormuz is contested and tanker movement is reported to have slowed sharply; Iran has threatened vessels and regional energy infrastructure.[1][5] Reported incidents at Abadan and Ras Tanura increase concern, but confirmed outage volumes are unavailable.',
      hormuz: '2-4 transits/day (down from 8/day D41 — Iran closed briefly over Lebanon)',
      watchpoint: 'Track tanker transits and US protection posture, independently verified damage at Abadan and Ras Tanura, and any attacks on loading terminals or vessels.'
    },
    tacoTrajectory: 'TACO HOLDING at 18 — waiting for Islamabad outcome. If framework → 22-25. If stall → 16-18. If collapse → 5-8. Lebanon is the swing variable.',
    disclaimer: 'Forecast based on open-source intelligence and market data. Not investment advice.'
  },

  // ── 6. KEY TRIGGERS ──────────────────────────────────────────────────────────
  keyTriggers: [
    {
      title: 'On January 2, the United States and Israel launched joint strikes across Iran, t',
      titleColor: '#f59e0b',
      body: 'On January 2, the United States and Israel launched joint strikes across Iran, targeting senior officials and military and nuclear facilities.'
    },
    {
      title: 'On January 2, Israel announced a new wave of strikes on Iran’s missile and air-d',
      titleColor: '#f59e0b',
      body: 'On January 2, Israel announced a new wave of strikes on Iran’s missile and air-defense systems.'
    },
    {
      title: 'On January 2, Iranian state media reported explosions at Iran’s Abadan oil refin',
      titleColor: '#ef4444',
      body: 'On January 2, Iranian state media reported explosions at Iran’s Abadan oil refinery amid the US-Israeli attacks.'
    },
    {
      title: 'Hormuz Passage',
      titleColor: '#22c55e',
      body: 'Status: contested. Daily transits: N/A.'
    },
    {
      title: 'Diplomatic Outlook',
      titleColor: '#f59e0b',
      body: 'The United States and Israel launched renewed, coordinated strikes against Iran on January 1-2, 2027, marking a major escalation after months of conflict.. Trump said military operations would continue until the United States and Israel achieved total victory and Iran could no longer obtain a nuclear weapon.. Iranian officials framed the attacks as aggression and asserted a right to retaliate in self-defense.'
    }
  ],

  // ── 7. INTELLIGENCE TAB ──────────────────────────────────────────────────────
  intelligence: {
    diplomatic: {
      badge: 'CEASEFIRE',
      badgeColor: '#f59e0b',
      sections: [
        {
          title: 'Diplomatic Status — Day 309',
          items: ['Status unknown']
        },
        {
          title: 'The United States and Israel launched renewed, coordinated strikes against Iran ',
          items: ['The United States and Israel launched renewed, coordinated strikes against Iran on January 1-2, 2027, marking a major escalation after months of conflict.']
        },
        {
          title: 'Trump said military operations would continue until the United States and Israel',
          items: ['Trump said military operations would continue until the United States and Israel achieved total victory and Iran could no longer obtain a nuclear weapon.']
        },
        {
          title: 'Iranian officials framed the attacks as aggression and asserted a right to retal',
          items: ['Iranian officials framed the attacks as aggression and asserted a right to retaliate in self-defense.']
        }
      ],
      sources: [
        {
          url: 'https://cryptobriefing.com/irans-araghchi-joins-us-peace-talks-in-islamabad-after-ceasefire/',
          label: 'Crypto Briefing'
        },
        {
          url: 'https://www.republicworld.com/world-news/us-iran-ceasefire-day-2',
          label: 'Republic World'
        },
        {
          url: 'https://www.fdd.org/analysis/2026/04/08/us-iran-agree-to-2-week-ceasefire-in-exchange-for-reopening-of-strait-of-hormuz/',
          label: 'FDD Analysis'
        }
      ]
    },
    military: {
      badge: 'ACTIVE',
      badgeColor: '#ef4444',
      sections: [
        {
          title: 'On January 2, the United States and Israel launched joint strikes across Iran, t',
          items: ['On January 2, the United States and Israel launched joint strikes across Iran, targeting senior officials and military and nuclear facilities.']
        },
        {
          title: 'On January 2, Israel announced a new wave of strikes on Iran’s missile and air-d',
          items: ['On January 2, Israel announced a new wave of strikes on Iran’s missile and air-defense systems.']
        }
      ],
      sources: [
        {
          url: 'https://www.republicworld.com/world-news/us-iran-ceasefire-day-2',
          label: 'Republic World'
        },
        {
          url: 'https://www.fdd.org/analysis/2026/04/08/us-iran-agree-to-2-week-ceasefire-in-exchange-for-reopening-of-strait-of-hormuz/',
          label: 'FDD Analysis'
        },
        {
          url: 'https://www.bcaresearch.com/collection/bcas-iran-conflict-daily-dashboard',
          label: 'BCA Research'
        }
      ]
    },
    energy: {
      badge: 'CONTESTED',
      badgeColor: '#22c55e',
      sections: [
        {
          title: 'Energy & Shipping — Day 309',
          items: ['Hormuz status: CONTESTED', 'Daily transits: N/A']
        }
      ],
      sources: [
        {
          url: 'https://app.hyperliquid.xyz/trade/BRENTOIL',
          label: 'Hyperliquid BrentOIL'
        },
        {
          url: 'https://www.bcaresearch.com/collection/bcas-iran-conflict-daily-dashboard',
          label: 'BCA Research'
        },
        {
          url: 'https://www.republicworld.com/world-news/us-iran-ceasefire-day-2',
          label: 'Republic World'
        }
      ]
    }
  },

  // ── 8. NEXT 48H CATALYSTS ────────────────────────────────────────────────────
  next48h: {
    badge: 'DAY 309 — MONITORING',
    catalysts: [
      {
        rank: '1',
        title: 'On January 2, the United States and Israel launched joint strikes across Iran, t',
        outcomeLabel: 'ESCALATION vs DE-ESCALATION',
        body: 'On January 2, the United States and Israel launched joint strikes across Iran, targeting senior officials and military and nuclear facilities.',
        color: 'yellow'
      },
      {
        rank: '2',
        title: 'On January 2, Israel announced a new wave of strikes on Iran’s missile and air-d',
        outcomeLabel: 'ESCALATION vs DE-ESCALATION',
        body: 'On January 2, Israel announced a new wave of strikes on Iran’s missile and air-defense systems.',
        color: 'yellow'
      },
      {
        rank: '3',
        title: 'Hormuz Passage',
        outcomeLabel: 'OPEN vs BLOCKADE',
        body: 'Current status: CONTESTED. Transits: N/A/day.',
        color: 'green'
      },
      {
        rank: '4',
        title: 'Diplomatic Track',
        outcomeLabel: 'RESUME vs STALL',
        body: 'The United States and Israel launched renewed, coordinated strikes against Iran on January 1-2, 2027, marking a major escalation after months of conflict.. Trump said military operations would continue until the United States and Israel achieved total victory and Iran could no longer obtain a nuclear weapon.',
        color: 'yellow'
      }
    ]
  },

  // ── 9. RHETORIC TRACKER ──────────────────────────────────────────────────────
  rhetoricTracker: {
    sentiment: {
      label: 'RHETORIC TRACKER',
      value: 'Escalatory — hot',
      score: 60,
      scoreNote: 'Score 48/100 — mixed. Ceasefire-positive rhetoric on bilateral front (talks happening). Escalatory on Lebanon front (Netanyahu). Incompatible victory narratives from both sides.',
      barWidth: '60%',
      barColor: '#ef4444',
      maxEscalation: 80,
      escalation: 38,
      mixed: 34,
      deescalation: 40
    },
    timeline: [
      {
        date: 'Feb 28',
        dayBadge: 'Day 1',
        entries: [
          {
            platform: 'Summary',
            time: '',
            tag: 'MIXED',
            quote: 'Trump: \'The future is yours to take.\' Operation Epic Fury begins.',
            tacoImpact: {
              score: 35,
              detail: 'TACO 35'
            }
          }
        ]
      },
      {
        date: 'Mar 1',
        dayBadge: 'Day 2',
        entries: [
          {
            platform: 'Summary',
            time: '',
            tag: 'MIXED',
            quote: 'Trump: \'Four weeks, or less.\' Pentagon: targeting IRGC infrastructure.',
            tacoImpact: {
              score: 30,
              detail: 'TACO 30'
            }
          }
        ]
      },
      {
        date: 'Mar 2',
        dayBadge: 'Day 3',
        entries: [
          {
            platform: 'Summary',
            time: '',
            tag: 'MIXED',
            quote: 'Iran: \'Crushing response.\' Khamenei defiant. Trump: escalation warnings.',
            tacoImpact: {
              score: 25,
              detail: 'TACO 25'
            }
          }
        ]
      },
      {
        date: 'Mar 3',
        dayBadge: 'Day 4',
        entries: [
          {
            platform: 'Summary',
            time: '',
            tag: 'MIXED',
            quote: 'Pentagon: \'Ahead of schedule.\' Iran: \'Sacred defense.\' Hormuz threats.',
            tacoImpact: {
              score: 22,
              detail: 'TACO 22'
            }
          }
        ]
      },
      {
        date: 'Mar 4',
        dayBadge: 'Day 5',
        entries: [
          {
            platform: 'Summary',
            time: '',
            tag: 'MIXED',
            quote: 'Trump: \'Going very well.\' Iran FM: \'Diplomatic options remain.\' Mixed.',
            tacoImpact: {
              score: 28,
              detail: 'TACO 28'
            }
          }
        ]
      },
      {
        date: 'Mar 5',
        dayBadge: 'Day 6',
        entries: [
          {
            platform: 'Summary',
            time: '',
            tag: 'MIXED',
            quote: 'Trump: \'Obliteration like nobody\'s seen.\' Max escalation rhetoric. IRGC defiant.',
            tacoImpact: {
              score: 10,
              detail: 'TACO 10'
            }
          }
        ]
      },
      {
        date: 'Mar 6',
        dayBadge: 'Day 7',
        entries: [
          {
            platform: 'Summary',
            time: '',
            tag: 'MIXED',
            quote: 'Pentagon: targeting nuclear sites. Iran: \'Sacred defense continues.\' Houthi threats.',
            tacoImpact: {
              score: 15,
              detail: 'TACO 15'
            }
          }
        ]
      },
      {
        date: 'Mar 7',
        dayBadge: 'Day 8',
        entries: [
          {
            platform: 'Summary',
            time: '',
            tag: 'MIXED',
            quote: 'Trump: \'They have nothing left.\' Iran: \'We will never surrender.\' Parallel realities.',
            tacoImpact: {
              score: 18,
              detail: 'TACO 18'
            }
          }
        ]
      },
      {
        date: 'Mar 8',
        dayBadge: 'Day 9',
        entries: [
          {
            platform: 'Summary',
            time: '',
            tag: 'MIXED',
            quote: 'Weekend lull. Both sides consolidating. Diplomatic chatter via Oman.',
            tacoImpact: {
              score: 30,
              detail: 'TACO 30'
            }
          }
        ]
      },
      {
        date: 'Mar 9',
        dayBadge: 'Day 10',
        entries: [
          {
            platform: 'Summary',
            time: '',
            tag: 'MIXED',
            quote: 'Gulf states hedging. UAE quiet. Qatar mediating. Low rhetoric day.',
            tacoImpact: {
              score: 35,
              detail: 'TACO 35'
            }
          }
        ]
      },
      {
        date: 'Mar 10',
        dayBadge: 'Day 11',
        entries: [
          {
            platform: 'Summary',
            time: '',
            tag: 'MIXED',
            quote: 'Trump: \'Almost done.\' Iran: \'Resistance continues.\' Strike tempo declining.',
            tacoImpact: {
              score: 32,
              detail: 'TACO 32'
            }
          }
        ]
      },
      {
        date: 'Mar 11',
        dayBadge: 'Day 12',
        entries: [
          {
            platform: 'Summary',
            time: '',
            tag: 'MIXED',
            quote: 'Pentagon: \'Phase 2 transition.\' Iran: regional allies activated. Houthis strike.',
            tacoImpact: {
              score: 25,
              detail: 'TACO 25'
            }
          }
        ]
      },
      {
        date: 'Mar 12',
        dayBadge: 'Day 13',
        entries: [
          {
            platform: 'Summary',
            time: '',
            tag: 'MIXED',
            quote: 'Trump: \'Big progress.\' Iran FM: back-channel signals. De-escalation hints.',
            tacoImpact: {
              score: 38,
              detail: 'TACO 38'
            }
          }
        ]
      },
      {
        date: 'Mar 13',
        dayBadge: 'Day 14',
        entries: [
          {
            platform: 'Summary',
            time: '',
            tag: 'MIXED',
            quote: 'Mixed signals. Strike reduction but Hormuz posturing. Gulf states nervous.',
            tacoImpact: {
              score: 35,
              detail: 'TACO 35'
            }
          }
        ]
      },
      {
        date: 'Mar 14',
        dayBadge: 'Day 15',
        entries: [
          {
            platform: 'Summary',
            time: '',
            tag: 'MIXED',
            quote: 'Trump: \'They\'re getting HAMMERED.\' Iran: \'God will protect.\' Escalatory.',
            tacoImpact: {
              score: 20,
              detail: 'TACO 20'
            }
          }
        ]
      },
      {
        date: 'Mar 16',
        dayBadge: 'Day 17',
        entries: [
          {
            platform: 'Summary',
            time: '',
            tag: 'MIXED',
            quote: 'Weekend. Low activity. Back-channel reports via Swiss/Oman.',
            tacoImpact: {
              score: 40,
              detail: 'TACO 40'
            }
          }
        ]
      },
      {
        date: 'Mar 18',
        dayBadge: 'Day 19',
        entries: [
          {
            platform: 'Summary',
            time: '',
            tag: 'MIXED',
            quote: 'Pentagon: TEL hunt accelerating. Iran: drone production surge. Mixed.',
            tacoImpact: {
              score: 30,
              detail: 'TACO 30'
            }
          }
        ]
      },
      {
        date: 'Mar 20',
        dayBadge: 'Day 21',
        entries: [
          {
            platform: 'Summary',
            time: '',
            tag: 'MIXED',
            quote: 'Trump: deadline approaching. Iran: \'No surrender under fire.\' Standoff.',
            tacoImpact: {
              score: 25,
              detail: 'TACO 25'
            }
          }
        ]
      },
      {
        date: 'Mar 22',
        dayBadge: 'Day 23',
        entries: [
          {
            platform: 'Summary',
            time: '',
            tag: 'MIXED',
            quote: 'Pentagon: \'Running low on everything.\' Iran attrition severe. Mixed.',
            tacoImpact: {
              score: 32,
              detail: 'TACO 32'
            }
          }
        ]
      },
      {
        date: 'Mar 25',
        dayBadge: 'Day 26',
        entries: [
          {
            platform: 'Summary',
            time: '',
            tag: 'MIXED',
            quote: 'Bibi energy strike push. Trump resists. Internal coalition tension.',
            tacoImpact: {
              score: 28,
              detail: 'TACO 28'
            }
          }
        ]
      },
      {
        date: 'Mar 28',
        dayBadge: 'Day 29',
        entries: [
          {
            platform: 'Summary',
            time: '',
            tag: 'MIXED',
            quote: 'Iran proxy surge — joint Hezbollah-Houthi-IRGC attacks. Escalatory.',
            tacoImpact: {
              score: 15,
              detail: 'TACO 15'
            }
          }
        ]
      },
      {
        date: 'Mar 30',
        dayBadge: 'Day 31',
        entries: [
          {
            platform: 'Summary',
            time: '',
            tag: 'MIXED',
            quote: 'Deadline approaching. Both sides hardening positions. Low rhetoric.',
            tacoImpact: {
              score: 22,
              detail: 'TACO 22'
            }
          }
        ]
      },
      {
        date: 'Apr 1',
        dayBadge: 'Day 33',
        entries: [
          {
            platform: 'Summary',
            time: '',
            tag: 'MIXED',
            quote: 'Deadline passed. No deal. US-Israel coordination fraying. Netanyahu pushing energy strikes.',
            tacoImpact: {
              score: 18,
              detail: 'TACO 18'
            }
          }
        ]
      },
      {
        date: 'Apr 3',
        dayBadge: 'Day 35',
        entries: [
          {
            platform: 'Summary',
            time: '',
            tag: 'MIXED',
            quote: 'Trump: core objectives nearing completion. Pivot language emerging.',
            tacoImpact: {
              score: 40,
              detail: 'TACO 40'
            }
          }
        ]
      },
      {
        date: 'Apr 4',
        dayBadge: 'Day 36',
        entries: [
          {
            platform: 'Summary',
            time: '',
            tag: 'MIXED',
            quote: 'Israel ready to strike energy. Trump resisting. Sync collapsed to 20%.',
            tacoImpact: {
              score: 25,
              detail: 'TACO 25'
            }
          }
        ]
      },
      {
        date: 'Apr 5',
        dayBadge: 'Day 37',
        entries: [
          {
            platform: 'Summary',
            time: '',
            tag: 'MIXED',
            quote: 'Weekend pre-deadline. Quiet. Back-channels active. Both sides posturing.',
            tacoImpact: {
              score: 35,
              detail: 'TACO 35'
            }
          }
        ]
      },
      {
        date: 'Apr 6',
        dayBadge: 'Day 38',
        entries: [
          {
            platform: 'Summary',
            time: '',
            tag: 'MIXED',
            quote: 'Final pre-ceasefire rhetoric. Iran signals conditional openness. US hawk pressure.',
            tacoImpact: {
              score: 38,
              detail: 'TACO 38'
            }
          }
        ]
      },
      {
        date: 'Apr 7',
        dayBadge: 'Day 39',
        entries: [
          {
            platform: 'Summary',
            time: '',
            tag: 'MIXED',
            quote: 'Last attacks pre-ceasefire. Both sides preparing for truce. Houthi final strike.',
            tacoImpact: {
              score: 42,
              detail: 'TACO 42'
            }
          }
        ]
      },
      {
        date: 'Apr 8',
        dayBadge: 'Day 40',
        entries: [
          {
            platform: 'Summary',
            time: '',
            tag: 'MIXED',
            quote: 'CEASEFIRE ANNOUNCED. Attacks stop. Hormuz reopening. Historic moment.',
            tacoImpact: {
              score: 75,
              detail: 'TACO 75'
            }
          }
        ]
      },
      {
        date: 'Apr 9',
        dayBadge: 'Day 41',
        entries: [
          {
            platform: 'Summary',
            time: '',
            tag: 'MIXED',
            quote: 'SILENCE on Iran. Trump focused on tariffs. Tacit compliance. No escalation. Ceasefire holding.',
            tacoImpact: {
              score: 65,
              detail: 'TACO 65'
            }
          }
        ]
      },
      {
        date: 'Apr 10',
        dayBadge: 'Day 42',
        entries: [
          {
            platform: 'Summary',
            time: '',
            tag: 'MIXED',
            quote: 'ISLAMABAD TALKS. Hegseth: \'regime out of options.\' Iran: \'enrichment won\'t be curtailed.\' Both sides claim victory. Incompatible. Lebanon escalation: Netanyahu kills 112 in Beirut.',
            tacoImpact: {
              score: 48,
              detail: 'TACO 48'
            }
          }
        ]
      },
      {
        date: 'Apr 11',
        dayBadge: 'Day 43',
        entries: [
          {
            platform: 'Press',
            time: '',
            tag: 'ESCALATION',
            quote: 'Mojtaba Khamenei breaks 40-day silence. Vows revenge for father\'s assassination. \'Iran does not seek to extend war but will not give up sovereign rights.\'',
            tacoImpact: {
              score: 'severe',
              detail: 'New Supreme Leader hardline consolidation'
            }
          },
          {
            platform: 'Press',
            time: '',
            tag: 'ESCALATION',
            quote: 'Netanyahu rules out any ceasefire in Lebanon. \'No ceasefire while Hezbollah threatens Israel.\'',
            tacoImpact: {
              score: 'severe',
              detail: 'Lebanon exclusion now permanent'
            }
          }
        ]
      },
      {
        date: 'Apr 12',
        dayBadge: 'Day 44',
        entries: [
          {
            platform: 'Press',
            time: '',
            tag: 'MAX ESCALATION',
            quote: 'Vance 21-hour marathon talks in Islamabad END WITHOUT DEAL. US \'final and best offer\' rejected by Iran. Nuclear commitment demand was the dealbreaker.',
            tacoImpact: {
              score: 'terminal',
              detail: 'Diplomatic path severely damaged'
            }
          },
          {
            platform: 'Truth Social',
            time: '',
            tag: 'MAX ESCALATION',
            quote: 'Trump: \'Whether we make a deal or not makes no difference to me. We\'ve won. We\'ve won on the battlefield by killing Iranian leaders and destroying key military infrastructure.\'',
            tacoImpact: {
              score: 'terminal',
              detail: 'Eliminates negotiating space entirely'
            }
          },
          {
            platform: 'Press',
            time: '',
            tag: 'ESCALATION',
            quote: 'Trump: \'We\'ll open up the strait even though we don\'t use it, because we have a lot of other countries that are either afraid or weak or cheap.\'',
            tacoImpact: {
              score: 'severe',
              detail: 'Naval blockade threat — act of war'
            }
          },
          {
            platform: 'Press',
            time: '',
            tag: 'ESCALATION',
            quote: 'Mojtaba Khamenei: \'Iran will not accept restrictions on Strait of Hormuz operations.\' Made clear sovereign control non-negotiable.',
            tacoImpact: {
              score: 'severe',
              detail: 'Hormuz confrontation inevitable'
            }
          }
        ]
      },
      {
        date: 'Apr 13',
        dayBadge: 'Day 45',
        entries: [
          {
            platform: 'Press',
            time: '',
            tag: 'MAX ESCALATION',
            quote: 'US announces naval blockade of Strait of Hormuz. White House declares victory in Operation Epic Fury. Iran may suspend further talks over Lebanon.',
            tacoImpact: {
              score: 'terminal',
              detail: 'Blockade + ceasefire = unstable equilibrium'
            }
          }
        ]
      },
      {
        date: 'Apr 14, 2026',
        speaker: 'Trump',
        text: 'Their air force is gone, their anti-aircraft is gone, the radar is gone and their leaders are gone. Began a U.S. naval blockade of the Strait of Hormuz to increase pressure on Tehran.',
        tag: 'US',
        escalation: 8
      },
      {
        date: 'Apr 14, 2026 (overnight)',
        speaker: 'President Masoud Pezeshkian',
        text: 'Indicated that the Iranian side would be willing to continue with discussions so long as they were done within the negotiating framework.',
        tag: 'IR',
        escalation: 5
      },
      {
        date: 'April 13, 2026',
        speaker: 'Trump',
        text: 'Trump imposed a naval blockade on Iranian ports following failed talks in Pakistan. Trump claimed that \'other countries\' are offering to help with the blockade.',
        tag: 'US',
        escalation: 8
      },
      {
        date: 'April 1, 2026',
        speaker: 'Trump',
        text: 'Trump stated the U.S. would consider a ceasefire only once the Strait of Hormuz was \'open, free, and clear.\' He added: \'Until then, we are blasting Iran into oblivion or, as they say, back to the Stone Ages!\'',
        tag: 'US',
        escalation: 5
      },
      {
        date: 'Post-Islamabad talks (April 12-14, 2026)',
        speaker: 'Trump',
        text: 'Trump said that he \'doesn\'t care\' about negotiations with Iran.',
        tag: 'US',
        escalation: 5
      },
      {
        date: 'April 12, 2026',
        speaker: 'Seyed Mohammad Marandi',
        text: 'Negotiations have collapsed as expected. The United States was behaving with \'arrogance and without any regard for sovereignty.\' U.S. rhetoric threatening to kill negotiators and political leadership is pressure to force Iran to accept America\'s term',
        tag: 'IR',
        escalation: 8
      },
      {
        date: 'May 10, 2025 (historical context)',
        speaker: 'Supreme Leader Ali Khamenei',
        text: 'Khamenei supported chants of \'death to America\' during a speech.',
        tag: 'IR',
        escalation: 5
      },
      {
        date: '6 March 2026',
        speaker: 'Trump',
        text: 'There will be no deal with Iran except UNCONDITIONAL SURRENDER!',
        tag: 'US',
        escalation: 5
      },
      {
        date: '9 March 2026',
        speaker: 'Trump',
        text: 'The war is very complete, pretty much, and falsely claimed that the Iranian military had been destroyed and the Strait of Hormuz had re-opened.',
        tag: 'US',
        escalation: 8
      },
      {
        date: '15 March 2026',
        speaker: 'Trump',
        text: 'Demanded that NATO and China help the US to re-open the strait.',
        tag: 'US',
        escalation: 5
      },
      {
        date: '24 March 2026',
        speaker: 'Trump',
        text: 'Claimed that the US and Israel had \'won\' the war, even though Iran continued its missile strikes.',
        tag: 'US',
        escalation: 8
      },
      {
        date: 'late March 2026',
        speaker: 'Trump',
        text: 'Repeatedly threatened to destroy Iran\'s infrastructure if it did not make a \'deal\' with the US and re-open the Hormuz strait.',
        tag: 'US',
        escalation: 8
      },
      {
        date: '7 April 2026',
        speaker: 'Trump',
        text: 'Threatened that \'A whole civilization will die tonight, never to be brought back\', if Iran did not reach an agreement with the US.',
        tag: 'US',
        escalation: 5
      },
      {
        date: '8 April 2026',
        speaker: 'Trump',
        text: 'Said the US will work closely with Iran, talking about the tariff, sanctions and relief. Stated: \'There will be no enrichment of Uranium, and the United States will, working with Iran, dig up and remove all of the deeply buried (B-2 Bombers) Nuclear ',
        tag: 'US',
        escalation: 8
      },
      {
        date: '9 April 2026',
        speaker: 'Trump',
        text: 'Threatens Iran with \'bigger and better\' action if it fails to comply with deal. Received 10-point counter-proposal, called it workable basis. Reiterated goals of \'Operation Epic Fury\' achieved.',
        tag: 'US',
        escalation: 5
      },
      {
        date: '13 April 2026',
        speaker: 'Trump',
        text: 'After Islamabad talks failed: \'IRAN IS UNWILLING TO GIVE UP ITS NUCLEAR AMBITIONS!\' Announced naval blockade of the Strait of Hormuz.',
        tag: 'US',
        escalation: 8
      },
      {
        date: 'circa 7-8 April 2026',
        speaker: 'Iran’s first vice president',
        text: 'Our response to the enemy’s brutality is to stand firm on our national interests and rely on the inner strength of the great Iranian nation.',
        tag: 'IR',
        escalation: 5
      },
      {
        date: 'Apr 15, 2026',
        speaker: 'Trump',
        text: 'Trump declared the \'end of Iran conflict\' as new negotiations loom, confirming a second round could begin within days.',
        tag: 'US',
        escalation: 5
      },
      {
        date: 'Recent (prior to Apr 15)',
        speaker: 'Trump',
        text: 'The United States Navy will blockade any and all ships trying to enter or leave the Strait of Hormuz.',
        tag: 'US',
        escalation: 8
      },
      {
        date: 'Recent (post-blockade announcement)',
        speaker: 'Iranian leadership',
        text: 'Responded fast to US blockade by exploiting gaps in Washington\'s position; regime trying to avoid escalation as negotiators aim to restart Islamabad talks.',
        tag: 'IR',
        escalation: 8
      },
      {
        date: 'March 29, 2026',
        speaker: 'Trump',
        text: 'Iran had agreed to most of the U.S. demands; threatened to destroy all of Iran\'s power plants, oil wells and desalination plants if a deal was not reached \'shortly\' and the Hormuz strait not reopened \'immediately\'.',
        tag: 'US',
        escalation: 8
      },
      {
        date: 'April 14, 2026',
        speaker: 'Trump',
        text: 'Threatening Iran demanding it reopen the Strait of Hormuz or face massive destruction, warning entire infrastructure could be wiped out and civilizations disappearing overnight.',
        tag: 'US',
        escalation: 5
      },
      {
        date: 'Easter (early April 2026)',
        speaker: 'Trump',
        text: 'Threatened widespread bombing of Iran\'s civilian infrastructure and eradication of a \'whole civilisation\'; called Pope Leo \'weak\' and captive to the \'Radical Left\'.',
        tag: 'US',
        escalation: 5
      },
      {
        date: 'April 15, 2026',
        speaker: 'Trump',
        text: 'The war \'is very close to over,\' and a second round of talks with Iran \'could be happening over next two days\' in Islamabad.',
        tag: 'US',
        escalation: 8
      },
      {
        date: 'Early April 2026',
        speaker: 'Mohammad Bagher Ghalibaf',
        text: 'Iran would not give in to \'surrender\' terms from the US.',
        tag: 'IR',
        escalation: 5
      },
      {
        date: 'early April 2026',
        speaker: 'Trump',
        text: 'Threatened to destroy Iran\'s power plants, oil wells, and desalination plants if no deal reached shortly and Strait not reopened immediately; on April 5, threatened attacks on power plants and bridges if Hormuz not reopened.',
        tag: 'US',
        escalation: 8
      },
      {
        date: 'April 8, 2026',
        speaker: 'Supreme Leader Mojtaba Khamenei',
        text: 'Responded to US-Iran ceasefire by ordering military units to halt operations, but warned conflict is far from over; truce conditional, military posture remains alert for swift response to any escalation.',
        tag: 'IR',
        escalation: 5
      },
      {
        date: 'recent days before Apr 17',
        speaker: 'Parliament Speaker Mohammad Bagher Ghalibaf',
        text: 'Pushed back on social media that \'no negotiations\' were held with the United States.',
        tag: 'IR',
        escalation: 5
      },
      {
        date: 'April 18, 2026',
        speaker: 'Trump',
        text: 'Iran \'got a little cute\' by closing Hormuz again; \'they can’t blackmail us\'; talks \'working out really well.\'',
        tag: 'US',
        escalation: 5
      },
      {
        date: 'April 19, 2026',
        speaker: 'Trump',
        text: 'We\'re offering a very fair and reasonable DEAL, and I hope they take it because, if they don\'t, the United States is going to knock out every single Power Plant, and every single Bridge, in Iran. NO MORE MR. NICE GUY! Praised the U.S. blockade of the',
        tag: 'US',
        escalation: 8
      },
      {
        date: 'April 20, 2026',
        speaker: 'Trump',
        text: 'President Trump is making a major announcement signing executive orders to increase pressure on Tehran, including new sanctions and strategic directives for the Pentagon and State Department.',
        tag: 'US',
        escalation: 5
      },
      {
        date: 'Apr 21, 2026',
        speaker: 'Trump',
        text: 'Signalled a willingness to meet Iranian leaders face to face if progress is made in the negotiations. Said it\'s highly unlikely he would extend the ceasefire deadline if the deal is not reached by then.',
        tag: 'US',
        escalation: 5
      },
      {
        date: 'Apr 20, 2026',
        speaker: 'President Pezeshkian',
        text: 'War is in no one’s interest, every rational and diplomatic path should be used to reduce tensions. US is trying to deny Iran its nuclear rights.',
        tag: 'IR',
        escalation: 8
      },
      {
        date: 'Apr 19, 2026',
        speaker: 'IRGC',
        text: 'Strait of Hormuz closed until US lifts blockade.',
        tag: 'IR',
        escalation: 8
      },
      {
        date: 'April 21, 2026',
        speaker: 'Trump',
        text: 'Iran doesn\'t want the Strait of Hormuz closed and that \'They only say they want it closed because I have it totally BLOCKADED (CLOSED!), so they merely want to \'save face.\' People approached me four days ago, saying, \'Sir, Iran wants to open up the S',
        tag: 'US',
        escalation: 8
      },
      {
        date: 'April 22, 2026',
        speaker: 'Trump',
        text: 'Announced extension of the two-week ceasefire with Iran to give more time for fractured Iranian leadership to respond to the latest proposal.',
        tag: 'US',
        escalation: 5
      },
      {
        date: 'Apr 22, 2026',
        speaker: 'Trump',
        text: 'Warning that an agreement with Iran would be impossible unless demands are met, threatening to \'blow up the rest of their country\' including leaders; extended ceasefire but maintained naval blockade and pressure.',
        tag: 'US',
        escalation: 8
      },
      {
        date: 'Apr 22-23, 2026',
        speaker: 'Trump',
        text: 'Described Iran\'s government as \'seriously fractured\'; extended ceasefire until Iranian leaders provide a unified proposal.',
        tag: 'US',
        escalation: 5
      },
      {
        date: 'Apr 23, 2026',
        speaker: 'Iranian President',
        text: 'Accused US of \'hypocritical rhetoric\'; stated Iran did not achieve goals through military aggression or bullying, and the only way forward is to recognize the rights of the Iranian nation.',
        tag: 'IR',
        escalation: 5
      },
      {
        date: 'Apr 11-12, 2026 (referenced Apr 22-23)',
        speaker: 'Foreign Minister Abbas Araghchi',
        text: 'Posted on X that Strait of Hormuz reopening to commercial shipping during ceasefire.',
        tag: 'IR',
        escalation: 5
      },
      {
        date: 'April 5, 2026',
        speaker: 'Trump',
        text: 'Trump threatened to attack Iran\'s power plants and bridges if the Hormuz Strait was not reopened.',
        tag: 'US',
        escalation: 5
      },
      {
        date: 'Recent (April 20-23, 2026)',
        speaker: 'Trump',
        text: 'Trump renewed threat to obliterate Iran\'s civilian infrastructure, announced US Navy seized Iranian flagged cargo ship, stated Iran military is \'totally defeated\' and leaders are \'fighting like cats\', said \'don\'t rush me\', and extended ceasefire whil',
        tag: 'US',
        escalation: 8
      },
      {
        date: 'April 23, 2026',
        speaker: 'Trump',
        text: 'They don\'t even know who\'s leading the country. They\'re in turmoil... we thought we\'d give them a little chance to get some of their turmoil resolved. Ordered continuation of naval blockade on Strait of Hormuz and vowed to shoot and kill any vessels ',
        tag: 'US',
        escalation: 8
      },
      {
        date: 'Recent (circa April 23-24, 2026)',
        speaker: 'Trump',
        text: 'Iran military is totally defeated and leaders are fighting like cats. Don\'t rush me.',
        tag: 'US',
        escalation: 5
      },
      {
        date: 'April 24, 2026',
        speaker: 'Mojtaba Khamenei',
        text: 'Due to the remarkable unity created among compatriots, a fracture has occurred in the enemy. Warned citizens about enemy\'s psychological warfare.',
        tag: 'IR',
        escalation: 5
      },
      {
        date: 'Circa April 20, 2026',
        speaker: 'Abbas Araghchi',
        text: 'Officials are taking all aspects into consideration... provocative actions and continued ceasefire violations by the US were a major obstacle... threats and aggression against Iranian commercial ships.',
        tag: 'IR',
        escalation: 5
      },
      {
        date: 'March 8, 2026',
        speaker: 'Masoud Pezeshkian',
        text: 'Retracted apology to Gulf neighbours for missile and drone attacks, saying remarks were misinterpreted by the enemy that seeks to sow division.',
        tag: 'IR',
        escalation: 5
      },
      {
        date: 'Recent (early April 2026)',
        speaker: 'Trump',
        text: '\'Don\'t rush me\': Iran military is totally defeated and leaders are \'fighting like cats\'; threatened to destroy power plants, oil wells if no deal.',
        tag: 'US',
        escalation: 8
      },
      {
        date: 'Apr 1, 2026',
        speaker: 'IRGC',
        text: 'Strait of Hormuz \'will not be opened to the enemies of this nation\'.',
        tag: 'IR',
        escalation: 5
      },
      {
        date: 'April 25, 2026',
        speaker: 'Trump',
        text: 'Sending Steve Witkoff and Jared Kushner to Islamabad for potential second round of discussions; open to diplomacy.',
        tag: 'US',
        escalation: 5
      },
      {
        date: 'Recent (pre-April 27)',
        speaker: 'Trump',
        text: 'Iran can phone if it wants to talk; simple agreement: no nuclear weapon; enforcing ironclad naval blockade.',
        tag: 'US',
        escalation: 8
      },
      {
        date: 'April 26, 2026',
        speaker: 'Trump',
        text: 'Signed executive orders for new sanctions and Pentagon directives; warned Iran \'if they want to play that game, they better not play that game\' and threatened to hit targets \'so quickly they\'ll never be able to recover\'. Accused Iran of attacking Ame',
        tag: 'US',
        escalation: 8
      },
      {
        date: 'April 27, 2026',
        speaker: 'Trump',
        text: 'Discussed Iranian proposal with national security aides; seeks freedom of navigation through Strait and removal of Iran\'s highly enriched uranium (HEU). \'Doesn\'t love\' the plan to decouple conflict from nuclear program.',
        tag: 'US',
        escalation: 8
      },
      {
        date: 'April 29, 2026 (approx., Day 40+)',
        speaker: 'President Masoud Pezeshkian',
        text: 'Iran will not surrender or accept aggression during the ongoing 2026 conflict.',
        tag: 'IR',
        escalation: 5
      },
      {
        date: 'April 7, 2026',
        speaker: 'Trump',
        text: 'Posted that \'a whole civilization will die tonight, never to be brought back again\'',
        tag: 'US',
        escalation: 5
      },
      {
        date: 'Prior to April 27, 2026',
        speaker: 'Supreme Leader Mojtaba Khamenei',
        text: 'Described keeping the strait closed as a \'tool to pressure the enemy\'',
        tag: 'IR',
        escalation: 5
      },
      {
        date: 'April 25-27, 2026',
        speaker: 'Khatam al-Anbiya Central Headquarters',
        text: 'Warned US would face \'a reaction from Iran\'s powerful armed forces\' if blockade, banditry and piracy continue; stated Iran ready to monitor region and maintain control over Strait of Hormuz; warned of \'heavier losses in case of further attacks\'',
        tag: 'IR',
        escalation: 8
      },
      {
        date: 'After April 1, 2026',
        speaker: 'Israeli government',
        text: 'Launched numerous strikes against Iran following expiration of Trump\'s 60-day negotiation deadline',
        tag: 'IL',
        escalation: 5
      },
      {
        date: 'April 28, 2026',
        speaker: 'Reza Talaei-Nik',
        text: '\'The United States is no longer in a position to dictate its policy to independent nations,\' adding Washington would \'accept that it must abandon its illegal and irrational demands\'.',
        tag: 'IR',
        escalation: 5
      },
      {
        date: 'April 2026 (approx. Day 40+)',
        speaker: 'Masoud Pezeshkian',
        text: 'Iran will not surrender or accept aggression during the ongoing 2026 conflict.',
        tag: 'IR',
        escalation: 5
      },
      {
        date: 'April 2026 (recent)',
        speaker: 'Trump',
        text: 'Trump wants the war with Iran to end swiftly but has a red line on nuclear weapons and will use force if necessary; told reporters he is in no rush to attack Iran, it has a chance to \'live happily without death\'; US would lead in possibly attacking I',
        tag: 'US',
        escalation: 8
      },
      {
        date: 'April 28, 2026 (Tuesday)',
        speaker: 'Reza Talaei-Nik',
        text: '\'The United States is no longer in a position to dictate its policy to independent nations\'; Washington must \'accept that it must abandon its illegal and irrational demands\'.',
        tag: 'IR',
        escalation: 5
      },
      {
        date: 'April 29, 2026 (approx., 40 days into war)',
        speaker: 'President Masoud Pezeshkian',
        text: 'Iran will not surrender or accept aggression during the ongoing 2026 conflict.',
        tag: 'IR',
        escalation: 5
      },
      {
        date: 'April 29, 2026 (approx., Day 61)',
        speaker: 'President Masoud Pezeshkian',
        text: 'Iran will not surrender or accept aggression during the ongoing 2026 conflict.',
        tag: 'IR',
        escalation: 5
      },
      {
        date: 'April 2, 2026',
        speaker: 'Trump',
        text: 'Update on progress in dismantling Iran\'s military capabilities including navy, air force, missiles, and defense base to prevent nuclear bomb and support for proxies; mission to complete \'very shortly.\'',
        tag: 'US',
        escalation: 8
      },
      {
        date: 'April 29, 2026',
        speaker: 'Mohammad Akrami Nia, Iranian Army spokesperson',
        text: 'Tehran does not consider the war with the United States and Israel to have ended despite the ceasefire. Iran has continued updating its target database even during the pause in fighting. There is \'no trust in America and our enemies.\'',
        tag: 'IR',
        escalation: 8
      },
      {
        date: 'April 16, 2026',
        speaker: 'Trump',
        text: 'Announced a 10-day ceasefire between Israel and Hezbollah.',
        tag: 'US',
        escalation: 5
      },
      {
        date: 'Apr 28, 2026',
        speaker: 'Trump',
        text: 'Trump appears unlikely to accept Iran’s proposed deal to reopen Strait of Hormuz in exchange for lifting blockade and suspending bombing threats; plans Situation Room meeting to discuss stalemate.',
        tag: 'US',
        escalation: 8
      },
      {
        date: 'Apr 29, 2026',
        speaker: 'President Masoud Pezeshkian',
        text: 'Iran will not surrender or accept aggression during the ongoing 2026 conflict.',
        tag: 'IR',
        escalation: 5
      },
      {
        date: 'April 30, 2026',
        speaker: 'Trump',
        text: '‘No more Mr. Nice Guy,’ slams Iran over stalled talks; tells aides to prepare for extended Iran blockade; claims Iran figuring out its leadership; announces blockade will continue until nuclear program ends, stating Iranian blockade is choking them w',
        tag: 'US',
        escalation: 8
      },
      {
        date: 'April 24, 2026 (context)',
        speaker: 'Ahmad Vahidi',
        text: 'Disapproved of ceasefire and negotiations; supports maximalist demands irreconcilable with US; prioritizes hard power and ideological consistency; willing to risk renewed US conflict.',
        tag: 'IR',
        escalation: 5
      },
      {
        date: 'Recent (2026 war context)',
        speaker: 'Abbas Araghchi',
        text: 'Claims US is pursuing talks after failing to achieve goals in 2026 Iran war.',
        tag: 'IR',
        escalation: 5
      },
      {
        date: 'Recent (social media)',
        speaker: 'Trump',
        text: 'Time running out for nuclear deal; massive armada moving; next attack far worse; come to table no nuclear weapons.',
        tag: 'US',
        escalation: 8
      },
      {
        date: 'Saturday (late Apr 2026)',
        speaker: 'Trump',
        text: 'Big powerful ships heading; Iran seriously talking; hope they negotiate acceptable deal.',
        tag: 'US',
        escalation: 5
      },
      {
        date: 'Mar 06, 2026',
        speaker: 'Trump',
        text: 'No deal with Iran except UNCONDITIONAL SURRENDER!',
        tag: 'US',
        escalation: 5
      },
      {
        date: 'Apr 05, 2026',
        speaker: 'Trump',
        text: 'Threatened to attack power plants and bridges if Hormuz not reopened.',
        tag: 'US',
        escalation: 5
      },
      {
        date: 'Recent (post-Trump threat)',
        speaker: 'Iran’s mission to the UN',
        text: 'Iran stands ready for dialogue based on mutual respect—but if pushed, it will defend itself and respond like never before!',
        tag: 'IR',
        escalation: 5
      },
      {
        date: 'Apr 01, 2026',
        speaker: 'IRGC',
        text: 'Strait of Hormuz will not be opened to enemies.',
        tag: 'IR',
        escalation: 5
      },
      {
        date: 'Wednesday (late Apr 2026)',
        speaker: 'Top diplomat',
        text: 'Iranian forces prepared to immediately retaliate against US attack.',
        tag: 'IR',
        escalation: 5
      },
      {
        date: 'Mar 23, 2026',
        speaker: 'Parliament speaker and foreign minister',
        text: 'Denied negotiations; US blockade aims at internal division.',
        tag: 'IR',
        escalation: 8
      },
      {
        date: 'Jan 29, 2026',
        speaker: 'Top adviser to supreme leader',
        text: 'Unprecedented retaliation including strikes at heart of Tel Aviv if US attacks.',
        tag: 'IR',
        escalation: 5
      },
      {
        date: 'Late Apr 2026',
        speaker: 'Israel',
        text: 'Denied involvement in blasts in Iran including Bandar Abbas.',
        tag: 'IL',
        escalation: 5
      },
      {
        date: 'May 02, 2026',
        speaker: 'Trump',
        text: 'Details ongoing U.S. military operation and naval blockade against Iran, claiming neutralization of Iran\'s navy and air force, use of Space Force intelligence, and advanced Navy tactics including tanker interceptions.',
        tag: 'US',
        escalation: 8
      },
      {
        date: 'Recent (as of May 02, 2026)',
        speaker: 'Trump',
        text: 'Doubled down on US blockade of Iranian ports, saying it\'s having an \'incredible\' effect and Iran\'s \'economy is crashing\'.',
        tag: 'US',
        escalation: 8
      },
      {
        date: 'April 30, 2026 (Thursday, Persian Gulf Day)',
        speaker: 'Ayatollah Mojtaba Khamenei',
        text: 'Only place for US in Persian Gulf \'is at the bottom of its waters\'; signals new chapter for Iran\'s control of Hormuz; insists on protecting nuclear and missile capabilities as national assets; 90 million Iranians will defend them.',
        tag: 'IR',
        escalation: 8
      },
      {
        date: 'Recent (as of May 1-2, 2026)',
        speaker: 'Supreme Leader',
        text: 'Casts doubt on chances of a deal, releasing rare statement that Iran would not give up its nuclear technologies.',
        tag: 'IR',
        escalation: 8
      },
      {
        date: 'May 1, 2026',
        speaker: 'Trump',
        text: 'Criticised German Chancellor Friedrich Merz, telling him to stop interfering over Iran and focus on Russia-Ukraine war instead of Iran\'s nuclear threat.',
        tag: 'US',
        escalation: 8
      },
      {
        date: 'May 3, 2026',
        speaker: 'Supreme Leader',
        text: 'Vowed to protect nuclear and missile capabilities.',
        tag: 'IR',
        escalation: 8
      },
      {
        date: 'May 4, 2026',
        speaker: 'Trump',
        text: 'Announcement of \'Project Freedom\', which would see ships freely and safely pass through the Strait of Hormuz.',
        tag: 'US',
        escalation: 5
      },
      {
        date: 'May 04, 2026',
        speaker: 'Trump',
        text: 'Reviewed Iran’s 14-point peace proposal but warned the U.S. could resume strikes.',
        tag: 'US',
        escalation: 5
      },
      {
        date: 'May 01, 2026',
        speaker: 'Trump',
        text: '“We get the radical left to say, ’We’re not winning. They don’t have any military left. It’s unbelievable. It’s actually — it’s actually — I believe it’s treasonous.”',
        tag: 'US',
        escalation: 5
      },
      {
        date: 'May 05, 2026',
        speaker: 'Trump',
        text: 'Stopped short of labeling the Iranian drone attack on UAE a ceasefire violation but warned Iran that maintaining calm is the best path forward.',
        tag: 'US',
        escalation: 5
      },
      {
        date: 'April 01, 2026',
        speaker: 'President Trump',
        text: 'Iran had just asked the U.S. for a ceasefire (per Trump claim).',
        tag: 'IR',
        escalation: 5
      },
      {
        date: 'Recent (undated in )',
        speaker: 'New Supreme Leader',
        text: 'Vowed not to give up nuclear or missile technologies, signaling Tehran will keep control of the Strait of Hormuz.',
        tag: 'IR',
        escalation: 8
      },
      {
        date: 'May 2026 (Friday, specific date unclear)',
        speaker: 'Trump',
        text: 'Frankly, maybe we\'re better off not making a deal at all. Do you want to know the truth? Because we can\'t let this thing go on. Been going on too long.',
        tag: 'US',
        escalation: 5
      },
      {
        date: 'May 2026',
        speaker: 'Mohammad Jafar Asadi',
        text: 'Renewed conflict between Iran and the United States is likely.',
        tag: 'IR',
        escalation: 5
      },
      {
        date: '6 May',
        speaker: 'Not identified in search results',
        text: 'No direct Israeli leadership statements found in provided search results',
        tag: 'IL',
        escalation: 5
      },
      {
        date: 'Apr 27, 2026',
        speaker: 'Trump',
        text: 'President has met with national security team to discuss Iranian proposal; red lines with respect to Iran remain very clear.',
        tag: 'US',
        escalation: 5
      },
      {
        date: 'May 7, 2026',
        speaker: 'Foreign Minister Abbas Araghchi',
        text: 'Calls Trump\'s Project Freedom a \'Project Deadlock\'; dismisses U.S. escort plan as counterproductive; U.S.-Iran talks progressing with Pakistan\'s efforts; Tehran reviews U.S. response via Pakistani mediators.',
        tag: 'IR',
        escalation: 5
      },
      {
        date: 'Recent (post-May 5)',
        speaker: 'Trump',
        text: 'Demands Tehran accept the deal; warns of devastating response if hostilities resume',
        tag: 'US',
        escalation: 5
      },
      {
        date: 'May 8, 2026 (Thursday, aired on State TV)',
        speaker: 'Mojtaba Khamenei',
        text: 'Stated \'foreigners who commit evil\' have no place but in the \'depths of water\'; Tehran would secure the Gulf region and eliminate \'the enemy\'s abuses of the waterway\'',
        tag: 'IR',
        escalation: 5
      },
      {
        date: 'Post-May 5, 2026',
        speaker: 'Mohammad Bagher Ghalibaf',
        text: 'Stated status quo is \'intolerable\'; warned US \'malign presence will diminish\'',
        tag: 'IR',
        escalation: 5
      },
      {
        date: 'May 09, 2026',
        speaker: 'Trump',
        text: 'Signing a series of new executive orders aimed at increasing pressure on Tehran, including new sanctions and strategic directives for the Pentagon and State Department, to reshape US policy towards the Iranian regime.',
        tag: 'US',
        escalation: 5
      },
      {
        date: 'April 07, 2026',
        speaker: 'Trump',
        text: 'A whole civilization will die tonight, never to be brought back, if Iran does not reach an agreement with the US.',
        tag: 'US',
        escalation: 5
      },
      {
        date: 'April 05, 2026',
        speaker: 'Trump',
        text: 'Threatened to attack Iran\'s power plants and bridges if the Strait of Hormuz was not reopened.',
        tag: 'US',
        escalation: 5
      },
      {
        date: 'May 10, 2026',
        speaker: 'Ayatollah Ali Khamenei',
        text: 'Supported chants of \'death to America\' during his speech.',
        tag: 'IR',
        escalation: 5
      },
      {
        date: 'May 11, 2026',
        speaker: 'Trump',
        text: 'Claimed Iran’s enriched uranium stockpile can be seized anytime; stated Iran has been decisively defeated; said key parts of Iran’s leadership are eliminated, with A-team, B-team, and C-team gone.',
        tag: 'US',
        escalation: 5
      },
      {
        date: 'March 6, 2026',
        speaker: 'Trump',
        text: '\'There will be no deal with Iran except UNCONDITIONAL SURRENDER!\'',
        tag: 'US',
        escalation: 5
      },
      {
        date: 'March 9, 2026',
        speaker: 'Trump',
        text: 'Claimed \'the war is very complete, pretty much\' and falsely stated Iranian military destroyed and Strait of Hormuz re-opened.',
        tag: 'US',
        escalation: 8
      },
      {
        date: '2026 (recent)',
        speaker: 'Iran\'s Supreme National Security Council',
        text: 'Iran targeted by \'brutal air operation\' by US and Israel during negotiations; enemy imagines resilient Iranian nation will surrender to petty demands through cowardly actions.',
        tag: 'IR',
        escalation: 5
      },
      {
        date: 'Jun 18, 2025',
        speaker: 'Trump',
        text: 'Called for Iran\'s \'complete surrender\' and said the US won\'t kill Iran’s leader, \'at least for now\'. Considering joining Israel\'s strikes on Iranian nuclear facilities.',
        tag: 'US',
        escalation: 8
      },
      {
        date: 'Dec 27, 2025',
        speaker: 'Trump',
        text: 'Expressed frustration over stalled talks with Tehran, warning that the ceasefire is now \'on life support.\'',
        tag: 'US',
        escalation: 5
      },
      {
        date: 'May 12, 2026',
        speaker: 'Trump',
        text: 'Dismissed Iran\'s 14-point proposal as \'totally unacceptable,\' \'piece of garbage\'; called it a fork in the road; stated Iran cannot have nuclear weapons; ceasefire on \'life support\'; considering resumption of military strikes on infrastructure, naval ',
        tag: 'US',
        escalation: 8
      },
      {
        date: 'May 12-13, 2026',
        speaker: 'Mohammad Bagher Ghalibaf',
        text: 'Warned Trump to avoid \'mistakes\' and accept 14-point proposal; armed forces and IRGC \'battle ready\' for crushing response; any reckless US/Israel move would trigger unanticipated consequences; rejecting terms could lead to military escalation.',
        tag: 'IR',
        escalation: 5
      },
      {
        date: 'May 13, 2026',
        speaker: 'Unnamed Iranian military official',
        text: 'Warned of likely conflict resumption with US.',
        tag: 'IR',
        escalation: 5
      },
      {
        date: '2026-05-11',
        speaker: 'Trump',
        text: 'Blasted Iran\'s response to the U.S.\'s 14-point ceasefire proposal, calling it \'totally unacceptable\'',
        tag: 'US',
        escalation: 5
      },
      {
        date: '2026-05-10',
        speaker: 'Trump',
        text: 'Called Khamenei a \'sick man\' and stated \'It\'s time to look for new leadership in Iran.\' First time Trump called for end of Khamenei\'s rule',
        tag: 'US',
        escalation: 5
      },
      {
        date: '2026-05-12',
        speaker: 'President Masoud Pezeshkian',
        text: 'An attack on Supreme Leader Ali Khamenei is \'tantamount to a full-scale war with the Iranian nation.\' Any U.S. strike would provoke a \'harsh response\'',
        tag: 'IR',
        escalation: 8
      },
      {
        date: '2026-05-13',
        speaker: 'Iranian military official',
        text: 'Warned of likely conflict resumption with the U.S.',
        tag: 'IR',
        escalation: 5
      },
      {
        date: '2026-04-25',
        speaker: 'Trump',
        text: 'Trump canceled an envoy trip for another round of talks with Iranian leaders at Islamabad, saying there were divisions within Iranian leadership.',
        tag: 'US',
        escalation: 5
      },
      {
        date: '2026-04-15',
        speaker: 'Trump',
        text: 'Trump said he wants the war with Iran to end swiftly, but also emphasized a red line against Iran developing nuclear weapons and indicated he would use force if necessary.',
        tag: 'US',
        escalation: 8
      },
      {
        date: '2026-04-05',
        speaker: 'Trump',
        text: 'Trump threatened to attack Iran\'s power plants and bridges if the Strait of Hormuz was not reopened.',
        tag: 'US',
        escalation: 5
      },
      {
        date: '2026-04-01',
        speaker: 'Trump',
        text: 'Trump said Iran had asked the US for a ceasefire and said the US would consider it once the Strait of Hormuz was open, free, and clear.',
        tag: 'US',
        escalation: 5
      },
      {
        date: '2026-03-25',
        speaker: 'Trump',
        text: 'A US-backed 15-point proposal reportedly demanded an end to Iran\'s nuclear program, limits on missiles, reopening the Strait of Hormuz, and restrictions on support for armed groups, in exchange for sanctions relief.',
        tag: 'US',
        escalation: 8
      },
      {
        date: '2026-06-11',
        speaker: 'Iranian defense minister Aziz Nasirzadeh',
        text: 'If negotiations with the US collapse and conflict erupts, Iran will target American bases in the region; all nearby US bases are within reach.',
        tag: 'IR',
        escalation: 5
      },
      {
        date: '2026-05-15',
        speaker: 'Israel leadership',
        text: 'Israel launched numerous strikes against Iran after the 60-day deadline passed without an agreement.',
        tag: 'IL',
        escalation: 5
      },
      {
        date: '2026-05-14',
        speaker: 'Trump',
        text: 'Trump made a major White House statement on Iran, pairing it with new executive orders that increase pressure on Tehran, including new sanctions and directives for the Pentagon and State Department; reporting also framed this as coming amid heightene',
        tag: 'US',
        escalation: 5
      },
      {
        date: '2026-03-06',
        speaker: 'Trump',
        text: 'He posted that there will be no deal with Iran except \'UNCONDITIONAL SURRENDER!\'',
        tag: 'US',
        escalation: 5
      },
      {
        date: '2026-03-09',
        speaker: 'Trump',
        text: 'Trump said the war was \'very complete, pretty much\' and falsely claimed Iran’s military had been destroyed and the Strait of Hormuz had reopened.',
        tag: 'US',
        escalation: 8
      },
      {
        date: '2026-03-14',
        speaker: 'Trump',
        text: 'He called on US allies and China to send warships to help reopen the Strait of Hormuz, signaling willingness to widen the coalition pressure campaign.',
        tag: 'US',
        escalation: 5
      },
      {
        date: '2026-03-xx',
        speaker: 'Iranian Foreign Ministry / Supreme National Security Council',
        text: 'Vowed a response after US/Israeli strikes, describing them as a \'brutal air operation\' and saying the enemy imagines the Iranian nation will surrender through cowardly actions.',
        tag: 'IR',
        escalation: 5
      },
      {
        date: '2026-05-17',
        speaker: 'Trump',
        text: 'President Trump made a major announcement from the White House on Iran policy, signing new executive orders to increase pressure on Tehran, including anticipated new sanctions and strategic directives for the Pentagon and State Department.',
        tag: 'US',
        escalation: 5
      },
      {
        date: '2026-05-16',
        speaker: 'Trump',
        text: 'Trump threatened the Iranian regime with renewed attacks, said Iran would have \'a very bad time,\' and reiterated that Iran still has a chance to make a deal. He also described two possible outcomes as either bombing Iran \'viciously\' or reaching a dea',
        tag: 'US',
        escalation: 5
      },
      {
        date: '2026-04-17',
        speaker: 'Senior Iranian official',
        text: 'Sought an interim agreement to extend the ceasefire and create space for further talks on lifting sanctions and securing compensation for war damages, while offering assurances about the peaceful nature of Iran\'s nuclear program.',
        tag: 'IR',
        escalation: 8
      },
      {
        date: '2026-05-18',
        speaker: 'Trump',
        text: 'Trump said Iran is \'better get moving, FAST\' and that \'TIME IS OF THE ESSENCE\' for a peace/ deal effort, signaling urgency while keeping pressure on Tehran.',
        tag: 'US',
        escalation: 5
      },
      {
        date: '2026-05-05',
        speaker: 'Trump',
        text: 'Trump announced the military operation would be paused amid \'great progress\' toward a deal with Iran.',
        tag: 'US',
        escalation: 5
      },
      {
        date: '2026-02-28',
        speaker: 'Supreme National Security Council',
        text: 'Iran described the U.S.-Israel strikes as a \'brutal air operation\' and said the country would not surrender to \'petty demands.\'',
        tag: 'IR',
        escalation: 5
      },
      {
        date: '2026-03-07',
        speaker: 'Trump',
        text: 'Trump said the U.S. was not looking to settle, warned that Iran would be “hit very hard,” and said more “areas and groups of people” could become targets.',
        tag: 'US',
        escalation: 5
      },
      {
        date: '2026-03-30',
        speaker: 'Trump',
        text: 'Trump said that if no deal was reached soon and the Strait of Hormuz remained closed, the U.S. would destroy Iran’s power plants, oil wells, Kharg Island, and possibly desalination plants.',
        tag: 'US',
        escalation: 8
      },
      {
        date: '2026-04-24',
        speaker: 'Trump',
        text: 'Trump said he was not rushing a deal because Iranian leaders were “fighting like cats and dogs,” and suggested Iran’s infrastructure could crumble if oil was not restarted soon.',
        tag: 'US',
        escalation: 5
      },
      {
        date: '2026-05-19',
        speaker: 'Trump',
        text: 'No direct Trump statement dated 19 May 2026 appears in the provided search results; the latest surfaced remarks remain the late-March and April statements above.',
        tag: 'US',
        escalation: 5
      },
      {
        date: '2026-04-08',
        speaker: 'Iranian Supreme Leader Mojtaba Khamenei',
        text: 'Ordered military units to halt operations following a cease-fire understanding, while warning that the war was “far from over” and that the pause was conditional on negotiations with the United States.',
        tag: 'IR',
        escalation: 8
      },
      {
        date: '2026-05-07',
        speaker: 'Trump',
        text: 'The U.S. and Iran, via Pakistani mediators, were said to be drafting a one-page 14-point memo to end the war; the memo called for Iran to accept a moratorium on nuclear enrichment, and Trump threatened to resume bombing if Iran did not accept the dea',
        tag: 'US',
        escalation: 8
      },
      {
        date: '2026-02-19',
        speaker: 'Trump',
        text: 'Trump said the U.S. would know ‘probably over the next ten days’ whether a deal with Iran was possible, amid a major U.S. military buildup.',
        tag: 'US',
        escalation: 5
      },
      {
        date: '2026-04-xx',
        speaker: 'Israeli leadership / government',
        text: 'Search results indicate Israel launched numerous strikes against Iran after the U.S. deadline passed without an agreement; no direct Israeli quote was provided in the sources.',
        tag: 'IL',
        escalation: 5
      },
      {
        date: '2026-03-01',
        speaker: 'Trump',
        text: 'Trump claimed Iranian leaders wanted to resume negotiations and said he had agreed.',
        tag: 'US',
        escalation: 5
      },
      {
        date: '2026-03-21',
        speaker: 'Iranian officials',
        text: 'Iran refused to accept several US demands and declined to negotiate on the US-preferred terms, especially on enrichment and nuclear constraints.',
        tag: 'IR',
        escalation: 8
      },
      {
        date: '2026-05-06',
        speaker: 'Israeli media reporting on Trump position',
        text: 'Israeli media reported that Trump insisted Iran\'s HEU stockpile must be removed from Iran and that he would not sign an agreement that fails to address that demand.',
        tag: 'IL',
        escalation: 5
      },
      {
        date: '2026-05-21',
        speaker: 'Trump',
        text: 'Said the U.S. does not want any tolling system in the Strait of Hormuz, calling it unacceptable and illegal, and warning it would be a threat to the world. He also said he wants no tolling system as negotiations to end the war remain uncertain.',
        tag: 'US',
        escalation: 8
      },
      {
        date: '2026-05-22',
        speaker: 'Abbas Araqchi, Foreign Minister',
        text: 'Met Pakistani Interior Minister Mohsin Naqvi in Tehran to discuss proposals aimed at ending the war; Iran has continued to route its views through Pakistani mediation.',
        tag: 'IR',
        escalation: 5
      },
      {
        date: '2026-05-??',
        speaker: 'Government / military leadership',
        text: 'Israel launched numerous strikes against Iran after the U.S. deadline passed without an agreement, escalating the conflict from diplomacy to direct military action.',
        tag: 'IL',
        escalation: 5
      },
      {
        date: '2026-03-17',
        speaker: 'Trump',
        text: 'Trump said the United States does not need help securing the Strait of Hormuz, backing away from earlier demands that NATO countries assist.',
        tag: 'US',
        escalation: 5
      },
      {
        date: '2026-05-08',
        speaker: 'Esmail Baghaei, Iranian Foreign Ministry spokesperson',
        text: 'Said Iran was still reviewing the recent US proposal and would respond once a final decision was reached.',
        tag: 'IR',
        escalation: 5
      },
      {
        date: '2026-05-23',
        speaker: 'Trump',
        text: 'Said an agreement with Iran had been \'largely negotiated,\' with \'final aspects and details\' still being discussed, and added that the Strait of Hormuz would be opened.',
        tag: 'US',
        escalation: 5
      },
      {
        date: '2026-05-24',
        speaker: 'Trump',
        text: 'Trump said negotiations with Iran were proceeding in an \'orderly and constructive manner,\' added that he had told U.S. representatives not to rush, and said \'time is on our side.\'',
        tag: 'US',
        escalation: 5
      },
      {
        date: '2026-05-25',
        speaker: 'Mojtaba Khamenei, Supreme Leader',
        text: 'He said the war failed to break the Iranian people and instead strengthened national unity, arguing that U.S. efforts to create fear and collapse the system backfired.',
        tag: 'IR',
        escalation: 8
      },
      {
        date: '2026-04-22',
        speaker: 'Ahmad Vahidi, IRGC commander',
        text: 'He was reported as warning that the IRGC\'s leverage over shipping lanes could be used to influence Iran\'s negotiating position and that he appeared willing to risk a U.S. response if needed.',
        tag: 'IR',
        escalation: 5
      },
      {
        date: '2026-05-26',
        speaker: 'Ayatollah Mojtaba Khamenei, Supreme Leader',
        text: 'Khamenei said Gulf powers will no longer "be a shield" for American military bases and that the U.S. will no longer have "a safe haven" in the region, framing this as part of a new regional order.',
        tag: 'IR',
        escalation: 5
      },
      {
        date: '2026-05-27',
        speaker: 'Iranian foreign ministry',
        text: 'Iran denounced recent U.S. strikes as a sign of "bad faith and unreliability," called them a ceasefire violation, and warned Washington would bear responsibility for "all consequences."',
        tag: 'IR',
        escalation: 5
      },
      {
        date: '2026-05-28',
        speaker: 'Not available in provided results',
        text: 'No specific May 28 Israeli leadership statement appears in the supplied search results. The closest relevant material in the results concerns earlier Israeli actions and assessments of targeting the Iranian leadership, but not a recent quotable state',
        tag: 'IL',
        escalation: 5
      },
      {
        date: '2026-05-29',
        speaker: 'Trump',
        text: 'Sources said Trump is still pressing for dismantlement of Iran’s nuclear program and removal of all enriched uranium from Iranian territory, and will not sign a final agreement without those conditions. Rubio said the conflict would be \'solved one wa',
        tag: 'US',
        escalation: 8
      },
      {
        date: '2026-04-30',
        speaker: 'Supreme Leader Mojtaba Khamenei',
        text: 'Khamenei declared that Iran will retain control over shipping through the Strait of Hormuz and maintain its nuclear and missile capabilities.',
        tag: 'IR',
        escalation: 8
      },
      {
        date: '2026-04-29',
        speaker: 'Parliament Speaker Mohamad Bagher Ghalibaf',
        text: 'In an audio message, Ghalibaf emphasized Iranian unity and said the U.S. strategy is to use economic pressure through the naval blockade and sow internal divisions to force capitulation.',
        tag: 'IR',
        escalation: 8
      },
      {
        date: '2026-05-31',
        speaker: 'Trump',
        text: 'Trump said U.S.-Iran negotiations are ongoing, told representatives "not to rush into a deal," and said "time is on our side." He also told CBS that the two sides are "getting a lot closer" and that "every day it gets better and better."',
        tag: 'US',
        escalation: 5
      },
      {
        date: '2026-06-02',
        speaker: 'Not available in provided sources',
        text: 'No Israel leadership statement was included in the provided search results.',
        tag: 'IL',
        escalation: 5
      },
      {
        date: '2026-06-03',
        speaker: 'Trump',
        text: 'Trump is making a major announcement on U.S. policy toward Iran and is expected to sign new executive orders increasing pressure on Tehran, including sanctions and strategic directives for the Pentagon and State Department.',
        tag: 'US',
        escalation: 5
      },
      {
        date: '2025-12-27',
        speaker: 'Masoud Pezeshkian, President of Iran',
        text: 'He said Iran was in a "full-fledged war" with the U.S., Israel, and Europe and warned that any renewed attacks would face a "more decisive response."',
        tag: 'IR',
        escalation: 5
      },
      {
        date: '2026-04-06',
        speaker: 'Trump',
        text: 'Trump said the United States had a plan to render every bridge in Iran “decimated” and to put every Iranian power plant “out of business” by midnight on April 8 if Iran did not agree to a deal by April 7.',
        tag: 'US',
        escalation: 5
      },
      {
        date: '2026-06-04',
        speaker: 'Trump',
        text: 'Trump said the United States will win the conflict with Iran “militarily or on paper,” adding, “We’re going to win one way or the other,” while also saying he could meet Iran’s supreme leader if it would help make a deal.',
        tag: 'US',
        escalation: 5
      },
      {
        date: '2026-06-05',
        speaker: 'Ayatollah Ali Khamenei, Supreme Leader',
        text: 'Recent media coverage indicates the Supreme Leader issued a major new statement on the ongoing conflict, but the provided search results do not include the text of his remarks.',
        tag: 'IR',
        escalation: 5
      },
      {
        date: '2026-06-22',
        speaker: 'IDF / Israeli military leadership',
        text: 'The IDF continued strikes on Iranian ballistic missile and drone capabilities, including assets near Yazd and the Imam Hussein strategic missile base.',
        tag: 'IL',
        escalation: 5
      },
      {
        date: '2026-06-06',
        speaker: 'Trump',
        text: 'Trump said negotiations with Iran were ongoing, but told representatives not to rush into a deal and said time is on the U.S. side.',
        tag: 'US',
        escalation: 5
      },
      {
        date: '2025-12-??',
        speaker: 'Masoud Pezeshkian',
        text: 'Pezeshkian said Iran was in a "full-fledged war" with the U.S., Israel, and Europe, warned that any renewed attacks would face a "more decisive response," and said Iran\'s military was stronger than before the June 2025 conflict.',
        tag: 'IR',
        escalation: 5
      },
      {
        date: '2025-06-21',
        speaker: 'Trump',
        text: 'Trump said the US strikes on three Iranian nuclear facilities were successful and framed the action as aimed at destroying Iran’s enrichment capacity.',
        tag: 'US',
        escalation: 8
      },
      {
        date: '2025-06-22',
        speaker: 'IRGC',
        text: 'The IRGC warned the United States to expect "regrettable responses" and said the scale and dispersion of US bases in the region increased US vulnerability.',
        tag: 'IR',
        escalation: 5
      },
      {
        date: '2026-06-09',
        speaker: 'Iranian leadership',
        text: 'Iran rejected the Trump administration’s proposal for a new nuclear deal and said it would present a counterproposal.',
        tag: 'IR',
        escalation: 8
      },
      {
        date: '2026-06-07',
        speaker: 'Trump',
        text: 'Trump said the U.S. and Iran are "getting a lot closer" to finalizing an agreement, but also told Iranian representatives "not to rush into a deal" because "time is on our side." He said he would not sign any final agreement unless Iran accepts U.S. ',
        tag: 'US',
        escalation: 8
      },
      {
        date: '2026-06-08',
        speaker: 'Trump',
        text: 'Trump said the ongoing talks could reopen the Strait of Hormuz, freeze some Iranian assets, and continue negotiations, while emphasizing that Iran "can never have a nuclear weapon."',
        tag: 'US',
        escalation: 8
      },
      {
        date: '2026-06-10',
        speaker: 'Supreme Leader Ali Khamenei',
        text: 'Iranian leadership messaging framed the war as having strengthened national unity and said attempts by the U.S. and allies to create fear and collapse the system had backfired.',
        tag: 'IR',
        escalation: 8
      },
      {
        date: '2026-04-10',
        speaker: 'Iranian parliament speaker',
        text: 'Called the ceasefire and planned talks with Washington \'unreasonable,\' citing alleged Israeli strikes in Lebanon, drone activity, and disputed enrichment issues.',
        tag: 'IR',
        escalation: 5
      },
      {
        date: '2026-06-12',
        speaker: 'Trump',
        text: 'Trump said discussions with Iran had been brought to the highest level of Iranian leadership and approved, and that he called off scheduled strikes and bombings against Iran. He also said final points of a deal had been approved by all parties, while',
        tag: 'US',
        escalation: 8
      },
      {
        date: '2026-06-13',
        speaker: 'Trump',
        text: 'Trump delivered a major Iran-related announcement from the White House, with reports saying he was signing new executive orders to increase pressure on Tehran, including sanctions and directives for the Pentagon and State Department.',
        tag: 'US',
        escalation: 5
      },
      {
        date: '2026-06-14',
        speaker: 'Trump',
        text: 'Trump said the agreement must ensure the Strait of Hormuz reopens, that Iran’s highly enriched uranium is “unearthed” and “DESTROYED,” and that there will be no nuclear weapons or bomb. He also said, “No money will be exchanged, until further notice.',
        tag: 'US',
        escalation: 8
      },
      {
        date: '2026-06-15',
        speaker: 'Iranian Supreme National Security Council',
        text: 'Said the text of the memorandum of understanding with the US has been finalized and will be officially signed on June 19.',
        tag: 'IR',
        escalation: 5
      },
      {
        date: '2026-06-16',
        speaker: 'Trump',
        text: 'Trump said Netanyahu “has to be more responsible” in Lebanon and added, “I\'m not happy” with Israel\'s invasion and actions there.',
        tag: 'US',
        escalation: 5
      },
      {
        date: '2026-06-17',
        speaker: 'Trump',
        text: 'I have called off new military strikes on Iran after a breakthrough in negotiations. Significant points under discussion have been brought to the highest level of Iranian leadership and approved.',
        tag: 'US',
        escalation: 5
      },
      {
        date: '2026-06-18',
        speaker: 'Benjamin Netanyahu',
        text: 'No public remarks were reported after the U.S.-Iran memorandum of understanding, according to live coverage.',
        tag: 'IL',
        escalation: 5
      },
      {
        date: '2026-06-19',
        speaker: 'Trump',
        text: 'Trump said the U.S. and Iran had reached a memorandum of understanding, called it not a final deal, and warned the U.S. could resume bombing Iran if it \'doesn\'t behave\' or if no wider agreement is reached.',
        tag: 'US',
        escalation: 5
      },
      {
        date: '2026-04-07',
        speaker: 'Trump',
        text: 'Trump announced he had agreed to a two-week ceasefire brokered by Pakistan.',
        tag: 'US',
        escalation: 5
      },
      {
        date: '2026-03-12',
        speaker: 'Iranian state media / claimed address by Supreme Leader Mojtaba Khamenei',
        text: 'Iranian media said the new supreme leader vowed to keep the Strait of Hormuz closed and continue attacks on U.S. military installations, framing the conflict as revenge for Iranian "martyrs."',
        tag: 'IR',
        escalation: 8
      },
      {
        date: '2026-06-20',
        speaker: 'Trump',
        text: 'Trump emphasized that the agreement is not a final deal while warning the U.S. could resume bombing Iran if the arrangement breaks down. CBS also reported he said the deal does not include immediate sanctions relief.',
        tag: 'US',
        escalation: 5
      },
      {
        date: '2026-06-21',
        speaker: 'Trump',
        text: 'Trump warned he would invade Iran if it closed the Strait of Hormuz and made a crude threat suggesting Iranian negotiators should not expect safe return if talks failed.',
        tag: 'US',
        escalation: 5
      },
      {
        date: '2026-06-01',
        speaker: 'Trump',
        text: 'Trump said talks with Iran were continuing "at a rapid pace" and rejected reports that the two sides had stopped speaking, while saying Iran had to "make a Deal" one way or another.',
        tag: 'US',
        escalation: 5
      },
      {
        date: 'June 23, 2026',
        speaker: 'Trump',
        text: 'Despite Iranian \'protestations and false statements,\' Iran has fully and completely agreed to highest level Nuclear inspections long into the future (Infinity!!!)',
        tag: 'US',
        escalation: 8
      },
      {
        date: 'June 20, 2026',
        speaker: 'Trump',
        text: 'I have called off new military strikes on Iran, suggesting progress had been made in talks to end the war just hours after I threatened to escalate the conflict by seizing control of Iran\'s oil industry.',
        tag: 'US',
        escalation: 8
      },
      {
        date: 'June 13, 2026',
        speaker: 'Trump',
        text: 'A deal with Iran is \'set to be signed\' on Sunday, which would allow for the reopening of the Strait of Hormuz.',
        tag: 'US',
        escalation: 5
      },
      {
        date: 'June 1, 2026',
        speaker: 'Trump',
        text: 'I have issued a chilling warning, putting Tehran \'on notice\' and asserting that military action remains actively on the table.',
        tag: 'US',
        escalation: 5
      },
      {
        date: 'June 11, 2026',
        speaker: 'Aziz Nasirzadeh',
        text: 'If negotiations with the US collapse and conflict erupts, Iran will target American bases in the region. All US bases in nearby countries are within reach.',
        tag: 'IR',
        escalation: 5
      },
      {
        date: '2026-06-23',
        speaker: 'Trump',
        text: 'We’ll see where they lead. We have major points of agreement. I would say almost all points of agreement. They want very much to make a deal. We’d like to make a deal, too. We’re doing a five-day period. We’ll see how that goes. And if it goes well, ',
        tag: 'US',
        escalation: 5
      },
      {
        date: '2026-06-24',
        speaker: 'Trump',
        text: 'Iran is making a lot of concessions and we are winning by a large margin. Any attempts by Iran to introduce fees or tolls for ships passing through the Strait of Hormuz would be unacceptable.',
        tag: 'US',
        escalation: 5
      },
      {
        date: 'June 15, 2026',
        speaker: 'Trump',
        text: 'The agreement will prevent Iran from seeking a nuclear weapon by preventing Iran from enriching or procuring nuclear material.',
        tag: 'US',
        escalation: 8
      },
      {
        date: 'June 18, 2026',
        speaker: 'Trump',
        text: 'They got no, and takes a while. I am not in a hurry to finalize a peace agreement, emphasizing that Iran has limited alternatives.',
        tag: 'US',
        escalation: 5
      },
      {
        date: 'June 25, 2026',
        speaker: 'Iranian Foreign Ministry',
        text: 'The US-GCC statement is provocative and irresponsible; US military presence in the region contributes to insecurity.',
        tag: 'IR',
        escalation: 5
      },
      {
        date: 'June 26, 2026',
        speaker: 'Hezbollah Chief Naim Qassem',
        text: 'Israel is in Lebanon not because of missiles, but because it wants to swallow it up and occupy it.',
        tag: 'IL',
        escalation: 5
      },
      {
        date: '2026-06-26',
        speaker: 'Trump',
        text: 'We knocked down three other Drones. Iran fired at least four drones at ships transiting the Strait of Hormuz, calling it a \'foolish violation\' of the cease-fire agreement between Washington and Tehran.',
        tag: 'US',
        escalation: 5
      },
      {
        date: '2026-06-28',
        speaker: 'Trump',
        text: 'President Donald Trump announced that the United States has commenced \'major combat operations in Iran\' to neutralize imminent threats posed by the Iranian regime, which he described as a \'ruthless group of individuals.\' He asserted that Iran intends',
        tag: 'US',
        escalation: 8
      },
      {
        date: 'June 29, 2026',
        speaker: 'Trump',
        text: 'Iran has \'requested a meeting\' and talks will take place the following day in Doha, Qatar.',
        tag: 'US',
        escalation: 5
      },
      {
        date: 'June 28, 2026',
        speaker: 'Trump',
        text: 'The United States has \'ended the war\' with Iran, reaching a \'very strong memorandum of understanding\' to halt hostilities.',
        tag: 'US',
        escalation: 5
      },
      {
        date: 'June 27, 2026',
        speaker: 'Trump',
        text: 'Iran was becoming \'much more aggressive\' in the negotiations, but a \'great settlement\' could bring an end to the conflict.',
        tag: 'US',
        escalation: 5
      },
      {
        date: '2026-06-29',
        speaker: 'Trump',
        text: 'Iran has requested a meeting. Talks will take place the following day in Qatar\'s capital, Doha.',
        tag: 'US',
        escalation: 5
      },
      {
        date: '2026-06-30',
        speaker: 'Iranian Foreign Ministry',
        text: 'Tehran denies any planned meeting with the US but says it will send an expert delegation to Doha to follow up on the release of frozen Iranian funds.',
        tag: 'IR',
        escalation: 5
      },
      {
        date: '2026-05-30',
        speaker: 'Bagheri',
        text: 'IRGC General Rezaei stated that they are going to be willing to attack the blockade if Trump betrays negotiations now.',
        tag: 'IR',
        escalation: 8
      },
      {
        date: '2026-07-02',
        speaker: 'Trump',
        text: 'I called off new military strikes on Iran after a breakthrough in negotiations. Significant points under discussion have been brought to the highest level of Iranian leadership and approved.',
        tag: 'US',
        escalation: 5
      },
      {
        date: '2026-07-01',
        speaker: 'Trump',
        text: 'This is not a war per se. This is the de-nuking of Iran. I think they\'ve agreed to just about everything we need.',
        tag: 'US',
        escalation: 8
      },
      {
        date: '2026-06-27',
        speaker: 'Trump',
        text: 'President Donald Trump said Thursday he had called off new military strikes on Iran, suggesting progress had been made in talks to end the war just hours after the American leader threatened to escalate the conflict by seizing control of Iran\'s oil i',
        tag: 'US',
        escalation: 8
      },
      {
        date: '2026-07-06',
        speaker: 'Trump',
        text: 'President Trump made a major announcement from the White House regarding United States policy towards Iran, signing new executive orders aimed at increasing pressure on Tehran, including new sanctions and strategic directives for the Pentagon and Sta',
        tag: 'US',
        escalation: 5
      },
      {
        date: '2026-07-08',
        speaker: 'Trump',
        text: 'MoU to end Iran war is \'over\'',
        tag: 'US',
        escalation: 8
      },
      {
        date: 'July 7, 2026',
        speaker: 'Trump',
        text: 'At President Donald Trump\'s direction, US forces have started conducting additional strikes against Iran to further degrade their ability to threaten freedom of navigation in the Strait of Hormuz.',
        tag: 'US',
        escalation: 5
      },
      {
        date: 'July 8, 2026',
        speaker: 'Mohammad Ghalibaf',
        text: 'Iran\'s armed forces are ready to respond to President Trump\'s threats to take over Iran and control the Strait of Hormuz.',
        tag: 'IR',
        escalation: 5
      },
      {
        date: '2026-07-07',
        speaker: 'Thal-Anbi Central Headquarters',
        text: 'The Armed Forces of the Islamic Republic of Iran will respond forcefully to US aggression and terrorism... We do not yield.',
        tag: 'IR',
        escalation: 5
      },
      {
        date: '2026-07-11',
        speaker: 'Trump',
        text: 'US president says 1,000 missiles are \'locked and loaded and aimed at the Islamic Republic of Iran\' and threatens to \'decimate\' Iran if it tries to kill him.',
        tag: 'US',
        escalation: 5
      },
      {
        date: '2026-07-09',
        speaker: 'Khatam-Anbiya Central Headquarters',
        text: 'The Armed Forces of the Islamic Republic of Iran will respond forcefully to US aggression and terrorism, emphasizing that they would not tolerate any interference in the management of the Strait of Hormuz.',
        tag: 'IR',
        escalation: 5
      },
      {
        date: '2026-03-23',
        speaker: 'Israeli ministers and security officials',
        text: 'Reportedly stated that Iranian regime collapse could take a year, amid \'fog\' over the conflict\'s trajectory.',
        tag: 'IL',
        escalation: 5
      },
      {
        date: '2026-07-10',
        speaker: 'Trump',
        text: 'The 60-day ceasefire reached with Iran in mid-June is \'over,\' though peace talks will continue. I don\'t know if Iran is worthy of making a deal or will honor it. Iran called wanting to make a deal so badly. The war is a \'tremendous success.\' The Iran',
        tag: 'US',
        escalation: 8
      },
      {
        date: 'N/A',
        speaker: 'Not explicitly named in search results for July 11-12, 2026',
        text: 'No direct statement from Israeli leadership found in search results for the specific dates of July 11-12, 2026.',
        tag: 'IL',
        escalation: 5
      },
      {
        date: 'July 11, 2026',
        speaker: 'Trump',
        text: 'Orders have already been given, and the U.S. Military is ready, willing, and able, for a one year period of time, subject to extension, to completely decimate and destroy all areas of Iran.',
        tag: 'US',
        escalation: 8
      },
      {
        date: 'July 12, 2026',
        speaker: 'Trump',
        text: 'The Iran Soccer Team welcome to Cup, I really\'t believe appropriate that be there for their and safety Thank you your attention this matter!',
        tag: 'US',
        escalation: 5
      },
      {
        date: 'July 13, 2026',
        speaker: 'Sepah',
        text: 'Iran will respond severely and new enemy bases in the region will be targeted.',
        tag: 'IR',
        escalation: 5
      },
      {
        date: '2026-07-14',
        speaker: 'Trump',
        text: 'Trump vowed to keep hitting Iran \'very hard tonight\' and again tomorrow, stating \'there was not a damn thing they can do about it,\' and threatened to strike Iran\'s deeply buried Pickaxe Mountain nuclear site near Natanz.',
        tag: 'US',
        escalation: 8
      },
      {
        date: '2026-07-13',
        speaker: 'Trump',
        text: 'Trump stated the United States told Iran \'in no uncertain terms, that the Cease Fire is OVER!\'',
        tag: 'US',
        escalation: 5
      },
      {
        date: '2026-07-12',
        speaker: 'Trump',
        text: 'Trump stated the US will end its operation in Iran \'pretty quickly\' but may return for \'spot hits\' if needed, while noting Iran wants a ceasefire.',
        tag: 'US',
        escalation: 5
      },
      {
        date: '2026-07-15',
        speaker: 'Trump',
        text: 'The denuclearization of Iran is moving along well. They\'ve had very good meetings, and we\'ll see. We hit them very hard ... but we\'re getting along very well.',
        tag: 'US',
        escalation: 8
      },
      {
        date: '2026-07-18',
        speaker: 'Trump',
        text: 'The Islamic Republic of Iran has asked us to continue \'talks.\' We have agreed to do so, but the United States has stated to them, in no uncertain terms, that the Cease Fire is OVER!',
        tag: 'US',
        escalation: 5
      },
      {
        date: '2026-07-21',
        speaker: 'Trump',
        text: 'Every time Iran kills an American Soldier they will pay for that killing many times over!',
        tag: 'US',
        escalation: 5
      },
      {
        date: '2026-07-20',
        speaker: 'Trump',
        text: 'Trump said he did not know whether the U.S. and Iran were returning to a full war, but added that if war resumed, the U.S. would \'win it very quickly\' and said Iran badly wanted a deal.',
        tag: 'US',
        escalation: 8
      },
      {
        date: '2026-07-22',
        speaker: 'Iran\'s top joint military command',
        text: 'It said it would target the interests of the U.S. and its allies if the U.S. targeted Iranian nuclear sites.',
        tag: 'IR',
        escalation: 8
      },
      {
        date: '2026-07-16',
        speaker: 'Trump',
        text: 'Trump said that, \'as far as I\'m concerned, it\'s over,\' referring to the ceasefire, while also saying peace negotiations would continue and claiming Iran \'wants to make a deal so badly.\'',
        tag: 'US',
        escalation: 5
      },
      {
        date: '2026-07-28',
        speaker: 'Trump',
        text: 'Trump said there is a "good chance" progress could be made in Iran talks, adding, "I possess a great deal of patience... We\'ll observe how things unfold," and "I believe there is a significant possibility that progress could be made."',
        tag: 'US',
        escalation: 5
      },
      {
        date: '2026-07-29',
        speaker: 'Not directly covered in the supplied results',
        text: 'The provided search results do not contain a clear, attributable latest statement from Israeli leadership on the Iran conflict.',
        tag: 'IL',
        escalation: 5
      },
      {
        date: '2026-07-30',
        speaker: 'Trump',
        text: 'Trump reiterated that Washington would strike Iran "very hard," said "it\'s our turn to hit" them, and warned Iran, "They know it\'s coming," while also saying he would see whether diplomacy could still produce an agreement.',
        tag: 'US',
        escalation: 5
      },
      {
        date: '2026-07-26',
        speaker: 'Trump',
        text: 'Trump said the U.S. would win the war "one way or the other," adding: "We\'re either going to make a deal, or we\'re going to finish the job."',
        tag: 'US',
        escalation: 8
      },
      {
        date: '2026-07-25',
        speaker: 'Trump',
        text: 'Trump said dialogue with Tehran was continuing, that a \'massive\' attack might be unnecessary, but also said the United States remained \'locked and loaded.\'',
        tag: 'US',
        escalation: 5
      },
      {
        date: '2026-07-31',
        speaker: 'Trump',
        text: 'Trump said the U.S. had agreed to Iran\'s request to continue talks, but he also said the ceasefire is \'OVER,\' signaling that diplomacy is still possible while deterrence remains coercive.',
        tag: 'US',
        escalation: 5
      },
      {
        date: '2026-07-24',
        speaker: 'Trump',
        text: 'Trump said he was considering a \'massive attack\' on Iran, that Iran had not \'received enough pain yet,\' and that Israel would join the operation quickly if asked.',
        tag: 'US',
        escalation: 5
      },
      {
        date: '2026-07-23',
        speaker: 'Trump',
        text: 'Trump warned that if the Houthis struck again, the U.S. would hold Iran responsible and inflict \'major military punishment\' on Iran and the Houthis.',
        tag: 'US',
        escalation: 5
      },
      {
        date: '2026-08-01',
        speaker: 'Trump',
        text: 'According to live reporting, Trump was seeking a resolution to the conflict while the U.S. was preparing for possible new military actions against Iran as early as the weekend.',
        tag: 'US',
        escalation: 5
      },
      {
        date: '2026-08-02',
        speaker: 'Abbas Araghchi, Foreign Minister',
        text: 'Araghchi warned that any "aggression" by the U.S. and Israel would be met with a "decisive and proportionate response."',
        tag: 'IR',
        escalation: 5
      },
      {
        date: '2026-08-03',
        speaker: 'No direct Israeli leadership statement identified in the provided results',
        text: 'The supplied search results do not contain a clear, attributable latest statement from Israeli political or military leadership for this date window.',
        tag: 'IL',
        escalation: 5
      },
      {
        date: '2026-08-04',
        speaker: 'Trump',
        text: 'Trump said the U.S., not Iran, would control transit in the Strait of Hormuz and that Iran would not be allowed to impose charges on shipping through the waterway.',
        tag: 'US',
        escalation: 5
      },
      {
        date: '2026-08-06',
        speaker: 'Israeli leadership / reported stance',
        text: 'In the available reporting, Israel is described as aligned with the pause in attacks while diplomacy continues, but no separate direct statement from Netanyahu or another Israeli leader is included in the provided results.',
        tag: 'IL',
        escalation: 5
      },
      {
        date: '2026-08-05',
        speaker: 'Trump',
        text: 'Trump said U.S. officials were having \'very good discussions\' with Iranian counterparts, but warned the U.S. would \'hit\' Iran \'really hard\' if officials \'back out again\' of a deal; he also suggested an agreement on the Strait of Hormuz could come soo',
        tag: 'US',
        escalation: 5
      },
      {
        date: '2026-08-08',
        speaker: 'Not clearly identified in the provided search results',
        text: 'The search results provided do not include a directly attributable, recent statement from Israeli leadership on the Iran conflict as of this date.',
        tag: 'IL',
        escalation: 5
      },
      {
        date: '2026-08-09',
        speaker: 'Not enough directly relevant statements found in the provided results',
        text: 'The search results provided do not contain a current, attributable statement from Israeli leadership on the Iran conflict for this date window.',
        tag: 'IL',
        escalation: 5
      },
      {
        date: '2026-07-27',
        speaker: 'Esmaeil Baghaei, Foreign Ministry spokesperson',
        text: 'Iran said it was not currently engaging in peace talks with the United States and would defend itself as long as its interests required.',
        tag: 'IR',
        escalation: 5
      },
      {
        date: '2026-08-??',
        speaker: 'Benjamin Netanyahu',
        text: 'No directly sourced Israeli leadership statement on the Iran conflict was included in the provided search results for this date window.',
        tag: 'IL',
        escalation: 5
      },
      {
        date: '2026-08-11',
        speaker: 'Trump',
        text: 'Trump said the US will demand compensation from Iran for Americans killed or wounded in the conflict and reiterated that the Strait of Hormuz is open after US action to clear mines.',
        tag: 'US',
        escalation: 5
      },
      {
        date: '2026-08-10',
        speaker: 'Trump',
        text: 'Trump said the current talks are the \'last chance\' for Iran to make a deal and avoid an escalation of US strikes, while also adding a new reparations demand.',
        tag: 'US',
        escalation: 5
      },
      {
        date: '2026-08-12',
        speaker: 'Trump',
        text: 'Trump said the U.S. has "full control" of the Strait of Hormuz, said the situation with Iran is "going fine," and added that Iran does not control the waterway.',
        tag: 'US',
        escalation: 5
      },
      {
        date: '2026-08-07',
        speaker: 'Trump',
        text: 'Trump said he thinks the war \'is going to end pretty soon\' and that Iran \'can’t go much longer,\' while saying he is involved in negotiations with Tehran.',
        tag: 'US',
        escalation: 8
      },
      {
        date: '2026-08-14',
        speaker: 'Trump',
        text: 'Trump said he would declare the Strait of Hormuz a U.S. “territory” after defeating Iran, framing the conflict in triumphalist terms.',
        tag: 'US',
        escalation: 5
      },
      {
        date: '2026-08-17',
        speaker: 'Trump',
        text: 'Trump said Iran would not make the deal he believes is necessary, repeated that Iran “cannot have a nuclear weapon,” and argued rebuilding its nuclear capability would take a long time after prior U.S. strikes.',
        tag: 'US',
        escalation: 8
      },
      {
        date: '2026-08-20',
        speaker: 'Trump',
        text: 'Trump threatened “economic warfare” and “economic D-Day” on countries that help or do business with Iran.',
        tag: 'US',
        escalation: 5
      },
      {
        date: '2026-08-18',
        speaker: 'Trump',
        text: 'Trump said there are “no talks or conversations going on, or scheduled, with the Islamic Republic of Iran.”',
        tag: 'US',
        escalation: 5
      },
      {
        date: '2026-08-19',
        speaker: 'Trump',
        text: 'Trump announced a “most crushing economic operation” against Iran, warning any country giving Iran a lifeline would face tremendous economic consequences.',
        tag: 'US',
        escalation: 5
      },
      {
        date: '2026-08-22',
        speaker: 'Not enough verified leadership statements in the gathered results',
        text: 'No directly quotable current statement from Israeli leadership on Iran was surfaced in the collected results.',
        tag: 'IL',
        escalation: 5
      },
      {
        date: '2026-08-21',
        speaker: 'Trump',
        text: 'Trump announced a new campaign to isolate Iran economically and punish its trading partners, calling it the “most crushing economic operation ever taken against any country.”',
        tag: 'US',
        escalation: 5
      },
      {
        date: '2026-08-23',
        speaker: 'Israeli leadership',
        text: 'No specific latest Israeli leadership statement was present in the gathered results for this date.',
        tag: 'IL',
        escalation: 5
      },
      {
        date: '2026-08-15',
        speaker: 'Trump',
        text: 'Trump described Iran as \'very evil\' and urged Americans to prepare for continued high fuel prices because of the war.',
        tag: 'US',
        escalation: 5
      },
      {
        date: '2026-08-26',
        speaker: 'Israeli leadership',
        text: 'No specific Israeli leadership statement was identified in the available results for this date; coverage centered on U.S.-Iran rhetoric and regional fallout.',
        tag: 'IL',
        escalation: 5
      },
      {
        date: '2026-08-29',
        speaker: 'Trump',
        text: 'Trump said Iran is “begging to make a deal,” as talks remain stalled and U.S. pressure continues.',
        tag: 'US',
        escalation: 5
      },
      {
        date: '2026-08-28',
        speaker: 'Supreme Leader Ayatollah Mojtaba Khamenei',
        text: 'He urged officials to safeguard national unity and avoid any action or language that harms social cohesion.',
        tag: 'IR',
        escalation: 5
      },
      {
        date: '2026-09-01',
        speaker: 'Ayatollah Mojtaba Khamenei',
        text: 'He said regional countries would no longer serve as shields for American bases and that the United States was losing its safe haven for aggression in the region.',
        tag: 'IR',
        escalation: 5
      },
      {
        date: '2026-03-13',
        speaker: 'Supreme Leader Ayatollah Ali Khamenei',
        text: 'He praised Iran’s armed forces and called for continued military resistance against U.S. and Israeli aggression.',
        tag: 'IR',
        escalation: 5
      },
      {
        date: '2025-12-25',
        speaker: 'Benjamin Netanyahu',
        text: 'Netanyahu said Israel was closely monitoring the rearmament of Hamas, Hezbollah, and Iran, signaling Israel could take action if required.',
        tag: 'IL',
        escalation: 5
      },
      {
        date: '2026-09-02',
        speaker: 'Trump',
        text: 'Trump said the renewed U.S. campaign against Iran would not last “too long,” and added that the U.S. had destroyed Iranian equipment near the Strait of Hormuz; he also said the U.S. was prepared to strike again anytime it wanted.',
        tag: 'US',
        escalation: 8
      },
      {
        date: '2026-08-24',
        speaker: 'Iranian leadership / state media line',
        text: 'Iran warned that support for new U.S. sanctions would be treated as an “act of war,” while also saying the June memorandum was the best way out of the “neither war nor peace” standoff.',
        tag: 'IR',
        escalation: 8
      },
      {
        date: '2026-09-05',
        speaker: 'Israeli leadership',
        text: 'No directly sourced latest Israeli leadership statement on the Iran conflict was present in the gathered results.',
        tag: 'IL',
        escalation: 5
      },
      {
        date: '2026-09-03',
        speaker: 'Iranian leadership / state media line',
        text: 'Tehran accused Washington of targeting civilian infrastructure and vowed retaliation after the latest U.S. strikes.',
        tag: 'IR',
        escalation: 5
      },
      {
        date: '2026-09-04',
        speaker: 'Trump',
        text: 'Trump described the conflict with Iran as \'small potatoes\' for the United States, while saying the U.S. was protecting oil tankers from Iranian attacks in the Strait of Hormuz.',
        tag: 'US',
        escalation: 5
      },
      {
        date: '2026-09-06',
        speaker: 'Benjamin Netanyahu',
        text: 'Netanyahu said the end of Iran’s regime is near during a government toast ahead of Rosh Hashanah.',
        tag: 'IL',
        escalation: 5
      },
      {
        date: '2026-09-09',
        speaker: 'Trump',
        text: 'Trump said the Iran war would end immediately after the U.S. election, claimed Iran was trying to influence the vote, warned that "you’re going to see a lot more," and said Iran only wants a nuclear weapon.',
        tag: 'US',
        escalation: 8
      },
      {
        date: '2026-09-11',
        speaker: 'No recent direct Israeli leadership statement found in the gathered results',
        text: 'The available results did not surface a current statement from Israel\'s leadership specifically on the Iran conflict for this date range.',
        tag: 'IL',
        escalation: 5
      },
      {
        date: '2026-09-07',
        speaker: 'Benjamin Netanyahu',
        text: 'Warned of a devastating response to any Iranian strike, aligning Israel with a hardline deterrent posture.',
        tag: 'IL',
        escalation: 5
      },
      {
        date: '2026-09-10',
        speaker: 'Trump',
        text: 'Trump said he does not regret the Iran war decision and would do exactly the same again; he also repeated that the war would end immediately after the midterm election.',
        tag: 'US',
        escalation: 8
      },
      {
        date: '2026-09-14',
        speaker: 'Trump',
        text: 'Trump said Washington is open to making a deal with Iran, adding that Tehran \'wants to make a deal, quickly and badly\' and that he would determine whether the U.S. chooses to engage.',
        tag: 'US',
        escalation: 5
      },
      {
        date: '2026-09-08',
        speaker: 'President Masoud Pezeshkian',
        text: 'Pezeshkian said Iran has always opposed war, but would continue its resistance with strength until the aggressors regret their actions and will safeguard the rights of the Iranian nation.',
        tag: 'IR',
        escalation: 5
      },
      {
        date: '2026-09-15',
        speaker: 'Not enough verified Israel leadership statements found in the available results',
        text: 'No specific, latest Israeli leadership quote was surfaced in the gathered material.',
        tag: 'IL',
        escalation: 5
      },
      {
        date: '2026-09-12',
        speaker: 'Trump',
        text: 'He said the Islamic Republic of Iran will never, ever have a nuclear weapon.',
        tag: 'US',
        escalation: 8
      },
      {
        date: '2026-09-17',
        speaker: 'Trump',
        text: 'Trump said the U.S. is “hopefully toward the end” of the war with Iran, said he had spoken with Iranian officials “directly,” and added, “They want to make a deal. We’ll see how that works out.”',
        tag: 'US',
        escalation: 8
      },
      {
        date: '2026-09-19',
        speaker: 'Mohsen Rezaei, Secretary of Iran’s Supreme National Security Council',
        text: 'Rezaei rejected talks with the United States after Trump’s remarks, warning against U.S. “mixed signals” and saying, “No talks until Iran’s conditions are met.”',
        tag: 'IR',
        escalation: 5
      },
      {
        date: '2026-09-16',
        speaker: 'Trump',
        text: 'Trump said he was “hopefully toward the end” of the war with Iran, said Iran “wants to make a deal,” and said he had spoken with Iranian officials “directly.”',
        tag: 'US',
        escalation: 8
      },
      {
        date: '2026-09-20',
        speaker: 'Mohsen Rezaei, Secretary of Iran’s Supreme National Security Council',
        text: 'Rezaei said Iran would not resume talks with the U.S. until its conditions were met, warning that there would be no talks until then.',
        tag: 'IR',
        escalation: 5
      },
      {
        date: '2026-09-21',
        speaker: 'No clearly sourced latest leadership statement found in the retrieved results',
        text: 'The available results did not surface a recent direct statement from Israel’s top political or military leadership on the Iran conflict for this date range.',
        tag: 'IL',
        escalation: 5
      },
      {
        date: '2026-09-13',
        speaker: 'Trump',
        text: 'Trump suggested the United States could stay in Iran and “keep the oil,” comparing the situation to a Venezuela-style resource control model.',
        tag: 'US',
        escalation: 5
      },
      {
        date: '2026-09-22',
        speaker: 'Unavailable in gathered results',
        text: 'No specific latest Israeli leadership statement was surfaced in the retrieved results for this date range.',
        tag: 'IL',
        escalation: 5
      },
      {
        date: '2026-09-23',
        speaker: 'Trump',
        text: 'Trump said U.S. and Iranian officials met on Tuesday at the UN and described the talks as having “momentum,” while still repeating that Iran faced “potential greatness or obliteration.”',
        tag: 'US',
        escalation: 5
      },
      {
        date: '2026-09-18',
        speaker: 'Trump',
        text: 'Trump said the war would likely end soon but warned he had a “big decision” on whether to “annihilate” the Iranian regime, adding that anything could happen.',
        tag: 'US',
        escalation: 8
      },
      {
        date: '2026-09-22 to 2026-09-25',
        speaker: 'Israel leadership',
        text: 'No distinct latest quote from Israel’s top leadership was clearly surfaced in the available results, but the reporting places Israel alongside the US in the ongoing Iran war and frames Tehran’s warnings as directed at both Washington and Jerusalem.',
        tag: 'IL',
        escalation: 8
      },
      {
        date: '2026-09-27',
        speaker: 'No recent direct Israeli leadership statement found in the gathered results',
        text: 'The available material focused on U.S.-Iran exchanges and Iranian responses; no comparable latest Israeli leadership quote was captured in the retrieved results.',
        tag: 'IL',
        escalation: 5
      },
      {
        date: '2026-09-26',
        speaker: 'Trump',
        text: 'Trump said he rejected Iran’s deal on the Strait of Hormuz and posted: IRAN CAN NOT HAVE A NUCLEAR WEAPON!!!',
        tag: 'US',
        escalation: 8
      },
      {
        date: '2026-09-28',
        speaker: 'Iranian officials',
        text: 'Tehran said no talks were planned.',
        tag: 'IR',
        escalation: 5
      },
      {
        date: '2026-09-24',
        speaker: 'President Masoud Pezeshkian',
        text: 'Pezeshkian said it was up to the United States to choose whether the war ends, stressing that Iran does not want to continue the conflict.',
        tag: 'IR',
        escalation: 8
      },
      {
        date: '2026-09-29',
        speaker: 'Benjamin Netanyahu',
        text: 'No clearly verified new statement from Israeli leadership was found in the retrieved coverage for this date.',
        tag: 'IL',
        escalation: 5
      },
      {
        date: '2026-10-01',
        speaker: 'Trump',
        text: 'Trump said the U.S. faces a choice to “blow them up or make a deal,” adding that “the time is coming” and the conflict will end “very soon, one way or another.”',
        tag: 'US',
        escalation: 5
      },
      {
        date: '2026-09-30',
        speaker: 'Trump',
        text: 'Trump said the war with Iran could end “very soon” while discussions continued through mediators, but framed the outcome as an American win and said the U.S. would prevail quickly.',
        tag: 'US',
        escalation: 8
      },
      {
        date: '2026-10-03',
        speaker: 'Trump',
        text: 'Trump said the Iran war would end “very soon,” probably “right after the midterms,” and added that oil prices would fall when it does; he also said the U.S. could leave tomorrow but had damaged Iran enough that it would take years to rebuild if Tehra',
        tag: 'US',
        escalation: 8
      },
      {
        date: '2026-10-02',
        speaker: 'Trump',
        text: 'Trump said he had repeatedly stated it would take “4-6 weeks” to remove the Iranian nuclear threat and claimed he did it “in one night.”',
        tag: 'US',
        escalation: 8
      },
      {
        date: '2026-10-04',
        speaker: 'Trump',
        text: 'Trump said he is approaching a decision on Iran, warning Tehran it faced the “easy way or the hard way,” said Iran had been “decimated,” and reiterated that Iran would never be allowed to obtain a nuclear weapon.',
        tag: 'US',
        escalation: 8
      },
      {
        date: '2026-10-06',
        speaker: 'Trump',
        text: 'Trump suggested Iran could \'take out\' Los Angeles and San Diego, framing the risk as a small price to pay for keeping the world and the U.S. safe.',
        tag: 'US',
        escalation: 5
      },
      {
        date: '2026-10-05',
        speaker: 'Ali Abdollahi, Armed Forces General Staff chief',
        text: 'Abdollahi warned that if a new war began, its fire would engulf everyone, and said Iran would respond immediately, with force and without limits.',
        tag: 'IR',
        escalation: 8
      },
      {
        date: '2026-10-07',
        speaker: 'Trump',
        text: 'Trump said the United States must \'finish up\' the war with Iran and would soon decide whether to end it \'the nice way or the not-so-nice way.\'',
        tag: 'US',
        escalation: 8
      },
      {
        date: '2026-10-08',
        speaker: 'Mohammad Eslami, head of the Atomic Energy Organization of Iran',
        text: 'Said Iran had continued advancing despite pressure, sanctions, threats, and attacks against its nuclear industry.',
        tag: 'IR',
        escalation: 8
      },
      {
        date: '2026-08-30',
        speaker: 'Mojtaba Khamenei, supreme leader',
        text: 'Called for Muslim unity, cooperation, and solidarity against the United States and Israel, while urging Iranians to avoid internal division.',
        tag: 'IR',
        escalation: 5
      },
      {
        date: '2026-10-09',
        speaker: 'Trump',
        text: 'Said the United States was having “productive discussions” with Iran, described Tehran as economically and militarily weakened, said the blockade would remain in force, and ruled out attacking Iran before the November 3 midterm elections.',
        tag: 'US',
        escalation: 8
      },
      {
        date: '2026-10-10',
        speaker: 'Trump',
        text: 'Said the Iran war would end quickly “one way or the other,” demanding that Iran “give us everything” or “not exist any longer.”',
        tag: 'US',
        escalation: 8
      },
      {
        date: '2026-10-11',
        speaker: 'Ali Larijani, Secretary of Iran’s Supreme National Security Council',
        text: 'Said Iran considered the latest US response insufficient and that Washington needed to clarify unresolved issues; Tehran was reportedly no longer responding to the United States directly.',
        tag: 'IR',
        escalation: 5
      },
      {
        date: '2026-10-12',
        speaker: 'Benjamin Netanyahu, Prime Minister of Israel',
        text: 'Vowed that Israel would strike every target of the ayatollah regime.',
        tag: 'IL',
        escalation: 5
      },
      {
        date: '2026-10-13',
        speaker: 'Mohsen Rezaei, Supreme National Security Council secretary',
        text: 'Warned that regional data cables, data centers, and artificial-intelligence facilities could be in the line of fire if the war resumes.',
        tag: 'IR',
        escalation: 8
      },
      {
        date: '2026-10-14',
        speaker: 'Trump',
        text: 'Said Iran was a “failed country” with roughly 300% inflation and no money, and that Washington would decide its next move “very soon.”',
        tag: 'US',
        escalation: 5
      },
      {
        date: '2026-10-15',
        speaker: 'Trump',
        text: 'Said the Iran war would end “very soon” and that oil prices would fall sharply afterward; reiterated that Iran would not obtain a nuclear weapon.',
        tag: 'US',
        escalation: 8
      },
      {
        date: '2026-10-16',
        speaker: 'Trump',
        text: 'Said he would not use nuclear weapons against Iran and had no plans to deploy U.S. ground troops, while saying Washington was discussing denuclearization with Russia and China.',
        tag: 'US',
        escalation: 8
      },
      {
        date: '2026-10-17',
        speaker: 'Masoud Pezeshkian, President of Iran',
        text: 'Said Iran would never surrender to Israel or the United States and that adversaries should abandon demands for unconditional surrender. He also said Iran was not seeking nuclear weapons, remained ready for dialogue, but would not submit to coercion.',
        tag: 'IR',
        escalation: 8
      },
      {
        date: '2026-10-18',
        speaker: 'Abbas Araghchi, foreign minister',
        text: 'Called on Trump to force Israel to halt its aggression, saying Iranian responses would continue absent a total cessation of military action and that a US intervention could enable a return to diplomacy.',
        tag: 'IR',
        escalation: 5
      },
      {
        date: '2026-10-19',
        speaker: 'Trump',
        text: 'Warned that the United States could \'soon finish the job\' against Iran unless Tehran rapidly changed course, and gave Benjamin Netanyahu his \'complete and total endorsement\' ahead of Israel\'s election.',
        tag: 'US',
        escalation: 5
      },
      {
        date: '2026-10-20',
        speaker: 'Trump',
        text: 'Said the United States could leave the conflict immediately because Iran would not obtain a nuclear weapon; claimed Iran\'s navy, air force, radar, and air defenses had been destroyed and that senior leadership had been eliminated or severely weakened',
        tag: 'US',
        escalation: 8
      },
      {
        date: '2026-10-21',
        speaker: 'Abbas Araghchi, Foreign Minister',
        text: 'Araghchi said indirect US-Iran talks were continuing through Pakistan and Qatar, but the Strait of Hormuz would remain closed unless Washington accepted Iran\'s conditions. He said diplomacy was the only viable path and Iran would not surrender to san',
        tag: 'IR',
        escalation: 5
      },
      {
        date: '2026-10-22',
        speaker: 'Trump',
        text: 'Denied that Washington is negotiating with Tehran, saying, “We are going to have something one way or the other. It’ll happen fairly soon.” He also described the conflict as “a little conflict against Iran” and said the US was doing well militarily a',
        tag: 'US',
        escalation: 5
      },
      {
        date: '2026-10-23',
        speaker: 'Trump',
        text: 'Said the United States had knocked the “hell out of” Iran and might conduct additional military action: “may do it a little bit further.”',
        tag: 'US',
        escalation: 5
      },
      {
        date: '2026-10-24',
        speaker: 'Major General Ali Abdollahi, Armed Forces Chief of Staff',
        text: 'Said Iran would not allow US military vessels to enter the Persian Gulf “under any circumstances,” claiming Iranian forces had made the US Navy ineffective in the region.',
        tag: 'IR',
        escalation: 5
      },
      {
        date: '2026-10-25',
        speaker: 'Trump',
        text: 'Trump said the United States could launch another attack on Iran as soon as Sunday, saying Washington might have to “finish the job,” while leaving open the possibility of a major agreement with Tehran to prevent Iran from developing a nuclear weapon',
        tag: 'US',
        escalation: 8
      },
      {
        date: '2026-10-26',
        speaker: 'Israel Defense Ministry',
        text: 'Denied reports of a rift between Netanyahu and the military over Iran, amid political attacks ahead of elections.',
        tag: 'IL',
        escalation: 5
      },
      {
        date: '2026-10-27',
        speaker: 'Trump',
        text: 'Said the United States did not start the war and that Iran started it; defended continued military operations and said he had no other choice. Called the earlier truce a waste of time.',
        tag: 'US',
        escalation: 8
      },
      {
        date: '2026-10-28',
        speaker: 'Trump',
        text: 'Said the Iran war would end “whenever I want it to end,” while asserting it could end quickly if Iran issued a clear commitment never to possess a nuclear weapon.',
        tag: 'US',
        escalation: 8
      },
      {
        date: '2026-10-29',
        speaker: 'Masoud Pezeshkian, President',
        text: 'Pezeshkian said the government would earnestly pursue implementation of the Supreme Leader\'s directive to end the current state of neither war nor peace.',
        tag: 'IR',
        escalation: 8
      },
      {
        date: '2026-10-31',
        speaker: 'Trump',
        text: 'Trump said the conflict would \'get wrapped up soon,\' signaling confidence in a near-term resolution while maintaining pressure on Iran.',
        tag: 'US',
        escalation: 5
      },
      {
        date: '2026-11-01',
        speaker: 'Trump',
        text: 'Trump said negotiations with Iran were going fine but that he was not in a hurry to reach a peace deal. He said the United States had destroyed Iran\'s nuclear and military capabilities but still needed to address one or two sites, including potential',
        tag: 'US',
        escalation: 8
      },
      {
        date: '2026-11-02',
        speaker: 'Trump',
        text: 'Said negotiations with Iran were going fine but that Tehran was not very reliable; said the US had destroyed Iran’s nuclear program and still had one or two sites to deal with, which could be done in 10 minutes. Also said he was not in a hurry to lau',
        tag: 'US',
        escalation: 8
      },
      {
        date: '2026-10-31 to 2026-11-01',
        speaker: 'Ayatollah Mojtaba Khamenei, Supreme Leader',
        text: 'Ordered Iran’s armed forces to prepare for any US or Israeli attack, warning that any threat would receive an immediate, forceful, geographically unrestricted response. He ordered an expanded list of US and Israeli targets, while saying Iran would de',
        tag: 'IR',
        escalation: 8
      },
      {
        date: '2026-11-04',
        speaker: 'Trump',
        text: 'Said the US had no immediate plans to strike Iran but was “locked and loaded” if necessary; said indirect negotiations over Iran’s enriched uranium stockpile were continuing.',
        tag: 'US',
        escalation: 5
      },
      {
        date: '2026-11-03',
        speaker: 'Trump',
        text: 'Said he did not regret starting the war with Tehran and would make the same decision again.',
        tag: 'US',
        escalation: 8
      },
      {
        date: '2026-11-05',
        speaker: 'Brigadier General Mohammad Karami, IRGC commander',
        text: 'Karami warned that continued hostile action would bring further Iranian victories, greater national pride, the expulsion of foreign powers from the region, and Israel\'s collapse.',
        tag: 'IR',
        escalation: 5
      },
      {
        date: '2026-11-06',
        speaker: 'Trump',
        text: 'Trump said the US would decide whether to go further against Iran, adding that he would rather not destroy the rest of the country but might have to, and that the decision would become known soon.',
        tag: 'US',
        escalation: 8
      },
      {
        date: '2026-11-07',
        speaker: 'Trump',
        text: 'Said the United States was making “very good progress” with Iran, citing the open Strait of Hormuz and the absence of US troop deaths over seven months as signs of stabilization.',
        tag: 'US',
        escalation: 5
      },
      {
        date: '2026-11-08',
        speaker: 'Trump',
        text: 'Said the Iran war would be wrapped up soon while insisting any settlement must ensure Iran never obtains a nuclear weapon.',
        tag: 'US',
        escalation: 8
      },
      {
        date: '2026-11-09',
        speaker: 'Trump',
        text: 'Said he was not seeking to intensify the war and saw no reason to escalate, while defending the decision to begin the conflict and saying it would historically be viewed as a good decision.',
        tag: 'US',
        escalation: 8
      },
      {
        date: '2026-11-10',
        speaker: 'Trump',
        text: 'Trump said Iran was “militarily, effectively over,” that the US was maintaining the status quo, and that the conflict could end fairly soon. He said further strikes were highly unlikely but warned the US was “locked and loaded” if renewed action beca',
        tag: 'US',
        escalation: 5
      },
      {
        date: '2026-11-11',
        speaker: 'Ayatollah Mojtaba Khamenei, Supreme Leader',
        text: 'Ordered an immediate, forceful response without geographical limits to any further U.S. or Israeli military or terrorist attack, while saying Iran would determine when and under what conditions the conflict ends.',
        tag: 'IR',
        escalation: 5
      },
      {
        date: '2026-11-12',
        speaker: 'Mohsen Rezaei, secretary of Iran\'s Supreme National Security Council',
        text: 'Warned that if the United States attacked Pickaxe Mountain or launched another war, every US military base involved in the aggression, including bases in Europe, would be a legitimate target; he emphasized there would be no safe distance or safe have',
        tag: 'IR',
        escalation: 5
      },
      {
        date: '2026-11-13',
        speaker: 'Trump',
        text: 'Trump said the United States does not need a deal with Iran, asserting that Washington has Iran\'s money and control of the Strait of Hormuz.',
        tag: 'US',
        escalation: 5
      },
      {
        date: '2026-11-14',
        speaker: 'Islamic Revolutionary Guard Corps',
        text: 'Claimed that Iranian forces had targeted a US early-warning radar system in Bahrain.',
        tag: 'IR',
        escalation: 5
      },
      {
        date: '2026-11-15',
        speaker: 'Trump',
        text: 'Trump reportedly said he may hold off on attacking Iran if there are no new provocations from Tehran or the Houthis. He also said, "I could end it immediately, but at the request of the nations that I am looking to protect, we are doing it a little b',
        tag: 'US',
        escalation: 5
      },
      {
        date: '2026-11-17',
        speaker: 'Trump',
        text: 'Said the war was winding down and that it could end fairly soon, while describing the conflict as militarily effectively over.',
        tag: 'US',
        escalation: 8
      },
      {
        date: '2026-11-16',
        speaker: 'Kazem Gharibabadi, Deputy Foreign Minister',
        text: 'Said Iran would not permit IAEA access to damaged nuclear facilities until its conditions were met and the war had permanently ended.',
        tag: 'IR',
        escalation: 8
      },
      {
        date: '2026-11-18',
        speaker: 'Trump',
        text: 'Said the United States was “doing very well in Iran, to put it mildly,” amid the ongoing US-Israel conflict with Iran.',
        tag: 'US',
        escalation: 5
      },
      {
        date: '2026-11-19',
        speaker: 'Trump',
        text: 'Said there were indications Iran was pursuing chemical and biological weapons after its nuclear capabilities had been constrained; said that if such weapons were used, the US would \'wipe them out.\'',
        tag: 'US',
        escalation: 8
      },
      {
        date: '2026-11-20',
        speaker: 'Trump',
        text: 'Said he would discuss the possibility of renewed strikes on Iran after the beginning of 2027, adding that the United States had time.',
        tag: 'US',
        escalation: 5
      },
      {
        date: '2026-11-21',
        speaker: 'Mojtaba Khamenei, supreme leader',
        text: 'Ordered an immediate and effective response without geographical limits to any enemy threat, called for updating the target bank covering U.S. and Israeli assets, and said Iran would determine the timing and conditions for ending any renewed war.',
        tag: 'IR',
        escalation: 5
      },
      {
        date: '2026-11-22',
        speaker: 'Trump',
        text: 'Said the US is not seeking regime change in Iran and wants a permanent agreement to end the conflict and prevent Iran from acquiring nuclear weapons; described Iran\'s leadership as reasonable but difficult to deal with.',
        tag: 'US',
        escalation: 8
      },
      {
        date: '2026-11-23',
        speaker: 'Mohammad Bagher Ghalibaf, Parliament Speaker',
        text: 'Called for a clear and operational approach to end the “neither war nor peace” situation, emphasizing national unity and sustainable military deterrence rather than political accusations.',
        tag: 'IR',
        escalation: 8
      },
      {
        date: '2026-11-24',
        speaker: 'Trump',
        text: 'Trump said he would soon decide whether to resume strikes to ensure Iran\'s nuclear program is ended permanently, and asserted that Iran could not take nuclear-related action without U.S. approval.',
        tag: 'US',
        escalation: 8
      },
      {
        date: '2026-11-25',
        speaker: 'Trump',
        text: 'Said the Iran war is funded through roughly the end of January and warned that congressional Democrats could turn a claimed military victory into a loss. Said regime change was probably achievable but was not his objective; his focus is preventing Ir',
        tag: 'US',
        escalation: 8
      },
      {
        date: '2026-11-26',
        speaker: 'Trump',
        text: 'Trump said he would discuss the possibility of renewed major strikes against Iran after the beginning of the year and added, "We\'ve got time."',
        tag: 'US',
        escalation: 5
      },
      {
        date: '2026-11-27',
        speaker: 'Trump',
        text: 'Trump said the United States had “victory at hand” in the Iran war, that the timing of victory was effectively his decision, and that Washington was giving Tehran every chance to make a deal and save lives.',
        tag: 'US',
        escalation: 5
      },
      {
        date: '2026-11-28',
        speaker: 'Mojtaba Khamenei, Supreme Leader',
        text: 'Khamenei described the U.S.-Iran conflict as an inherent clash of interests and said cooperation with Iran was incompatible with U.S. support for Israel.',
        tag: 'IR',
        escalation: 5
      },
      {
        date: '2026-11-29',
        speaker: 'Trump',
        text: 'Trump said the United States has “victory at hand,” that the war would end whenever he wanted, and that Washington was giving Iran a chance to reach a deal. He warned that any renewed US strike would target the Pickaxe Mountain underground nuclear fa',
        tag: 'US',
        escalation: 8
      },
      {
        date: '2026-11-30',
        speaker: 'Trump',
        text: 'Said the United States would achieve victory and that the war would end whenever he wanted, while giving Iran a chance to be smart.',
        tag: 'US',
        escalation: 8
      },
      {
        date: '2026-12-01',
        speaker: 'Trump',
        text: 'Said he was giving Iran “a chance to be smart,” adding that China and Russia also wanted the conflict to end.',
        tag: 'US',
        escalation: 5
      },
      {
        date: '2026-12-03',
        speaker: 'Trump',
        text: 'Said the United States would achieve victory and the war would end whenever he wanted, while giving Iran “a chance to be smart.”',
        tag: 'US',
        escalation: 8
      },
      {
        date: '2026-12-02',
        speaker: 'Trump',
        text: 'Said Washington was no longer seeking an agreement with Iran, that it did not need one, and that the naval blockade would continue as long as necessary.',
        tag: 'US',
        escalation: 8
      },
      {
        date: '2026-12-04',
        speaker: 'Trump',
        text: 'Said renewed Israeli strikes against Iran after formation of a new Israeli government would “certainly make sense,” adding, “We’ll see what happens.”',
        tag: 'US',
        escalation: 5
      },
      {
        date: '2026-12-05',
        speaker: 'Trump',
        text: 'Trump said the United States had defeated Iran economically and militarily, could finish it off very quickly, and was waiting while attempting to be conciliatory.',
        tag: 'US',
        escalation: 5
      },
      {
        date: '2026-12-06',
        speaker: 'Trump',
        text: 'Trump said Iran had a choice between accepting negotiations with ten U.S. demands or simply giving up, adding that the United States could force compliance if Tehran refused.',
        tag: 'US',
        escalation: 5
      },
      {
        date: '2026-12-07',
        speaker: 'Trump',
        text: 'Trump said the conflict was militarily effectively over and that renewed US strikes were quite unlikely, while maintaining pressure against Iran\'s nuclear capabilities.',
        tag: 'US',
        escalation: 8
      },
      {
        date: '2026-12-08',
        speaker: 'Trump',
        text: 'Trump said Iran was "very much at the end of the road," claiming it had no money, no oil, and that its navy, army, and military were gone. He said the United States no longer needed to deal with Iran.',
        tag: 'US',
        escalation: 5
      },
      {
        date: '2026-12-10',
        speaker: 'Trump',
        text: 'Said the United States was winning its conflict with Iran, opposed calls to withdraw US forces, and reiterated that Iran must never acquire nuclear weapons.',
        tag: 'US',
        escalation: 8
      },
      {
        date: '2026-12-09',
        speaker: 'Ayatollah Mojtaba Khamenei, Supreme Leader',
        text: 'Accused the United States and Israel of using deception and ethnic and sectarian divisions to weaken Iran’s unity and resistance.',
        tag: 'IR',
        escalation: 5
      },
      {
        date: '2026-12-11',
        speaker: 'Brigadier General Mohammad Akraminia, Iranian army spokesman',
        text: 'Said the United States was reinforcing its regional military capabilities, that the possibility of a US attack was not zero, and that Iran was prepared for war and could inflict more extensive damage.',
        tag: 'IR',
        escalation: 8
      },
      {
        date: '2026-12-13',
        speaker: 'Trump',
        text: 'Trump said he was not seeking to kill large numbers of people but added that military action would be taken if necessary.',
        tag: 'US',
        escalation: 5
      },
      {
        date: '2026-12-12',
        speaker: 'Trump',
        text: 'Trump expressed uncertainty about resuming strikes against Iran while saying a deal with Tehran could still be reached.',
        tag: 'US',
        escalation: 5
      },
      {
        date: '2026-12-14',
        speaker: 'Trump',
        text: 'Said that whether Israel resumes strikes on Iran is up to Israel, declining to say whether it should do so or whether the United States would participate.',
        tag: 'US',
        escalation: 5
      },
      {
        date: '2026-12-15',
        speaker: 'Trump',
        text: 'Said that after conversations with Tehran about a full resolution of hostilities, US attacks on Iranian energy infrastructure would be postponed for five days; urged backing off and beginning serious dialogue.',
        tag: 'US',
        escalation: 5
      },
      {
        date: '2026-12-16',
        speaker: 'Trump',
        text: 'Said the United States had \'essentially won the war\' with Iran, claimed Iran\'s nuclear capabilities had been neutralized, and said the US would strike again if necessary. He also said Iran wanted a deal but would never be allowed to obtain a nuclear ',
        tag: 'US',
        escalation: 8
      },
      {
        date: '2026-12-17',
        speaker: 'Trump',
        text: 'Trump said Chinese President Xi Jinping wanted the Iran conflict to end and opposed Iran obtaining a nuclear weapon.',
        tag: 'US',
        escalation: 8
      },
      {
        date: '2026-12-18',
        speaker: 'Trump',
        text: 'Continued presenting the economic-pressure campaign as effective and the conflict as a US victory, despite allied skepticism.',
        tag: 'US',
        escalation: 5
      },
      {
        date: '2026-12-19',
        speaker: 'Trump',
        text: 'Trump said Iran is a failed nation, claimed it has no military, money, or oil, predicted it would have no oil within two weeks, praised the naval blockade as possibly the greatest in history, and said the United States could finish the operation with',
        tag: 'US',
        escalation: 8
      },
      {
        date: '2026-12-20',
        speaker: 'Trump',
        text: 'When asked whether a US attack on Iran was possible, Trump replied, “Possible.”',
        tag: 'US',
        escalation: 5
      },
      {
        date: '2026-12-21',
        speaker: 'Trump',
        text: 'Said Iran was losing badly and desperate to surrender or make a deal, while accusing Democrats of giving Tehran a "Hope Certificate" by blocking the annual defense authorization bill. Warned the obstruction would cost time and lives and said Iran wou',
        tag: 'US',
        escalation: 8
      },
      {
        date: '2026-12-22',
        speaker: 'Trump',
        text: 'Said Iran was losing badly and was desperate to surrender or make a deal, while vowing that Iran would never obtain a nuclear weapon and that the United States would win despite domestic obstruction.',
        tag: 'US',
        escalation: 8
      },
      {
        date: '2026-12-23',
        speaker: 'Abdollah Haji Sadeghi, Supreme Leader Ayatollah Mojtaba Khamenei’s representative to the IRGC',
        text: 'Warned that Iran would deliver a heavier response than the United States and Israel could imagine after recent killings of Iranian nationals in Iraq.',
        tag: 'IR',
        escalation: 5
      },
      {
        date: '2026-12-24',
        speaker: 'Trump',
        text: 'Trump warned that if Iran did not surrender or effectively surrender, the United States would make a decision on further action.',
        tag: 'US',
        escalation: 5
      },
      {
        date: '2026-12-25',
        speaker: 'Trump',
        text: 'Said Iran cannot have a nuclear weapon and called critics of the attack on Iran misguided or foolish.',
        tag: 'US',
        escalation: 8
      },
      {
        date: '2026-12-26',
        speaker: 'Abbas Araghchi, Foreign Minister',
        text: 'Said there were currently no serious US-Iran ceasefire negotiations and that Tehran had seen no serious moves from Washington after the US midterm elections.',
        tag: 'IR',
        escalation: 5
      },
      {
        date: '2026-12-27',
        speaker: 'Trump',
        text: 'Trump said he was considering resuming combat operations against Iran but described the possibility as not urgent or imminent, saying the US was “locked and loaded” but that there was “nothing urgent” and “nothing quick.”',
        tag: 'US',
        escalation: 5
      },
      {
        date: '2026-12-28',
        speaker: 'Trump',
        text: 'Said Iran was \'on its last legs,\' had no money or oil, and might not survive much longer unless developments changed quickly.',
        tag: 'US',
        escalation: 5
      },
      {
        date: '2026-12-29',
        speaker: 'Trump',
        text: 'Trump said Iran was desperate for a deal but was delaying it because Democrats were threatening Republicans. He described the United States as being on the \'one yard line\' and claimed Iran\'s military, economy, oil, money, and spirit had been devastat',
        tag: 'US',
        escalation: 5
      },
      {
        date: '2026-12-30',
        speaker: 'Trump',
        text: 'Suggested Iran may have supplied advanced weapons technology to Cuba and said Iran was no longer the Middle East’s dominant bully, describing it as being in bad shape.',
        tag: 'US',
        escalation: 5
      },
      {
        date: '2026-12-31',
        speaker: 'Trump',
        text: 'Trump was reportedly considering new strikes intended to pressure Iran back to negotiations; no final decision had been made.',
        tag: 'US',
        escalation: 5
      },
      {
        date: '2027-01-01',
        speaker: 'Trump',
        text: 'Said there was “nothing imminent” regarding renewed strikes on Iran, while repeatedly warning that Iran was “misbehaving” and declining to rule out future action.',
        tag: 'US',
        escalation: 5
      },
      {
        date: '2027-01-02',
        speaker: 'Trump',
        text: 'Said the United States had launched massive strikes jointly with Israel to dismantle Iran\'s threat, vowed to continue until all military objectives were completed, and defined victory as Iran never obtaining a nuclear weapon. Described Iran\'s leaders',
        tag: 'US',
        escalation: 8
      }
    ],
    patterns: [
      {
        title: 'Victory Narrative Hardening',
        detail: 'Both sides now fully committed to incompatible victory claims. Trump: \'We\'ve won.\' Mojtaba Khamenei: vows revenge. No diplomatic overlap remaining. This is worse than pre-ceasefire rhetoric because both sides believe the war validated their position.',
        freq: 'Intensifying D42-D45',
        icon: '⚠️'
      },
      {
        title: 'Diplomatic Collapse Spiral',
        detail: '21-hour marathon talks failure followed by naval blockade announcement within 24 hours. The speed of escalation post-talks suggests US had blockade planned as contingency. Diplomacy-to-confrontation pivot in <48 hours.',
        freq: 'New — D44-D45',
        icon: '⚠️'
      },
      {
        title: 'Lebanon as Deal-Killer',
        detail: 'Iran\'s demand for Lebanon inclusion vs Netanyahu\'s categorical refusal created an impossible triangle: US cannot deliver Lebanon ceasefire, Iran won\'t deal without it, Israel won\'t stop. This structural impasse killed the talks.',
        freq: 'Confirmed — killed Islamabad talks',
        icon: '⚠️'
      }
    ],
    scoreSummary: {
      current: 22,
      previous: 48,
      delta: -26,
      trend: '↓↓ Crashing — talks collapse + naval blockade + victory rhetoric = worst rhetoric environment since war began',
      cumulative: '128 statements analyzed through D45',
      score: '22/100 — hostile. Both sides claiming victory, naval blockade announced, no diplomatic space remaining.',
      statementsAnalyzed: 128,
      deescSignals: 12,
      platformBreakdown: {
        truthSocial: 32,
        pentagon: 22,
        iranFM: 18,
        whiteHouse: 15,
        allies: 12,
        media: 23
      }
    }
  },

  // ── 10. MARKET SIGNALS ───────────────────────────────────────────────────────
  marketSignals: {
    futuresCurve: {
      m1: '$101.53',
      m6: '$92.50',
      m12: '$85.00',
      commentary: 'Backwardation steep at $16.53 (M1-M12). M1 at $101.53 — rallying as ceasefire fragility reprices near-term risk. M6 at ~$92.50 implies markets expect normalization. M12 at ~$85 implies long-term peace pricing but still above pre-war.',
      note: 'A current Brent futures-curve shape cannot be verified because benchmark trading is closed for the weekend; the last settlement was $90.33 and weekend indications approached $100.[1][4][8] A Monday gap-up is plausible, but curve structure and near-dated scarcity premiums remain unknown.'
    },
    riskReversal: {
      oneMonth: '+3.8',
      threeMonth: '+2.9',
      commentary: 'Risk reversal still call-skewed — upside oil risk exceeds downside. 1-month at +3.8 (down from +5.2 pre-ceasefire peak but UP from +2.8 on ceasefire day). Lebanon-driven Hormuz closure repriced upside risk. Market paying for upside protection again.',
      note: 'Current Brent options risk reversals are unavailable. The sharp escalation and tanker threats imply greater demand for upside protection, but a quantified skew cannot be established.'
    },
    cdsSpreads: [
      {
        country: 'Iran',
        current: '2,100 bps',
        preWar: '450 bps',
        change: '+1,650 bps',
        signal: 'Tightening from 2,950 peak — ceasefire improving sovereign risk but still extreme',
        note: 'Current regional sovereign CDS or spread levels are unavailable. Energy-site and shipping risks could widen regional risk premiums, but no verified market quotes are provided.'
      },
      {
        country: 'UAE',
        current: '95 bps',
        preWar: '45 bps',
        change: '+50 bps',
        signal: 'Easing — attacks ZERO. Ceasefire = relief for UAE sovereign risk'
      },
      {
        country: 'Saudi Arabia',
        current: '85 bps',
        preWar: '52 bps',
        change: '+33 bps',
        signal: 'Easing. Pipeline demand stabilizing. Regional risk declining'
      },
      {
        country: 'Bahrain',
        current: '165 bps',
        preWar: '110 bps',
        change: '+55 bps',
        signal: 'Still elevated — 5th Fleet proximity. Ceasefire helping but fragile'
      },
      {
        country: 'Qatar',
        current: '72 bps',
        preWar: '48 bps',
        change: '+24 bps',
        signal: 'Near-normalized. Al Udeid = US commitment. Mediation role = positive'
      }
    ],
    cdsCommentary: 'CDS spreads TIGHTENING across ALL countries Day 2. Iran at 2,100 bps (continued improvement from 2,950 peak). UAE at 95 bps (down from 120). The ceasefire is compressing Gulf sovereign risk toward pre-war levels. Iran remains extreme — 4.7x pre-war — reflecting structural uncertainty (enrichment dispute, regime status, Lebanon wildcard).',
    cftc: {
      badge: 'DELEVERAGING COMPLETE',
      wtiNetLong: '185,000 contracts (↓ from 235,000 pre-ceasefire)',
      brentNetLong: '195,000 contracts (↓ from 265,000 pre-ceasefire)',
      commentary: 'Massive speculative deleveraging since ceasefire. WTI net long down ~50K contracts, Brent down ~70K. Managed money exiting war-trade positions. Remaining longs are structural, not speculative. If ceasefire collapses, repositioning would create explosive upside move. Current positioning = healthy for sustained recovery.',
      note: 'Current CFTC positioning data are unavailable, and weekend reporting does not establish a fresh speculative-positioning reading. Thursday’s price rise may have encouraged additional hedging, but positioning should not be inferred from price alone.'
    },
    brentWtiSpread: {
      current: '+$9.46',
      preWar: '+$3.50',
      widening: '+$5.96 widening',
      brentPrice: '$90.33',
      wtiPrice: '$80.87',
      commentary: 'WTI premium at $2.64 — Brent $101.53 vs WTI $104.17. Spread widening as ceasefire fragility reprices US supply premium. Pre-war spread was +$3.50 (Brent premium). Inversion persists — US-specific supply disruption pricing.'
    },
    optionsIntelligence: {
      badge: 'UPSIDE REPRICING',
      summary: 'Oil options market repricing upside risk after Hormuz re-closure. The ceasefire crash compressed IV but Lebanon-driven fragility is rebuilding the right tail. Protective calls re-emerging for $110+ strikes.',
      signals: [
        {
          title: 'Implied Volatility',
          icon: '📊',
          explanation: '30-day IV at 38% — down from 52% peak but UP from 32% ceasefire low. Lebanon repricing.',
          signal: 'MODERATE',
          signalColor: '#f59e0b'
        },
        {
          title: 'Put/Call Skew',
          icon: '📈',
          explanation: 'Skew shifted back to call-heavy after brief put dominance on ceasefire. Upside protection demand rising.',
          signal: 'ELEVATED',
          signalColor: '#f59e0b'
        },
        {
          title: 'Open Interest',
          icon: '🔍',
          explanation: '$110 calls rebuilding — 45K contracts at May expiry. Hedging against ceasefire collapse.',
          signal: 'WATCHING',
          signalColor: '#f59e0b'
        },
        {
          title: 'Vol Smile',
          icon: '📉',
          explanation: 'Right tail fattening again. 25-delta calls at 8.2 vol premium over ATM. Market paying for upside catastrophe insurance.',
          signal: 'ELEVATED',
          signalColor: '#f59e0b'
        }
      ],
      bottomLine: 'Options market is hedging BOTH directions but tilted to upside risk. The ceasefire compressed IV but Lebanon-driven Hormuz re-closure rebuilt the right tail. Market message: ceasefire is priced, but collapse isn\'t ruled out.',
      note: 'Current options-implied volatility readings are unavailable. The prospect of a benchmark gap toward $100 and threats to shipping point to an elevated event-risk regime, not a verified volatility quote.[1][4]'
    }
  },

  // ── 11. OPERATIONS ───────────────────────────────────────────────────────────
  operations: {
    badge: 'CEASEFIRE · DAY 268',
    kpis: [
      {
        label: 'Civilian Casualties',
        value: '926+',
        delta: 'Reported',
        note: 'Through D309',
        color: 'red'
      }
    ],
    indicators: [
      {
        indicator: 'Hormuz transit',
        value: 'CONTESTED',
        dir: '↓',
        dirClass: 'ind-down',
        notes: 'Daily transits: N/A'
      }
    ],
    pipeline: {
      petrolineValue: 'Current flow figure unavailable; status unverified',
      petrolineStatus: 'DATA UNAVAILABLE · HORMUZ CONTESTED',
      petrolineDetail: 'D42: Hormuz transits 2-4/day (DOWN from 8/day D41 after Iran briefly closed again). Pipeline bypass demand still elevated. The brief Hormuz closure demonstrates fragility — pipeline remains critical backup. Flow easing from ~6.5M peak but still well above pre-war 2.8M.',
      adcopValue: 'Current flow figure unavailable; status unverified',
      adcopStatus: 'DATA UNAVAILABLE · REGIONAL RISK ELEVATED',
      adcopDetail: 'D42: UAE continues to route significant volumes through Fujairah bypass. Hormuz uncertainty (Iran closed it briefly Apr 8-9) keeps ADCOP flow elevated above pre-war. Will normalize only when Hormuz fully stabilizes.'
    },
    uaeAttackSummary: {
      ballisticMissiles: '551',
      ballisticIntercept: '95.6%',
      drones: '2,263',
      droneIntercept: '92.9%',
      cruiseMissiles: '29',
      cruiseIntercept: '96.4%',
      killed: 14,
      injured: 252,
      casualties: '13 killed / 230 injured',
      interceptRate: '93%',
      totalProjectiles: '2,845'
    },
    iranNeighbors: [
      {
        country: 'United Arab Emirates',
        missiles: '—',
        drones: '—',
        total: '—',
        notes: 'Hit during conflict (cumulative: 0 projectiles across all neighbors)'
      },
      {
        country: 'Qatar',
        missiles: '—',
        drones: '—',
        total: '—',
        notes: 'Hit during conflict (cumulative: 0 projectiles across all neighbors)'
      },
      {
        country: 'Saudi Arabia',
        missiles: '—',
        drones: '—',
        total: '—',
        notes: 'Hit during conflict (cumulative: 0 projectiles across all neighbors)'
      }
    ]
  }
,

  // ── PREDICTION ANALYTICS (Sumpter Four Lenses) ──────────────
  predictionAnalytics: {
    fourLenses: {
      statistical: {
        title: 'Statistical Lens — Pattern Recognition (Fisher)',
        keyInsight: 'At Day 42, first face-to-face talks. Korean War ceasefire at D38, first talks at D43 (Kaesong) — remarkably similar timeline. 2006 Lebanon War: UNSCR 1701 at Day 34 required Lebanon inclusion. In 4/5 analogous conflicts where initial ceasefire talks featured incompatible demands, the ceasefire survived the first round in 68% of cases. Base rate for Brent exceeding $105 within 7 days given current $98 and Hormuz fragility: 32%. Polymarket at 100% ceasefire is overconfident — historical base rate for 2-week ceasefire surviving: 57%.',
        signals: [
          {
            text: 'The combination of renewed strikes and a contested chokepoint is consistent with elevated short-term escalation risk, while historical base rates cannot determine whether this confrontation will widen.',
            color: '#ef4444'
          }
        ],
        sevenDayPrediction: 'Based on 5 analogous conflict ceasefires, the base rate for this ceasefire surviving through Apr 17 is 57%. The Islamabad talks most closely mirror Kaesong (July 1951) — initial talks produced no framework but both sides maintained the ceasefire for 3 months. Brent likely range-trades $94-104 with Lebanon as the exogenous shock variable. TACO rises to 20-22 if talks produce any framework, holds 16-18 if stalemate.'
      },
      interactive: {
        title: 'Interactive Lens — Feedback Loops & Game Theory (Lotka)',
        keyInsight: 'The dominant feedback loop has SHIFTED from the oil-politics spiral (D1-D39) to a new DIPLOMACY-SPOILER loop: Islamabad talks progress → market relief → Lebanon escalation by Netanyahu → Iran Hormuz response → talks disruption → market anxiety. Netanyahu is the spoiler player — his payoff function diverges from the US-Iran cooperative game. The Chicken game over Hormuz has evolved: Iran uses brief closures as calibrated signals (not full blockade) to punish Lebanon exclusion without killing the ceasefire.',
        signals: [
          {
            text: 'Threats to shipping and retaliatory strikes can reinforce each other, making visible restraint harder without a credible channel to interrupt the cycle.',
            color: '#ef4444'
          }
        ],
        sevenDayPrediction: 'The diplomacy-spoiler feedback loop suggests the ceasefire survives BUT talks produce limited results because Lebanon spoiler effect prevents stable Hormuz normalization. Iran\'s calibrated Hormuz signaling is rational and unlikely to escalate to full closure (10% probability in 7 days). The equilibrium trajectory is Protracted Stalemate → Extended Ceasefire: both sides hold, talks continue, Lebanon remains unresolved. 65% probability this holds for 7 days.'
      },
      chaotic: {
        title: 'Chaotic Lens — Knife-Edge Variables (Lorenz / Hamilton)',
        keyInsight: 'The knife-edge variable has SHIFTED from Hormuz transit (D41) to LEBANON ESCALATION TEMPO. Netanyahu\'s Beirut strikes killed 112 — if this intensity continues (or increases), Iran\'s restraint breaks and the ceasefire collapses. The sensitivity is extreme: a single high-casualty Beirut strike during Islamabad talks could cause Iran to walk out + close Hormuz. The talks themselves are NOT the knife-edge — both sides want to be seen negotiating. Lebanon is the exogenous shock that bifurcates all scenarios.',
        signals: [
          {
            text: 'An unverified level of damage to a major export site or a single high-casualty tanker incident could rapidly shift the crisis and oil pricing regime.',
            color: '#ef4444'
          }
        ],
        sevenDayPrediction: 'The knife-edge variable is Netanyahu\'s Lebanon escalation tempo — if IDF pauses Beirut strikes during Islamabad talks (60% probability), the ceasefire survives and talks produce a partial framework. If Netanyahu escalates further during talks (40% probability), Iran walks out or closes Hormuz, and the ceasefire enters terminal fragility. Error-handling: Pakistan mediation and Swiss back-channel provide some resilience, but Lebanon is outside both channels.'
      },
      complex: {
        title: 'Complex Lens — Emergent Patterns (Kolmogorov)',
        keyInsight: 'Emergent pattern: CEASEFIRE-ERA MARKET DIVERGENCE. Dubizzle listings UP (+193), DubiCars DOWN (-535) — first time these platforms have diverged since the war began. This micro-signal suggests ground-level actors are confused about direction: some re-listing (optimism), others delisting (deals completed or withdrawn). The macro pattern is STABLE: oil at $98, VIX at 21, S&P at 6783 — markets in a narrow band. System complexity is DECREASING — fewer actors, fewer fronts, narrower price ranges. But Lebanon is an anti-complexity injection: it adds a non-linear variable that resists the simplification trend.',
        signals: [
          {
            text: 'Military operations, maritime protection, and energy infrastructure risks are coupled, so a localized disruption could propagate through shipping and insurance before production losses are confirmed.',
            color: '#f59e0b'
          }
        ],
        sevenDayPrediction: 'Emergent pattern of market simplification suggests the system is moving toward a stable ceasefire equilibrium — but Lebanon prevents full phase transition to peace pricing. Individual signals: (1) OI deleverage from $559M→$313M = speculative froth removed, (2) VIX stabilizing at 21 = fear normalizing, (3) Dubai divergence = ground-level uncertainty. Phase transition to full peace pricing: 25% probability within 7 days (requires Lebanon resolution). Phase transition to re-escalation: 15% (requires Hezbollah major retaliation + Iran walk-out).'
      }
    },
    gameTheoryPosture: {
      players: [
        {
          player: 'US (Trump/Witkoff)',
          revealedStrategy: 'Hold → De-escalate',
          statedStrategy: 'Victory achieved, negotiating from strength',
          credibilityGap: 'Medium — Witkoff not Rubio suggests less commitment to diplomatic success. \'Fraudulent\' rhetoric vs sending delegation.'
        },
        {
          player: 'Iran (Araghchi)',
          revealedStrategy: 'Hold → Negotiate',
          statedStrategy: '10-point plan or nothing. Enrichment non-negotiable.',
          credibilityGap: 'High — Iran\'s maximalist demands (10-point plan) vs actually showing up at Islamabad. They\'re negotiating despite claiming enrichment is non-negotiable.'
        },
        {
          player: 'Israel (Netanyahu)',
          revealedStrategy: 'Escalate (Lebanon)',
          statedStrategy: 'Lebanon not covered by ceasefire — separate operation',
          credibilityGap: 'Low — Netanyahu doing exactly what he says. Beirut strikes = stated policy. Most credible player.'
        },
        {
          player: 'Gulf States',
          revealedStrategy: 'Hold → Mediate',
          statedStrategy: 'Support ceasefire, facilitate talks',
          credibilityGap: 'Low — Pakistan hosting talks. UAE quiet. Qatar mediating. Actions match statements.'
        }
      ],
      equilibria: [
        {
          name: 'Extended Ceasefire → Partial Framework',
          probability: '38%',
          trend: 'strengthening'
        },
        {
          name: 'Protracted Stalemate (talks + hold)',
          probability: '35%',
          trend: 'stable'
        },
        {
          name: 'Lebanon-Triggered Collapse',
          probability: '18%',
          trend: 'rising'
        },
        {
          name: 'Grand Bargain',
          probability: '9%',
          trend: 'weakening'
        }
      ]
    },
    scenarioMatrix: [
      {
        scenarioName: 'Talks Produce Framework → Extended Ceasefire',
        probabilityPercent: 38,
        description: 'Islamabad talks produce a partial framework: enrichment cap at 60% (not weapons-grade), phased sanctions relief roadmap, Lebanon working group, Hormuz normalization timeline. Not a full deal but enough to extend the ceasefire beyond Apr 22.',
        predictedEvents: [
          {
            event: 'Islamabad joint statement on framework principles',
            estimatedDate: 'Apr 11-12',
            confidence: 'medium'
          },
          {
            event: 'Hormuz transits increase to 10+/day',
            estimatedDate: 'Apr 13-15',
            confidence: 'medium'
          },
          {
            event: 'Ceasefire formally extended beyond Apr 22',
            estimatedDate: 'Apr 16-18',
            confidence: 'low'
          }
        ],
        marketImpacts: {
          brentRange: '$88-$95',
          vixRange: '18-21',
          tacoTrajectory: 'Rises from 18 to 22-28',
          goldDirection: 'down',
          sp500Direction: 'up',
          hygDirection: 'up'
        },
        confirmationTrigger: 'Joint statement from Islamabad mentioning \'framework\' or \'principles\' by Apr 12. Hormuz transits above 8/day sustained for 48h.',
        disconfirmationTrigger: 'Witkoff leaves Islamabad without joint statement. Iran closes Hormuz again. Attack reported on GCC territory.',
        gameTheoryClassification: 'Negotiated Settlement',
        keyLensSource: 'Interactive — feedback loop shifting to de-escalation spiral'
      },
      {
        scenarioName: 'Talks Stall → Fragile Limbo',
        probabilityPercent: 35,
        description: 'Islamabad talks produce no framework but no collapse. Both sides agree to \'continue dialogue.\' Ceasefire nominally holds but Hormuz oscillates based on Lebanon. Oil range-trades $95-102. Neither side escalates or de-escalates meaningfully.',
        predictedEvents: [
          {
            event: 'Islamabad ends with vague \'productive discussions\' statement',
            estimatedDate: 'Apr 11',
            confidence: 'high'
          },
          {
            event: 'Follow-up talks scheduled (but no date confirmed)',
            estimatedDate: 'Apr 12-14',
            confidence: 'medium'
          },
          {
            event: 'Hormuz oscillates between 3-8 transits/day based on Lebanon',
            estimatedDate: 'Apr 10-17',
            confidence: 'high'
          }
        ],
        marketImpacts: {
          brentRange: '$95-$102',
          vixRange: '20-24',
          tacoTrajectory: 'Holds 16-20',
          goldDirection: 'stable',
          sp500Direction: 'stable',
          hygDirection: 'stable'
        },
        confirmationTrigger: 'No joint statement by Apr 12. Witkoff returns to DC. Oil remains in $95-100 range. VIX holds 20-22.',
        disconfirmationTrigger: 'Framework announced (→ Scenario 1). Major Lebanon escalation triggers Iran response (→ Scenario 3).',
        gameTheoryClassification: 'Protracted Stalemate',
        keyLensSource: 'Statistical — base rate for inconclusive first talks = 55%'
      },
      {
        scenarioName: 'Lebanon Triggers Ceasefire Collapse',
        probabilityPercent: 18,
        description: 'Netanyahu further escalates Beirut strikes during Islamabad talks. Iran walks out, closes Hormuz fully, and reactivates proxies. Ceasefire collapses. War resumes with higher intensity. Oil snaps back above $108.',
        predictedEvents: [
          {
            event: 'Major Israeli strike on Beirut during Islamabad talks',
            estimatedDate: 'Apr 10-11',
            confidence: 'medium'
          },
          {
            event: 'Iran delegation walks out of Islamabad',
            estimatedDate: 'within 24h of strike',
            confidence: 'medium'
          },
          {
            event: 'Iran closes Hormuz fully (>24h)',
            estimatedDate: 'Apr 11-13',
            confidence: 'low'
          },
          {
            event: 'Houthi Red Sea attacks resume',
            estimatedDate: 'Apr 12-14',
            confidence: 'medium'
          }
        ],
        marketImpacts: {
          brentRange: '$108-$120',
          vixRange: '28-38',
          tacoTrajectory: 'Crashes from 18 to 5-8',
          goldDirection: 'up',
          sp500Direction: 'down',
          hygDirection: 'down'
        },
        confirmationTrigger: 'Iran delegation leaves Islamabad. Hormuz closed. Attacks resume on GCC territory. Brent breaks $105.',
        disconfirmationTrigger: 'Israel pauses Beirut strikes during talks. Iran maintains Hormuz at 4+/day. No GCC attacks for 72h.',
        gameTheoryClassification: 'Regime Change (escalation path)',
        keyLensSource: 'Chaotic — Lebanon as knife-edge variable'
      },
      {
        scenarioName: 'Grand Bargain Surprise',
        probabilityPercent: 9,
        description: 'Islamabad produces a comprehensive framework surprising everyone. Lebanon included. Enrichment capped. Sanctions roadmap. US force withdrawal timeline. Historic breakthrough driven by mutual exhaustion and domestic pressure on both sides.',
        predictedEvents: [
          {
            event: 'Comprehensive framework announcement from Islamabad',
            estimatedDate: 'Apr 12',
            confidence: 'low'
          },
          {
            event: 'Lebanon ceasefire extension announced',
            estimatedDate: 'Apr 13-14',
            confidence: 'low'
          },
          {
            event: 'Hormuz fully normalized (20+/day)',
            estimatedDate: 'Apr 14-16',
            confidence: 'low'
          }
        ],
        marketImpacts: {
          brentRange: '$82-$88',
          vixRange: '16-19',
          tacoTrajectory: 'Rises from 18 to 35-45',
          goldDirection: 'down',
          sp500Direction: 'up',
          hygDirection: 'up'
        },
        confirmationTrigger: 'Joint US-Iran statement mentioning comprehensive framework, Lebanon, AND enrichment caps. Brent drops below $90. VIX below 19.',
        disconfirmationTrigger: 'Talks end without comprehensive statement. Lebanon excluded from any framework. Enrichment dispute unresolved.',
        gameTheoryClassification: 'Negotiated Settlement',
        keyLensSource: 'Complex — emergent simplification pattern + mutual exhaustion'
      }
    ],
    convergenceAssessment: {
      agreementZones: [
        {
          prediction: 'Ceasefire survives 7 days on the US-Iran bilateral front but Lebanon remains unresolved',
          confidence: 'high',
          supportingLenses: ['Statistical', 'Interactive', 'Complex'],
          reasoning: 'Base rate 68% survival with incompatible demands (Statistical). Both sides\' payoff functions favor maintaining ceasefire (Interactive). Market simplification trend supports stability (Complex). Only Chaotic lens flags the Lebanon knife-edge as a destabilizer.'
        },
        {
          prediction: 'Brent trades $94-104 range for the next 7 days',
          confidence: 'high',
          supportingLenses: ['Statistical', 'Interactive', 'Complex'],
          reasoning: 'Historical pattern: oil range-trades during talk periods. Game theory: neither side benefits from Hormuz full closure during talks. Emergent market band narrowing.'
        }
      ],
      divergenceZones: [
        {
          issue: 'Does Lebanon escalation break the ceasefire within 7 days?',
          lens_a: {
            lens: 'Chaotic',
            position: '40% probability of Lebanon-triggered collapse. Netanyahu\'s ops tempo is the knife-edge variable with extreme sensitivity.'
          },
          lens_b: {
            lens: 'Interactive',
            position: 'Only 18% collapse probability. Iran\'s calibrated Hormuz signaling (brief closures, not blockade) demonstrates strategic restraint. Game theory favors both sides maintaining ceasefire despite Lebanon.'
          },
          resolution_approach: 'Monitor: (1) IDF Beirut strike frequency next 48h, (2) Iran SNSC response, (3) Hezbollah retaliation timeline. If IDF pauses → Interactive wins. If escalates → Chaotic wins.',
          implication: 'The divergence between 40% (Chaotic) and 18% (Interactive) reflects the fundamental uncertainty: is Iran\'s restraint durable or brittle? The answer depends on Netanyahu\'s next move.'
        }
      ],
      netSevenDayOutlook: {
        primaryScenario: 'Talks Stall → Fragile Limbo',
        primaryProbability: 35,
        confidenceBand: '±10 percentage points',
        tacoForecast: {
          direction: 'stable',
          range: '16-22',
          most_likely: 19
        },
        brentForecast: {
          direction: 'stable',
          range: '$94-$104',
          most_likely: 97
        },
        vixForecast: {
          direction: 'stable',
          range: '19-24',
          most_likely: 21
        },
        oneSentenceSummary: 'The Islamabad talks will likely produce no breakthrough but no breakdown, locking the conflict into a fragile ceasefire limbo where Lebanon is the only variable that can shift the trajectory in either direction.'
      }
    },
    decisionTree: {
      title: 'Critical Branch Point: Islamabad Talks + Lebanon Interaction',
      criticalVariable: 'Netanyahu\'s Beirut operations tempo during Islamabad talks',
      timeHorizon: 'Apr 10-12, 2026 — resolution within 48-72 hours',
      whyThisMatters: 'The talks themselves are NOT the branch point — both sides want to be seen negotiating. Lebanon is the exogenous shock. If Netanyahu pauses Beirut strikes during talks (even temporarily), Iran interprets as good faith and the talks have space. If Netanyahu escalates during talks, Iran interprets as US complicity and walks out. Everything flows from this variable.',
      branchA: {
        condition: 'IF Israel pauses or reduces Beirut strikes during Islamabad talks',
        probability: 60,
        immediateConsequences: ['Iran maintains Hormuz at 4+/day', 'Talks proceed for full duration', 'Framework principles possible by Apr 12', 'Brent drifts to $95-98'],
        sevenDayTrajectory: 'Talks produce partial framework or at minimum agree to continue. Ceasefire strengthens. Hormuz gradually normalizes. TACO rises to 20-22.',
        marketImpact: 'Brent $92-98, VIX 19-21, TACO 20-22',
        scenarioAlignment: 'Talks Produce Framework (38%) or Talks Stall (35%)'
      },
      branchB: {
        condition: 'IF Israel escalates Beirut strikes during talks (major casualty event)',
        probability: 30,
        immediateConsequences: ['Iran closes Hormuz immediately', 'Iran delegation walks out or issues ultimatum', 'Brent spikes $5-8 within hours', 'VIX jumps to 24-28'],
        sevenDayTrajectory: 'Ceasefire enters terminal fragility. Talks suspended. Proxy reactivation within days. Oil snap-back to $105-115. TACO crashes to 8-12.',
        marketImpact: 'Brent $105-115, VIX 25-32, TACO 8-12',
        scenarioAlignment: 'Lebanon Triggers Ceasefire Collapse (18%)'
      },
      branchC: {
        condition: 'IF Israel maintains current intensity (no pause, no escalation)',
        probability: 10,
        immediateConsequences: ['Iran maintains calibrated Hormuz signaling', 'Talks continue but under stress', 'Hormuz oscillates 2-6/day', 'Oil range-trades $96-102'],
        sevenDayTrajectory: 'Stalemate deepens. Talks inconclusive. Ceasefire holds but strained. Risk accumulates. TACO holds 16-18.',
        marketImpact: 'Brent $96-102, VIX 21-23, TACO 16-18',
        scenarioAlignment: 'Talks Stall → Fragile Limbo (35%)'
      },
      monitoringIndicators: ['IDF Beirut strike reports during Islamabad talks window', 'Iran SNSC / Araghchi statements from Islamabad', 'Hormuz transit count next 24-48h', 'Hezbollah response to Beirut strikes', 'Trump/Witkoff statement post-talks', 'HL BrentOIL real-time price movement'],
      decisionPointExpiry: '2026-04-12T18:00:00Z'
    }
  },
  // ── ARSENAL & ATTRITION MONITOR ──────────────────────────────────────────
  arsenal: {
    badge: 'ACTIVE DEPLETION RISK — STRIKE TEMPO RISING',
    iran: [
      {
        label: 'MRBM (Shahab-3, Emad, Sejjil)',
        preWar: '~400',
        preWarNum: 400,
        remaining: '~280',
        remainingNum: 280,
        borderColor: '#ef4444',
        statusColor: '#ef4444',
        depletionColor: '#f59e0b',
        production: '~8/month (degraded)',
        status: '30% expended · CEASEFIRE FREEZE. Missiles exist but TEL destruction limits launch capacity. Stockpile preserved during truce.'
      },
      {
        label: 'SRBM (Fateh, Dezful, Zolfaghar)',
        preWar: '~700',
        preWarNum: 700,
        remaining: '~460',
        remainingNum: 460,
        borderColor: '#f59e0b',
        statusColor: '#f59e0b',
        depletionColor: '#22c55e',
        production: '~15/month (degraded)',
        status: '34% expended · CEASEFIRE FREEZE. Short-range arsenal still substantial. Production continuing at reduced rate under ceasefire.'
      },
      {
        label: 'Launchers (TELs)',
        preWar: '~150',
        preWarNum: 150,
        remaining: '~24',
        remainingNum: 24,
        borderColor: '#ef4444',
        statusColor: '#ef4444',
        depletionColor: '#ef4444',
        production: '~1/month (severely degraded)',
        status: '84% DESTROYED — binding constraint. Even with missile stockpiles, launch capability crippled. Ceasefire halts further TEL attrition.'
      },
      {
        label: 'Drones (Shahed-136/238)',
        preWar: '~5,000',
        preWarNum: 5000,
        remaining: '~2,100',
        remainingNum: 2100,
        borderColor: '#f59e0b',
        statusColor: '#f59e0b',
        depletionColor: '#22c55e',
        production: '~200/month (active)',
        status: '58% expended · Only sustainable weapon. Drone production continues during ceasefire. Iran\'s primary capability for future attacks if truce breaks.'
      }
    ],
    us: [
      {
        label: 'Tomahawk (TLAM)',
        preWar: '~4,000',
        preWarNum: 4000,
        remaining: '~2,800',
        remainingNum: 2800,
        borderColor: '#22c55e',
        statusColor: '#22c55e',
        depletionColor: '#22c55e',
        production: '~40/month',
        status: '30% expended · Ceasefire halts usage. Deep inventory. Production continuing. No supply concern.'
      },
      {
        label: 'JASSM/JASSM-ER',
        preWar: '~2,500',
        preWarNum: 2500,
        remaining: '~1,800',
        remainingNum: 1800,
        borderColor: '#22c55e',
        statusColor: '#22c55e',
        depletionColor: '#22c55e',
        production: '~50/month',
        status: '28% expended · Ceasefire preserves stockpile. Primary air-launched standoff weapon. Healthy reserves.'
      },
      {
        label: 'THAAD Interceptors',
        preWar: '~500',
        preWarNum: 500,
        remaining: '~280',
        remainingNum: 280,
        borderColor: '#f59e0b',
        statusColor: '#f59e0b',
        depletionColor: '#f59e0b',
        production: '~6/month',
        status: '44% expended · Critical defensive system. Ceasefire = RELIEF. Most strained US asset. Interceptor pressure was the key vulnerability.'
      },
      {
        label: 'JDAM/PGM',
        preWar: '~50,000',
        preWarNum: 50000,
        remaining: '~29,000',
        remainingNum: 29000,
        borderColor: '#22c55e',
        statusColor: '#22c55e',
        depletionColor: '#22c55e',
        production: '~1,000/month',
        status: '42% expended but deep inventory. 21,000+ targets struck. Production continuing. No supply constraint.'
      }
    ],
    expenditure: {
      iran: [
        {
          weapon: 'Ballistic Missiles',
          count: 524
        },
        {
          weapon: 'Cruise Missiles',
          count: 55
        },
        {
          weapon: 'Drones (Shahed)',
          count: 2468
        },
        {
          weapon: 'TELs Destroyed',
          count: 126
        }
      ],
      iranNote: 'Total: 3,047 projectiles launched at UAE alone. 4,850+ across all GCC targets. CEASEFIRE HALTS EXPENDITURE. Iran\'s binding constraint: TELs (84% destroyed), not missiles.',
      us: [
        {
          weapon: 'Tomahawk',
          count: 1200
        },
        {
          weapon: 'JASSM/JASSM-ER',
          count: 700
        },
        {
          weapon: 'THAAD Intercepts',
          count: 220
        },
        {
          weapon: 'JDAM/PGM',
          count: 21000
        }
      ],
      usNote: '21,000+ targets struck. THAAD interceptors = most strained asset (44% expended). Ceasefire is critical for THAAD resupply. At pre-ceasefire burn rate (~6/day), THAAD would have run out in ~47 more days.'
    },
    depletion: [
      {
        weapon: 'THAAD Interceptors',
        party: 'US',
        daysLeft: 'N/A (ceasefire)',
        daysLeftLabel: 'PAUSED',
        burnRate: '~6/day pre-ceasefire',
        note: 'Most critical asset. Ceasefire = relief. At pre-ceasefire rate, ~47 days remained.',
        barColor: '#f59e0b'
      },
      {
        weapon: 'Iranian TELs',
        party: 'Iran',
        daysLeft: 'N/A (ceasefire)',
        daysLeftLabel: '84% DESTROYED',
        burnRate: '~3/day pre-ceasefire',
        note: 'Binding constraint. 24 remaining. Production ~1/month. If war resumes: 8 days at old rate.',
        barColor: '#ef4444'
      },
      {
        weapon: 'Shahed Drones',
        party: 'Iran',
        daysLeft: 'N/A (ceasefire)',
        daysLeftLabel: 'PRODUCING',
        burnRate: '~70/day pre-ceasefire',
        note: 'Only sustainable weapon. Production ~200/month. Ceasefire = stockpile rebuilding. Iran\'s primary future capability.',
        barColor: '#f59e0b'
      },
      {
        weapon: 'Tomahawk',
        party: 'US',
        daysLeft: 'N/A (ceasefire)',
        daysLeftLabel: 'PAUSED',
        burnRate: '~30/day pre-ceasefire',
        note: 'Deep inventory. 2,800 remaining. 93 days at old rate. No supply pressure.',
        barColor: '#22c55e'
      }
    ],
    bottomLine: 'CEASEFIRE HALTS ALL DEPLETION — both sides benefit from the pause. Iran\'s binding constraint (TELs: 84% destroyed, 24 remaining) is permanently crippled regardless of ceasefire outcome. Drone production continues (~200/month), rebuilding Iran\'s only sustainable attack capability. US benefits most from THAAD interceptor relief — at pre-ceasefire burn rate, THAAD stocks had ~47 days remaining. The ceasefire buys both sides time, but Iran cannot rebuild TELs at meaningful rate (1/month). If war resumes, Iran fights as a drone army.'
  },
  inflation: {
    badge: 'CPI 3.7% — STICKY ABOVE TARGET',
    derivation: {
      steps: [
        {
          label: 'Oil Price Increase',
          value: '+23.4%',
          detail: '$90.33 vs $73.20 baseline',
          color: '#f59e0b'
        },
        {
          label: 'Energy CPI Impact',
          value: '+5.38%',
          detail: 'Fed passthrough coefficient: 0.23',
          color: '#f59e0b'
        },
        {
          label: 'Headline Direct',
          value: '+0.38pp',
          detail: 'BLS energy weight: 7%',
          color: '#f59e0b'
        },
        {
          label: 'With Second-Round',
          value: '+0.63pp',
          detail: '×1.27 multiplier + 0.15pp food',
          color: '#f59e0b'
        },
        {
          label: 'Estimated CPI',
          value: '3.0%',
          detail: '2.4% baseline + 0.63pp war premium',
          color: '#f59e0b'
        }
      ],
      result: {
        headline: '~3.0%',
        explanation: 'Brent at $90.33 (+23.4% vs pre-war baseline). Oil-to-CPI passthrough model estimates headline CPI at ~3.0% (war premium +0.63pp over 2.4% baseline).'
      },
      methodology: 'Dallas Fed elasticity (10% oil → +0.23% energy CPI) × BLS energy weight (7%) × second-round multiplier (1.27) + food acceleration (0.15pp). Source: FEDS Notes 2024, Dallas Fed Working Paper 2023.'
    },
    cpiBreakdown: [
      {
        component: 'Energy',
        preWar: '20.4%',
        current: '13.9%',
        delta: '+29.7pp',
        deltaColor: '#ef4444'
      },
      {
        component: 'Food',
        preWar: '2.5%',
        current: '3.4%',
        delta: '+0.6pp',
        deltaColor: '#f59e0b'
      },
      {
        component: 'Shelter',
        preWar: '3.2%',
        current: '3.7%',
        delta: '-0.1pp',
        deltaColor: '#22c55e'
      },
      {
        component: 'Services',
        preWar: '3.1%',
        current: '3.6%',
        delta: '+1.1pp',
        deltaColor: '#f59e0b'
      }
    ],
    fedRate: {
      kpis: [
        {
          label: 'Fed Funds Rate',
          value: '4.00-4.25%',
          detail: 'raised rates by 0.25 percentage point',
          color: '#f59e0b'
        },
        {
          label: 'Next FOMC',
          value: 'January 26-27, 2027',
          detail: 'November inflation was elevated, with energy prices up 13.9% year over year and gasoline up 22.2%. The available results do not establish an Iran war oil-price impact or provide CME FedWatch probabili',
          color: '#f59e0b'
        },
        {
          label: 'Market Pricing',
          value: 'Hold 15% · Hike 85%',
          detail: 'CME FedWatch implied probabilities.',
          color: '#f59e0b'
        }
      ],
      probabilities: {
        title: 'CME FedWatch — May FOMC Rate Probabilities',
        scenarios: [
          {
            label: 'No change (4.25-4.50%)',
            probability: '55%',
            color: '#f59e0b'
          },
          {
            label: '1 cut (4.00-4.25%)',
            probability: '32%',
            color: '#22c55e'
          },
          {
            label: '2 cuts (3.75-4.00%)',
            probability: '7%',
            color: '#22c55e'
          },
          {
            label: 'Hike (4.50-4.75%)',
            probability: '6%',
            color: '#ef4444'
          }
        ]
      },
      dotPlot: 'Median dot: 4.00% by year-end (2 cuts). Ceasefire improves path — but oil rebound at $98 moderates dovish impulse. If oil sustains below $95, June cut becomes base case. If oil stays at $98+, cuts pushed to Q3.',
      powellQuote: {
        text: 'We need to see sustained evidence that inflation is moving toward our 2% target. The geopolitical situation adds uncertainty, but we will not be swayed by short-term volatility.',
        attribution: 'Chair Powell, March 2026 press conference'
      }
    },
    bottomLine: 'Oil rebound to $98.22 PAUSES ceasefire CPI relief. The estimated headline CPI rises from ~3.16% ($95 Brent) to ~3.25% ($98 Brent). The ceasefire-to-CPI pathway is CONDITIONAL: if talks succeed and Brent drops to $88 → CPI ~3.00% (Fed cuts in June). If ceasefire holds but oil stays at $98 → CPI ~3.25% (cuts delayed to Q3). If ceasefire breaks → CPI back to ~3.50%+ (no cuts 2026). Lebanon-linked Hormuz closures are the inflation wildcard.',
    sources: [
      {
        name: 'Bureau of Labor Statistics — CPI Report',
        url: 'https://www.bls.gov/cpi/'
      },
      {
        name: 'Federal Reserve FEDS Notes 2024',
        url: 'https://www.federalreserve.gov/econres/notes/feds-notes/'
      },
      {
        name: 'Dallas Fed Working Paper — Oil-CPI Passthrough',
        url: 'https://www.dallasfed.org/research/papers/'
      },
      {
        name: 'CME FedWatch Tool',
        url: 'https://www.cmegroup.com/markets/interest-rates/cme-fedwatch-tool.html'
      },
      {
        name: 'FRED — Federal Funds Rate',
        url: 'https://fred.stlouisfed.org/series/FEDFUNDS'
      }
    ]
  },

  troopCounter: [
    {
      value: '50,000+',
      label: 'US Troops (ceasefire posture)',
      color: '#f59e0b'
    },
    {
      value: 'SOF INSIDE',
      label: 'Rangers + SEALs at Isfahan',
      color: '#ef4444'
    },
    {
      value: '3',
      label: 'Carrier Groups',
      color: '#f59e0b'
    },
    {
      value: '6',
      label: 'Assets Damaged (F-15E lost)',
      color: '#ef4444'
    },
    {
      value: '10+',
      label: 'Targets Struck (thru D40)',
      color: '#f59e0b'
    },
    {
      value: '25+',
      label: 'US KIA (confirmed + F-15E MIA)',
      color: '#ef4444'
    },
    {
      value: '$27B+',
      label: 'War Funding',
      color: '#f59e0b'
    }
  ],

  hyperliquid: {
    price: '$94.86',
    tradBrent: '$96.06',
    spread: '-1.20 (-1.2%)',
    volume: '$680M 24h',
    badge: '24/7 MARKET',
    commentary: 'HL BrentOIL at $94.86 — trading at $1.20 discount to traditional Brent ($96.06). Spread narrowing as ceasefire normalizes 24/7 vs traditional market gap. OI at $310M, down from $559M ATH — deleveraging post-ceasefire. Volume remains elevated at ~$680M/day.',
    chartLabels: ['D23', 'D24', 'D25', 'D26', 'D27', 'D28', 'D29', 'D30', 'D31', 'D32', 'D33', 'D34', 'D35', 'D36', 'D37', 'D38', 'D39', 'D40', 'D41', 'D42', 'D43', 'D44', 'D45', 'D46', 'D47', 'D48', 'D49', 'D50', 'D51', 'D52', 'D53', 'D54', 'D55', 'D56', 'D57', 'D58', 'D59', 'D60'],
    chartHL: [109.5, 109.89, 110.7, 111.5, 109.22, 108.5, 109.8, 110.2, 109.5, 109.94, 110.3, 108.6, 107.2, 104.5, 95.2, 88.4, 90.1, 94.23, 96.7, 96.7, 89.53, 98.76, 92.68, 89.81, 90.42, 92.91, 87.39, 89.65, 91.42, 89.53, 93.98, 95.98, 100.2, 99.87, 100.81, 101.32, 101.85, 103.85],
    chartTrad: [109.97, 110.3, 111.09, 111.75, 109.5, 108.93, 110.15, 110.5, 109.03, 109.03, 109.03, 107.8, 106.5, 103, 94.75, 88.01, 91.5, 95.02, 98.22, 98.22, 98.22, 102.17, 99.36, 94.79, 94.93, 99.39, 90.38, 90.38, 95.25, 95.48, 98.48, 101.91, 105.07, 105.33, 105.33, 106.64, 108.23, 111.26],
    chartSpread: [-0.43, -0.37, -0.35, -0.22, -0.25, -0.39, -0.32, -0.27, 0.47, 0.91, 1.27, 0.8, 0.7, 1.5, 0.45, 0.39, -1.4, -0.79, -1.52, -1.52, -8.69, -3.41, -6.68, -4.98, -4.51, -6.48, -2.99, -0.73, -3.83, -5.95, -4.5, -5.93, -4.87, -5.46, -4.52, -5.32, -6.38, -7.41]
  },

  ceasefireAnalytics: {
    meta: {
      badge: 'DAY 309',
      asOf: '2026-04-10T05:42:00+08:00',
      day: 309,
      tacoScore: 10,
      polyCeasefire: 100,
      headline: 'On January 2, the United States and Israel launched joint strikes across Iran, targeting senior officials and military and nuclear facilities.'
    },
    usDemands: [
      {
        id: 1,
        text: '30-day ceasefire',
        category: 'Military',
        status: 'PARTIAL',
        statusLabel: 'Day 268 of ceasefire',
        statusColor: '#f59e0b',
        probability30d: 72,
        probability60d: 55,
        probability90d: 48,
        probColor: '#22c55e',
        detail: 'Pakistan-brokered 2-week ceasefire (Apr 7–21) is holding on the GCC front with zero attacks logged Apr 8. Extension to 30 days depends on Islamabad talks progress. Probability decays at 60d/90d because each renewal is a separate negotiation event — neither side has committed beyond Apr 21. Lebanon front remains active, giving Iran justification to walk if escalation spills over.',
        dealBreaker: false
      },
      {
        id: 2,
        text: 'Dismantle nuclear facilities (Natanz, Isfahan, Fordow)',
        category: 'Nuclear',
        status: 'NOT_MET',
        statusLabel: 'Iran categorically refuses dismantlement',
        statusColor: '#ef4444',
        probability30d: 1,
        probability60d: 3,
        probability90d: 5,
        probColor: '#ef4444',
        detail: 'Full dismantlement of Natanz, Isfahan, and Fordow is a non-starter for Tehran. These facilities are embedded in Iran\'s domestic political legitimacy and deterrence posture. No Iranian government — reformist or hardline — could survive agreeing to destroy infrastructure built over two decades. Historical precedent: even under JCPOA maximum pressure, dismantlement was never on the table. The only plausible path is a reframing toward \'repurposing\' Fordow under IAEA co-management, but that requires US to drop the dismantlement demand entirely.',
        dealBreaker: false
      },
      {
        id: 3,
        text: 'Permanent pledge to never pursue nuclear weapons',
        category: 'Nuclear',
        status: 'NOT_MET',
        statusLabel: 'No formal commitment offered',
        statusColor: '#ef4444',
        probability30d: 8,
        probability60d: 18,
        probability90d: 28,
        probColor: '#ef4444',
        detail: 'Iran has issued multiple fatwas against nuclear weapons and signed the NPT, but the US demands a new, binding legal instrument. Iran\'s position: the fatwa and NPT are sufficient. A new pledge would require reciprocal US security guarantees that are not currently offered. Probability rises modestly at 90d only if a broader deal framework includes sanctions relief — Iran could reaffirm existing commitments in a new format as a face-saving mechanism.',
        dealBreaker: false
      },
      {
        id: 4,
        text: 'Transfer ~450kg enriched uranium (60%) to IAEA',
        category: 'Nuclear',
        status: 'CONTESTED',
        statusLabel: 'Disputed — Farsi vs. English ceasefire text diverge',
        statusColor: '#f97316',
        probability30d: 15,
        probability60d: 25,
        probability90d: 32,
        probColor: '#ef4444',
        detail: 'The core dispute: Trump claimed Iran agreed to remove nuclear material; Iran\'s Farsi ceasefire version references transfer provisions; the English version omits them; Hegseth insists material \'WILL be removed.\' This textual ambiguity is either a deliberate constructive ambiguity allowing both sides to claim different things, or a genuine misunderstanding that will collapse on contact with implementation. Probability reflects the narrow possibility that a phased transfer to a third-country IAEA facility (e.g., Kazakhstan or Oman) could be negotiated as a confidence-building measure.',
        dealBreaker: false
      },
      {
        id: 5,
        text: 'End uranium enrichment inside Iran',
        category: 'Nuclear',
        status: 'NOT_MET',
        statusLabel: 'Iran explicitly rejected; Hegseth contradicts ceasefire text',
        statusColor: '#ef4444',
        probability30d: 2,
        probability60d: 3,
        probability90d: 4,
        probColor: '#ef4444',
        detail: 'This is the fundamental incompatibility of the negotiation. Iran\'s demand #3 asserts the RIGHT to enrich; US demand #5 demands enrichment END entirely. No overlap exists. Hegseth\'s public denial of Iran\'s enrichment right directly contradicts the Farsi ceasefire text, which Iran interprets as implicit recognition. Any viable deal must resolve this through a cap-and-verify formula (e.g., 3.67% LEU cap with IAEA continuous monitoring) rather than a binary yes/no. Full cessation probability is near zero because it would require Iran to abandon its core negotiating position and domestic political red line.',
        dealBreaker: true
      },
      {
        id: 6,
        text: 'IAEA full unrestricted access',
        category: 'Nuclear',
        status: 'NOT_MET',
        statusLabel: 'No agreement reached on inspections',
        statusColor: '#ef4444',
        probability30d: 10,
        probability60d: 22,
        probability90d: 35,
        probColor: '#ef4444',
        detail: 'IAEA access is historically negotiable — Iran accepted Additional Protocol inspections under JCPOA. The barrier is sequencing: Iran demands sanctions relief BEFORE granting expanded access; the US demands verification BEFORE lifting sanctions. Probability increases meaningfully at 90d because IAEA access is one of the few demands where both sides have precedent for agreement. The drone-in-airspace violation complicates this: Iran will argue that surveillance overflights make \'unrestricted access\' a cover for intelligence collection.',
        dealBreaker: false
      },
      {
        id: 7,
        text: 'End funding/arming/directing proxies (Hezbollah, Houthis)',
        category: 'Proxies',
        status: 'NOT_MET',
        statusLabel: 'Houthis active; Lebanon front active; Israel bombarding Lebanon',
        statusColor: '#ef4444',
        probability30d: 3,
        probability60d: 5,
        probability90d: 8,
        probColor: '#ef4444',
        detail: 'Iran\'s proxy network is a strategic depth asset built over 40 years. Dismantling it is akin to asking the US to close overseas military bases — it eliminates deterrence capability. Houthis continue Red Sea operations. Lebanon front is active with 112 killed in Beirut during the ceasefire, which Iran frames as Israeli aggression, not proxy activity. Iran will never formally acknowledge \'directing\' proxies (it frames them as independent resistance movements). At most, Iran could agree to \'de-escalatory influence\' language without verifiable dismantlement.',
        dealBreaker: false
      },
      {
        id: 8,
        text: 'Halt attacks on regional energy infrastructure',
        category: 'Military',
        status: 'PARTIAL',
        statusLabel: 'Ceasefire paused GCC attacks; Hormuz briefly closed after Beirut strikes',
        statusColor: '#f59e0b',
        probability30d: 60,
        probability60d: 50,
        probability90d: 42,
        probColor: '#f59e0b',
        detail: 'GCC-front energy infrastructure attacks are at zero since Apr 8 — the ceasefire is holding on this dimension. However, Iran briefly closed Hormuz after the Beirut bombardment, demonstrating that energy infrastructure stability is hostage to the Lebanon front. Probability is highest at 30d because the ceasefire directly addresses this; it decays because Lebanon escalation could trigger retaliatory Hormuz closures at any time. Iran views Hormuz leverage as its primary bargaining chip and will not permanently relinquish it without substantial sanctions relief.',
        dealBreaker: false
      },
      {
        id: 9,
        text: 'Reopen Strait of Hormuz',
        category: 'Military',
        status: 'OPEN',
        statusLabel: 'Strait open, transit normalized',
        statusColor: '#22c55e',
        probability30d: 68,
        probability60d: 52,
        probability90d: 45,
        probColor: '#f59e0b',
        detail: 'Hormuz is partially reopened at 4 transits/day — far below pre-war ~60 transits/day but a critical confidence signal. Iran framed reopening as \'coordinated passage\' (preserving its sovereignty claim, aligning with Iran demand #2). The brief closure after the Beirut strikes reveals the fragility: Hormuz is Iran\'s escalation lever and will be used reactively. Full normalization requires either a broader deal or sustained absence of provocations — neither is assured. Probability decays because each Lebanon escalation cycle resets Hormuz risk.',
        dealBreaker: false
      },
      {
        id: 10,
        text: 'Cap missile range and production',
        category: 'Military',
        status: 'NOT_MET',
        statusLabel: 'Iran: missiles are non-negotiable',
        statusColor: '#ef4444',
        probability30d: 2,
        probability60d: 4,
        probability90d: 6,
        probColor: '#ef4444',
        detail: 'Iran\'s ballistic missile program is its primary conventional deterrent and the only capability that can credibly threaten Israel and US regional bases. Iran considers missiles non-negotiable — they are the substitute for the air force Iran cannot build under sanctions. The 112 killed in Beirut reinforces Iran\'s argument that it needs missiles for deterrence against Israeli aggression. No Iranian negotiator can concede missile caps without equivalent Israeli/US disarmament commitments, which are not on the table.',
        dealBreaker: false
      },
      {
        id: 11,
        text: 'Missiles for self-defense only',
        category: 'Military',
        status: 'NOT_MET',
        statusLabel: 'No framework for defining or verifying \'self-defense\'',
        statusColor: '#ef4444',
        probability30d: 5,
        probability60d: 10,
        probability90d: 15,
        probColor: '#ef4444',
        detail: 'A \'self-defense only\' missile posture is definitionally unverifiable — any state claims its missiles are defensive. Iran already frames its arsenal as defensive. The demand is functionally a repackaging of missile caps. Modest probability increase at 90d reflects the possibility that Iran could agree to a declaratory policy shift (missiles explicitly for territorial defense) in exchange for sanctions relief, but without verification mechanisms this would be symbolic rather than substantive.',
        dealBreaker: false
      },
      {
        id: 12,
        text: 'Full sanctions relief (US concession in exchange)',
        category: 'Economic',
        status: 'NOT_MET',
        statusLabel: 'Iran rejects partial relief; full package not offered',
        statusColor: '#ef4444',
        probability30d: 3,
        probability60d: 10,
        probability90d: 18,
        probColor: '#ef4444',
        detail: 'This is listed as a US concession — something the US would offer in exchange for Iranian compliance on nuclear/military demands. Iran demands ALL sanctions removed (demands #4 and #5); the US has not offered any sanctions relief package yet. Congressional politics make full sanctions relief extremely difficult — any deal must survive potential Congressional review under INARA. Probability rises at 90d only if Islamabad talks produce a phased framework where initial sanctions relief is tied to verifiable nuclear steps.',
        dealBreaker: false
      },
      {
        id: 13,
        text: 'US support for Bushehr civilian nuclear program (US concession)',
        category: 'Nuclear',
        status: 'PARTIAL',
        statusLabel: 'Mentioned in talks but not formalized',
        statusColor: '#f59e0b',
        probability30d: 25,
        probability60d: 38,
        probability90d: 48,
        probColor: '#f97316',
        detail: 'Bushehr civilian support is the easiest US concession because it has precedent (Russia already operates Bushehr) and low proliferation risk (reactor-grade fuel, Russian fuel cycle). It serves as a face-saving mechanism for Iran — Tehran can claim the US recognized its civilian nuclear rights. Probability is moderate and rising because this is likely to be an early confidence-building concession in any deal framework. The main barrier is US domestic politics: supporting any Iranian nuclear activity is politically toxic even when technically benign.',
        dealBreaker: false
      },
      {
        id: 14,
        text: 'Remove snapback mechanism (US concession)',
        category: 'Diplomatic',
        status: 'NOT_MET',
        statusLabel: 'Not addressed in current negotiations',
        statusColor: '#ef4444',
        probability30d: 2,
        probability60d: 8,
        probability90d: 15,
        probColor: '#ef4444',
        detail: 'The UN snapback mechanism (UNSCR 2231) allows any JCPOA participant to reimpose UN sanctions. The US used it in 2020. Removing it requires UNSC action and European/Russian/Chinese agreement. This is a downstream demand that only becomes relevant if a comprehensive deal is near — it will not be addressed in the 2-week ceasefire window or in early-stage Islamabad talks. Probability rises at 90d only in scenarios where a full JCPOA-successor framework is being negotiated.',
        dealBreaker: false
      },
      {
        id: 15,
        text: 'Recognition of Israel\'s right to exist',
        category: 'Diplomatic',
        status: 'NOT_MET',
        statusLabel: 'Iran\'s ideological red line',
        statusColor: '#ef4444',
        probability30d: 0,
        probability60d: 1,
        probability90d: 1,
        probColor: '#ef4444',
        detail: 'Recognition of Israel is an ideological red line for the Islamic Republic — it is embedded in the revolutionary constitution and the regime\'s identity. No Iranian leader can concede this and survive politically. Even pragmatists like Rouhani or Zarif never approached this issue. This demand is either a maximalist opening position intended to be traded away, or a poison pill designed to make any deal impossible. Any viable deal must explicitly exclude this demand.',
        dealBreaker: false
      }
    ],
    iranDemands: [
      {
        id: 1,
        text: 'US guarantees non-aggression pact',
        category: 'Security',
        status: 'PARTIAL',
        statusLabel: 'Ceasefire in effect but conditional; no formal pact; drone violation',
        statusColor: '#f59e0b',
        probability30d: 20,
        probability60d: 28,
        probability90d: 35,
        probColor: '#ef4444',
        detail: 'The 2-week ceasefire is a de facto partial non-aggression commitment, but it falls far short of a formal pact. The drone incursion into Iranian airspace directly contradicts any non-aggression principle — Iran will cite this as evidence the US/Israel cannot be trusted even during a ceasefire. A formal non-aggression pact requires Senate ratification (treaty) or executive agreement (fragile, reversible by next administration). The Trump administration\'s track record of withdrawing from JCPOA makes any US guarantee structurally unreliable from Iran\'s perspective.',
        dealBreaker: true
      },
      {
        id: 2,
        text: 'Iran controls Strait of Hormuz (\'regulated passage\')',
        category: 'Security',
        status: 'PARTIAL',
        statusLabel: 'Iran \'coordinates\' transit per ceasefire; fragile',
        statusColor: '#f59e0b',
        probability30d: 55,
        probability60d: 42,
        probability90d: 38,
        probColor: '#f59e0b',
        detail: 'The ceasefire grants Iran a \'coordination\' role in Hormuz transit — a carefully ambiguous term that Iran reads as sovereignty recognition and the US reads as temporary operational arrangement. At 4 transits/day, Iran is demonstrating control while allowing limited commerce. Iran and Oman are imposing transit fees, establishing a financial precedent. Probability is highest at 30d because the ceasefire structure supports it; it decays because the US Navy will not accept permanent Iranian control, and any comprehensive deal will require freedom-of-navigation guarantees that conflict with Iran\'s sovereignty claim.',
        dealBreaker: false
      },
      {
        id: 3,
        text: 'Acceptance of Iran\'s right to uranium enrichment',
        category: 'Nuclear',
        status: 'CONTESTED',
        statusLabel: 'Farsi ceasefire text includes it; English omits it; Hegseth denies it',
        statusColor: '#f97316',
        probability30d: 30,
        probability60d: 38,
        probability90d: 45,
        probColor: '#f97316',
        detail: 'This is the mirror image of US demand #5 — the fundamental incompatibility. The Farsi ceasefire version includes enrichment recognition; the English version does not; Hegseth explicitly denies Iran has any enrichment right. This textual divergence is either intentional constructive ambiguity or a crisis waiting to happen. Iran considers enrichment an inalienable NPT right (Article IV). Any viable deal must find a formula that acknowledges Iran\'s NPT rights while imposing verifiable limitations — the JCPOA 3.67% cap model. Probability rises modestly because this compromise formula has historical precedent and both sides know it.',
        dealBreaker: true
      },
      {
        id: 4,
        text: 'Remove ALL primary US sanctions',
        category: 'Economic',
        status: 'NOT_MET',
        statusLabel: 'No sanctions relief offered',
        statusColor: '#ef4444',
        probability30d: 2,
        probability60d: 8,
        probability90d: 15,
        probColor: '#ef4444',
        detail: 'Primary sanctions (direct US-Iran trade restrictions) are the easier category to lift because they primarily affect bilateral commerce, which is minimal. However, many primary sanctions are codified in legislation (ISA, CISADA, ITRA) requiring Congressional action or complex presidential waiver processes. The Trump administration has shown no willingness to begin sanctions relief discussions. Probability rises at 90d only in a scenario where a comprehensive framework triggers phased relief, starting with humanitarian/energy carve-outs.',
        dealBreaker: false
      },
      {
        id: 5,
        text: 'Remove ALL secondary US sanctions',
        category: 'Economic',
        status: 'NOT_MET',
        statusLabel: 'No sanctions relief offered',
        statusColor: '#ef4444',
        probability30d: 1,
        probability60d: 5,
        probability90d: 10,
        probColor: '#ef4444',
        detail: 'Secondary sanctions (targeting third-country entities doing business with Iran) are the more powerful tool and the harder to lift. They give the US extraterritorial economic leverage — removing them means surrendering coercive capability. The China tariff threat (50% for Iran arms supply) demonstrates the US is EXPANDING secondary economic coercion, not reducing it. Removing secondary sanctions requires the US to accept that other nations will trade freely with Iran — politically impossible in the current US domestic environment.',
        dealBreaker: true
      },
      {
        id: 6,
        text: 'Terminate all UNSC resolutions against Iran',
        category: 'Diplomatic',
        status: 'NOT_MET',
        statusLabel: 'Not addressed in negotiations',
        statusColor: '#ef4444',
        probability30d: 0,
        probability60d: 2,
        probability90d: 5,
        probColor: '#ef4444',
        detail: 'UNSC resolutions require Security Council action and P5 consensus. The US and its allies control enough votes to block termination. This is a downstream demand that only becomes relevant in a comprehensive deal framework. Even JCPOA only SUSPENDED (not terminated) UNSC resolutions. Iran knows this demand is maximalist — it serves as a negotiating chip to be traded for other concessions. Near-zero probability at all horizons because UNSC action is structurally slow and politically blocked.',
        dealBreaker: false
      },
      {
        id: 7,
        text: 'Terminate all IAEA Board of Governors resolutions',
        category: 'Diplomatic',
        status: 'NOT_MET',
        statusLabel: 'Not addressed in negotiations',
        statusColor: '#ef4444',
        probability30d: 0,
        probability60d: 3,
        probability90d: 8,
        probColor: '#ef4444',
        detail: 'IAEA Board resolutions are technically easier to address than UNSC resolutions but still require multilateral consensus. Iran\'s cooperation with IAEA inspections could lead to \'closing the file\' on past issues, as partially achieved under JCPOA. This demand is linked to US demand #6 (IAEA access) — a trade is possible where Iran grants full access in exchange for resolution of outstanding IAEA concerns. Probability rises modestly at 90d because this is a natural component of any nuclear deal.',
        dealBreaker: false
      },
      {
        id: 8,
        text: 'Payment of war damages/reparations from US',
        category: 'Economic',
        status: 'NOT_MET',
        statusLabel: 'Not addressed; Hormuz transit fees serve as partial signal',
        statusColor: '#ef4444',
        probability30d: 1,
        probability60d: 2,
        probability90d: 3,
        probColor: '#ef4444',
        detail: 'The US has never paid war reparations to any adversary in the modern era — doing so would set a precedent with massive global implications. Iran and Oman imposing Hormuz transit fees is a creative workaround: extracting economic compensation without formal reparations. This demand is almost certainly a maximalist position intended to be traded away. The only scenario where it gains traction is if the US agrees to unfreeze Iranian assets held abroad (as was done in the 2016 settlement), which could be framed as reparations domestically in Iran.',
        dealBreaker: false
      },
      {
        id: 9,
        text: 'Withdrawal of ALL US combat forces from regional bases',
        category: 'Military',
        status: 'NOT_MET',
        statusLabel: 'Hegseth: \'We\'re not going anywhere\'',
        statusColor: '#ef4444',
        probability30d: 0,
        probability60d: 1,
        probability90d: 2,
        probColor: '#ef4444',
        detail: 'Hegseth\'s statement is unambiguous: US forces will not withdraw. The US maintains ~45,000 troops across Qatar (Al Udeid), Bahrain (Fifth Fleet), UAE, Kuwait, Iraq, and other regional installations. These bases predate the current conflict and serve broader US strategic interests (oil transit security, counterterrorism, China containment). Withdrawal would be perceived as strategic defeat. Near-zero probability at all time horizons. Iran likely knows this and uses it as a negotiating chip to extract concessions elsewhere.',
        dealBreaker: false
      },
      {
        id: 10,
        text: 'Cessation of war on ALL fronts (including Lebanon and Israeli operations)',
        category: 'Security',
        status: 'BLOCKED',
        statusLabel: 'Netanyahu rejected Lebanon inclusion; Vance agreed; 112 killed in Beirut',
        statusColor: '#7c3aed',
        probability30d: 3,
        probability60d: 8,
        probability90d: 12,
        probColor: '#ef4444',
        detail: 'This is structurally BLOCKED — not merely unmet. Netanyahu explicitly rejected extending ceasefire coverage to Lebanon; VP Vance publicly agreed with Netanyahu\'s position. The US-Iran ceasefire is therefore structurally incomplete by design: it covers the GCC/Gulf front but explicitly excludes the Lebanon/Israel front. 112 killed in Beirut during the ceasefire demonstrates this is not theoretical. Iran views the Lebanon front as part of the same war; the US/Israel view it as a separate conflict. This incompatibility is the single largest structural risk to ceasefire durability — Iran may conclude the ceasefire is a trap that allows Israel to destroy Hezbollah while Iran\'s hands are tied.',
        dealBreaker: true
      }
    ],
    ceasefire: {
      requiredThreshold: {
        minimumUS: 5,
        minimumIran: 4,
        rationale: 'A viable deal requires at minimum: (1) extended ceasefire, (2) some nuclear limitation formula, (3) enrichment cap framework, (4) IAEA access roadmap, (5) Hormuz normalization — 5 of 15 US demands in some form. For Iran: (1) non-aggression guarantee, (2) Hormuz sovereignty acknowledgment, (3) enrichment right recognition, (4) meaningful sanctions relief — 4 of 10 Iran demands. Below these thresholds, neither side\'s domestic politics permit signing. This is the minimum viable package, not the ideal outcome.',
        polymarketSignal: 'Polymarket at 100% ceasefire reflects market confidence that the 2-week TACTICAL pause holds — not that a comprehensive deal is reached. The $225M volume indicates high conviction in the pause but the 94% \'conflict ends\' contract conflates the pause with resolution. Sophisticated assessment: the pause survives its 2-week window with ~75% probability; a comprehensive deal within 90 days has ~22% probability.'
      },
      currentMet: {
        us: 5,
        iran: 3
      },
      gap: {
        us: 0,
        iran: 1
      },
      currentDay: 'DAY 269',
      status: 'No new ceasefire agreement reported; major US and Israeli strikes are paused, but the conflict remains unresolved and intermittent strikes and maritime confrontations continue.'
    },
    compromiseZone: {
      headline: 'Narrow but Real: A JCPOA-Plus Framework Exists If Both Sides Accept Asymmetric Concessions',
      probability: 22,
      probColor: '#f97316',
      timeHorizon: '60–90 days for framework agreement; 6–12 months for implementation',
      minimumViableDeal: {
        title: 'The Islamabad Framework: JCPOA-Plus with Gulf Security Architecture',
        usConcessions: ['Recognize Iran\'s right to enrich uranium up to 3.67% LEU under continuous IAEA monitoring — replicating JCPOA Article IV language', 'Phase 1 sanctions relief: unfreeze $6–10B in Iranian assets held in South Korea, Japan, and Iraq within 60 days of verified nuclear compliance', 'Phase 2 sanctions relief: remove secondary sanctions on Iranian oil exports to Asian buyers (China, India, South Korea) within 180 days', 'Support Bushehr civilian reactor operations including Russian fuel supply chain', 'Executive agreement on non-aggression (not Senate treaty — preserves presidential flexibility) with 5-year renewal clause', 'Accept Iran\'s \'coordination role\' in Hormuz transit as face-saving formula for both sides'],
        iranConcessions: ['Cap enrichment at 3.67% LEU with all 60% HEU stockpile transferred to IAEA custody in Kazakhstan within 90 days', 'Grant IAEA Additional Protocol access to all declared sites plus managed access to military sites with 24-day notice (JCPOA formula)', 'Formal reaffirmation of NPT commitments and fatwa against nuclear weapons in a new UN-registered instrument', 'Verifiable reduction in ballistic missile deployments within 150km of GCC borders (not a cap on development — a deployment zone restriction)', 'Commitment to \'de-escalatory influence\' on Houthi Red Sea operations (not dismantlement — influence language)', 'Normalize Hormuz transit to 30+ transits/day within 30 days of ceasefire extension'],
        mustExclude: ['Lebanon/Israel front — Netanyahu controls this variable and has explicitly rejected inclusion; any attempt to bundle it will kill the deal', 'Israel recognition — ideological red line that Iran cannot cross; including it is a deal-killer by design', 'Full nuclear dismantlement — Iran will never agree; the US must accept limitations over elimination', 'US troop withdrawal — Hegseth\'s position is firm and non-negotiable; Iran must accept continued US regional presence', 'War reparations — no precedent exists; Hormuz transit fees serve as the de facto workaround', 'UNSC resolution termination — requires multilateral process incompatible with bilateral deal timeline'],
        faceSavingMechanism: 'The US claims: \'Iran agreed to cap enrichment, transfer HEU, and accept full IAEA inspections — we achieved what JCPOA could not.\' Iran claims: \'The US recognized our inalienable right to enrichment, lifted sanctions, and signed a non-aggression pact — we achieved what decades of resistance demanded.\' Both are technically true. The deal succeeds because each side can accurately describe the same agreement in ways that satisfy domestic audiences. Pakistan, as broker, takes credit for preventing nuclear war. China quietly benefits from reopened oil trade.'
      },
      blockers: [
        {
          blocker: 'Lebanon Front Structural Incompatibility',
          severity: 'Critical',
          severityColor: '#ef4444',
          resolution: 'De-link Lebanon from Iran-US negotiations entirely. Establish a separate Israel-Lebanon track (potentially French/Egyptian mediated). Iran must accept that it cannot protect Hezbollah through the US-Iran channel. This is the hardest pill for Tehran — it means accepting the ceasefire is a partial arrangement that leaves its most important ally exposed.'
        },
        {
          blocker: 'Enrichment Binary: US Demands Zero vs. Iran Demands Recognition',
          severity: 'Critical',
          severityColor: '#ef4444',
          resolution: 'Reframe from binary (yes/no enrichment) to graduated (how much, under what verification). The JCPOA 3.67% formula is the only proven template. Requires the US to publicly walk back Hegseth\'s \'no enrichment\' position — politically costly but necessary. A quiet shift from \'end enrichment\' to \'verifiable enrichment limitations\' is the only viable path.'
        },
        {
          blocker: 'Ceasefire Text Divergence (Farsi vs. English)',
          severity: 'Critical',
          severityColor: '#ef4444',
          resolution: 'The Islamabad talks must produce a SINGLE authoritative text in both languages with certified translation. The current ambiguity is a ticking bomb — it either gets resolved diplomatically or it detonates when implementation begins. Pakistan\'s role as honest broker is critical here.'
        },
        {
          blocker: 'Drone Incursion Precedent',
          severity: 'Major',
          severityColor: '#f97316',
          resolution: 'US/Israel must cease surveillance overflights of Iranian territory during the ceasefire period. Iran will use the drone incident to resist IAEA access (\'you already spy on us from the air\'). A formal no-overflight commitment during negotiations would rebuild trust, but US/Israeli intelligence agencies will resist losing collection capabilities.'
        },
        {
          blocker: 'China Tariff Escalation Complicating Sanctions Relief',
          severity: 'Major',
          severityColor: '#f97316',
          resolution: 'The 50% tariff threat on China creates a parallel escalation track that intersects with Iran negotiations. If China retaliates, the US will be fighting economic wars on two fronts, potentially making Iran deal more attractive (resolve one front). If China complies, Iran loses a key supplier and economic lifeline, weakening its negotiating position. Resolution depends on US-China dynamics outside the Iran channel.'
        },
        {
          blocker: 'US Domestic Politics — Congressional Review',
          severity: 'Moderate',
          severityColor: '#f59e0b',
          resolution: 'Any deal involving sanctions relief triggers INARA review. The Trump administration could use executive orders for initial relief (asset unfreezes, waiver renewals) to avoid Congressional veto. But this makes the deal structurally fragile — reversible by any future president, which is exactly why Iran distrusts US commitments.'
        }
      ],
      scenarios: [
        {
          name: 'Ceasefire Extends, No Comprehensive Deal',
          probability: 42,
          color: '#f59e0b',
          description: 'The 2-week ceasefire is renewed for another 2–4 weeks. Islamabad talks continue but produce only incremental confidence-building measures (prisoner exchanges, humanitarian corridors, Hormuz transit increases). No breakthrough on nuclear or sanctions issues. Lebanon front remains active. This is the status quo trajectory — a frozen conflict with periodic renewals.',
          marketImpact: 'Brent stabilizes $92–98 range. VIX drifts to 18–20. Markets price in indefinite managed tension. Oil premiums shrink modestly. Equities recover 3–5% as worst-case scenarios fade.'
        },
        {
          name: 'Framework Agreement (JCPOA-Plus)',
          probability: 18,
          color: '#22c55e',
          description: 'Islamabad talks produce a surprise framework agreement within 60 days. Both sides accept the minimum viable deal: enrichment caps, IAEA access, phased sanctions relief, non-aggression executive agreement. Lebanon is explicitly excluded. Implementation timeline is 6–12 months. Pakistan and Oman are guarantors.',
          marketImpact: 'Brent drops to $78–85 on supply normalization expectations. VIX falls to 14–16. S&P rallies 8–12%. Defense stocks decline. Iranian oil futures emerge. Gulf sovereign wealth funds increase equity allocations.'
        },
        {
          name: 'Ceasefire Collapses, War Resumes',
          probability: 25,
          color: '#ef4444',
          description: 'A triggering event — major Lebanon escalation, Iranian nuclear provocation, Hormuz incident, or assassination — collapses the ceasefire before Apr 21. Both sides blame the other. Military operations resume within 48–72 hours. Hormuz fully closes. This scenario is driven by the four active violations accumulating rather than any single event.',
          marketImpact: 'Brent spikes to $115–130. VIX surges above 35. S&P drops 8–15%. Gold breaks $2,800. Shipping insurance rates triple. Global recession probability rises to 45%.'
        },
        {
          name: 'Frozen Conflict (Korea-Model)',
          probability: 12,
          color: '#f97316',
          description: 'Neither war nor peace. The ceasefire becomes a permanent armistice without a peace deal. Hormuz operates at reduced capacity indefinitely. Sanctions remain. Nuclear program continues under ambiguous constraints. Both sides maintain military postures. Occasional flare-ups are managed through back-channel communication. This becomes the \'new normal\' — structurally unstable but persistent.',
          marketImpact: 'Brent settles at $95–105 permanently elevated baseline. Markets adapt with a \'war premium\' of 8–12% on energy. VIX normalizes at 20–22. Regional economies restructure around reduced Hormuz throughput.'
        },
        {
          name: 'Escalation to Regional War',
          probability: 3,
          color: '#7c3aed',
          description: 'Ceasefire collapse leads to wider regional conflict involving direct Israel-Iran engagement, potential US strikes on Iranian nuclear facilities, and activation of all proxy fronts simultaneously. This is the tail risk scenario — unlikely but catastrophic. Triggered by either a nuclear revelation (Iran breakout attempt) or a mass casualty event that makes de-escalation politically impossible.',
          marketImpact: 'Brent exceeds $150. Global oil supply disrupted by 15–20%. VIX above 50. S&P drops 20–30%. Gold above $3,200. Global recession. Potential disruption to 30% of world oil transit through Hormuz.'
        }
      ],
      note: 'No active ceasefire or talks are reported, and the public demands currently diverge sharply. A potential compromise would require verifiable limits on Iran’s nuclear activity and regional attacks alongside a halt or pause in strikes and credible protections for shipping; no such framework is established today.'
    },
    chinaFactor: {
      headline: 'Beijing Calculates: 50% Tariff Pain vs. Strategic Foothold in Iran — Revealed Preference Is to Absorb and Delay',
      probability: 18,
      probColor: '#ef4444',
      gameState: {
        usPosition: 'The US is leveraging its dominant position in global financial infrastructure to coerce China into cutting Iran\'s military supply chain. The 50% tariff threat is layered on top of existing trade tensions — it is not an isolated demand but an escalation in an ongoing economic confrontation. The US calculates that China values access to US/Western markets more than its Iran relationship. This is a credible threat: 50% tariffs on Chinese goods would cost Beijing an estimated $180–250B in annual trade volume.',
        chinaPosition: 'China imports ~70% of its crude oil through Hormuz and has deployed special envoy Jun Zhai to signal diplomatic engagement. Beijing\'s strategic interest is stability — it needs Hormuz open and oil flowing. However, China has NOT deployed concrete economic leverage (no Treasury dumps, no CNY weaponization, no rare earth restrictions), suggesting it is reserving escalation options rather than matching US pressure.',
        chinaRevealedStrategy: 'China\'s revealed preference through Day 42 is: maintain Iran arms/tech supply, issue rhetorical condemnations of US tariff threats, avoid direct economic retaliation, and position itself as a peace mediator. This is a \'hedge and delay\' strategy — China is betting that US attention will fragment across multiple fronts (Iran, trade war, domestic politics) and the tariff threat will not be fully implemented or enforced. Beijing is also calculating that Iran needs Chinese supply regardless of US pressure, giving China leverage over both parties.',
        equilibrium: 'The Nash equilibrium in this game is a mixed strategy: China partially reduces visible military transfers to Iran (satisfying US optics) while maintaining dual-use technology and energy trade through intermediaries and shell companies. The US partially implements tariffs (demonstrating resolve) without reaching the full 50% threshold. Neither side fully cooperates or fully defects. This \'managed non-compliance\' equilibrium is unstable but self-reinforcing in the short term.',
        implication: 'For the ceasefire: China\'s hedge-and-delay strategy means Iran retains access to Chinese military technology and dual-use goods throughout the negotiation period — reducing Iran\'s urgency to make concessions. For oil markets: China\'s continued engagement with Iran provides a floor under Iranian oil exports (~1.2M bpd to China), limiting the effectiveness of US sanctions pressure. For the broader conflict: China becomes a shadow party to any deal — its compliance or non-compliance with sanctions determines Iran\'s economic baseline and therefore Iran\'s willingness to negotiate.'
      },
      scenarios: [
        {
          name: 'China Complies (Cuts Iran Supply)',
          probability: 18,
          color: '#22c55e',
          ceasefire_impact: 'Iran loses its primary military resupply channel and key economic partner. Tehran\'s negotiating position weakens significantly — sanctions bite harder, missile resupply halts, and economic pressure mounts. Paradoxically, this INCREASES ceasefire probability because Iran has fewer options and stronger incentives to negotiate. However, it also increases the risk of an Iranian \'desperation move\' (nuclear breakout, Hormuz full closure) if Tehran concludes it is being cornered.',
          brent_impact: 'Brent drops $5–8 to $90–93 range as market prices in reduced Iran supply and increased compliance with sanctions. However, Chinese demand for alternative suppliers (Saudi, UAE, Iraq) increases, partially offsetting the decline.'
        },
        {
          name: 'China Absorbs Tariff, Maintains Iran Supply',
          probability: 45,
          color: '#f59e0b',
          ceasefire_impact: 'Iran retains its economic and military lifeline. Tehran can negotiate from a position of relative strength — sanctions are partially circumvented, missiles are resupplied, and oil revenues continue flowing through Chinese channels. The ceasefire holds but Iran feels less urgency to make nuclear concessions. Negotiations drag on. The US is forced to choose between escalating against both China AND Iran simultaneously or accepting a weaker deal.',
          brent_impact: 'Brent remains elevated at $96–102. Chinese tariff absorption adds cost friction to global trade, increasing manufacturing input costs. Oil market sees continued Iranian supply to China (~1.2M bpd) but restricted access to Western markets.'
        },
        {
          name: 'Partial Compliance (Managed Non-Compliance)',
          probability: 30,
          color: '#f97316',
          ceasefire_impact: 'The most likely equilibrium. China reduces visible military transfers (surface-to-air missile components, drone parts) while maintaining dual-use technology, energy trade, and financial channels through intermediaries. The US partially implements tariffs (20–30% vs. threatened 50%). Both sides save face. Iran retains enough Chinese support to sustain but not enough to feel fully secure — creating moderate pressure to negotiate without desperation.',
          brent_impact: 'Brent stabilizes at $94–99. Market uncertainty about enforcement creates a volatility premium. Sanctions evasion continues but at reduced volume. Oil traders price in \'partial compliance\' discount.'
        },
        {
          name: 'China Retaliates (Escalatory Spiral)',
          probability: 7,
          color: '#ef4444',
          ceasefire_impact: 'China retaliates against 50% tariff with counter-tariffs, Treasury sales, or rare earth restrictions. US-China economic war escalates, consuming US diplomatic bandwidth and reducing focus on Iran. Paradoxically, ceasefire may hold longer because the US needs to resolve one front before opening another. But Iran could exploit US distraction to advance nuclear program or test ceasefire boundaries.',
          brent_impact: 'Brent spikes to $105–115 on dual-crisis risk premium. Global trade disruption amplifies energy cost pass-through. Recession probability increases to 35–40%. Markets price in multi-front economic conflict.'
        }
      ],
      note: 'China’s current mediation activity, oil purchases, and sanctions posture cannot be verified from the available information. Its potential leverage through trade and diplomatic channels remains relevant, but no specific tariff, oil, or sanctions move is confirmed today.'
    },
    violationImpact: [
      {
        violation: 'Israel bombarding Lebanon (112 killed in Beirut during ceasefire)',
        impact: 'Directly undermines Iran\'s demand #10 (all fronts ceasefire) which is already BLOCKED by Netanyahu/Vance agreement. Iran briefly closed Hormuz in response, demonstrating that Lebanon escalation has immediate spillover to Gulf stability. The 112 casualties provide Iran rhetorical ammunition to frame the ceasefire as one-sided — Tehran is restrained while its allies are destroyed. This is the single highest-impact violation because it validates Iranian hardliners who argue the ceasefire is a trap.',
        ceasefireRisk: 'High',
        riskColor: '#ef4444',
        demandAffected: 'Iran #10 (all fronts ceasefire) — BLOCKED; also destabilizes US #8 (energy infrastructure) and US #9 (Hormuz) through reactive Iranian escalation',
        note: 'With no ceasefire in force, a new strike or attack would intensify the existing escalation rather than constitute a formal ceasefire breach. A verified tanker or energy-site hit could further disrupt shipping and lift oil risk premiums, while prompting additional military responses.'
      },
      {
        violation: 'Drone incursion into Iranian airspace (US/Israeli origin)',
        impact: 'Directly violates any non-aggression principle and undermines Iran\'s demand #1 (non-aggression pact). From Tehran\'s perspective, a drone in sovereign airspace during a ceasefire is an act of war — whether surveillance or armed. This violation gives Iran justification to resist IAEA inspections (\'you use inspections as cover for intelligence collection\'), block progress on US demand #6, and question whether any US security guarantee is credible. The drone incident may be intentional sabotage by elements opposed to the ceasefire (Israeli intelligence or US hardliners).',
        ceasefireRisk: 'High',
        riskColor: '#ef4444',
        demandAffected: 'Iran #1 (non-aggression pact) — undermined; also poisons US #6 (IAEA access) by linking inspections to espionage'
      },
      {
        violation: 'US denial of Iran\'s enrichment right (Hegseth statement vs. Farsi ceasefire text)',
        impact: 'Creates a textual and political crisis at the heart of the ceasefire. The Farsi version of the ceasefire text — the version Iran\'s domestic audience has seen — includes enrichment recognition. Hegseth\'s public denial means either (a) the US is reneging on a commitment Iran believes was made, or (b) the two sides signed different agreements. Either interpretation is devastating for trust. This violation blocks progress on Iran demand #3 and US demand #5 simultaneously — the fundamental nuclear incompatibility. If not resolved in the Islamabad talks, this becomes the most likely cause of ceasefire collapse.',
        ceasefireRisk: 'High',
        riskColor: '#ef4444',
        demandAffected: 'Iran #3 (enrichment right) — CONTESTED; US #5 (end enrichment) — creates irreconcilable contradiction between the two positions'
      },
      {
        violation: 'US 50% tariff threat on China for Iran arms supply',
        impact: 'Opens a second front in the conflict — US vs. China economic warfare layered on top of US vs. Iran military confrontation. The tariff threat signals US willingness to use economic weapons against third parties to isolate Iran. For the ceasefire: if China complies, Iran\'s negotiating position weakens (higher urgency to deal); if China absorbs, Iran maintains leverage (lower urgency). The tariff threat also signals to Iran that the US is pursuing maximum pressure strategy even during the ceasefire — undermining the \'good faith negotiation\' premise. The risk is that China views this as part of a broader US containment strategy and retaliates, creating a multi-front economic crisis that destabilizes global markets.',
        ceasefireRisk: 'Medium',
        riskColor: '#f59e0b',
        demandAffected: 'Iran #4/#5 (sanctions removal) — US expanding sanctions regime makes removal less likely; also affects China\'s role as potential peace mediator (Chatham House assessment)'
      }
    ],
    summaryKpis: [
      {
        label: 'Brent',
        value: '$90.33',
        detail: 'Live KPI',
        color: '#22c55e'
      },
      {
        label: 'Hormuz',
        value: 'CONTESTED',
        detail: 'Daily transits: N/A',
        color: '#ef4444'
      }
    ],
    bottomLine: 'The Iran-US ceasefire is a genuine but fragile tactical achievement — the first pause in 42 days of active conflict. Polymarket\'s 100% confidence reflects the narrow truth that the GCC-front pause is holding on Day 3. But this number masks four compounding violations that are eroding the ceasefire\'s structural integrity from within. The Lebanon front remains an active war zone with 112 killed in Beirut, and Netanyahu\'s explicit rejection of ceasefire coverage — endorsed by VP Vance — means the ceasefire is structurally incomplete by design. The enrichment text divergence (Farsi vs. English) is a crisis deferred, not resolved. The drone incursion poisons the trust environment. And the China tariff ultimatum opens a second-order game that could either accelerate a deal (if China complies, weakening Iran) or entrench the stalemate (if China absorbs, sustaining Iran). The compromise zone is narrow but real: a JCPOA-Plus framework with enrichment caps at 3.67%, IAEA access, phased sanctions relief, and a non-aggression executive agreement — explicitly excluding Lebanon, Israel recognition, full dismantlement, and troop withdrawal. This deal has approximately a 22% probability of materializing within 90 days. The more likely outcome (42%) is an indefinite series of ceasefire renewals without a comprehensive deal — a managed stalemate that keeps Brent in the $92–98 corridor and leaves all fundamental issues unresolved. The 28% collapse probability is not trivial: each day the four violations accumulate without resolution, the ceasefire\'s load-bearing capacity diminishes. The analytical bottom line: this is a ceasefire in search of a peace process, not a peace process producing a ceasefire. The Islamabad talks must bridge the enrichment gap and produce a single authoritative text within the 12 remaining days of the pause, or the window closes and both sides return to their pre-April 7 postures.',
    sources: [
      {
        name: 'Polymarket — Iran-US Ceasefire Contract',
        url: 'https://polymarket.com/event/iran-us-ceasefire'
      },
      {
        name: 'Reuters — Pakistan Brokers Iran-US Ceasefire',
        url: 'https://www.reuters.com/world/middle-east/'
      },
      {
        name: 'Al Jazeera — Lebanon Bombardment During Ceasefire',
        url: 'https://www.aljazeera.com/news/middle-east'
      },
      {
        name: 'Chatham House — China Lacks Security Umbrella for Middle East',
        url: 'https://www.chathamhouse.org/publications'
      },
      {
        name: 'IAEA — Iran Nuclear Program Reports',
        url: 'https://www.iaea.org/newscenter/focus/iran'
      },
      {
        name: 'US Department of Defense — Hegseth Statements',
        url: 'https://www.defense.gov/News/'
      },
      {
        name: 'Arms Control Association — JCPOA Reference',
        url: 'https://www.armscontrol.org/factsheets/iran-nuclear-agreement'
      },
      {
        name: 'CSIS — Iran Ballistic Missile Program',
        url: 'https://www.csis.org/programs/missile-defense-project'
      },
      {
        name: 'Brent Crude Futures — ICE',
        url: 'https://www.ice.com/products/219/Brent-Crude-Futures'
      },
      {
        name: 'CBOE — VIX Index',
        url: 'https://www.cboe.com/tradable_products/vix/'
      }
    ]
  },


};


// Legacy compatibility: expose MARKET_DATA as an alias
const MARKET_DATA = {
  labels: DASHBOARD_DATA.chartData.labels,
  brent:  DASHBOARD_DATA.chartData.brent,
  vix:    DASHBOARD_DATA.chartData.vix,
  hyg:    DASHBOARD_DATA.chartData.hyg,
  sp500:  DASHBOARD_DATA.chartData.sp500,
  taco:   DASHBOARD_DATA.chartData.taco
};