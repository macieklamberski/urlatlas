import { describe, expect, it } from 'bun:test'
import type { ThumbnailCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { steam } from './steam.js'

const thumbnailCases: Array<ThumbnailCase> = [
  [
    'https://cdn.akamai.steamstatic.com/steam/apps/620/header.jpg',
    'app',
    { scheme: 'https', appId: '620' },
  ],
]

const refusedThumbnailValues: Array<string> = [
  'https://cdn.akamai.steamstatic.com/steam/apps/620/capsule_231x87.jpg',
]

describe('steam', () => {
  it.each(thumbnailCases)('should read %s as the %s thumbnail', (value, key, params) => {
    expectRead(steam, [value, key, params], false)
  })

  it.each(refusedThumbnailValues)('should return undefined for %s', (value) => {
    expect(steam.readUrl(value)).toBeUndefined()
  })

  it('should build the thumbnail of an app', () => {
    const values = { appId: '620' }
    const expected = 'https://cdn.akamai.steamstatic.com/steam/apps/620/header.jpg'

    expect(steam.buildUrl('app', values)).toBe(expected)
  })

  it('should return undefined for an app id that is not a number', () => {
    const values = { appId: 'portal2' }

    expect(steam.buildUrl('app', values)).toBeUndefined()
  })
})
