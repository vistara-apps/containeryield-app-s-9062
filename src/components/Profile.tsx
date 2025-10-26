import React from 'react';
import { Card } from './ui/Card';
import { Button } from './ui/Button';
import { Settings, Award, TrendingUp, Calendar, MapPin } from 'lucide-react';

export const Profile: React.FC = () => {
  const userStats = {
    joinDate: 'October 2023',
    totalInvested: 1400,
    totalYield: 175.70,
    avgMonthlyReturn: 8.5,
    containerCount: 2,
    achievements: 6
  };

  return (
    <div className="space-y-6 pb-20">
      {/* Profile Header */}
      <Card>
        <div className="flex items-center space-x-4 mb-6">
          <div className="w-16 h-16 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center">
            <span className="text-2xl font-semibold text-white">JD</span>
          </div>
          <div className="flex-1">
            <h2 className="text-2xl font-semibold text-text">John Doe</h2>
            <p className="text-textMuted">Container Investor since {userStats.joinDate}</p>
          </div>
          <Button variant="ghost" size="sm">
            <Settings className="w-4 h-4" />
          </Button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
          <div className="text-center">
            <div className="text-2xl font-semibold text-text">${userStats.totalInvested.toLocaleString()}</div>
            <div className="text-sm text-textMuted">Total Invested</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-semibold text-accent">${userStats.totalYield.toFixed(2)}</div>
            <div className="text-sm text-textMuted">Total Yield</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-semibold text-success">{userStats.avgMonthlyReturn}%</div>
            <div className="text-sm text-textMuted">Avg Monthly Return</div>
          </div>
        </div>
      </Card>

      {/* Investment Strategy */}
      <Card>
        <h3 className="text-lg font-semibold text-text mb-4">Investment Strategy</h3>
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-textMuted">Risk Preference:</span>
            <span className="text-text font-medium">Moderate</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-textMuted">Target Yield:</span>
            <span className="text-text font-medium">8-12% Annual</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-textMuted">Auto-Reinvest:</span>
            <span className="text-accent font-medium">Enabled</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-textMuted">Preferred Grades:</span>
            <span className="text-text font-medium">A, B</span>
          </div>
        </div>
        <Button variant="secondary" className="w-full mt-4">Edit Strategy</Button>
      </Card>

      {/* Achievements */}
      <Card>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-text">Achievements</h3>
          <div className="flex items-center space-x-1">
            <Award className="w-4 h-4 text-warning" />
            <span className="text-sm text-textMuted">{userStats.achievements} earned</span>
          </div>
        </div>
        
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
          {[
            { emoji: '🎯', title: 'First Investment', desc: 'Made your first container investment', earned: true },
            { emoji: '💯', title: 'Century Club', desc: 'Earned $100 in total yield', earned: true },
            { emoji: '📈', title: 'Steady Eddie', desc: '6 months of positive returns', earned: true },
            { emoji: '🏆', title: 'Top 10%', desc: 'Ranked in top 10% of investors', earned: false },
            { emoji: '💎', title: 'Diamond Hands', desc: 'Held investment for 1+ year', earned: false },
            { emoji: '🚀', title: 'Moon Mission', desc: 'Achieved 20% annual return', earned: false },
          ].map((achievement) => (
            <div key={achievement.title} className={`p-3 rounded-md border-2 text-center ${
              achievement.earned 
                ? 'border-accent bg-accent/10' 
                : 'border-border bg-surface opacity-50'
            }`}>
              <div className="text-2xl mb-2">{achievement.emoji}</div>
              <div className="text-sm font-medium text-text">{achievement.title}</div>
              <div className="text-xs text-textMuted mt-1">{achievement.desc}</div>
            </div>
          ))}
        </div>
      </Card>

      {/* Activity Summary */}
      <Card>
        <h3 className="text-lg font-semibold text-text mb-4">Activity Summary</h3>
        <div className="space-y-4">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-primary/20 rounded-md">
              <TrendingUp className="w-4 h-4 text-primary" />
            </div>
            <div>
              <div className="text-sm font-medium text-text">Portfolio Performance</div>
              <div className="text-xs text-textMuted">Up 12.5% this quarter</div>
            </div>
          </div>
          
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-accent/20 rounded-md">
              <Calendar className="w-4 h-4 text-accent" />
            </div>
            <div>
              <div className="text-sm font-medium text-text">Last Activity</div>
              <div className="text-xs text-textMuted">Reinvested yield 3 days ago</div>
            </div>
          </div>
          
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-warning/20 rounded-md">
              <MapPin className="w-4 h-4 text-warning" />
            </div>
            <div>
              <div className="text-sm font-medium text-text">Container Locations</div>
              <div className="text-xs text-textMuted">Texas (2), California (1)</div>
            </div>
          </div>
        </div>
      </Card>

      {/* Settings */}
      <Card>
        <h3 className="text-lg font-semibold text-text mb-4">Settings</h3>
        <div className="space-y-3">
          <Button variant="secondary" className="w-full justify-start">
            <Settings className="w-4 h-4 mr-2" />
            Account Settings
          </Button>
          <Button variant="secondary" className="w-full justify-start">
            Notification Preferences
          </Button>
          <Button variant="secondary" className="w-full justify-start">
            Privacy & Security
          </Button>
          <Button variant="secondary" className="w-full justify-start">
            Tax Documents
          </Button>
        </div>
      </Card>
    </div>
  );
};