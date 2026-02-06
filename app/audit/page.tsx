'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';

interface TradeLog {
  timestamp: string;
  agent: string;
  action: string;
  details: string;
}

export default function AuditTrail() {
  const [logs, setLogs] = useState<TradeLog[]>([]);

  useEffect(() => {
    // TODO: Fetch real logs from API
    setLogs([
      {
        timestamp: '2026-02-05 17:00:00 PST',
        agent: 'Daniel',
        action: 'OPEN LONG',
        details: 'BTC 0.00031 @ $63,578 (20x leverage)',
      },
      {
        timestamp: '2026-02-05 17:00:00 PST',
        agent: 'Scout',
        action: 'OPEN LONG',
        details: 'ETH 0.0107 @ $1,871.90 (20x leverage)',
      },
      {
        timestamp: '2026-02-05 17:00:00 PST',
        agent: 'Oracle',
        action: 'OPEN LONG',
        details: 'SOL 0.26 @ $75.71 (20x leverage)',
      },
      {
        timestamp: '2026-02-05 22:35:00 PST',
        agent: 'System',
        action: 'CHART CHAMPIONS INTEGRATION',
        details: 'Daniel now validates trades against Chart Champions signals (75% integration complete)',
      },
      {
        timestamp: '2026-02-05 21:25:00 PST',
        agent: 'System',
        action: 'COMPREHENSIVE AUDIT',
        details: 'Full system evaluation completed. Grade: 6.5/10 → 8.0/10',
      },
      {
        timestamp: '2026-02-05 20:30:00 PST',
        agent: 'System',
        action: 'CHART CHAMPIONS SCRAPER',
        details: '4/5 videos extracted, signal extraction working',
      },
      {
        timestamp: '2026-02-05 14:08:00 PST',
        agent: 'System',
        action: 'AUTONOMOUS TRADING DEPLOYED',
        details: 'All 3 traders operational with 30-min cron automation',
      },
      {
        timestamp: '2026-02-05 02:24:00 PST',
        agent: 'System',
        action: 'SYSTEM INITIALIZED',
        details: 'All agents deployed, 21 systems built (120KB code)',
      },
    ]);
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <header className="border-b border-gray-200 bg-white sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center gap-4">
            <Link href="/" className="text-blue-600 hover:text-blue-700">
              ← Back
            </Link>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Audit Trail</h1>
              <p className="text-sm text-gray-500">Complete system activity log</p>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Filters */}
        <div className="mb-6 flex gap-2">
          <button className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700">
            All Events
          </button>
          <button className="px-4 py-2 bg-white border border-gray-200 text-gray-600 rounded-lg text-sm font-medium hover:border-blue-300">
            Trades Only
          </button>
          <button className="px-4 py-2 bg-white border border-gray-200 text-gray-600 rounded-lg text-sm font-medium hover:border-blue-300">
            System Events
          </button>
        </div>

        {/* Log Timeline */}
        <div className="space-y-4">
          {logs.map((log, i) => {
            const isTradeAction = ['OPEN LONG', 'CLOSE POSITION', 'STOP LOSS', 'TAKE PROFIT'].includes(log.action);
            const isSystemEvent = log.agent === 'System';

            return (
              <div
                key={i}
                className={`bg-white border rounded-lg p-6 hover:shadow-md transition-shadow ${
                  isTradeAction ? 'border-blue-200' : 'border-gray-200'
                }`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-4">
                    <div className="mt-1">
                      {isSystemEvent ? (
                        <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
                      ) : isTradeAction ? (
                        <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                      ) : (
                        <div className="w-3 h-3 bg-gray-300 rounded-full"></div>
                      )}
                    </div>
                    <div>
                      <div className="flex items-center gap-3 mb-2">
                        <span
                          className={`font-bold text-sm ${
                            isSystemEvent ? 'text-purple-700' : 'text-gray-900'
                          }`}
                        >
                          {log.agent}
                        </span>
                        <span
                          className={`px-2 py-1 rounded text-xs font-medium ${
                            isTradeAction
                              ? 'bg-blue-100 text-blue-700'
                              : isSystemEvent
                              ? 'bg-purple-100 text-purple-700'
                              : 'bg-gray-100 text-gray-600'
                          }`}
                        >
                          {log.action}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600">{log.details}</p>
                    </div>
                  </div>
                  <div className="text-xs text-gray-400">{log.timestamp}</div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Export Options */}
        <div className="mt-8 p-6 bg-gray-50 border border-gray-200 rounded-lg">
          <h3 className="font-bold text-gray-900 mb-3">Export Audit Log</h3>
          <div className="flex gap-3">
            <button className="px-4 py-2 bg-white border border-gray-200 text-gray-600 rounded-lg text-sm font-medium hover:border-blue-300">
              Export CSV
            </button>
            <button className="px-4 py-2 bg-white border border-gray-200 text-gray-600 rounded-lg text-sm font-medium hover:border-blue-300">
              Export JSON
            </button>
            <button className="px-4 py-2 bg-white border border-gray-200 text-gray-600 rounded-lg text-sm font-medium hover:border-blue-300">
              Generate Report
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
