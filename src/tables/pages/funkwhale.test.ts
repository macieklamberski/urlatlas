import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { funkwhale } from './funkwhale.js'

const pageCases: Array<PageCase> = [
  [
    'https://open.audio/channels/stralci',
    'channel',
    { channel: 'stralci', scheme: 'https', host: 'open.audio' },
  ],
  [
    'https://open.audio/channels/stralci/episodes',
    'channel',
    { channel: 'stralci', scheme: 'https', host: 'open.audio' },
  ],
  [
    'https://open.audio/channels/@alice@tanukitunes.com',
    'remote-channel',
    { name: 'alice', domain: 'tanukitunes.com', scheme: 'https', host: 'open.audio' },
  ],
  [
    'https://open.audio/channels/%40alice%40tanukitunes.com/episodes',
    'remote-channel',
    { name: 'alice', domain: 'tanukitunes.com', scheme: 'https', host: 'open.audio' },
  ],
  [
    'http://example.org/channels/alice@tanukitunes.com',
    'remote-channel',
    { name: 'alice', domain: 'tanukitunes.com', scheme: 'http', host: 'example.org' },
  ],
  [
    'https://example.org/channels/alice@remote.example%2Fx',
    'channel',
    { channel: 'alice@remote.example/x', scheme: 'https', host: 'example.org' },
  ],
  [
    'https://open.audio/channels/@alice',
    'channel',
    { channel: '@alice', scheme: 'https', host: 'open.audio' },
  ],
]

const refusedPageValues: Array<string> = [
  'https://open.audio/',
  'https://open.audio/channels/',
  'https://open.audio/library/albums',
]

describe('funkwhale', () => {
  it('should read a capitalized route word as a lenient match', () => {
    const value = 'https://example.org/Channels/alice'
    const options = { base: [] }
    const page = funkwhale.readUrl(value, options)

    expect(page?.key).toBe('channel')
    expect(page?.isLenientMatch).toBe(true)
  })

  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectRead(funkwhale, [value, key, params], false, { isAnyHost: true })
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    const options = { isAnyHost: true }

    expect(funkwhale.readUrl(value, options)).toBeUndefined()
  })
})
