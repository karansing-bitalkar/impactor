import {
  BarChart, Bar, LineChart, Line, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  Area, AreaChart
} from 'recharts';

// ─── Custom Tooltip ──────────────────────────────────────────────
const CustomTooltip = ({ active, payload, label, suffix = '' }: any) => {
  if (active && payload?.length) {
    return (
      <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl shadow-lg px-3 py-2.5">
        {label && <p className="text-xs font-semibold text-gray-600 dark:text-gray-400 mb-1">{label}</p>}
        {payload.map((entry: any, i: number) => (
          <p key={i} className="text-sm font-bold" style={{ color: entry.color }}>
            {entry.name ? `${entry.name}: ` : ''}{entry.value}{suffix}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

// ─── Bar Chart ───────────────────────────────────────────────────
interface BarChartProps {
  data: { label: string; value: number; value2?: number }[];
  title: string;
  color1?: string;
  color2?: string;
  suffix?: string;
  name1?: string;
  name2?: string;
}

export function SimpleBarChart({
  data, title, color1 = '#3b82f6', color2 = '#8b5cf6',
  suffix = '', name1 = 'Value', name2 = 'Value 2'
}: BarChartProps) {
  const chartData = data.map(d => ({ name: d.label, [name1]: d.value, ...(d.value2 !== undefined ? { [name2]: d.value2 } : {}) }));
  const hasTwo = data.some(d => d.value2 !== undefined);

  return (
    <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-5 shadow-sm">
      <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-4">{title}</h3>
      <ResponsiveContainer width="100%" height={160}>
        <BarChart data={chartData} margin={{ top: 4, right: 4, left: -20, bottom: 0 }} barGap={4}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" className="dark:[&>line]:stroke-gray-800" />
          <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fontSize: 11, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
          <Tooltip content={<CustomTooltip suffix={suffix} />} />
          {hasTwo && <Legend wrapperStyle={{ fontSize: '11px' }} />}
          <Bar dataKey={name1} fill={color1} radius={[4, 4, 0, 0]} maxBarSize={32} animationDuration={800} />
          {hasTwo && <Bar dataKey={name2} fill={color2} radius={[4, 4, 0, 0]} maxBarSize={32} animationDuration={900} />}
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

// ─── Line / Area Chart ────────────────────────────────────────────
interface LineChartProps {
  data: { label: string; value: number }[];
  title: string;
  color?: string;
  suffix?: string;
  area?: boolean;
}

export function SimpleLineChart({ data, title, color = '#3b82f6', suffix = '', area = true }: LineChartProps) {
  const chartData = data.map(d => ({ name: d.label, value: d.value }));

  return (
    <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-5 shadow-sm">
      <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-4">{title}</h3>
      <ResponsiveContainer width="100%" height={150}>
        {area ? (
          <AreaChart data={chartData} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id={`grad-${title.slice(0, 8)}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={color} stopOpacity={0.2} />
                <stop offset="95%" stopColor={color} stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" className="dark:[&>line]:stroke-gray-800" />
            <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 11, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
            <Tooltip content={<CustomTooltip suffix={suffix} />} />
            <Area type="monotone" dataKey="value" stroke={color} strokeWidth={2.5} fill={`url(#grad-${title.slice(0, 8)})`} dot={{ r: 3, fill: color, strokeWidth: 0 }} activeDot={{ r: 5 }} animationDuration={900} />
          </AreaChart>
        ) : (
          <LineChart data={chartData} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 11, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
            <Tooltip content={<CustomTooltip suffix={suffix} />} />
            <Line type="monotone" dataKey="value" stroke={color} strokeWidth={2.5} dot={{ r: 3, fill: color }} activeDot={{ r: 5 }} animationDuration={900} />
          </LineChart>
        )}
      </ResponsiveContainer>
    </div>
  );
}

// ─── Donut / Pie Chart ─────────────────────────────────────────────
interface DonutProps {
  data: { name: string; value: number; color: string }[];
  title: string;
}

const RADIAN = Math.PI / 180;
const renderCustomLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent }: any) => {
  if (percent < 0.06) return null;
  const r = innerRadius + (outerRadius - innerRadius) * 0.5;
  const x = cx + r * Math.cos(-midAngle * RADIAN);
  const y = cy + r * Math.sin(-midAngle * RADIAN);
  return (
    <text x={x} y={y} fill="white" textAnchor="middle" dominantBaseline="central" fontSize={11} fontWeight={600}>
      {`${(percent * 100).toFixed(0)}%`}
    </text>
  );
};

export function SimpleDonutChart({ data, title }: DonutProps) {
  return (
    <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-5 shadow-sm">
      <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-4">{title}</h3>
      <div className="flex items-center gap-4">
        <ResponsiveContainer width={130} height={130}>
          <PieChart>
            <Pie
              data={data}
              cx="50%" cy="50%"
              innerRadius={35}
              outerRadius={58}
              paddingAngle={2}
              dataKey="value"
              labelLine={false}
              label={renderCustomLabel}
              animationBegin={0}
              animationDuration={900}
            >
              {data.map((entry, i) => (
                <Cell key={i} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip formatter={(v: any, n: any) => [`${v}%`, n]} contentStyle={{ borderRadius: '12px', border: '1px solid #e5e7eb', fontSize: '12px' }} />
          </PieChart>
        </ResponsiveContainer>
        <div className="flex-1 space-y-2">
          {data.map((d, i) => (
            <div key={i} className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: d.color }} />
                <span className="text-xs text-gray-600 dark:text-gray-400">{d.name}</span>
              </div>
              <span className="text-xs font-semibold text-gray-800 dark:text-gray-200">{d.value}%</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
