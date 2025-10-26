import React from 'react';
import { Card } from './ui/Card';
import { Button } from './ui/Button';
import { YieldChart } from './YieldChart';
import { GradeBadge } from './ui/GradeBadge';
import { mockInvestments, mockContainers, mockYieldHistory } from '../data/mockData';
import { TrendingUp, MapPin, Calendar } from 'lucide-react';

export const Portfolio: React.FC = () => {
  const userInvestments = mockInvestments.map(investment => {
    const container = mockContainers.find(c => c.containerId === investment.containerId);
    return { ...investment, container };
  });

  const totalValue = userInvestments.reduce((sum, inv) => sum + inv.currentValue, 0);
  const totalYield = userInvestments.reduce((sum, inv) => sum + inv.totalYieldEarned, 0);
  const totalGain = totalValue - userInvestments.reduce((sum, inv) => sum + inv.amountInvested, 0);
  const gainPercentage = (totalGain / userInvestments.reduce((sum, inv) => sum + inv.amountInvested, 0)) * 100;

  return (
    <div className="space-y-6 pb-20">
      {/* Portfolio Summary */}
      <Card>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-semibold text-text">Portfolio Overview</h3>
          <div className="flex items-center space-x-2">
            <TrendingUp className="w-4 h-4 text-accent" />
            <span className="text-sm text-accent">+{gainPercentage.toFixed(1)}%</span>
          </div>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <p className="text-sm text-textMuted">Total Value</p>
            <p className="text-2xl font-semibold text-text">${totalValue.toLocaleString()}</p>
          </div>
          <div>
            <p className="text-sm text-textMuted">Total Yield</p>
            <p className="text-2xl font-semibold text-accent">${totalYield.toFixed(2)}</p>
          </div>
          <div>
            <p className="text-sm text-textMuted">Unrealized Gain</p>
            <p className="text-2xl font-semibold text-success">+${totalGain.toFixed(2)}</p>
          </div>
        </div>
      </Card>

      {/* Yield Chart */}
      <Card>
        <h3 className="text-lg font-semibold text-text mb-4">Yield History</h3>
        <YieldChart data={mockYieldHistory} variant="line" />
      </Card>

      {/* Portfolio Allocation */}
      <Card>
        <h3 className="text-lg font-semibold text-text mb-4">Portfolio Allocation</h3>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <YieldChart data={mockYieldHistory} variant="donut" />
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-accent rounded-full"></div>
                <span className="text-sm text-text">Austin, TX (Grade A)</span>
              </div>
              <span className="text-sm text-textMuted">40%</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-primary rounded-full"></div>
                <span className="text-sm text-text">Dallas, TX (Grade B)</span>
              </div>
              <span className="text-sm text-textMuted">35%</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-warning rounded-full"></div>
                <span className="text-sm text-text">Houston, TX (Grade A)</span>
              </div>
              <span className="text-sm text-textMuted">25%</span>
            </div>
          </div>
        </div>
      </Card>

      {/* Individual Investments */}
      <div>
        <h3 className="text-lg font-semibold text-text mb-4">Your Investments</h3>
        <div className="space-y-4">
          {userInvestments.map((investment) => (
            <Card key={investment.investmentId} variant="hover">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-surface rounded-md flex items-center justify-center">
                    <div className="w-6 h-6 bg-primary rounded"></div>
                  </div>
                  <div>
                    <div className="flex items-center space-x-2 mb-1">
                      <h4 className="font-semibold text-text">{investment.container?.location}</h4>
                      <GradeBadge grade={investment.container?.gradeRating || 'A'} />
                    </div>
                    <div className="flex items-center space-x-4 text-sm text-textMuted">
                      <span className="flex items-center">
                        <MapPin className="w-3 h-3 mr-1" />
                        {investment.sharesOwned} shares
                      </span>
                      <span className="flex items-center">
                        <Calendar className="w-3 h-3 mr-1" />
                        {investment.purchaseDate.toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                </div>
                
                <div className="text-right">
                  <div className="text-lg font-semibold text-text">${investment.currentValue.toLocaleString()}</div>
                  <div className="text-sm text-accent">+${investment.totalYieldEarned.toFixed(2)} yield</div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Card>
          <h4 className="font-semibold text-text mb-2">Reinvest Yield</h4>
          <p className="text-sm text-textMuted mb-4">Automatically reinvest monthly payouts</p>
          <Button className="w-full">Enable Auto-Reinvest</Button>
        </Card>
        
        <Card>
          <h4 className="font-semibold text-text mb-2">Rebalance Portfolio</h4>
          <p className="text-sm text-textMuted mb-4">Optimize allocation across grades</p>
          <Button variant="secondary" className="w-full">View Recommendations</Button>
        </Card>
      </div>
    </div>
  );
};