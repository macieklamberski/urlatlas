import { describe, expect, it } from 'bun:test'
import type { PlayerCase, PlayerMainUrlCase } from '../platforms/cases.js'
import { expectMainUrl, expectRead } from '../platforms/cases.js'
import { bluesky } from './bluesky.js'

const playerCases: Array<PlayerCase> = [
  [
    'https://embed.bsky.app/embed/did:plc:z72i7hdynmk6r22z27h6tvur/app.bsky.feed.post/3kgaz2bsxbs2y',
    'post',
    { did: 'did:plc:z72i7hdynmk6r22z27h6tvur', rkey: '3kgaz2bsxbs2y' },
  ],
  [
    'https://bsky.app/profile/did:plc:bgfdt2ekglwcly5wuclxdecw/post/3mpk4zwbyxs2t',
    'post',
    {
      scheme: 'https',
      host: 'bsky.app',
      did: 'did:plc:bgfdt2ekglwcly5wuclxdecw',
      rkey: '3mpk4zwbyxs2t',
    },
  ],
  [
    'https://deer.social/profile/did:plc:bgfdt2ekglwcly5wuclxdecw/post/3mpk4zwbyxs2t',
    'post',
    {
      scheme: 'https',
      host: 'deer.social',
      did: 'did:plc:bgfdt2ekglwcly5wuclxdecw',
      rkey: '3mpk4zwbyxs2t',
    },
  ],
  [
    'https://main.bsky.dev/profile/did:plc:bgfdt2ekglwcly5wuclxdecw/post/3mpk4zwbyxs2t',
    'post',
    {
      scheme: 'https',
      host: 'main.bsky.dev',
      did: 'did:plc:bgfdt2ekglwcly5wuclxdecw',
      rkey: '3mpk4zwbyxs2t',
    },
  ],
]

const edgePlayerCases: Array<PlayerCase> = [
  [
    'https://embed.bsky.app/embed/did:plc:bgfdt2ekglwcly5wuclxdecw/app.bsky.feed.post/3mpk4zwbyxs2t/',
    'post',
    { did: 'did:plc:bgfdt2ekglwcly5wuclxdecw', rkey: '3mpk4zwbyxs2t' },
  ],
]

const refusedPlayerValues: Array<string> = [
  'https://bsky.app/profile/alice.bsky.social/post/3kgaz2bsxbs2y',
  'https://embed.bsky.app/embed/bsky.app/app.bsky.feed.post/3kgaz2bsxbs2y',
  'https://embed.bsky.app/embed/alice.bsky.social/app.bsky.feed.like/3kgaz2bsxbs2y',
  'https://bsky.app/profile/did:plc:bgfdt2ekglwcly5wuclxdecw',
  'https://www.bsky.app/profile/did:plc:bgfdt2ekglwcly5wuclxdecw/post/3mpk4zwbyxs2t',
  'https://example.com/embed/did:plc:z72i7hdynmk6r22z27h6tvur/app.bsky.feed.post/3kgaz2bsxbs2y',
  'https://example.com/profile/did:plc:bgfdt2ekglwcly5wuclxdecw/post/3mpk4zwbyxs2t',
]

const playerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://bsky.app/profile/did:plc:bgfdt2ekglwcly5wuclxdecw/post/3mpk4zwbyxs2t?ref_src=embed',
    'https://embed.bsky.app/embed/did:plc:bgfdt2ekglwcly5wuclxdecw/app.bsky.feed.post/3mpk4zwbyxs2t',
  ],
  [
    'https://deer.social/profile/did:plc:bgfdt2ekglwcly5wuclxdecw/post/3mpk4zwbyxs2t',
    'https://embed.bsky.app/embed/did:plc:bgfdt2ekglwcly5wuclxdecw/app.bsky.feed.post/3mpk4zwbyxs2t',
  ],
  [
    'https://main.bsky.dev/profile/did:plc:bgfdt2ekglwcly5wuclxdecw/post/3mpk4zwbyxs2t',
    'https://embed.bsky.app/embed/did:plc:bgfdt2ekglwcly5wuclxdecw/app.bsky.feed.post/3mpk4zwbyxs2t',
  ],
]

const edgePlayerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://embed.bsky.app/EMBED/did:plc:bgfdt2ekglwcly5wuclxdecw/APP.BSKY.FEED.POST/3mpk4zwbyxs2t',
    'https://embed.bsky.app/embed/did:plc:bgfdt2ekglwcly5wuclxdecw/app.bsky.feed.post/3mpk4zwbyxs2t',
  ],
]

describe('bluesky', () => {
  it.each(playerCases)('should read %s as the %s player', (value, key, params) => {
    expectRead(bluesky, [value, key, params], false)
  })

  it.each(refusedPlayerValues)('should return undefined for %s', (value) => {
    expect(bluesky.readUrl(value)).toBeUndefined()
  })

  it.each(playerMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(bluesky, [value, expected], false)
  })

  it('should build the player of a post', () => {
    const value = {
      did: 'did:plc:z72i7hdynmk6r22z27h6tvur',
      rkey: '3kgaz2bsxbs2y',
    }
    const expected =
      'https://embed.bsky.app/embed/did:plc:z72i7hdynmk6r22z27h6tvur/app.bsky.feed.post/3kgaz2bsxbs2y'

    expect(bluesky.buildUrl('post', value)).toBe(expected)
  })

  describe('edge spellings', () => {
    it.each(edgePlayerCases)('should read %s as the %s player', (value, key, params) => {
      expectRead(bluesky, [value, key, params], true)
    })

    it.each(edgePlayerMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(bluesky, [value, expected], true)
    })
  })
})
