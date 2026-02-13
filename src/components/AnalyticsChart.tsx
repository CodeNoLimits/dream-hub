'use client';

import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

interface AnalyticsChartProps {
  data: { name: string; value: number }[];
}

const COLORS = ['#FFD700', '#00FF9D', '#FF00FF', '#0088FE', '#FFBB28'];

export function AnalyticsChart({ data }: AnalyticsChartProps) {
  if (!data || data.length === 0) return <div className="text-center text-gray-500 text-xs">No data available</div>;

  return (
    <div className="w-full h-full min-h-[200px]">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={60}
            outerRadius={80}
            fill="#8884d8"
            paddingAngle={5}
            dataKey="value"
            stroke="none"
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip 
             contentStyle={{ backgroundColor: '#000', borderColor: '#333', borderRadius: '8px' }}
             itemStyle={{ color: '#fff' }}
          />
        </PieChart>
      </ResponsiveContainer>
      <div className="mt-4 flex flex-wrap gap-2 justify-center">
        {data.map((entry, index) => (
            <div key={index} className="flex items-center gap-2 text-xs text-gray-400">
                <div className="w-2 h-2 rounded-full" style={{ backgroundColor: COLORS[index % COLORS.length] }} />
                <span>{entry.name}</span>
            </div>
        ))}
      </div>
    </div>
  );
}
