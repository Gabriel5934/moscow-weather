export type CurrentWeather = {
  temperature: number
  time: string
  units: string
}

export type DailyMean = {
  date: string
  meanTemperature: number
  units: string
}

export type ForecastResponse = {
  current: { time: string; temperature_2m: number }
  current_units: { temperature_2m: string }
}

export type ArchiveResponse = {
  daily: { time: string[]; temperature_2m_mean: (number | null)[] }
  daily_units: { temperature_2m_mean: string }
}
