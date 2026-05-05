export const getStatus = (value, limits) => {
  if (value == null) return "disconnected";
  
  if (value < limits.criticalMin || value > limits.criticalMax) {
    return "critical";
  }
  if (value < limits.warningMin || value > limits.warningMax) {
    return "warning";
  }
  return "normal";
};

export const getStatusColor = (status) => {
  switch (status) {
    case "normal": return "var(--color-green)";
    case "warning": return "var(--color-yellow)";
    case "critical": return "var(--color-red)";
    default: return "var(--text-muted)";
  }
};

export const defaultThresholds = {
  temperature: {
    warningMin: 15, warningMax: 33,
    criticalMin: 10, criticalMax: 38
  },
  humidity: {
    warningMin: 40, warningMax: 85,
    criticalMin: 30, criticalMax: 90
  },
  soilMoisture: {
    warningMin: 30, warningMax: 80,
    criticalMin: 20, criticalMax: 90
  }
};

export const defaultSettings = {
  brokerUrl: "wss://test.mosquitto.org:8081/mqtt",
  topicTemp: "greenhouse/sensor/temperature",
  topicHum: "greenhouse/sensor/humidity",
  topicSoil: "greenhouse/sensor/soil",
  thresholds: defaultThresholds
};
