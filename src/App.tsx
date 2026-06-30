import { useCurrentWeather, useLastYearDailyMean } from "./hooks/useWeather";
import {
  evaluateTemperatureAlert,
  TEMPERATURE_ALERT_THRESHOLD_C,
} from "./lib/temperatureAlert";

function formatTemp(value: number, units: string) {
  return `${value.toFixed(1)} ${units}`;
}

export default function App() {
  const current = useCurrentWeather();
  const lastYear = useLastYearDailyMean();

  const isLoading = current.isPending || lastYear.isPending;
  const isError = current.isError || lastYear.isError;
  const bothLoaded = !isLoading && !isError && current.data && lastYear.data;

  const alert = bothLoaded
    ? evaluateTemperatureAlert(
        current.data!.temperature,
        lastYear.data!.meanTemperature,
      )
    : null;

  return (
    <div className="min-h-screen bg-base-200 flex items-center justify-center p-6">
      <div className="card w-full max-w-md bg-base-100 shadow-xl">
        <div className="card-body gap-4">
          <h1 className="card-title">Moscow Weather</h1>

          {isLoading && (
            <div className="flex items-center gap-2">
              <span className="loading loading-spinner loading-sm" />
              <span>Loading weather…</span>
            </div>
          )}

          {!isLoading && isError && (
            <div role="alert" className="alert alert-error">
              <span>
                Failed to load weather:{" "}
                {(current.error as Error | undefined)?.message ??
                  (lastYear.error as Error | undefined)?.message}
              </span>
            </div>
          )}

          {bothLoaded && (
            <>
              <div>
                <div className="text-sm opacity-70">Current temperature</div>
                <div className="text-4xl font-semibold">
                  {formatTemp(current.data!.temperature, current.data!.units)}
                </div>
                <div className="text-xs opacity-60">
                  As of {current.data!.time}
                </div>
              </div>

              <div>
                <div className="text-sm opacity-70">
                  Average on this day last year ({lastYear.data!.date})
                </div>
                <div className="text-2xl">
                  {formatTemp(
                    lastYear.data!.meanTemperature,
                    lastYear.data!.units,
                  )}
                </div>
              </div>

              {alert && (
                <div
                  role="alert"
                  className={`alert ${alert.shouldAlert ? "alert-warning" : "alert-success"}`}
                  data-testid="temperature-alert"
                >
                  <span>
                    {alert.shouldAlert
                      ? `Heads up: today is ${Math.abs(alert.deviation).toFixed(1)}° ${alert.direction} than this day last year (threshold ${TEMPERATURE_ALERT_THRESHOLD_C}°).`
                      : `Within ${TEMPERATURE_ALERT_THRESHOLD_C}° of this day last year (Δ ${alert.deviation.toFixed(1)}°).`}
                  </span>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
