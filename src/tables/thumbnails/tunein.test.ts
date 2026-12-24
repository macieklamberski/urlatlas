import { describe, expect, it } from 'bun:test'
import type { ThumbnailCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { tunein } from './tunein.js'

const thumbnailCases: Array<ThumbnailCase> = [
  [
    'https://cdn-radiotime-logos.tunein.com/s285269d.png',
    'player',
    { scheme: 'https', guideId: 's285269' },
  ],
  [
    'https://cdn-radiotime-logos.tunein.com/p894940d.png',
    'player',
    { scheme: 'https', guideId: 'p894940' },
  ],
]

const refusedThumbnailValues: Array<string> = [
  'https://cdn-radiotime-logos.tunein.com/t102877112d.png',
]

describe('tunein', () => {
  it.each(thumbnailCases)('should read %s as the %s thumbnail', (value, key, params) => {
    expectRead(tunein, [value, key, params], false)
  })

  it.each(refusedThumbnailValues)('should return undefined for %s', (value) => {
    expect(tunein.readUrl(value)).toBeUndefined()
  })

  it('should build the thumbnail of a player', () => {
    const values = { guideId: 's285269' }
    const expected = 'https://cdn-radiotime-logos.tunein.com/s285269d.png'

    expect(tunein.buildUrl('player', values)).toBe(expected)
  })
})
