import { exec } from 'child_process';
import { promisify } from 'util';
import { NextResponse } from 'next/server';

const execAsync = promisify(exec);

const AGENTS_DIR = '/Users/basel_bot/.openclaw/workspace/agents';

async function getPositionData(trader: string) {
  try {
    const { stdout } = await execAsync(
      `cd ${AGENTS_DIR} && timeout 10 python3 ${trader}-trader.py position`,
      { maxBuffer: 1024 * 1024 }
    );
    return stdout;
  } catch (error) {
    return '';
  }
}

async function getBalanceData() {
  try {
    const { stdout } = await execAsync(
      `cd ${AGENTS_DIR} && timeout 10 python3 daniel-trader.py balance`,
      { maxBuffer: 1024 * 1024 }
    );
    return stdout;
  } catch (error) {
    return '';
  }
}

function parsePosition(output: string, symbol: string) {
  if (!output || output.includes('No') || output.includes('None')) {
    return null;
  }

  const sizeMatch = output.match(/Size:\s*([\d.]+)/);
  const entryMatch = output.match(/Entry:\s*\$?([\d,.]+)/);
  const valueMatch = output.match(/Value:\s*\$?([\d,.]+)/);
  const pnlMatch = output.match(/P&L:\s*\$?([-\d.]+)/);
  const leverageMatch = output.match(/Leverage:\s*([\d.]+)x/);

  if (!sizeMatch || !entryMatch) return null;

  return {
    symbol,
    size: parseFloat(sizeMatch[1]),
    entry: parseFloat(entryMatch[1].replace(/,/g, '')),
    value: valueMatch ? parseFloat(valueMatch[1].replace(/,/g, '')) : 0,
    pnl: pnlMatch ? parseFloat(pnlMatch[1]) : 0,
    leverage: leverageMatch ? parseFloat(leverageMatch[1]) : 0,
  };
}

function parseBalance(output: string) {
  const totalMatch = output.match(/Total Value:\s*\$?([\d,.]+)/);
  const positionsMatch = output.match(/In Positions:\s*\$?([\d,.]+)/);
  const withdrawableMatch = output.match(/Withdrawable:\s*\$?([\d,.]+)/);

  return {
    total: totalMatch ? parseFloat(totalMatch[1].replace(/,/g, '')) : 0,
    inPositions: positionsMatch ? parseFloat(positionsMatch[1].replace(/,/g, '')) : 0,
    withdrawable: withdrawableMatch ? parseFloat(withdrawableMatch[1].replace(/,/g, '')) : 0,
  };
}

export async function GET() {
  try {
    // Fetch all data in parallel
    const [danielPos, scoutPos, oraclePos, balanceData] = await Promise.all([
      getPositionData('daniel'),
      getPositionData('scout'),
      getPositionData('oracle'),
      getBalanceData(),
    ]);

    const daniel = parsePosition(danielPos, 'BTC');
    const scout = parsePosition(scoutPos, 'ETH');
    const oracle = parsePosition(oraclePos, 'SOL');
    const balance = parseBalance(balanceData);

    // Calculate metrics
    const positions = [daniel, scout, oracle].filter(p => p !== null);
    const totalPnL = positions.reduce((sum, p) => sum + (p?.pnl || 0), 0);
    const pnlPercent = balance.total > 0 ? (totalPnL / balance.total) * 100 : 0;

    return NextResponse.json({
      balance,
      positions: {
        daniel,
        scout,
        oracle,
      },
      metrics: {
        totalPnL,
        pnlPercent,
        activePositions: positions.length,
        activeAgents: 3,
      },
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error('API Error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch fund data' },
      { status: 500 }
    );
  }
}
