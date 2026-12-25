import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectSchemeRead } from '../../platforms/cases.js'
import { niconico } from './niconico.js'

const pageCases: Array<PageCase> = [
  ['https://ch.nicovideo.jp/examplechannel', 'channel', { channel: 'examplechannel' }],
  ['https://ch.nicovideo.jp/examplechannel/live', 'live', { channel: 'examplechannel' }],
  ['https://ch.nicovideo.jp/examplechannel/blomaga', 'blomaga', { channel: 'examplechannel' }],
  ['https://ch.nicovideo.jp/live', 'channel', { channel: 'live' }],
  ['https://ch.nicovideo.jp/ExampleChannel/video', 'channel', { channel: 'ExampleChannel' }],
]

const edgePageCases: Array<PageCase> = [
  ['https://ch.nicovideo.jp/examplechannel/Blomaga', 'blomaga', { channel: 'examplechannel' }],
  [
    'https://ch.nicovideo.jp/examplechannel/Blomaga/ar1234567',
    'blomaga',
    { channel: 'examplechannel' },
  ],
]

const refusedPageValues: Array<string> = [
  'https://example.com/examplechannel',
  'https://ch.nicovideo.jp/favicon.ico',
  'https://ch.nicovideo.jp/',
  'https://www.nicovideo.jp/user/12345',
  'https://example.com/',
]

describe('niconico', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectSchemeRead(niconico, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(niconico.readUrl(value)).toBeUndefined()
  })

  it('should read a capitalized route word as a lenient match', () => {
    const value = 'https://ch.nicovideo.jp/examplechannel/Live'
    const page = niconico.readUrl(value)

    expect(page?.key).toBe('live')
    expect(page?.isLenientMatch).toBe(true)
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectSchemeRead(niconico, [value, key, params], true)
    })
  })
})
