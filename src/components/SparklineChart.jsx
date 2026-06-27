import { LineChart, Line, ResponsiveContainer } from 'recharts';

export default function SparklineChart({ data, isPositive }) {
  const chartData = data.map((value, i) => ({ day: i, price: value }));

  const color = isPositive ? '#22c55e' : '#ef4444';
  const gradientId = isPositive ? 'greenGradient' : 'redGradient';

  return (
    <div className="h-10 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={chartData}>
          <defs>
            <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={color} stopOpacity={0.4} />
              <stop offset="100%" stopColor={color} stopOpacity={0} />
            </linearGradient>
          </defs>
          <Line
            type="monotone"
            dataKey="price"
            stroke={color}
            strokeWidth={1.5}
            dot={false}
            fill={`url(#${gradientId})`}
            fillOpacity={1}
            isAnimationActive={true}
            animationDuration={1500}
            animationEasing="ease-out"
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
