import { describe, expect, it } from 'bun:test'
import { redcircle, reddit } from '../src/platforms.js'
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

    expect(getCheckedPlatforms(value, { redcircle })).toEqual(expected)
  })

  it('should leave out a kind with no public sample', () => {
    const value = {
      redcircle: {
        'redcircle:show': false,
      },
    }
    const expected: Array<[string, Array<string>]> = [['redcircle', []]]

    expect(getCheckedPlatforms(value, { redcircle })).toEqual(expected)
  })

  it('should leave out every sample of a deprecated platform', () => {
    const value = {
      reddit: {
        'reddit:subreddit': 'https://www.reddit.com/r/programming/.rss',
        'reddit:user': 'https://www.reddit.com/user/spez/.rss',
      },
    }
    const expected: Array<[string, Array<string>]> = []

    expect(getCheckedPlatforms(value, { reddit })).toEqual(expected)
  })

  it('should list the samples of a block no platform names', () => {
    const value = {
      bing: {
        'bing:news': 'https://www.bing.com/news/search?q=typescript&format=rss',
      },
    }
    const expected: Array<[string, Array<string>]> = [
      ['bing', ['https://www.bing.com/news/search?q=typescript&format=rss']],
    ]

    expect(getCheckedPlatforms(value, {})).toEqual(expected)
  })
})
