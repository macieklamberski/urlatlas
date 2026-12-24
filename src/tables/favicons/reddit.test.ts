import { describe, expect, it } from 'bun:test'
import type { FaviconEntry } from '../../types.js'
import { reddit } from './reddit.js'

describe('reddit', () => {
  it('should build the about URL of a subreddit with its pointers in order', () => {
    const value = { subreddit: 'rust' }
    const expected: FaviconEntry = {
      uri: 'https://www.reddit.com/r/rust/about.json',
      key: 'api',
      pointers: ['/data/community_icon', '/data/icon_img'],
    }

    expect(reddit.getFaviconEntry('api', { values: value })).toEqual(expected)
  })

  it('should build the about URL of a user with its pointers in order', () => {
    const value = { username: 'spez' }
    const expected: FaviconEntry = {
      uri: 'https://www.reddit.com/user/spez/about.json',
      key: 'api',
      pointers: ['/data/icon_img', '/data/snoovatar_img'],
    }

    expect(reddit.getFaviconEntry('api', { values: value })).toEqual(expected)
  })

  it('should write a community icon without its query', () => {
    const value = 'https://styles.redditmedia.com/icon.png?v=1'
    const expected = 'https://styles.redditmedia.com/icon.png'

    expect(reddit.getMainFaviconUrl(value)).toBe(expected)
  })
})
