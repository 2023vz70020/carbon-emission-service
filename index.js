const express = require('express');
const app = express();
app.use(express.json());

// In-memory Database per service requirement (kg CO2 per unit)
const factors = [
  { activityType: "flight", co2PerUnitKg: 0.15, unit: "km" },
  { activityType: "electricity", co2PerUnitKg: 0.85, unit: "kWh" },
  { activityType: "diesel", co2PerUnitKg: 2.68, unit: "liters" }
];

// Health Check Endpoint
app.get('/health', (req, res) => res.status(200).send('Emission Service Healthy'));

// Fetch Emission Rate by Activity
app.get('/factors/:activityType', (req, res) => {
  const factor = factors.find(f => f.activityType.toLowerCase() === req.params.activityType.toLowerCase());
  if (!factor) return res.status(404).json({ message: "Emission factor not found" });
  res.json(factor);
});

// Add New Emission Factor
app.post('/factors', (req, res) => {
  const { activityType, co2PerUnitKg, unit } = req.body;
  if (!activityType || !co2PerUnitKg || !unit) {
    return res.status(400).json({ message: "activityType, co2PerUnitKg, and unit are required" });
  }
  const newFactor = { activityType, co2PerUnitKg: parseFloat(co2PerUnitKg), unit };
  factors.push(newFactor);
  res.status(201).json(newFactor);
});

const PORT = process.env.PORT || 5002;
app.listen(PORT, () => console.log(`Emission Service running on port ${PORT}`));