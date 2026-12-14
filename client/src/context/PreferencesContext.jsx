import { createContext, useCallback, useContext, useMemo } from 'react'
import { useLocalStorage } from '../hooks/useLocalStorage.jsx'

export const UNITS = ['metric', 'imperial']
const DEFAULT_UNITS = 'metric'
const STORAGE_KEY = 'units'
const FAHRENHEIT_RATIO = 9 / 5
const FAHRENHEIT_OFFSET = 32

const PreferencesContext = createContext(null)

function convertTemperature(celsius, units) {
  if (units === 'imperial') return `${Math.round(celsius * FAHRENHEIT_RATIO + FAHRENHEIT_OFFSET)} °F`
  return `${Math.round(celsius)} °C`
}

export function PreferencesProvider({ children }) {
  const [savedUnits, setUnits] = useLocalStorage(STORAGE_KEY, DEFAULT_UNITS)
  const units = UNITS.includes(savedUnits) ? savedUnits : DEFAULT_UNITS

  const formatTemp = useCallback((celsius) => convertTemperature(celsius, units), [units])

  const value = useMemo(() => ({ units, setUnits, formatTemp }), [units, setUnits, formatTemp])

  return <PreferencesContext.Provider value={value}>{children}</PreferencesContext.Provider>
}

export function usePreferences() {
  const context = useContext(PreferencesContext)
  if (!context) throw new Error('usePreferences must be used inside PreferencesProvider')
  return context
}
