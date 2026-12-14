import { useCallback, useEffect, useState } from 'react'

const INITIAL_STATE = { data: null, loading: true, error: null }

export function useFetch(fetcher) {
  const [state, setState] = useState(INITIAL_STATE)
  const [reloadCount, setReloadCount] = useState(0)

  useEffect(() => {
    const controller = new AbortController()
    setState((previous) => ({ ...previous, loading: true, error: null }))
    fetcher(controller.signal)
      .then((data) => {
        if (controller.signal.aborted) return
        setState({ data, loading: false, error: null })
      })
      .catch((error) => {
        if (controller.signal.aborted) return
        setState({ data: null, loading: false, error })
      })
    return () => controller.abort()
  }, [fetcher, reloadCount])

  const reload = useCallback(() => setReloadCount((count) => count + 1), [])

  return { ...state, reload }
}
