import { describe, expect, it } from 'bun:test'
import { bluesky } from './bluesky.js'

describe('bluesky', () => {
  it('should build the API URL of a profile', () => {
    const value = { handle: 'bsky.app' }
    const expected = 'https://public.api.bsky.app/xrpc/app.bsky.actor.getProfile?actor=bsky.app'

    expect(bluesky.buildUrl('profile', value)).toBe(expected)
  })

  it('should build the image of the owner of a posts feed', () => {
    const value = { handle: 'jay.bsky.social' }
    const expected =
      'https://public.api.bsky.app/xrpc/app.bsky.actor.getProfile?actor=jay.bsky.social'

    expect(bluesky.buildUrl('posts', value)).toBe(expected)
  })
})
