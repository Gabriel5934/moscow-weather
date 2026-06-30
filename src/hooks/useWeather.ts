import { useQuery } from '@tanstack/react-query'
import type {
  ArchiveResponse,
  CurrentWeather,
  DailyMean,
  ForecastResponse,
} from '../api/types'
import { MOSCOW, lastYearSameDay } from '../api/utils'

async function fetchCurrentWeather(): Promise<CurrentWeather> {
  const url = new URL('https://api.open-meteo.com/v1/forecast')
  url.search = new URLSearchParams({
    latitude: String(MOSCOW.latitude),
    longitude: String(MOSCOW.longitude),
    current: 'temperature_2m',
    timezone: MOSCOW.timezone,
  }).toString()

  const res = await fetch(url)
  if (!res.ok) throw new Error(`Forecast request failed: ${res.status}`)
  const data = (await res.json()) as ForecastResponse
  return {
    temperature: data.current.temperature_2m,
    time: data.current.time,
    units: data.current_units.temperature_2m,
  }
}

async function fetchDailyMean(date: string): Promise<DailyMean> {
  const url = new URL('https://archive-api.open-meteo.com/v1/archive')
  url.search = new URLSearchParams({
    latitude: String(MOSCOW.latitude),
    longitude: String(MOSCOW.longitude),
    start_date: date,
    end_date: date,
    daily: 'temperature_2m_mean',
    timezone: MOSCOW.timezone,
  }).toString()

  const res = await fetch(url)
  if (!res.ok) throw new Error(`Archive request failed: ${res.status}`)
  const data = (await res.json()) as ArchiveResponse
  const mean = data.daily.temperature_2m_mean[0]
  if (mean == null) throw new Error(`No archive temperature available for ${date}`)
  return {
    date: data.daily.time[0],
    meanTemperature: mean,
    units: data.daily_units.temperature_2m_mean,
  }
}

export function useCurrentWeather() {
  return useQuery({
    queryKey: ['weather', 'current', 'moscow'],
    queryFn: fetchCurrentWeather,
    staleTime: 5 * 60 * 1000,
  })
}

export function useLastYearDailyMean(today: Date = new Date()) {
  const date = lastYearSameDay(today)
  return useQuery({
    queryKey: ['weather', 'archive', 'moscow', date],
    queryFn: () => fetchDailyMean(date),
    staleTime: 24 * 60 * 60 * 1000,
  })
}
