import { createContext, useCallback, useContext, useMemo, useState } from 'react'

export const UNITS = ['metric', 'imperial']
const DEFAULT_UNITS = 'metric'
const FAHRENHEIT_RATIO = 9 / 5
const FAHRENHEIT_OFFSET = 32

const PreferencesContext = createContext(null)

function convertTemperature(celsius, units) {
  if (units === 'imperial') return `${Math.round(celsius * FAHRENHEIT_RATIO + FAHRENHEIT_OFFSET)} °F`
  return `${Math.round(celsius)} °C`
}

export function PreferencesProvider({ children }) {
  const [units, setUnits] = useState(DEFAULT_UNITS)

  const formatTemp = useCallback((celsius) => convertTemperature(celsius, units), [units])

  const value = useMemo(() => ({ units, setUnits, formatTemp }), [units, formatTemp])

  return <PreferencesContext.Provider value={value}>{children}</PreferencesContext.Provider>
}

export function usePreferences() {
  const context = useContext(PreferencesContext)
  if (!context) throw new Error('usePreferences must be used inside PreferencesProvider')
  return context
}
