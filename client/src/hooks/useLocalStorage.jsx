import { useCallback, useState } from 'react'

function readStoredValue(key, initialValue) {
  try {
    const rawValue = window.localStorage.getItem(key)
    return rawValue === null ? initialValue : JSON.parse(rawValue)
  } catch {
    return initialValue
  }
}

function writeStoredValue(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value))
  } catch {
    return
  }
}

export function useLocalStorage(key, initialValue) {
  const [value, setStoredState] = useState(() => readStoredValue(key, initialValue))

  const setValue = useCallback(
    (nextValue) => {
      setStoredState((previous) => {
        const resolvedValue = typeof nextValue === 'function' ? nextValue(previous) : nextValue
        writeStoredValue(key, resolvedValue)
        return resolvedValue
      })
    },
    [key],
  )

  return [value, setValue]
}
