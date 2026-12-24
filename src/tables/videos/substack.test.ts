import { describe, expect, it } from 'bun:test'
import type { VideoCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { substack } from './substack.js'

const videoCases: Array<VideoCase> = [
  [
    'https://api.substack.com/api/v1/video/upload/e7854342-23ab-4208-a746-e3f35cf184b8/src',
    'video',
    { scheme: 'https', mediaUploadId: 'e7854342-23ab-4208-a746-e3f35cf184b8' },
  ],
]

const refusedVideoValues: Array<string> = [
  'https://api.substack.com/api/v1/video/upload/e7854342-23ab-4208-a746-e3f35cf184b8',
  'https://substack.com/api/v1/video/upload/e7854342-23ab-4208-a746-e3f35cf184b8/src',
]

describe('substack', () => {
  it.each(videoCases)('should read %s as the %s video', (value, key, params) => {
    expectRead(substack, [value, key, params], false)
  })

  it.each(refusedVideoValues)('should return undefined for %s', (value) => {
    expect(substack.readUrl(value)).toBeUndefined()
  })

  it('should build the file of a video upload', () => {
    const values = { mediaUploadId: 'e7854342-23ab-4208-a746-e3f35cf184b8' }
    const expected =
      'https://api.substack.com/api/v1/video/upload/e7854342-23ab-4208-a746-e3f35cf184b8/src'

    expect(substack.buildUrl('video', values)).toBe(expected)
  })
})
