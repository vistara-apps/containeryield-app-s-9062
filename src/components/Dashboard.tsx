import React from 'react';
import { Card } from './ui/Card';
import { Button } from './ui/Button';
import { YieldChart } from './YieldChart';
import { TrendingUp, DollarSign, PieChart, Clock } from 'lucide-react';
import { mockInvestments, mockYieldHistory } from '../data/mockData';

export const Dashboard: React.FC = () => {
  const totalInvested = mockInvestments.reduce((sum, inv) => sum + inv.amountInvested, 0);
  const totalYield = mockInvestments.reduce((sum, inv) => sum + inv.totalYieldEarned, 0);
  const portfolioValue = mockInvestments.reduce((sum, inv) => sum + inv.currentValue, 0);
  const monthlyYield = 12.50; // Mock current month yield

  return (
    <div className="space-y-6 pb-20">
      {/* Portfolio Overview */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-primary/20 rounded-md">
              <DollarSign className="w-5 h-5 text-primary" />
            </div>
            <div>
              <p className="text-sm text-textMuted">Total Invested</p>
              <p className="text-2xl font-semibold text-text">${totalInvested.toLocaleString()}</p>
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-accent/20 rounded-md">
              <TrendingUp className="w-5 h-5 text-accent" />
            </div>
            <div>
              <p className="text-sm text-textMuted">Portfolio Value</p>
              <p className="text-2xl font-semibold text-text">${portfolioValue.toLocaleString()}</p>
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-success/20 rounded-md">
              <PieChart className="w-5 h-5 text-success" />
            </div>
            <div>
              <p className="text-sm text-textMuted">Total Yield Earned</p>
              <p className="text-2xl font-semibold text-text">${totalYield.toFixed(2)}</p>
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-warning/20 rounded-md">
              <Clock className="w-5 h-5 text-warning" />
            </div>
            <div>
              <p className="text-sm text-textMuted">This Month</p>
              <p className="text-2xl font-semibold text-text">${monthlyYield.toFixed(2)}</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Yield Chart */}
      <Card>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-semibold text-text">Monthly Yield</h3>
          <div className="flex items-center space-x-2">
            <span className="text-sm text-textMuted">Last 6 months</span>
            <div className="flex items-center space-x-1">
              <div className="w-2 h-2 bg-accent rounded-full"></div>
              <span className="text-sm text-accent">+8.5%</span>
            </div>
          </div>
        </div>
        <YieldChart data={mockYieldHistory} variant="line" />
      </Card>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Card>
          <h3 className="text-lg font-semibold text-text mb-2">Next Payout</h3>
          <p className="text-textMuted mb-4">Your next yield distribution is scheduled for February 1st</p>
          <div className="flex items-center justify-between">
            <span className="text-2xl font-semibold text-accent">$12.85</span>
            <Button size="sm">Set Auto-Reinvest</Button>
          </div>
        </Card>

        <Card>
          <h3 className="text-lg font-semibold text-text mb-2">Available Balance</h3>
          <p className="text-textMuted mb-4">Ready to withdraw or reinvest</p>
          <div className="flex items-center justify-between">
            <span className="text-2xl font-semibold text-text">$45.20</span>
            <div className="flex space-x-2">
              <Button variant="secondary" size="sm">Withdraw</Button>
              <Button size="sm">Reinvest</Button>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};