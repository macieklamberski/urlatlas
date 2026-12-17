import { describe, expect, it } from 'bun:test'
import { bluesky } from './bluesky.js'

describe('bluesky', () => {
  it('should build the API URL of a profile', () => {
    const value = { handle: 'bsky.app' }
    const expected = 'https://public.api.bsky.app/xrpc/app.bsky.actor.getProfile?actor=bsky.app'

    expect(bluesky.buildUrl('profile', value)).toBe(expected)
  })
})
