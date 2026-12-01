import { describe, expect, it } from 'bun:test'
import { defineFeedUrls } from './feeds.js'
import { definePageUrls } from './pages.js'
import { definePlatform } from './platforms.js'

describe('definePlatform', () => {
  const isLabelHost = (host: string) => host.endsWith('.example.org')
  const platform = definePlatform({
    feeds: defineFeedUrls('example', [{ key: 'posts', main: 'https://example.com/feed' }]),
    pages: definePageUrls([{ key: 'tenant', main: '{scheme}://{host}{/tail*}' }], {
      hosts: { exact: [isLabelHost] },
    }),
  })

  it('should keep the tables', () => {
    const value = 'https://example.com/feed'
    const expected = 'example:posts'
    const hint = platform.feeds.getFeedHint(value)

    expect(hint?.key).toBe(expected)
  })

  describe('isOwnHost', () => {
    it('should return true for a host of a feed row', () => {
      const value = 'https://example.com/about'

      expect(platform.isOwnHost(value)).toBe(true)
    })

    it('should return true for a host a check function of the page table takes', () => {
      const value = 'https://alice.example.org/'

      expect(platform.isOwnHost(value)).toBe(true)
    })

    it('should return false for a host of no table', () => {
      const value = 'https://example.net/feed'

      expect(platform.isOwnHost(value)).toBe(false)
    })

    it('should return false for a value that is not a URL', () => {
      const value = 'not a url'

      expect(platform.isOwnHost(value)).toBe(false)
    })
  })
})
