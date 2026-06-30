export const TEMPERATURE_ALERT_THRESHOLD_C = 5;

type Direction = "warmer" | "cooler" | "same";

export function evaluateTemperatureAlert(
  currentTemperature: number,
  lastYearAverage: number,
  thresholdC: number = TEMPERATURE_ALERT_THRESHOLD_C,
) {
  const deviation = currentTemperature - lastYearAverage;
  const direction: Direction =
    deviation > 0 ? "warmer" : deviation < 0 ? "cooler" : "same";
  return {
    shouldAlert: Math.abs(deviation) > thresholdC,
    deviation,
    direction,
  };
}
