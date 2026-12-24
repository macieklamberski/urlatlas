import { describe, expect, it } from 'bun:test'
import type { FaviconEntry } from '../../types.js'
import { bluesky } from './bluesky.js'

describe('bluesky', () => {
  it('should build the API URL of a profile with its pointer', () => {
    const value = { handle: 'bsky.app' }
    const expected: FaviconEntry = {
      uri: 'https://public.api.bsky.app/xrpc/app.bsky.actor.getProfile?actor=bsky.app',
      key: 'api',
      pointers: ['/avatar'],
    }

    expect(bluesky.getFaviconEntry('api', { values: value })).toEqual(expected)
  })
})
