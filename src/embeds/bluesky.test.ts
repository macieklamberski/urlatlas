import { describe, expect, it } from 'bun:test'
import type { PlayerCase } from '../platforms/cases.js'
import { expectRead } from '../platforms/cases.js'
import { bluesky } from './bluesky.js'

const playerCases: Array<PlayerCase> = [
  [
    'https://embed.bsky.app/embed/did:plc:z72i7hdynmk6r22z27h6tvur/app.bsky.feed.post/3kgaz2bsxbs2y',
    'post',
    { handle: 'did:plc:z72i7hdynmk6r22z27h6tvur', rkey: '3kgaz2bsxbs2y' },
  ],
]

const refusedPlayerValues: Array<string> = [
  'https://bsky.app/profile/alice.bsky.social/post/3kgaz2bsxbs2y',
  'https://embed.bsky.app/embed/alice.bsky.social/app.bsky.feed.like/3kgaz2bsxbs2y',
  'https://example.com/embed/alice.bsky.social/app.bsky.feed.post/3kgaz2bsxbs2y',
]

describe('bluesky', () => {
  it.each(playerCases)('should read %s as the %s player', (value, key, params) => {
    expectRead(bluesky, [value, key, params], false)
  })

  it.each(refusedPlayerValues)('should return undefined for %s', (value) => {
    expect(bluesky.readUrl(value)).toBeUndefined()
  })

  it('should build the player of a post', () => {
    const value = {
      handle: 'did:plc:z72i7hdynmk6r22z27h6tvur',
      rkey: '3kgaz2bsxbs2y',
    }
    const expected =
      'https://embed.bsky.app/embed/did:plc:z72i7hdynmk6r22z27h6tvur/app.bsky.feed.post/3kgaz2bsxbs2y'

    expect(bluesky.buildUrl('post', value)).toBe(expected)
  })
})
