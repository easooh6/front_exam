import { afterEach, describe, expect, it, vi } from 'vitest'
import { getCities, getCity } from './weatherApi.jsx'

afterEach(() => vi.unstubAllGlobals())

describe('weatherApi errors', () => {
  it('turns a network failure into a readable message', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new TypeError('Failed to fetch')))

    await expect(getCities()).rejects.toMatchObject({
      status: 0,
      message: expect.stringMatching(/cannot reach the server/i),
    })
  })

  it('keeps the HTTP status and explains it to the user', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(new Response('{}', { status: 404 })))

    await expect(getCity('nowhere')).rejects.toMatchObject({ status: 404, message: 'City not found' })
  })
})
