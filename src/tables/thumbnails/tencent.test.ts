import { describe, expect, it } from 'bun:test'
import type { ThumbnailCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { tencent } from './tencent.js'

const thumbnailCases: Array<ThumbnailCase> = [
  [
    'https://puui.qpic.cn/qqvideo_ori/0/x32618azryz_496_280/0',
    'video',
    { scheme: 'https', vid: 'x32618azryz' },
  ],
]

const refusedThumbnailValues: Array<string> = [
  'https://puui.qpic.cn/vpic_cover/x32618azryz/x32618azryz_hz.jpg',
]

describe('tencent', () => {
  it.each(thumbnailCases)('should read %s as the %s thumbnail', (value, key, params) => {
    expectRead(tencent, [value, key, params], false)
  })

  it.each(refusedThumbnailValues)('should return undefined for %s', (value) => {
    expect(tencent.readUrl(value)).toBeUndefined()
  })

  it('should build the thumbnail of a video', () => {
    const values = { vid: 'x32618azryz' }
    const expected = 'https://puui.qpic.cn/qqvideo_ori/0/x32618azryz_496_280/0'

    expect(tencent.buildUrl('video', values)).toBe(expected)
  })
})
