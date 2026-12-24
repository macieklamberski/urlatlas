import { describe, expect, it } from 'bun:test'
import type { ThumbnailCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { tableau } from './tableau.js'

const thumbnailCases: Array<ThumbnailCase> = [
  [
    'https://public.tableau.com/static/images/Wo/WorldEnergy_3/Energy/1.png',
    'view',
    { scheme: 'https', prefix: 'Wo', workbook: 'WorldEnergy_3', sheet: 'Energy' },
  ],
]

const refusedThumbnailValues: Array<string> = [
  'https://public.tableau.com/views/WorldEnergy_3/Energy',
]

describe('tableau', () => {
  it.each(thumbnailCases)('should read %s as the %s thumbnail', (value, key, params) => {
    expectRead(tableau, [value, key, params], false)
  })

  it.each(refusedThumbnailValues)('should return undefined for %s', (value) => {
    expect(tableau.readUrl(value)).toBeUndefined()
  })

  it('should build the thumbnail of a view', () => {
    const values = {
      prefix: 'Wo',
      workbook: 'WorldEnergy_3',
      sheet: 'Energy',
    }
    const expected = 'https://public.tableau.com/static/images/Wo/WorldEnergy_3/Energy/1.png'

    expect(tableau.buildUrl('view', values)).toBe(expected)
  })
})
