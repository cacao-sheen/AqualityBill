// Sample readings for the /iot/preview design page only. Nothing here is sent
// to the backend or database, and the page labels the values as sample data.

// Smooth, repeatable drift so the same moment always gives the same value.
function wave(t: number, base: number, swing: number, phase: number) {
  return base + swing * (0.6 * Math.sin(t / 97 + phase) + 0.4 * Math.sin(t / 31 + phase * 2))
}

export function demoReading(time = Date.now()) {
  const t = time / 1000
  return {
    device_id: 'demo',
    ph: wave(t, 7.15, 0.25, 0),
    turbidity: wave(t, 1.25, 0.75, 1),
    tds_ppm: wave(t, 185, 35, 2),
    temperature_c: wave(t, 23.8, 0.7, 3),
    timestamp: new Date(time).toISOString(),
  }
}

// Last hour, one reading every 2 minutes, oldest first.
export function demoHistory(now = Date.now()) {
  return Array.from({ length: 31 }, (_, i) => demoReading(now - (30 - i) * 120000))
}

export function demoForecast() {
  const { ph, turbidity, tds_ppm, temperature_c } = demoReading(Date.now() + 600000)
  return { prediction: { ph, turbidity, tds_ppm, temperature_c }, is_abnormal: false }
}
