import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';

const HistoryChart = ({ title, data, dataKey, color, limits, unit }) => {
  const formatTime = (time) => {
    const d = new Date(time);
    return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div style={{ backgroundColor: 'var(--bg-card-hover)', border: '1px solid var(--border-subtle)', padding: '10px', borderRadius: 'var(--radius-sm)' }}>
          <p style={{ color: 'var(--text-muted)', margin: 0 }}>{new Date(label).toLocaleTimeString()}</p>
          <p style={{ color: color, margin: 0, fontWeight: 'bold' }}>
            {`${payload[0].value.toFixed(1)} ${unit}`}
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="glass-panel" style={{ padding: '24px', height: '350px', display: 'flex', flexDirection: 'column' }}>
      <h3 style={{ marginBottom: '16px', color: 'var(--text-main)', fontSize: '1.1rem' }}>{title} History</h3>
      <div style={{ flex: 1, width: '100%' }}>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 5, right: 20, left: -20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border-subtle)" vertical={false} />
            <XAxis 
              dataKey="timestamp" 
              tickFormatter={formatTime} 
              stroke="var(--text-muted)" 
              tick={{ fill: 'var(--text-muted)', fontSize: 12 }}
              minTickGap={30}
            />
            <YAxis 
              domain={['auto', 'auto']} 
              stroke="var(--text-muted)" 
              tick={{ fill: 'var(--text-muted)', fontSize: 12 }}
            />
            <Tooltip content={<CustomTooltip />} />
            
            {/* Safe range reference lines */}
            <ReferenceLine y={limits.warningMax} stroke="var(--color-yellow)" strokeDasharray="3 3" />
            <ReferenceLine y={limits.warningMin} stroke="var(--color-yellow)" strokeDasharray="3 3" />
            
            <Line 
              type="monotone" 
              dataKey={dataKey} 
              stroke={color} 
              strokeWidth={2}
              dot={false}
              activeDot={{ r: 6, fill: color, stroke: 'var(--bg-main)', strokeWidth: 2 }}
              isAnimationActive={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default HistoryChart;
