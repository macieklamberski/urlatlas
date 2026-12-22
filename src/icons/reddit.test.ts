import { describe, expect, it } from 'bun:test'
import { reddit } from './reddit.js'

describe('reddit', () => {
  it('should build the about URL of a subreddit', () => {
    const value = { subreddit: 'rust' }
    const expected = 'https://www.reddit.com/r/rust/about.json'

    expect(reddit.buildUrl('subreddit', value)).toBe(expected)
  })

  it('should build the about URL of a user', () => {
    const value = { username: 'spez' }
    const expected = 'https://www.reddit.com/user/spez/about.json'

    expect(reddit.buildUrl('user', value)).toBe(expected)
  })

  it('should write a community icon without its query', () => {
    const value = 'https://styles.redditmedia.com/icon.png?v=1'
    const expected = 'https://styles.redditmedia.com/icon.png'

    expect(reddit.getMainUrl(value)).toBe(expected)
  })

  it('should build the about URL of the subreddit of a wiki', () => {
    const value = { subreddit: 'rust' }
    const expected = 'https://www.reddit.com/r/rust/about.json'

    expect(reddit.buildUrl('wiki', value)).toBe(expected)
  })

  it('should build the about URL of the user of submitted posts', () => {
    const value = { username: 'spez' }
    const expected = 'https://www.reddit.com/user/spez/about.json'

    expect(reddit.buildUrl('submitted', value)).toBe(expected)
  })
})
