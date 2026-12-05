import { describe, expect, it } from 'bun:test'
import type { PlayerCase, PlayerMainUrlCase } from '../platforms/cases.js'
import { expectMainUrl, expectRead } from '../platforms/cases.js'
import { ridewithgps } from './ridewithgps.js'

const playerCases: Array<PlayerCase> = [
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
  ['https://ridewithgps.com/events/215602', 'event', { eventId: '215602' }],
  [
    'https://ridewithgps.com/events/215602-girona-road-2026',
    'event',
    { eventId: '215602', slug: 'girona-road-2026' },
  ],
  ['https://ridewithgps.com/embeds?type=route&id=10953871%25zz', 'route', { id: '10953871%zz' }],
]

const edgePlayerCases: Array<PlayerCase> = [
  ['https://www.ridewithgps.com/routes/10953871', 'route', { id: '10953871' }],
  ['https://ridewithgps.com/embeds/?type=route&id=10953871', 'route', { id: '10953871' }],
  ['https://ridewithgps.com/routes/10953871/', 'route', { id: '10953871' }],
]

const refusedPlayerValues: Array<string> = [
  'https://ridewithgps.com/',
  'https://ridewithgps.com/embeds',
  'https://ridewithgps.com/embeds?type=collection&id=10953871',
  'https://ridewithgps.com/embeds?type=event&eventId=girona',
  'https://ridewithgps.com/events/215602/embed',
  'https://ridewithgps.com/routes/10953871/thumb.png',
  'https://evil.test/embeds?type=route&id=10953871',
  'https://ridewithgps.com.evil.test/routes/10953871',
]

const playerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://ridewithgps.com/embeds?type=route&id=10953871&sampleGraph=true&title=Day%201',
    'https://ridewithgps.com/embeds?type=route&id=10953871',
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

const edgePlayerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://www.ridewithgps.com/trips/372416891/embed/',
    'https://ridewithgps.com/embeds?type=trip&id=372416891',
  ],
]

describe('ridewithgps', () => {
  it.each(playerCases)('should read %s as the %s player', (value, key, params) => {
    expectRead(ridewithgps, [value, key, params], false)
  })

  it.each(refusedPlayerValues)('should return undefined for %s', (value) => {
    expect(ridewithgps.readUrl(value)).toBeUndefined()
  })

  it.each(playerMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(ridewithgps, [value, expected], false)
  })

  describe('edge spellings', () => {
    it.each(edgePlayerCases)('should read %s as the %s player', (value, key, params) => {
      expectRead(ridewithgps, [value, key, params], true)
    })

    it.each(edgePlayerMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(ridewithgps, [value, expected], true)
    })
  })
})
