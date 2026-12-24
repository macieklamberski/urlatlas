import { describe, expect, it } from 'bun:test'
import type { ThumbnailCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { vidyard } from './vidyard.js'

const thumbnailCases: Array<ThumbnailCase> = [
  [
    'https://play.vidyard.com/mbaLFAg2MYJXZtKtHPY2sH.jpg',
    'video',
    { scheme: 'https', uuid: 'mbaLFAg2MYJXZtKtHPY2sH' },
  ],
]

const refusedThumbnailValues: Array<string> = [
  'https://play.vidyard.com/mbaLFAg2MYJXZtKtHPY2sH.html',
]

describe('vidyard', () => {
  it.each(thumbnailCases)('should read %s as the %s thumbnail', (value, key, params) => {
    expectRead(vidyard, [value, key, params], false)
  })

  it.each(refusedThumbnailValues)('should return undefined for %s', (value) => {
    expect(vidyard.readUrl(value)).toBeUndefined()
  })

  it('should build the thumbnail of a video', () => {
    const values = { uuid: 'mbaLFAg2MYJXZtKtHPY2sH' }
    const expected = 'https://play.vidyard.com/mbaLFAg2MYJXZtKtHPY2sH.jpg'

    expect(vidyard.buildUrl('video', values)).toBe(expected)
  })
})
