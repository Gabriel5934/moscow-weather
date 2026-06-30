import { describe, it, expect } from 'vitest'
import {
  evaluateTemperatureAlert,
  TEMPERATURE_ALERT_THRESHOLD_C,
} from './temperatureAlert'

describe('evaluateTemperatureAlert', () => {
  it('does NOT alert when current matches last-year average', () => {
    const result = evaluateTemperatureAlert(20, 20)
    expect(result.shouldAlert).toBe(false)
    expect(result.deviation).toBe(0)
    expect(result.direction).toBe('same')
  })

  it('does NOT alert when deviation is exactly the threshold (5°C warmer)', () => {
    const result = evaluateTemperatureAlert(25, 20)
    expect(result.shouldAlert).toBe(false)
    expect(result.deviation).toBe(5)
    expect(result.direction).toBe('warmer')
  })

  it('does NOT alert when deviation is exactly the threshold (5°C cooler)', () => {
    const result = evaluateTemperatureAlert(15, 20)
    expect(result.shouldAlert).toBe(false)
    expect(result.deviation).toBe(-5)
    expect(result.direction).toBe('cooler')
  })

  it('ALERTS when current is more than 5°C warmer than last-year average', () => {
    const result = evaluateTemperatureAlert(26, 20)
    expect(result.shouldAlert).toBe(true)
    expect(result.deviation).toBe(6)
    expect(result.direction).toBe('warmer')
  })

  it('ALERTS when current is more than 5°C cooler than last-year average', () => {
    const result = evaluateTemperatureAlert(14, 20)
    expect(result.shouldAlert).toBe(true)
    expect(result.deviation).toBe(-6)
    expect(result.direction).toBe('cooler')
  })

  it('ALERTS just past the threshold boundary (5.01°C deviation)', () => {
    const result = evaluateTemperatureAlert(25.01, 20)
    expect(result.shouldAlert).toBe(true)
  })

  it('handles negative temperatures correctly (Moscow winter scenario)', () => {
    const result = evaluateTemperatureAlert(-3, -10)
    expect(result.shouldAlert).toBe(true)
    expect(result.deviation).toBe(7)
    expect(result.direction).toBe('warmer')
  })

  it('uses the documented threshold of 5°C', () => {
    expect(TEMPERATURE_ALERT_THRESHOLD_C).toBe(5)
  })

  it('respects a custom threshold override', () => {
    const result = evaluateTemperatureAlert(23, 20, 2)
    expect(result.shouldAlert).toBe(true)
    expect(result.deviation).toBe(3)
  })
})
