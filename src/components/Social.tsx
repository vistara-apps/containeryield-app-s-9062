import React from 'react';
import { Card } from './ui/Card';
import { Button } from './ui/Button';
import { mockSocialActivity } from '../data/mockData';
import { TrendingUp, DollarSign, Calendar, Heart, MessageCircle, Share } from 'lucide-react';

export const Social: React.FC = () => {
  return (
    <div className="space-y-6 pb-20">
      {/* Community Stats */}
      <Card>
        <h3 className="text-xl font-semibold text-text mb-4">Community Stats</h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="text-center">
            <div className="text-2xl font-semibold text-accent">1,247</div>
            <div className="text-sm text-textMuted">Active Investors</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-semibold text-primary">$2.1M</div>
            <div className="text-sm text-textMuted">Total Invested</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-semibold text-success">8.7%</div>
            <div className="text-sm text-textMuted">Avg Annual Yield</div>
          </div>
        </div>
      </Card>

      {/* Leaderboard */}
      <Card>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-text">Top Earners This Month</h3>
          <Button variant="ghost" size="sm">View All</Button>
        </div>
        
        <div className="space-y-3">
          {[
            { rank: 1, name: 'Alice Chen', yield: 1250.50, badge: '🏆' },
            { rank: 2, name: 'Bob Martinez', yield: 987.25, badge: '🥈' },
            { rank: 3, name: 'Carol Kim', yield: 756.80, badge: '🥉' },
          ].map((user) => (
            <div key={user.rank} className="flex items-center justify-between p-3 bg-surface rounded-md">
              <div className="flex items-center space-x-3">
                <span className="text-lg">{user.badge}</span>
                <div>
                  <div className="font-medium text-text">{user.name}</div>
                  <div className="text-sm text-textMuted">Rank #{user.rank}</div>
                </div>
              </div>
              <div className="text-right">
                <div className="font-semibold text-accent">${user.yield.toFixed(2)}</div>
                <div className="text-xs text-textMuted">this month</div>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Activity Feed */}
      <Card>
        <h3 className="text-lg font-semibold text-text mb-4">Recent Activity</h3>
        <div className="space-y-4">
          {mockSocialActivity.map((activity) => (
            <div key={activity.id} className="border-l-2 border-border pl-4">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-1">
                    <span className="font-medium text-text">{activity.user}</span>
                    {activity.type === 'yield' && (
                      <>
                        <span className="text-textMuted">earned</span>
                        <span className="font-semibold text-accent">${activity.amount}</span>
                        <span className="text-textMuted">in yield</span>
                      </>
                    )}
                    {activity.type === 'investment' && (
                      <>
                        <span className="text-textMuted">invested</span>
                        <span className="font-semibold text-primary">${activity.amount}</span>
                        <span className="text-textMuted">in containers</span>
                      </>
                    )}
                    {activity.type === 'booking' && (
                      <>
                        <span className="text-textMuted">booked</span>
                        <span className="font-semibold text-text">{activity.container}</span>
                      </>
                    )}
                  </div>
                  <div className="flex items-center space-x-4 text-sm text-textMuted">
                    <span className="flex items-center">
                      <Calendar className="w-3 h-3 mr-1" />
                      {activity.timeAgo}
                    </span>
                    <button className="flex items-center hover:text-text">
                      <Heart className="w-3 h-3 mr-1" />
                      12
                    </button>
                    <button className="flex items-center hover:text-text">
                      <MessageCircle className="w-3 h-3 mr-1" />
                      3
                    </button>
                    <button className="flex items-center hover:text-text">
                      <Share className="w-3 h-3 mr-1" />
                      Share
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Investment Clubs */}
      <Card>
        <h3 className="text-lg font-semibold text-text mb-4">Investment Clubs</h3>
        <p className="text-textMuted mb-4">Pool funds with friends for larger investments</p>
        
        <div className="space-y-3">
          <div className="flex items-center justify-between p-3 bg-surface rounded-md">
            <div>
              <div className="font-medium text-text">Texas Container Club</div>
              <div className="text-sm text-textMuted">5 members • $2,500 pooled</div>
            </div>
            <Button size="sm">Join Club</Button>
          </div>
          
          <div className="flex items-center justify-between p-3 bg-surface rounded-md">
            <div>
              <div className="font-medium text-text">High-Yield Hunters</div>
              <div className="text-sm text-textMuted">12 members • $8,200 pooled</div>
            </div>
            <Button size="sm">Join Club</Button>
          </div>
        </div>
        
        <Button variant="secondary" className="w-full mt-4">Create New Club</Button>
      </Card>

      {/* Achievement Showcase */}
      <Card>
        <h3 className="text-lg font-semibold text-text mb-4">Recent Achievements</h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[
            { emoji: '💯', title: 'Century Club', desc: 'First $100 earned' },
            { emoji: '🚀', title: 'Moon Shot', desc: '20% annual return' },
            { emoji: '🔥', title: 'Hot Streak', desc: '5 months positive' },
            { emoji: '👑', title: 'Top Performer', desc: 'Monthly leader' },
          ].map((achievement) => (
            <div key={achievement.title} className="text-center p-3 bg-surface rounded-md">
              <div className="text-2xl mb-2">{achievement.emoji}</div>
              <div className="text-sm font-medium text-text">{achievement.title}</div>
              <div className="text-xs text-textMuted">{achievement.desc}</div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};