import { act, renderHook } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { useDebounce } from './useDebounce.jsx'

const DELAY_MS = 500
const INITIAL_VALUE = 'al'
const NEXT_VALUE = 'alm'

describe('useDebounce', () => {
  beforeEach(() => {
    vi.useFakeTimers()
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  it('updates the value only after the delay has passed', () => {
    const { result, rerender } = renderHook(({ value }) => useDebounce(value, DELAY_MS), {
      initialProps: { value: INITIAL_VALUE },
    })

    rerender({ value: NEXT_VALUE })
    act(() => vi.advanceTimersByTime(DELAY_MS - 1))
    expect(result.current).toBe(INITIAL_VALUE)

    act(() => vi.advanceTimersByTime(1))
    expect(result.current).toBe(NEXT_VALUE)
  })
})
