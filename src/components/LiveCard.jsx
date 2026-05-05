import React from 'react';
import { getStatus, getStatusColor } from '../utils/thresholds';
import { Thermometer, Droplets, Sprout } from 'lucide-react';

const iconMap = {
  temperature: Thermometer,
  humidity: Droplets,
  soilMoisture: Sprout
};

const LiveCard = ({ title, type, value, unit, timestamp, limits }) => {
  const status = getStatus(value, limits);
  const color = getStatusColor(status);
  const Icon = iconMap[type];

  const timeString = timestamp 
    ? new Date(timestamp).toLocaleTimeString() 
    : 'No data';

  return (
    <div className="glass-panel animate-slide-down" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <div className="flex justify-between items-center">
        <h3 style={{ fontSize: '1.1rem', color: 'var(--text-muted)' }}>{title}</h3>
        <Icon size={24} style={{ color }} />
      </div>
      
      <div className="flex items-center gap-4">
        <div 
          style={{ 
            fontSize: '3rem', 
            fontWeight: 'bold', 
            color: value !== null ? 'var(--text-main)' : 'var(--text-muted)'
          }}
        >
          {value !== null ? value.toFixed(1) : '--'}
        </div>
        <div style={{ fontSize: '1.5rem', color: 'var(--text-muted)', paddingTop: '10px' }}>
          {unit}
        </div>
      </div>

      <div className="flex justify-between items-center" style={{ marginTop: 'auto', borderTop: '1px solid var(--border-subtle)', paddingTop: '16px' }}>
        <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
          Last updated: {timeString}
        </span>
        <div 
          style={{ 
            padding: '4px 12px', 
            borderRadius: '999px', 
            fontSize: '0.75rem', 
            fontWeight: 'bold', 
            textTransform: 'uppercase',
            backgroundColor: `${color}33`, // 20% opacity
            color: color,
            border: `1px solid ${color}66`
          }}
        >
          {status}
        </div>
      </div>
    </div>
  );
};

export default LiveCard;
