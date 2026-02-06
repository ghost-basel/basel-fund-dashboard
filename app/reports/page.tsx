'use client';

import Link from 'next/link';

export default function Reports() {
  return (
    <div className="min-h-screen bg-white">
      <header className="border-b border-gray-200 bg-white sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center gap-4">
            <Link href="/" className="text-blue-600 hover:text-blue-700">
              ← Back
            </Link>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Performance Reports</h1>
              <p className="text-sm text-gray-500">Detailed analytics and insights</p>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Latest Report */}
        <div className="mb-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Latest Report</h2>
          <div className="bg-white border border-gray-200 rounded-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-gray-900">
                Final Status Report - 2026-02-05 22:35 PST
              </h3>
              <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
                Grade: 8.0/10 (B+)
              </span>
            </div>
            
            <div className="prose prose-sm max-w-none">
              <h4 className="font-bold text-gray-900 mt-4">Executive Summary</h4>
              <ul className="text-gray-600 space-y-2">
                <li>
                  <strong>Intelligence → Trading Pipeline:</strong> 75% operational (Chart Champions signals integrated into Daniel)
                </li>
                <li>
                  <strong>Live Trading:</strong> 8.5+ hours uptime, 100% reliability, zero errors
                </li>
                <li>
                  <strong>Positions:</strong> Daniel (BTC) +$0.55, Scout (ETH) +$0.39, Oracle (SOL) +$0.50
                </li>
                <li>
                  <strong>Total P&L:</strong> +$1.44 (+0.71%)
                </li>
              </ul>

              <h4 className="font-bold text-gray-900 mt-6">What's Working</h4>
              <ul className="text-gray-600 space-y-1">
                <li>✅ Core trading execution: 8/10</li>
                <li>✅ Chart Champions integration: 8/10 (4/5 videos, signals feeding into Daniel)</li>
                <li>✅ Skills & infrastructure: 8/10</li>
                <li>✅ Monitoring & alerting: 7/10</li>
              </ul>

              <h4 className="font-bold text-gray-900 mt-6">In Progress</h4>
              <ul className="text-gray-600 space-y-1">
                <li>⏳ Complete Chart Champions (1 video remaining)</li>
                <li>⏳ Deploy cron updates (scripts ready)</li>
                <li>⏳ Expand integration to Scout and Oracle</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Audit Reports */}
        <div className="mb-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Historical Reports</h2>
          <div className="space-y-4">
            <div className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-bold text-gray-900">
                    Comprehensive Audit - 2026-02-05 21:25 PST
                  </h3>
                  <p className="text-sm text-gray-500 mt-1">
                    Full system evaluation after 24h operation
                  </p>
                </div>
                <span className="px-3 py-1 bg-yellow-100 text-yellow-700 rounded-full text-sm font-medium">
                  Grade: 6.5/10 (C+)
                </span>
              </div>
              <div className="mt-4 text-sm text-gray-600">
                <p>
                  <strong>Key Findings:</strong> Intelligence systems built but not integrated.
                  Testing ≠ Production. Core trading operational but signals not consumed.
                </p>
              </div>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-bold text-gray-900">
                    Overnight Build - 2026-02-05 02:53-03:50 PST
                  </h3>
                  <p className="text-sm text-gray-500 mt-1">
                    Phase 1-2 infrastructure deployment
                  </p>
                </div>
                <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-medium">
                  21 systems
                </span>
              </div>
              <div className="mt-4 text-sm text-gray-600">
                <p>
                  <strong>Achievement:</strong> All critical infrastructure built. 120KB code.
                  Trading agents deployed. $0.23 total cost.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Performance Metrics */}
        <div>
          <h2 className="text-xl font-bold text-gray-900 mb-4">Performance Metrics</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white border border-gray-200 rounded-lg p-6">
              <h3 className="font-bold text-gray-900 mb-4">Current vs Target</h3>
              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">$/agent/week target</span>
                  <span className="font-medium text-gray-900">$1,000</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Current (extrapolated)</span>
                  <span className="font-medium text-yellow-600">$15-20</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Win rate target</span>
                  <span className="font-medium text-gray-900">55%+</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Current win rate</span>
                  <span className="font-medium text-gray-400">N/A (need 10+ trades)</span>
                </div>
              </div>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg p-6">
              <h3 className="font-bold text-gray-900 mb-4">System Health</h3>
              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Uptime (24h)</span>
                  <span className="font-medium text-green-600">100%</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Trading errors</span>
                  <span className="font-medium text-green-600">0</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Intelligence integration</span>
                  <span className="font-medium text-blue-600">75%</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Cron reliability</span>
                  <span className="font-medium text-green-600">100%</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
