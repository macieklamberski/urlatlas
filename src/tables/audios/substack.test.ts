import { describe, expect, it } from 'bun:test'
import type { AudioCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { substack } from './substack.js'

const audioCases: Array<AudioCase> = [
  [
    'https://api.substack.com/api/v1/video/upload/6a0396f1-848e-4d06-b068-5486d6fb392f/src',
    'audio',
    { scheme: 'https', mediaUploadId: '6a0396f1-848e-4d06-b068-5486d6fb392f' },
  ],
]

const refusedAudioValues: Array<string> = [
  'https://api.substack.com/api/v1/video/upload/6a0396f1-848e-4d06-b068-5486d6fb392f',
  'https://substack.com/api/v1/video/upload/6a0396f1-848e-4d06-b068-5486d6fb392f/src',
]

describe('substack', () => {
  it.each(audioCases)('should read %s as the %s audio', (value, key, params) => {
    expectRead(substack, [value, key, params], false)
  })

  it.each(refusedAudioValues)('should return undefined for %s', (value) => {
    expect(substack.readUrl(value)).toBeUndefined()
  })

  it('should build the file of an audio upload', () => {
    const values = { mediaUploadId: '6a0396f1-848e-4d06-b068-5486d6fb392f' }
    const expected =
      'https://api.substack.com/api/v1/video/upload/6a0396f1-848e-4d06-b068-5486d6fb392f/src'

    expect(substack.buildUrl('audio', values)).toBe(expected)
  })

  it('should encode a slash in the id', () => {
    const values = { mediaUploadId: '../../etc/passwd' }
    const expected = 'https://api.substack.com/api/v1/video/upload/..%2F..%2Fetc%2Fpasswd/src'

    expect(substack.buildUrl('audio', values)).toBe(expected)
  })
})
