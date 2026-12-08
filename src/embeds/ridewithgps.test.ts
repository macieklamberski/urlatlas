import { describe, expect, it } from 'bun:test'
import type { EmbedCase, EmbedMainUrlCase } from '../platforms/cases.js'
import { expectMainUrl, expectRead } from '../platforms/cases.js'
import { ridewithgps } from './ridewithgps.js'

const embedCases: Array<EmbedCase> = [
  ['https://ridewithgps.com/embeds?type=route&id=10953871', 'route', { id: '10953871' }],
  ['https://ridewithgps.com/embeds?id=10953871&type=route', 'route', { id: '10953871' }],
  [
    'https://ridewithgps.com/embeds?type=route&id=38758142&privacyCode=gFIyoiFuxy3rYBFA',
    'route',
    { id: '38758142', privacyCode: 'gFIyoiFuxy3rYBFA' },
  ],
  ['https://ridewithgps.com/embeds?type=trip&id=372416891', 'trip', { id: '372416891' }],
  ['https://ridewithgps.com/embeds?type=event&eventId=215602', 'event', { eventId: '215602' }],
  ['https://ridewithgps.com/routes/10953871/embed', 'route', { id: '10953871' }],
  ['https://ridewithgps.com/trips/372416891/embed', 'trip', { id: '372416891' }],
  ['https://ridewithgps.com/routes/10953871', 'route', { id: '10953871' }],
  [
    'https://ridewithgps.com/routes/38758142?privacyCode=gFIyoiFuxy3rYBFA',
    'route',
    { id: '38758142', privacyCode: 'gFIyoiFuxy3rYBFA' },
  ],
  ['https://ridewithgps.com/trips/372416891', 'trip', { id: '372416891' }],
  [
    'https://ridewithgps.com/embeds?type=route&id=46929481&title=2023%20Niseko%20Classic',
    'route',
    { id: '46929481', title: '2023 Niseko Classic' },
  ],
  ['https://ridewithgps.com/events/215602', 'event', { eventId: '215602' }],
  [
    'https://ridewithgps.com/events/215602-girona-road-2026',
    'event',
    { eventId: '215602', slug: 'girona-road-2026' },
  ],
  ['https://ridewithgps.com/embeds?type=route&id=10953871%25zz', 'route', { id: '10953871%zz' }],
]

const edgeEmbedCases: Array<EmbedCase> = [
  ['https://www.ridewithgps.com/routes/10953871', 'route', { id: '10953871' }],
  ['https://ridewithgps.com/embeds/?type=route&id=10953871', 'route', { id: '10953871' }],
  ['https://ridewithgps.com/routes/10953871/', 'route', { id: '10953871' }],
]

const refusedEmbedValues: Array<string> = [
  'https://ridewithgps.com/',
  'https://ridewithgps.com/embeds',
  'https://ridewithgps.com/embeds?type=collection&id=10953871',
  'https://ridewithgps.com/embeds?type=event&eventId=girona',
  'https://ridewithgps.com/events/215602/embed',
  'https://ridewithgps.com/routes/10953871/thumb.png',
  'https://evil.test/embeds?type=route&id=10953871',
  'https://ridewithgps.com.evil.test/routes/10953871',
]

const embedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://ridewithgps.com/embeds?type=route&id=10953871&sampleGraph=true&title=Day%201',
    'https://ridewithgps.com/embeds?type=route&id=10953871&title=Day%201',
  ],
  [
    'https://ridewithgps.com/embeds?id=10953871&sampleGraph=true&type=route',
    'https://ridewithgps.com/embeds?type=route&id=10953871',
  ],
  [
    'https://ridewithgps.com/embeds?type=route&id=38758142&privacyCode=gFIyoiFuxy3rYBFA&metricUnits=true',
    'https://ridewithgps.com/embeds?type=route&id=38758142&privacyCode=gFIyoiFuxy3rYBFA',
  ],
  [
    'https://ridewithgps.com/embeds?type=route&id=34497677&title=Loop&privacyCode=Kq7WdN2hPzVmT4rY',
    'https://ridewithgps.com/embeds?type=route&id=34497677&privacyCode=Kq7WdN2hPzVmT4rY&title=Loop',
  ],
  [
    'http://ridewithgps.com/routes/10953871/embed',
    'https://ridewithgps.com/embeds?type=route&id=10953871',
  ],
  [
    'https://ridewithgps.com/trips/372416891',
    'https://ridewithgps.com/embeds?type=trip&id=372416891',
  ],
  [
    'https://ridewithgps.com/events/215602-girona-road-2026',
    'https://ridewithgps.com/embeds?type=event&eventId=215602',
  ],
]

const edgeEmbedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://www.ridewithgps.com/trips/372416891/embed/',
    'https://ridewithgps.com/embeds?type=trip&id=372416891',
  ],
]

const embedPageUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://ridewithgps.com/embeds?type=route&id=10953871&sampleGraph=true',
    'https://ridewithgps.com/routes/10953871',
  ],
  ['https://ridewithgps.com/routes/10953871/embed', 'https://ridewithgps.com/routes/10953871'],
  [
    'https://ridewithgps.com/embeds?type=trip&id=372416891',
    'https://ridewithgps.com/trips/372416891',
  ],
  [
    'https://ridewithgps.com/embeds?type=event&eventId=215602',
    'https://ridewithgps.com/events/215602',
  ],
  [
    'https://ridewithgps.com/events/215602-girona-road-2026',
    'https://ridewithgps.com/events/215602',
  ],
]

const pagelessEmbedValues: Array<string> = [
  'https://ridewithgps.com/embeds?type=route&id=38758142&privacyCode=gFIyoiFuxy3rYBFA',
  'https://ridewithgps.com/routes/38758142?privacyCode=gFIyoiFuxy3rYBFA',
  'https://ridewithgps.com/embeds?type=trip&id=372416891&privacyCode=gFIyoiFuxy3rYBFA',
]

describe('ridewithgps', () => {
  it.each(embedCases)('should read %s as the %s embed', (value, key, params) => {
    expectRead(ridewithgps, [value, key, params], false)
  })

  it.each(refusedEmbedValues)('should return undefined for %s', (value) => {
    expect(ridewithgps.readUrl(value)).toBeUndefined()
  })

  it.each(embedMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(ridewithgps, [value, expected], false)
  })

  it.each(embedPageUrlCases)('should build the page of %s as %s', (value, expected) => {
    expect(ridewithgps.getPageUrl(value)).toBe(expected)
  })

  it.each(pagelessEmbedValues)('should build no page for the private item %s', (value) => {
    expect(ridewithgps.getPageUrl(value)).toBeUndefined()
  })

  describe('edge spellings', () => {
    it.each(edgeEmbedCases)('should read %s as the %s embed', (value, key, params) => {
      expectRead(ridewithgps, [value, key, params], true)
    })

    it.each(edgeEmbedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(ridewithgps, [value, expected], true)
    })
  })
})
