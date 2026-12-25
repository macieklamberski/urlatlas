import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { bitchute } from './bitchute.js'

const pageCases: Array<PageCase> = [
  [
    'https://www.bitchute.com/channel/example/',
    'channel',
    { host: 'www.bitchute.com', channel: 'example', scheme: 'https' },
  ],
  [
    'https://bitchute.com/channel/example',
    'channel',
    { host: 'bitchute.com', channel: 'example', scheme: 'https' },
  ],
  [
    'https://old.bitchute.com/channel/example/',
    'channel',
    { host: 'old.bitchute.com', channel: 'example', scheme: 'https' },
  ],
  [
    'https://www.bitchute.com/channel/example/videos/',
    'channel',
    { host: 'www.bitchute.com', channel: 'example', scheme: 'https' },
  ],
  [
    'https://api.bitchute.com/channel/example/',
    'channel',
    { host: 'api.bitchute.com', channel: 'example', scheme: 'https' },
  ],
  [
    'https://api.bitchute.com/feeds/rss/channel/example/',
    'channel',
    { host: 'api.bitchute.com', channel: 'example', scheme: 'https' },
  ],
  [
    'https://www.bitchute.com/feeds/rss/channel/example/',
    'channel',
    { host: 'www.bitchute.com', channel: 'example', scheme: 'https' },
  ],
  [
    'https://old.bitchute.com/feeds/rss/channel/example/',
    'channel',
    { host: 'old.bitchute.com', channel: 'example', scheme: 'https' },
  ],
]

const edgePageCases: Array<PageCase> = [
  [
    'https://www.bitchute.com/Channel/example/',
    'channel',
    { host: 'www.bitchute.com', channel: 'example', scheme: 'https' },
  ],
]

const refusedPageValues: Array<string> = [
  'https://www.bitchute.com/channel/',
  'https://www.bitchute.com/video/abc123/',
  'https://www.bitchute.com/',
  'https://example.com/channel/example',
]

describe('bitchute', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectRead(bitchute, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(bitchute.readUrl(value)).toBeUndefined()
  })

  it('should read a capitalized route word as a lenient match', () => {
    const value = 'https://bitchute.com/Channel/example'
    const page = bitchute.readUrl(value)

    expect(page?.key).toBe('channel')
    expect(page?.isLenientMatch).toBe(true)
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectRead(bitchute, [value, key, params], true)
    })
  })
})
