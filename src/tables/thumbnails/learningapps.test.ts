import { describe, expect, it } from 'bun:test'
import type { ThumbnailCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { learningapps } from './learningapps.js'

const thumbnailCases: Array<ThumbnailCase> = [
  [
    'https://learningapps.org/appicons/1/12554379.png',
    'exercise',
    { scheme: 'https', id: '12554379' },
  ],
]

const refusedThumbnailValues: Array<string> = [
  'https://learningapps.org/appicons/1/pg9hvgqr522.png',
]

describe('learningapps', () => {
  it.each(thumbnailCases)('should read %s as the %s thumbnail', (value, key, params) => {
    expectRead(learningapps, [value, key, params], false)
  })

  it.each(refusedThumbnailValues)('should return undefined for %s', (value) => {
    expect(learningapps.readUrl(value)).toBeUndefined()
  })

  it('should build the thumbnail of an exercise', () => {
    const values = { id: '12554379' }
    const expected = 'https://learningapps.org/appicons/1/12554379.png'

    expect(learningapps.buildUrl('exercise', values)).toBe(expected)
  })
})
