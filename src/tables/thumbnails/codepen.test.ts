import { describe, expect, it } from 'bun:test'
import type { ThumbnailCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { codepen } from './codepen.js'

const thumbnailCases: Array<ThumbnailCase> = [
  [
    'https://shots.codepen.io/argyleink/pen/XJpKqXm-512.jpg',
    'pen',
    { scheme: 'https', owner: 'argyleink', id: 'XJpKqXm' },
  ],
]

const refusedThumbnailValues: Array<string> = [
  'https://shots.codepen.io/argyleink/pen/0b4f4bd0-9bb8-4b51-8a4e-a3a0b5ce4a52-512.jpg',
]

describe('codepen', () => {
  it.each(thumbnailCases)('should read %s as the %s thumbnail', (value, key, params) => {
    expectRead(codepen, [value, key, params], false)
  })

  it.each(refusedThumbnailValues)('should return undefined for %s', (value) => {
    expect(codepen.readUrl(value)).toBeUndefined()
  })

  it('should build the thumbnail of a pen', () => {
    const values = {
      owner: 'argyleink',
      id: 'XJpKqXm',
    }
    const expected = 'https://shots.codepen.io/argyleink/pen/XJpKqXm-512.jpg'

    expect(codepen.buildUrl('pen', values)).toBe(expected)
  })
})
