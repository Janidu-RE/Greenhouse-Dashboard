import React, { useState, useEffect, useCallback } from 'react';
import mqtt from 'mqtt';
import { Settings, Wifi, WifiOff, Loader } from 'lucide-react';
import LiveCard from './components/LiveCard';
import HistoryChart from './components/HistoryChart';
import AlertBanner from './components/AlertBanner';
import SettingsPanel from './components/SettingsPanel';
import { defaultSettings, getStatus } from './utils/thresholds';

function App() {
  const [settings, setSettings] = useState(() => {
    const saved = localStorage.getItem('greenhouseSettings');
    return saved ? JSON.parse(saved) : defaultSettings;
  });

  const [connectionStatus, setConnectionStatus] = useState('disconnected'); // connected, disconnected, reconnecting
  const [client, setClient] = useState(null);
  
  const [currentReadings, setCurrentReadings] = useState({
    temperature: null,
    humidity: null,
    soilMoisture: null,
    timestamp: null
  });

  const [history, setHistory] = useState([]);
  const [showSettings, setShowSettings] = useState(false);

  // Re-connect whenever broker URL changes
  useEffect(() => {
    setConnectionStatus('reconnecting');
    if (client) {
      client.end();
    }

    const newClient = mqtt.connect(settings.brokerUrl, {
      reconnectPeriod: 5000,
    });

    newClient.on('connect', () => {
      setConnectionStatus('connected');
      newClient.subscribe([settings.topicTemp, settings.topicHum, settings.topicSoil]);
    });

    newClient.on('error', (err) => {
      console.error('MQTT Error: ', err);
      setConnectionStatus('disconnected');
    });

    newClient.on('close', () => {
      setConnectionStatus('disconnected');
    });

    newClient.on('message', (topic, message) => {
      try {
        const payload = JSON.parse(message.toString());
        // The user payload format: { "temperature": 28.5, "humidity": 65.2, "soil_moisture": 42.0 }
        // Note: the prompt says the payload includes all three. But they might be sent to one topic.
        // Wait, the prompt says: "Subscribe to three topics — one each for temperature, humidity, and soil moisture. Parse incoming JSON payloads in the format: { "temperature": 28.5, "humidity": 65.2, "soil_moisture": 42.0 }"
        // If they send the whole JSON to one topic or split, we'll merge whatever is received.
        const timestamp = Date.now();
        
        setCurrentReadings((prev) => {
          const updated = { ...prev, timestamp };
          if (payload.temperature !== undefined) updated.temperature = payload.temperature;
          if (payload.humidity !== undefined) updated.humidity = payload.humidity;
          if (payload.soil_moisture !== undefined) updated.soilMoisture = payload.soil_moisture;
          if (payload.soilMoisture !== undefined) updated.soilMoisture = payload.soilMoisture;

          // Add to history
          setHistory((prevHistory) => {
            const newHistory = [...prevHistory, { ...updated, timestamp }];
            // Keep last 2 hours (assuming 1 reading every 30s -> 240 readings)
            if (newHistory.length > 240) {
              return newHistory.slice(newHistory.length - 240);
            }
            return newHistory;
          });

          return updated;
        });
      } catch (e) {
        console.error('Failed to parse MQTT message', e);
      }
    });

    setClient(newClient);

    return () => {
      if (newClient) newClient.end();
    };
  }, [settings.brokerUrl, settings.topicTemp, settings.topicHum, settings.topicSoil]);

  const handleSaveSettings = (newSettings) => {
    setSettings(newSettings);
    localStorage.setItem('greenhouseSettings', JSON.stringify(newSettings));
    setShowSettings(false);
  };

  // Compute Active Alerts
  const activeAlerts = [];
  const addAlert = (sensor, name, value, unit) => {
    if (value === null) return;
    const status = getStatus(value, settings.thresholds[sensor]);
    if (status !== 'normal') {
      activeAlerts.push({ sensor: name, status, value, unit });
    }
  };

  addAlert('temperature', 'Temperature', currentReadings.temperature, '°C');
  addAlert('humidity', 'Humidity', currentReadings.humidity, '%');
  addAlert('soilMoisture', 'Soil Moisture', currentReadings.soilMoisture, '%');

  const getConnectionIcon = () => {
    if (connectionStatus === 'connected') return <Wifi size={18} color="var(--color-green)" />;
    if (connectionStatus === 'reconnecting') return <Loader size={18} color="var(--color-yellow)" className="animate-spin" style={{ animation: 'spin 2s linear infinite' }} />;
    return <WifiOff size={18} color="var(--color-red)" />;
  };

  return (
    <div className="container">
      <style>{`@keyframes spin { 100% { transform: rotate(360deg); } }`}</style>
      
      {/* Header */}
      <header className="flex justify-between items-center" style={{ marginBottom: '32px' }}>
        <div>
          <h1 style={{ fontSize: '2rem', marginBottom: '8px', color: 'white' }}>Greenhouse Dashboard</h1>
          <div className="flex items-center gap-2" style={{ color: 'var(--text-muted)' }}>
            {getConnectionIcon()}
            <span style={{ textTransform: 'capitalize' }}>{connectionStatus}</span>
            <span style={{ opacity: 0.5 }}>|</span>
            <span style={{ fontSize: '0.9rem' }}>{settings.brokerUrl}</span>
          </div>
        </div>
        <button className="btn-icon" onClick={() => setShowSettings(true)}>
          <Settings size={28} />
        </button>
      </header>

      {/* Alert Banner */}
      <AlertBanner alerts={activeAlerts} />

      {/* Live Cards */}
      <div className="grid md:grid-cols-3 gap-6" style={{ marginBottom: '32px' }}>
        <LiveCard 
          title="Air Temperature" 
          type="temperature"
          value={currentReadings.temperature}
          unit="°C"
          timestamp={currentReadings.timestamp}
          limits={settings.thresholds.temperature}
        />
        <LiveCard 
          title="Air Humidity" 
          type="humidity"
          value={currentReadings.humidity}
          unit="%"
          timestamp={currentReadings.timestamp}
          limits={settings.thresholds.humidity}
        />
        <LiveCard 
          title="Soil Moisture" 
          type="soilMoisture"
          value={currentReadings.soilMoisture}
          unit="%"
          timestamp={currentReadings.timestamp}
          limits={settings.thresholds.soilMoisture}
        />
      </div>

      {/* History Charts */}
      <div className="grid md:grid-cols-1 gap-6">
        <HistoryChart 
          title="Temperature"
          data={history}
          dataKey="temperature"
          color="var(--color-blue)"
          unit="°C"
          limits={settings.thresholds.temperature}
        />
        <HistoryChart 
          title="Humidity"
          data={history}
          dataKey="humidity"
          color="var(--color-blue)"
          unit="%"
          limits={settings.thresholds.humidity}
        />
        <HistoryChart 
          title="Soil Moisture"
          data={history}
          dataKey="soilMoisture"
          color="var(--color-blue)"
          unit="%"
          limits={settings.thresholds.soilMoisture}
        />
      </div>

      {/* Settings Modal */}
      {showSettings && (
        <SettingsPanel 
          settings={settings}
          onSave={handleSaveSettings}
          onClose={() => setShowSettings(false)}
        />
      )}
    </div>
  );
}

export default App;
