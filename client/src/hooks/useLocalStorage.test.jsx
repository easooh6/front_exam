import { act, renderHook } from '@testing-library/react'
import { beforeEach, describe, expect, it } from 'vitest'
import { useLocalStorage } from './useLocalStorage.jsx'

const KEY = 'test-key'

describe('useLocalStorage', () => {
  beforeEach(() => localStorage.clear())

  it('saves the new value and reads it on the next mount', () => {
    const first = renderHook(() => useLocalStorage(KEY, 'initial'))
    expect(first.result.current[0]).toBe('initial')

    act(() => first.result.current[1]('updated'))
    first.unmount()

    const second = renderHook(() => useLocalStorage(KEY, 'initial'))
    expect(second.result.current[0]).toBe('updated')
  })

  it('falls back to the initial value when the stored JSON is broken', () => {
    localStorage.setItem(KEY, '{broken')

    const { result } = renderHook(() => useLocalStorage(KEY, 'initial'))

    expect(result.current[0]).toBe('initial')
  })
})
