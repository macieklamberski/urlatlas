import { describe, expect, it } from 'bun:test'
import { reddit } from './reddit.js'

describe('reddit', () => {
  it('should write a community icon without its query', () => {
    const value = 'https://styles.redditmedia.com/icon.png?v=1'
    const expected = 'https://styles.redditmedia.com/icon.png'

    expect(reddit.getMainUrl(value)).toBe(expected)
  })
})
