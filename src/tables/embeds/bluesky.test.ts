import { describe, expect, it } from 'bun:test'
import type { EmbedCase, EmbedMainUrlCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { bluesky } from './bluesky.js'

const embedCases: Array<EmbedCase> = [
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
  [
    'https://bsky.app/profile/alice.bsky.social/post/3kgaz2bsxbs2y',
    'post',
    {
      scheme: 'https',
      host: 'bsky.app',
      handle: 'alice.bsky.social',
      rkey: '3kgaz2bsxbs2y',
    },
  ],
  [
    'https://embed.bsky.app/embed/bsky.app/app.bsky.feed.post/3kgaz2bsxbs2y',
    'post',
    { handle: 'bsky.app', rkey: '3kgaz2bsxbs2y' },
  ],
  [
    'https://embed.bsky.app/embed/did:web:localhost%3A2583/app.bsky.feed.post/3kgaz2bsxbs2y',
    'post',
    { did: 'did:web:localhost%3A2583', rkey: '3kgaz2bsxbs2y' },
  ],
]

const edgeEmbedCases: Array<EmbedCase> = [
  [
    'https://embed.bsky.app/embed/did:plc:bgfdt2ekglwcly5wuclxdecw/app.bsky.feed.post/3mpk4zwbyxs2t/',
    'post',
    { did: 'did:plc:bgfdt2ekglwcly5wuclxdecw', rkey: '3mpk4zwbyxs2t' },
  ],
]

const refusedEmbedValues: Array<string> = [
  'https://bsky.app/profile/alice/post/3kgaz2bsxbs2y',
  'https://embed.bsky.app/embed/alice.bsky.social/app.bsky.feed.like/3kgaz2bsxbs2y',
  'https://bsky.app/profile/did:plc:bgfdt2ekglwcly5wuclxdecw',
  'https://www.bsky.app/profile/did:plc:bgfdt2ekglwcly5wuclxdecw/post/3mpk4zwbyxs2t',
  'https://example.com/embed/did:plc:z72i7hdynmk6r22z27h6tvur/app.bsky.feed.post/3kgaz2bsxbs2y',
  'https://example.com/profile/did:plc:bgfdt2ekglwcly5wuclxdecw/post/3mpk4zwbyxs2t',
]

const embedMainUrlCases: Array<EmbedMainUrlCase> = [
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
  [
    'https://deer.social/profile/alice.bsky.social/post/3kgaz2bsxbs2y?ref_src=embed',
    'https://embed.bsky.app/embed/alice.bsky.social/app.bsky.feed.post/3kgaz2bsxbs2y',
  ],
  [
    'https://bsky.app/profile/did:web:localhost%3A2583/post/3kgaz2bsxbs2y',
    'https://embed.bsky.app/embed/did:web:localhost%3A2583/app.bsky.feed.post/3kgaz2bsxbs2y',
  ],
]

const edgeEmbedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://embed.bsky.app/EMBED/did:plc:bgfdt2ekglwcly5wuclxdecw/APP.BSKY.FEED.POST/3mpk4zwbyxs2t',
    'https://embed.bsky.app/embed/did:plc:bgfdt2ekglwcly5wuclxdecw/app.bsky.feed.post/3mpk4zwbyxs2t',
  ],
]

const embedPageUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://embed.bsky.app/embed/did:plc:z72i7hdynmk6r22z27h6tvur/app.bsky.feed.post/3kq7aeuwbg42k',
    'https://bsky.app/profile/did:plc:z72i7hdynmk6r22z27h6tvur/post/3kq7aeuwbg42k',
  ],
  [
    'https://embed.bsky.app/embed/bsky.app/app.bsky.feed.post/3kgaz2bsxbs2y',
    'https://bsky.app/profile/bsky.app/post/3kgaz2bsxbs2y',
  ],
  [
    'https://embed.bsky.app/embed/did:web:localhost%3A2583/app.bsky.feed.post/3kgaz2bsxbs2y',
    'https://bsky.app/profile/did:web:localhost%3A2583/post/3kgaz2bsxbs2y',
  ],
]

describe('bluesky', () => {
  it.each(embedCases)('should read %s as the %s embed', (value, key, params) => {
    expectRead(bluesky, [value, key, params], false)
  })

  it.each(refusedEmbedValues)('should return undefined for %s', (value) => {
    expect(bluesky.readUrl(value)).toBeUndefined()
  })

  it.each(embedMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(bluesky, [value, expected], false)
  })

  it('should build the embed of a post', () => {
    const value = {
      did: 'did:plc:z72i7hdynmk6r22z27h6tvur',
      rkey: '3kgaz2bsxbs2y',
    }
    const expected =
      'https://embed.bsky.app/embed/did:plc:z72i7hdynmk6r22z27h6tvur/app.bsky.feed.post/3kgaz2bsxbs2y'

    expect(bluesky.buildUrl('post', value)).toBe(expected)
  })

  it.each(embedPageUrlCases)('should build the page of %s as %s', (value, expected) => {
    expect(bluesky.getPageUrl(value)).toBe(expected)
  })

  describe('edge spellings', () => {
    it.each(edgeEmbedCases)('should read %s as the %s embed', (value, key, params) => {
      expectRead(bluesky, [value, key, params], true)
    })

    it.each(edgeEmbedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(bluesky, [value, expected], true)
    })
  })
})
