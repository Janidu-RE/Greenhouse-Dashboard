import React from 'react';
import { AlertTriangle, AlertCircle } from 'lucide-react';

const AlertBanner = ({ alerts }) => {
  if (!alerts || alerts.length === 0) return null;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '24px' }}>
      {alerts.map((alert, idx) => {
        const isCritical = alert.status === 'critical';
        const color = isCritical ? 'var(--color-red)' : 'var(--color-yellow)';
        const bg = isCritical ? 'var(--color-red-glow)' : 'var(--color-yellow-glow)';
        const Icon = isCritical ? AlertCircle : AlertTriangle;

        return (
          <div 
            key={idx}
            className="glass-panel animate-slide-down"
            style={{ 
              padding: '16px', 
              display: 'flex', 
              alignItems: 'center', 
              gap: '12px',
              borderLeft: `4px solid ${color}`,
              backgroundColor: bg
            }}
          >
            <Icon style={{ color }} />
            <div>
              <h4 style={{ margin: 0, color: 'var(--text-main)', fontSize: '1rem', textTransform: 'capitalize' }}>
                {alert.sensor} is at {alert.status} level
              </h4>
              <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                Current value: <strong>{alert.value.toFixed(1)} {alert.unit}</strong>
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default AlertBanner;
