import { describe, expect, it } from 'bun:test'
import type { ThumbnailCase } from '../platforms/cases.js'
import { expectRead } from '../platforms/cases.js'
import { dailymotion } from './dailymotion.js'

const thumbnailCases: Array<ThumbnailCase> = [
  [
    'https://www.dailymotion.com/thumbnail/video/x7tgad0',
    'video',
    { scheme: 'https', id: 'x7tgad0' },
  ],
]

const refusedThumbnailValues: Array<string> = [
  'https://www.dailymotion.com/thumbnail/playlist/x6hynp',
]

describe('dailymotion', () => {
  it.each(thumbnailCases)('should read %s as the %s thumbnail', (value, key, params) => {
    expectRead(dailymotion, [value, key, params], false)
  })

  it.each(refusedThumbnailValues)('should return undefined for %s', (value) => {
    expect(dailymotion.readUrl(value)).toBeUndefined()
  })

  it('should build the thumbnail of a video', () => {
    const values = { id: 'x7tgad0' }
    const expected = 'https://www.dailymotion.com/thumbnail/video/x7tgad0'

    expect(dailymotion.buildUrl('video', values)).toBe(expected)
  })
})
