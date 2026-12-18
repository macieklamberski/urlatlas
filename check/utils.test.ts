import { describe, expect, it } from 'bun:test'
import { getCheckedPlatforms } from './utils.js'

describe('getCheckedPlatforms', () => {
  it('should list the sample URLs of every kind of a platform', () => {
    const value = {
      redcircle: {
        'redcircle:show': 'https://feeds.redcircle.com/e8ab057c-683d-4375-a197-2dcc42d4f851',
      },
    }
    const expected: Array<[string, Array<string>]> = [
      ['redcircle', ['https://feeds.redcircle.com/e8ab057c-683d-4375-a197-2dcc42d4f851']],
    ]

    expect(getCheckedPlatforms(value)).toEqual(expected)
  })

  it('should leave out a kind with no public sample', () => {
    const value = {
      redcircle: {
        'redcircle:show': false,
      },
    }
    const expected: Array<[string, Array<string>]> = [['redcircle', []]]

    expect(getCheckedPlatforms(value)).toEqual(expected)
  })

  it('should leave out every sample of a platform the list marks deprecated', () => {
    const value = {
      _deprecations: {
        reddit: {
          reason: 'Reddit retired its feeds, every subreddit feed answers 404.',
          date: '2026-12-17',
        },
      },
      reddit: {
        'reddit:subreddit': 'https://www.reddit.com/r/programming/.rss',
        'reddit:user': 'https://www.reddit.com/user/spez/.rss',
      },
      redcircle: {
        'redcircle:show': 'https://feeds.redcircle.com/e8ab057c-683d-4375-a197-2dcc42d4f851',
      },
    }
    const expected: Array<[string, Array<string>]> = [
      ['redcircle', ['https://feeds.redcircle.com/e8ab057c-683d-4375-a197-2dcc42d4f851']],
    ]

    expect(getCheckedPlatforms(value)).toEqual(expected)
  })
})
