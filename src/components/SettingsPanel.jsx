import React, { useState } from 'react';
import { X, Save } from 'lucide-react';

const SettingsPanel = ({ settings, onSave, onClose }) => {
  const [formData, setFormData] = useState(settings);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleThresholdChange = (sensor, field, value) => {
    setFormData((prev) => ({
      ...prev,
      thresholds: {
        ...prev.thresholds,
        [sensor]: {
          ...prev.thresholds[sensor],
          [field]: Number(value)
        }
      }
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
  };

  const ThresholdInputGroup = ({ sensor, label }) => (
    <div style={{ marginBottom: '16px', padding: '16px', background: 'rgba(255,255,255,0.05)', borderRadius: 'var(--radius-sm)' }}>
      <h4 style={{ marginBottom: '12px', color: 'var(--text-main)' }}>{label} Limits</h4>
      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <label>Warning Min/Max</label>
          <div className="flex gap-2">
            <input 
              type="number" 
              value={formData.thresholds[sensor].warningMin}
              onChange={(e) => handleThresholdChange(sensor, 'warningMin', e.target.value)}
              style={{ width: '100%' }}
            />
            <input 
              type="number" 
              value={formData.thresholds[sensor].warningMax}
              onChange={(e) => handleThresholdChange(sensor, 'warningMax', e.target.value)}
              style={{ width: '100%' }}
            />
          </div>
        </div>
        <div>
          <label>Critical Min/Max</label>
          <div className="flex gap-2">
            <input 
              type="number" 
              value={formData.thresholds[sensor].criticalMin}
              onChange={(e) => handleThresholdChange(sensor, 'criticalMin', e.target.value)}
              style={{ width: '100%' }}
            />
            <input 
              type="number" 
              value={formData.thresholds[sensor].criticalMax}
              onChange={(e) => handleThresholdChange(sensor, 'criticalMax', e.target.value)}
              style={{ width: '100%' }}
            />
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div 
      style={{
        position: 'fixed',
        top: 0, left: 0, right: 0, bottom: 0,
        backgroundColor: 'rgba(0,0,0,0.5)',
        backdropFilter: 'blur(4px)',
        zIndex: 50,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '24px'
      }}
    >
      <div className="glass-panel animate-slide-down" style={{ width: '100%', maxWidth: '800px', maxHeight: '90vh', overflowY: 'auto', backgroundColor: 'var(--bg-main)' }}>
        <div className="flex justify-between items-center" style={{ padding: '24px', borderBottom: '1px solid var(--border-subtle)' }}>
          <h2 style={{ margin: 0 }}>Dashboard Settings</h2>
          <button className="btn-icon" onClick={onClose}><X /></button>
        </div>

        <form onSubmit={handleSubmit} style={{ padding: '24px' }}>
          <div className="grid md:grid-cols-2 gap-6" style={{ marginBottom: '24px' }}>
            <div>
              <h3 style={{ marginBottom: '16px' }}>MQTT Connection</h3>
              <div style={{ marginBottom: '16px' }}>
                <label>Broker URL (WebSocket)</label>
                <input 
                  type="text" 
                  name="brokerUrl" 
                  value={formData.brokerUrl} 
                  onChange={handleChange}
                  style={{ width: '100%' }}
                />
              </div>
            </div>
            
            <div>
              <h3 style={{ marginBottom: '16px' }}>MQTT Topics</h3>
              <div style={{ marginBottom: '12px' }}>
                <label>Temperature Topic</label>
                <input type="text" name="topicTemp" value={formData.topicTemp} onChange={handleChange} style={{ width: '100%' }} />
              </div>
              <div style={{ marginBottom: '12px' }}>
                <label>Humidity Topic</label>
                <input type="text" name="topicHum" value={formData.topicHum} onChange={handleChange} style={{ width: '100%' }} />
              </div>
              <div style={{ marginBottom: '12px' }}>
                <label>Soil Moisture Topic</label>
                <input type="text" name="topicSoil" value={formData.topicSoil} onChange={handleChange} style={{ width: '100%' }} />
              </div>
            </div>
          </div>

          <h3 style={{ marginBottom: '16px' }}>Safe Range Thresholds</h3>
          <ThresholdInputGroup sensor="temperature" label="Temperature (°C)" />
          <ThresholdInputGroup sensor="humidity" label="Humidity (%)" />
          <ThresholdInputGroup sensor="soilMoisture" label="Soil Moisture (%)" />

          <div className="flex justify-end gap-4" style={{ marginTop: '24px' }}>
            <button type="button" className="btn" style={{ background: 'transparent', border: '1px solid var(--border-subtle)' }} onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn flex items-center gap-2">
              <Save size={18} /> Save Settings
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default SettingsPanel;
