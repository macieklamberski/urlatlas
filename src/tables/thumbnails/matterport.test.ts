import { describe, expect, it } from 'bun:test'
import type { ThumbnailCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { matterport } from './matterport.js'

const thumbnailCases: Array<ThumbnailCase> = [
  [
    'https://my.matterport.com/api/v2/player/models/BcjnMUreh6A/thumb/',
    'model',
    { scheme: 'https', id: 'BcjnMUreh6A' },
  ],
]

const refusedThumbnailValues: Array<string> = ['https://my.matterport.com/show/?m=BcjnMUreh6A']

describe('matterport', () => {
  it.each(thumbnailCases)('should read %s as the %s thumbnail', (value, key, params) => {
    expectRead(matterport, [value, key, params], false)
  })

  it.each(refusedThumbnailValues)('should return undefined for %s', (value) => {
    expect(matterport.readUrl(value)).toBeUndefined()
  })

  it('should build the thumbnail of a model', () => {
    const values = { id: 'BcjnMUreh6A' }
    const expected = 'https://my.matterport.com/api/v2/player/models/BcjnMUreh6A/thumb/'

    expect(matterport.buildUrl('model', values)).toBe(expected)
  })
})
