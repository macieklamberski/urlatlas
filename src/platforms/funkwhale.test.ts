import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import { funkwhale } from './funkwhale.js'

describe('funkwhale', () => {
  describe('pages', () => {
    it('should build the feed of a remote channel on the instance its page names', () => {
      const value = 'https://open.audio/channels/@alice@tanukitunes.com'
      const options = { isAnyHost: true }
      const expected = 'https://tanukitunes.com/api/v1/channels/alice/rss'
      const page: UrlMatch<string, UrlRow> | undefined = funkwhale.pages.readUrl(value, options)
      const params = {
        scheme: 'https',
        host: page?.values.domain,
        channel: page?.values.name,
      }

      expect(funkwhale.feeds.getFeedUrl('channel', { values: params })).toBe(expected)
    })
  })
})
