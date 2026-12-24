import { describe, expect, it } from 'bun:test'
import type { ThumbnailCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { ridewithgps } from './ridewithgps.js'

const thumbnailCases: Array<ThumbnailCase> = [
  [
    'https://ridewithgps.com/routes/10953871/thumb.png',
    'route',
    { scheme: 'https', id: '10953871' },
  ],
  [
    'https://ridewithgps.com/trips/372416891/thumb.png',
    'trip',
    { scheme: 'https', id: '372416891' },
  ],
]

const refusedThumbnailValues: Array<string> = ['https://ridewithgps.com/routes/10953871']

describe('ridewithgps', () => {
  it.each(thumbnailCases)('should read %s as the %s thumbnail', (value, key, params) => {
    expectRead(ridewithgps, [value, key, params], false)
  })

  it.each(refusedThumbnailValues)('should return undefined for %s', (value) => {
    expect(ridewithgps.readUrl(value)).toBeUndefined()
  })

  it('should build the thumbnail of a route', () => {
    const values = { id: '10953871' }
    const expected = 'https://ridewithgps.com/routes/10953871/thumb.png'

    expect(ridewithgps.buildUrl('route', values)).toBe(expected)
  })

  it('should build the thumbnail of a trip', () => {
    const values = { id: '372416891' }
    const expected = 'https://ridewithgps.com/trips/372416891/thumb.png'

    expect(ridewithgps.buildUrl('trip', values)).toBe(expected)
  })
})
