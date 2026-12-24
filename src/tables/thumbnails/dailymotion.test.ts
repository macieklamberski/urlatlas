import { describe, expect, it } from 'bun:test'
import type { EmbedMainUrlCase, ThumbnailCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { dailymotion } from './dailymotion.js'

const thumbnailCases: Array<ThumbnailCase> = [
  [
    'https://www.dailymotion.com/thumbnail/video/x7tgad0',
    'video',
    { scheme: 'https', id: 'x7tgad0' },
  ],
  [
    'https://dailymotion.com/thumbnail/video/x7tgad0',
    'video',
    { scheme: 'https', host: 'dailymotion.com', id: 'x7tgad0' },
  ],
  [
    'https://www.dailymotion.com/thumbnail/160x120/video/x7tgad0',
    'video',
    { scheme: 'https', size: '160x120', id: 'x7tgad0' },
  ],
  [
    'https://dailymotion.com/thumbnail/160x120/video/x7tgad0',
    'video',
    { scheme: 'https', host: 'dailymotion.com', size: '160x120', id: 'x7tgad0' },
  ],
  [
    'https://www.dailymotion.com/thumbnail/video/x7tgad0_the-new-dailymotion',
    'video',
    { scheme: 'https', host: 'www.dailymotion.com', id: 'x7tgad0', slug: 'the-new-dailymotion' },
  ],
  [
    'https://www.dailymotion.com/thumbnail/160x120/video/x7tgad0_the-new-dailymotion',
    'video',
    {
      scheme: 'https',
      host: 'www.dailymotion.com',
      size: '160x120',
      id: 'x7tgad0',
      slug: 'the-new-dailymotion',
    },
  ],
]

const refusedThumbnailValues: Array<string> = [
  'https://www.dailymotion.com/thumbnail/playlist/x6hynp',
]

const thumbnailMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://dailymotion.com/thumbnail/video/x7tgad0',
    'https://www.dailymotion.com/thumbnail/video/x7tgad0',
  ],
  [
    'https://www.dailymotion.com/thumbnail/160x120/video/x7tgad0_the-new-dailymotion',
    'https://www.dailymotion.com/thumbnail/160x120/video/x7tgad0',
  ],
  [
    'https://www.dailymotion.com/thumbnail/video/x7tgad0_the-new-dailymotion',
    'https://www.dailymotion.com/thumbnail/video/x7tgad0',
  ],
  [
    'https://dailymotion.com/thumbnail/320x240/video/xdnlh',
    'https://www.dailymotion.com/thumbnail/320x240/video/xdnlh',
  ],
]

describe('dailymotion', () => {
  it.each(thumbnailCases)('should read %s as the %s thumbnail', (value, key, params) => {
    expectRead(dailymotion, [value, key, params], false)
  })

  it.each(refusedThumbnailValues)('should return undefined for %s', (value) => {
    expect(dailymotion.readUrl(value)).toBeUndefined()
  })

  it.each(thumbnailMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(dailymotion, [value, expected], false)
  })

  it('should build the thumbnail of a video', () => {
    const values = { id: 'x7tgad0' }
    const expected = 'https://www.dailymotion.com/thumbnail/video/x7tgad0'

    expect(dailymotion.buildUrl('video', values)).toBe(expected)
  })

  it('should build the thumbnail of a video at a size', () => {
    const values = {
      id: 'x7tgad0',
      size: '160x120',
    }
    const expected = 'https://www.dailymotion.com/thumbnail/160x120/video/x7tgad0'

    expect(dailymotion.buildUrl('video', values)).toBe(expected)
  })
})
