'use client';

import Link from 'next/link';

export default function Architecture() {
  return (
    <div className="min-h-screen bg-white">
      <header className="border-b border-gray-200 bg-white sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center gap-4">
            <Link href="/" className="text-blue-600 hover:text-blue-700">
              ← Back
            </Link>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">System Architecture</h1>
              <p className="text-sm text-gray-500">Infrastructure overview and data flow</p>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Architecture Diagram */}
        <div className="mb-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4">System Architecture</h2>
          <div className="bg-white border border-gray-200 rounded-lg p-8">
            <div className="space-y-8">
              {/* Layer 1: Intelligence */}
              <div>
                <h3 className="font-bold text-blue-600 mb-4">📊 Intelligence Layer</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <div className="font-bold text-sm text-gray-900 mb-2">
                      Chart Champions
                    </div>
                    <div className="text-xs text-gray-600">
                      • YouTube transcript extraction
                      <br />
                      • Signal extraction pipeline
                      <br />
                      • Price level identification
                      <br />
                      • Sentiment analysis
                    </div>
                  </div>
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <div className="font-bold text-sm text-gray-900 mb-2">
                      Twitter Monitor
                    </div>
                    <div className="text-xs text-gray-600">
                      • Bird CLI integration
                      <br />
                      • Account monitoring
                      <br />
                      • Sentiment tracking
                      <br />
                      • Signal aggregation
                    </div>
                  </div>
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <div className="font-bold text-sm text-gray-900 mb-2">
                      Research Brief
                    </div>
                    <div className="text-xs text-gray-600">
                      • Daily market summary
                      <br />
                      • Pattern recognition
                      <br />
                      • News aggregation
                      <br />
                      • Risk assessment
                    </div>
                  </div>
                </div>
              </div>

              {/* Arrow */}
              <div className="flex justify-center">
                <div className="text-2xl text-gray-400">↓</div>
              </div>

              {/* Layer 2: Signal Processing */}
              <div>
                <h3 className="font-bold text-green-600 mb-4">🧠 Signal Processing</h3>
                <div className="bg-green-50 border border-green-200 rounded-lg p-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <div className="font-bold text-sm text-gray-900 mb-2">
                        Signal Integration Module
                      </div>
                      <div className="text-xs text-gray-600">
                        • chart_champions_signals.py
                        <br />
                        • Validates trades against signals
                        <br />
                        • Checks price vs key levels (±2%)
                        <br />
                        • Confirms sentiment alignment
                        <br />
                        • Direction match verification
                      </div>
                    </div>
                    <div>
                      <div className="font-bold text-sm text-gray-900 mb-2">
                        State Management
                      </div>
                      <div className="text-xs text-gray-600">
                        • memory/chart-champions-signals.json
                        <br />
                        • agents/state/&#123;agent&#125;-state.json
                        <br />
                        • Persistent signal storage
                        <br />
                        • Trade history tracking
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Arrow */}
              <div className="flex justify-center">
                <div className="text-2xl text-gray-400">↓</div>
              </div>

              {/* Layer 3: Trading Agents */}
              <div>
                <h3 className="font-bold text-purple-600 mb-4">🤖 Trading Agents</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
                    <div className="font-bold text-sm text-gray-900 mb-2">
                      Daniel (BTC)
                    </div>
                    <div className="text-xs text-gray-600">
                      • Chart Champions strategy
                      <br />
                      • Signal validation before trades
                      <br />
                      • 20x leverage
                      <br />
                      • $7-10 position sizes
                      <br />
                      • 75% integration complete
                    </div>
                  </div>
                  <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
                    <div className="font-bold text-sm text-gray-900 mb-2">
                      Scout (ETH)
                    </div>
                    <div className="text-xs text-gray-600">
                      • Independent Learner
                      <br />
                      • Pattern recognition
                      <br />
                      • 20x leverage
                      <br />
                      • $7-10 position sizes
                      <br />
                      • Expansion pending
                    </div>
                  </div>
                  <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
                    <div className="font-bold text-sm text-gray-900 mb-2">
                      Oracle (SOL)
                    </div>
                    <div className="text-xs text-gray-600">
                      • Hybrid specialist
                      <br />
                      • Multi-signal approach
                      <br />
                      • 20x leverage
                      <br />
                      • $7-10 position sizes
                      <br />
                      • Expansion pending
                    </div>
                  </div>
                </div>
              </div>

              {/* Arrow */}
              <div className="flex justify-center">
                <div className="text-2xl text-gray-400">↓</div>
              </div>

              {/* Layer 4: Execution */}
              <div>
                <h3 className="font-bold text-orange-600 mb-4">⚡ Execution Layer</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
                    <div className="font-bold text-sm text-gray-900 mb-2">
                      Hyperliquid API
                    </div>
                    <div className="text-xs text-gray-600">
                      • Perpetual futures (BTC, ETH, SOL)
                      <br />
                      • Signal-based timeout (8-10s)
                      <br />
                      • Position management
                      <br />
                      • Real-time P&L tracking
                    </div>
                  </div>
                  <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
                    <div className="font-bold text-sm text-gray-900 mb-2">
                      Automation
                    </div>
                    <div className="text-xs text-gray-600">
                      • AUTONOMOUS-TRADING-LOOP.sh
                      <br />
                      • 30-minute intervals (cron)
                      <br />
                      • Circuit breaker protection
                      <br />
                      • Telegram notifications
                    </div>
                  </div>
                </div>
              </div>

              {/* Arrow */}
              <div className="flex justify-center">
                <div className="text-2xl text-gray-400">↓</div>
              </div>

              {/* Layer 5: Monitoring */}
              <div>
                <h3 className="font-bold text-red-600 mb-4">📡 Monitoring & Alerts</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                    <div className="font-bold text-sm text-gray-900 mb-2">
                      Trade Logging
                    </div>
                    <div className="text-xs text-gray-600">
                      • agents/logs/&#123;agent&#125;-trades.log
                      <br />
                      • State files with timestamps
                      <br />
                      • Complete audit trail
                    </div>
                  </div>
                  <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                    <div className="font-bold text-sm text-gray-900 mb-2">
                      Circuit Breaker
                    </div>
                    <div className="text-xs text-gray-600">
                      • Drawdown monitoring
                      <br />
                      • Emergency shutdown
                      <br />
                      • Risk management
                    </div>
                  </div>
                  <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                    <div className="font-bold text-sm text-gray-900 mb-2">
                      Telegram Alerts
                    </div>
                    <div className="text-xs text-gray-600">
                      • Position open/close
                      <br />
                      • P&L updates
                      <br />
                      • System status
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Technical Details */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white border border-gray-200 rounded-lg p-6">
            <h3 className="font-bold text-gray-900 mb-4">Technology Stack</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Trading Platform</span>
                <span className="font-medium text-gray-900">Hyperliquid</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Language</span>
                <span className="font-medium text-gray-900">Python 3.11</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Automation</span>
                <span className="font-medium text-gray-900">Cron + Bash</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Dashboard</span>
                <span className="font-medium text-gray-900">Next.js + Tailwind</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Browser Automation</span>
                <span className="font-medium text-gray-900">OpenClaw Browser</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Twitter</span>
                <span className="font-medium text-gray-900">Bird CLI</span>
              </div>
            </div>
          </div>

          <div className="bg-white border border-gray-200 rounded-lg p-6">
            <h3 className="font-bold text-gray-900 mb-4">Performance Tracking</h3>
            <div className="space-y-3 text-sm">
              <div>
                <div className="text-gray-600 mb-1">Uptime Monitoring</div>
                <div className="text-xs text-gray-500">
                  Cron loop runs every 30 minutes. Logs track execution time and errors.
                </div>
              </div>
              <div>
                <div className="text-gray-600 mb-1">P&L Calculation</div>
                <div className="text-xs text-gray-500">
                  Real-time via Hyperliquid API. Unrealized P&L updated on every check.
                </div>
              </div>
              <div>
                <div className="text-gray-600 mb-1">Win Rate Analysis</div>
                <div className="text-xs text-gray-500">
                  Calculated after 10+ closed trades. Target: 55%+ for profitability.
                </div>
              </div>
              <div>
                <div className="text-gray-600 mb-1">Strategy Efficiency</div>
                <div className="text-xs text-gray-500">
                  Signal hit rate, entry timing, position sizing optimization.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
