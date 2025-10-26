import React from 'react';
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { YieldPayout } from '../types';

interface YieldChartProps {
  data: YieldPayout[];
  variant?: 'line' | 'donut';
}

export const YieldChart: React.FC<YieldChartProps> = ({ data, variant = 'line' }) => {
  if (variant === 'line') {
    const chartData = data.map(payout => ({
      month: payout.payoutDate.toLocaleDateString('en-US', { month: 'short' }),
      amount: payout.amount
    }));

    return (
      <div className="h-48 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={chartData}>
            <XAxis 
              dataKey="month" 
              axisLine={false}
              tickLine={false}
              tick={{ fill: 'hsl(215, 20%, 65%)', fontSize: 12 }}
            />
            <YAxis 
              axisLine={false}
              tickLine={false}
              tick={{ fill: 'hsl(215, 20%, 65%)', fontSize: 12 }}
            />
            <Line 
              type="monotone" 
              dataKey="amount" 
              stroke="hsl(142, 71%, 45%)" 
              strokeWidth={2}
              dot={{ fill: 'hsl(142, 71%, 45%)', strokeWidth: 2, r: 4 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    );
  }

  const pieData = [
    { name: 'Container A', value: 40, color: 'hsl(142, 71%, 45%)' },
    { name: 'Container B', value: 35, color: 'hsl(210, 95%, 48%)' },
    { name: 'Container C', value: 25, color: 'hsl(38, 92%, 50%)' }
  ];

  return (
    <div className="h-48 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={pieData}
            cx="50%"
            cy="50%"
            innerRadius={40}
            outerRadius={70}
            dataKey="value"
          >
            {pieData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Pie>
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};