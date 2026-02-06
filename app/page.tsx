'use client';

import { useEffect, useState } from 'react';

interface Position {
  symbol: string;
  size: number;
  entry: number;
  value: number;
  pnl: number;
  leverage: number;
}

interface Trade {
  timestamp: string;
  agent: string;
  symbol: string;
  action: string;
  size?: number;
  entry_price?: number;
  exit_price?: number;
  pnl?: number;
  leverage?: number;
}

interface TradeHistory {
  trades: Trade[];
  total_trades: number;
  timestamp: string;
}

interface FundData {
  balance: {
    total: number;
    inPositions: number;
    withdrawable: number;
  };
  positions: {
    daniel: Position | null;
    scout: Position | null;
    oracle: Position | null;
  };
  metrics: {
    totalPnL: number;
    pnlPercent: number;
    activePositions: number;
    activeAgents: number;
  };
  timestamp: string;
}

export default function Dashboard() {
  const [data, setData] = useState<FundData | null>(null);
  const [trades, setTrades] = useState<TradeHistory | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    try {
      const [fundRes, tradesRes] = await Promise.all([
        fetch('/fund-data.json?t=' + Date.now()),
        fetch('/trade-history.json?t=' + Date.now())
      ]);
      const fundData = await fundRes.json();
      const tradesData = await tradesRes.json();
      setData(fundData);
      setTrades(tradesData);
      setLoading(false);
    } catch (error) {
      console.error('Failed to fetch data:', error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
    const interval = setInterval(fetchData, 10000); // Update every 10s
    return () => clearInterval(interval);
  }, []);

  if (loading || !data) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Loading fund data...</p>
        </div>
      </div>
    );
  }

  const agents = [
    {
      name: 'Daniel',
      strategy: 'Chart Champions Integration',
      symbol: 'BTC-PERP',
      position: data.positions.daniel,
      capital: 50,
      description: 'Validates all trades against Chart Champions YouTube analysis. Checks current price vs key support/resistance levels (±2%), confirms sentiment alignment, and ensures direction matches market structure before entry. Uses 20x leverage with -3% stop loss and +6% take profit targets.'
    },
    {
      name: 'Scout',
      strategy: 'Independent Pattern Recognition',
      symbol: 'ETH-PERP',
      position: data.positions.scout,
      capital: 50,
      description: 'Analyzes price action independently without external signals. Identifies patterns, momentum shifts, and entry opportunities based on technical analysis. Uses 20x leverage with dynamic risk management and position sizing based on market conditions.'
    },
    {
      name: 'Oracle',
      strategy: 'Multi-Signal Hybrid',
      symbol: 'SOL-PERP',
      position: data.positions.oracle,
      capital: 50,
      description: 'Combines multiple data sources including fundamentals, technicals, and on-chain metrics. Aggregates signals from various intelligence systems and uses weighted consensus for trade decisions. Risk-adjusted positioning with 20x leverage.'
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="border-b border-gray-200 bg-white sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                Basel Hedge Fund
              </h1>
              <p className="text-sm text-gray-500 mt-1">
                Autonomous Multi-Agent Trading System
              </p>
            </div>
            <div className="text-right">
              <div className="text-sm text-gray-500">Total AUM</div>
              <div className="text-3xl font-bold text-gray-900">
                ${data.balance.total.toFixed(2)}
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
            <div className="text-sm text-gray-500 mb-2">24h P&L</div>
            <div
              className={`text-3xl font-bold ${
                data.metrics.totalPnL >= 0 ? 'text-green-600' : 'text-red-600'
              }`}
            >
              {data.metrics.totalPnL >= 0 ? '+' : ''}$
              {data.metrics.totalPnL.toFixed(2)}
            </div>
            <div className="text-xs text-gray-400 mt-1">
              {data.metrics.pnlPercent >= 0 ? '+' : ''}
              {data.metrics.pnlPercent.toFixed(2)}%
            </div>
          </div>

          <div className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
            <div className="text-sm text-gray-500 mb-2">Win Rate</div>
            <div className="text-3xl font-bold text-gray-900">--</div>
            <div className="text-xs text-gray-400 mt-1">Awaiting closed trades</div>
          </div>

          <div className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
            <div className="text-sm text-gray-500 mb-2">Active Agents</div>
            <div className="text-3xl font-bold text-blue-600">
              {data.metrics.activeAgents}
            </div>
            <div className="text-xs text-gray-400 mt-1">All operational</div>
          </div>

          <div className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
            <div className="text-sm text-gray-500 mb-2">Open Positions</div>
            <div className="text-3xl font-bold text-gray-900">
              {data.metrics.activePositions}
            </div>
            <div className="text-xs text-gray-400 mt-1">Live trading</div>
          </div>
        </div>

        {/* Agent Performance */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Agent Performance</h2>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {agents.map((agent) => (
              <div
                key={agent.name}
                className={`bg-white border rounded-lg p-6 hover:shadow-lg transition-all ${
                  agent.position ? 'border-blue-300 shadow-md' : 'border-gray-200'
                }`}
              >
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">
                      {agent.name}
                    </h3>
                    <p className="text-sm text-gray-500">
                      {agent.strategy} • {agent.symbol}
                    </p>
                  </div>
                  <div
                    className={`px-3 py-1 rounded-full text-xs font-medium ${
                      agent.position
                        ? 'bg-green-100 text-green-700'
                        : 'bg-gray-100 text-gray-600'
                    }`}
                  >
                    {agent.position ? 'In Trade' : 'Monitoring'}
                  </div>
                </div>

                {agent.position ? (
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-500">Entry Price</span>
                      <span className="font-medium text-gray-900">
                        ${agent.position.entry.toLocaleString()}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-500">Position Size</span>
                      <span className="font-medium text-gray-900">
                        {agent.position.size} {agent.position.symbol}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-500">Leverage</span>
                      <span className="font-medium text-gray-900">
                        {agent.position.leverage}x
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-sm pt-2 border-t border-gray-100">
                      <span className="text-gray-500">P&L</span>
                      <span
                        className={`font-bold ${
                          agent.position.pnl >= 0
                            ? 'text-green-600'
                            : 'text-red-600'
                        }`}
                      >
                        {agent.position.pnl >= 0 ? '+' : ''}$
                        {agent.position.pnl.toFixed(2)}
                      </span>
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-4 text-gray-400">
                    <p className="text-sm">Scanning markets...</p>
                    <p className="text-xs mt-1">Capital: ${agent.capital}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Navigation */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <a
            href="/reports"
            className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-all hover:border-blue-300"
          >
            <h3 className="text-lg font-bold text-gray-900 mb-2">📊 Reports</h3>
            <p className="text-sm text-gray-500">
              View detailed performance reports and analytics
            </p>
          </a>

          <a
            href="/audit"
            className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-all hover:border-blue-300"
          >
            <h3 className="text-lg font-bold text-gray-900 mb-2">📝 Audit Trail</h3>
            <p className="text-sm text-gray-500">
              Complete trade history and decision logs
            </p>
          </a>

          <a
            href="/architecture"
            className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-all hover:border-blue-300"
          >
            <h3 className="text-lg font-bold text-gray-900 mb-2">
              🏗️ Architecture
            </h3>
            <p className="text-sm text-gray-500">
              System design and infrastructure overview
            </p>
          </a>
        </div>

        {/* System Status */}
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <h3 className="text-lg font-bold text-gray-900 mb-4">System Status</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span className="text-sm text-gray-600">Hyperliquid API</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span className="text-sm text-gray-600">Chart Champions</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span className="text-sm text-gray-600">Trading Loop</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
              <span className="text-sm text-gray-600">Twitter Monitor</span>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-gray-200 mt-12 py-6">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p className="text-sm text-gray-500">
            Last updated:{' '}
            {new Date(data.timestamp).toLocaleString('en-US', {
              timeZone: 'America/Los_Angeles',
              hour12: true,
            })}{' '}
            PST
          </p>
          <p className="text-xs text-gray-400 mt-1">
            Auto-refreshes every 10 seconds • 48h validation mode
          </p>
        </div>
      </footer>
    </div>
  );
}
