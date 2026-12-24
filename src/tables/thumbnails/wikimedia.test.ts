import { describe, expect, it } from 'bun:test'
import type { ThumbnailCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { wikimedia } from './wikimedia.js'

const thumbnailCases: Array<ThumbnailCase> = [
  [
    'https://commons.wikimedia.org/wiki/Special:FilePath/NIH_robotic_exoskeleton.webm?width=960',
    'file',
    { scheme: 'https', host: 'commons.wikimedia.org', name: 'NIH_robotic_exoskeleton.webm' },
  ],
]

const refusedThumbnailValues: Array<string> = [
  'https://commons.wikimedia.org/wiki/Special:FilePath/Example.jpg?width=960',
]

// A wiki's file route is read on any host.
const options = { isAnyHost: true }

describe('wikimedia', () => {
  it.each(thumbnailCases)('should read %s as the %s thumbnail', (value, key, params) => {
    expectRead(wikimedia, [value, key, params], false, options)
  })

  it.each(refusedThumbnailValues)('should return undefined for %s', (value) => {
    expect(wikimedia.readUrl(value, options)).toBeUndefined()
  })

  it('should build the thumbnail of a video file', () => {
    const values = {
      host: 'commons.wikimedia.org',
      name: 'NIH_robotic_exoskeleton.webm',
    }
    const expected =
      'https://commons.wikimedia.org/wiki/Special:FilePath/NIH_robotic_exoskeleton.webm?width=960'

    expect(wikimedia.buildUrl('file', values)).toBe(expected)
  })
})
