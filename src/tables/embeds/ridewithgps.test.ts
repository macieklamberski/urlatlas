import { describe, expect, it } from 'bun:test'
import type { EmbedCase, EmbedMainUrlCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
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
  [
    'https://ridewithgps.com/routes/10953871/embed',
    'route',
    { scheme: 'https', host: 'ridewithgps.com', id: '10953871' },
  ],
  [
    'https://ridewithgps.com/trips/372416891/embed',
    'trip',
    { scheme: 'https', host: 'ridewithgps.com', id: '372416891' },
  ],
  [
    'https://ridewithgps.com/routes/10953871',
    'route',
    { scheme: 'https', host: 'ridewithgps.com', id: '10953871' },
  ],
  [
    'https://ridewithgps.com/routes/38758142?privacyCode=gFIyoiFuxy3rYBFA',
    'route',
    { scheme: 'https', host: 'ridewithgps.com', id: '38758142', privacyCode: 'gFIyoiFuxy3rYBFA' },
  ],
  [
    'https://ridewithgps.com/trips/372416891',
    'trip',
    { scheme: 'https', host: 'ridewithgps.com', id: '372416891' },
  ],
  [
    'https://ridewithgps.com/embeds?type=route&id=46929481&title=2023%20Niseko%20Classic',
    'route',
    { id: '46929481', title: '2023 Niseko Classic' },
  ],
  [
    'https://ridewithgps.com/events/215602',
    'event',
    { scheme: 'https', host: 'ridewithgps.com', eventId: '215602' },
  ],
  [
    'https://ridewithgps.com/events/215602-girona-road-2026',
    'event',
    { scheme: 'https', host: 'ridewithgps.com', eventId: '215602', slug: 'girona-road-2026' },
  ],
  ['https://ridewithgps.com/embeds?type=route&id=10953871%25zz', 'route', { id: '10953871%zz' }],
  [
    'https://rwgps-embeds.com/routes/39120206/embed',
    'route',
    { scheme: 'https', host: 'rwgps-embeds.com', id: '39120206' },
  ],
  [
    'https://rwgps-embeds.com/trips/11833494/embed',
    'trip',
    { scheme: 'https', host: 'rwgps-embeds.com', id: '11833494' },
  ],
  [
    'https://rwgps-embeds.com/embeds?type=route&id=25912469',
    'route',
    { scheme: 'https', host: 'rwgps-embeds.com', id: '25912469' },
  ],
  [
    'https://rwgps-embeds.com/embeds?type=trip&id=26438480&title=2018-08-08-Netherlands',
    'trip',
    { scheme: 'https', host: 'rwgps-embeds.com', id: '26438480', title: '2018-08-08-Netherlands' },
  ],
  [
    'https://rwgps-embeds.com/embeds?type=route&id=22669745&title=PTBO%20-%20Ottawa&privacyCode=IgOi6LUbHUintTWD',
    'route',
    {
      scheme: 'https',
      host: 'rwgps-embeds.com',
      id: '22669745',
      privacyCode: 'IgOi6LUbHUintTWD',
      title: 'PTBO - Ottawa',
    },
  ],
]

const edgeEmbedCases: Array<EmbedCase> = [
  [
    'https://www.ridewithgps.com/routes/10953871',
    'route',
    { scheme: 'https', host: 'ridewithgps.com', id: '10953871' },
  ],
  ['https://ridewithgps.com/embeds/?type=route&id=10953871', 'route', { id: '10953871' }],
  [
    'https://ridewithgps.com/routes/10953871/',
    'route',
    { scheme: 'https', host: 'ridewithgps.com', id: '10953871' },
  ],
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
  'https://rwgps-embeds.com.evil.test/routes/39120206/embed',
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
  [
    'http://rwgps-embeds.com/routes/39120206/embed',
    'https://ridewithgps.com/embeds?type=route&id=39120206',
  ],
  [
    'https://rwgps-embeds.com/trips/11833494/embed?privacy_code=k3JWJFZ4mE3LZyTy',
    'https://ridewithgps.com/embeds?type=trip&id=11833494',
  ],
  [
    'https://rwgps-embeds.com/embeds?type=route&id=25912469&metricUnits=true&sampleGraph=true',
    'https://ridewithgps.com/embeds?type=route&id=25912469',
  ],
  [
    'https://rwgps-embeds.com/embeds?type=trip&id=26438480&title=2018-08-08-Netherlands&metricUnits=true&sampleGraph=true',
    'https://ridewithgps.com/embeds?type=trip&id=26438480&title=2018-08-08-Netherlands',
  ],
  [
    'https://rwgps-embeds.com/embeds?type=route&id=22669745&title=PTBO%20-%20Ottawa&metricUnits=true&sampleGraph=true&privacyCode=IgOi6LUbHUintTWD',
    'https://ridewithgps.com/embeds?type=route&id=22669745&privacyCode=IgOi6LUbHUintTWD&title=PTBO%20-%20Ottawa',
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
  ['https://rwgps-embeds.com/routes/39120206/embed', 'https://ridewithgps.com/routes/39120206'],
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
