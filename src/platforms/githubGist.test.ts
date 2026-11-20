import { describe, expect, it } from 'bun:test'
import type { FeedEntry, FeedHint } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import { githubGist } from './githubGist.js'

const claimedCases: Array<[string, FeedHint]> = [
  ['https://gist.github.com/discover.atom', { key: 'github-gist:discover' }],
  ['http://gist.github.com/discover.atom', { key: 'github-gist:discover' }],
  ['https://gist.github.com/alice/starred.atom', { key: 'github-gist:starred' }],
  ['http://gist.github.com/alice/starred.atom', { key: 'github-gist:starred' }],
  ['https://gist.github.com/alice/forked.atom', { key: 'github-gist:forks' }],
  ['http://gist.github.com/alice/forked.atom', { key: 'github-gist:forks' }],
  ['https://gist.github.com/alice.atom', { key: 'github-gist:gists' }],
  ['http://gist.github.com/alice.atom', { key: 'github-gist:gists' }],
  ['https://gist.github.com/alice.atom/', { key: 'github-gist:gists' }],
  ['https://gist.github.com/alice/forks.atom', { key: 'github-gist:gists' }],
]

const mainUrlCases: Array<[string, string]> = [
  ['https://gist.github.com/alice/forks.atom', 'https://gist.github.com/alice.atom'],
  ['http://gist.github.com/alice.atom', 'https://gist.github.com/alice.atom'],
  ['http://gist.github.com/discover.atom', 'https://gist.github.com/discover.atom'],
]

describe('githubGist', () => {
  describe('getFeedHint', () => {
    it.each(claimedCases)('should return the hint of %s', (value, expected) => {
      expect(githubGist.feeds.getFeedHint(value)).toEqual(expected)
    })

    it('should return undefined for a user page', () => {
      const value = 'https://gist.github.com/alice'

      expect(githubGist.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the homepage', () => {
      const value = 'https://gist.github.com/'

      expect(githubGist.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the starred page of a user', () => {
      const value = 'https://gist.github.com/alice/starred'

      expect(githubGist.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path under a gist of a user', () => {
      const value = 'https://gist.github.com/alice/abc123.atom'

      expect(githubGist.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a user feed on github.com', () => {
      const value = 'https://github.com/alice.atom'

      expect(githubGist.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another host', () => {
      const value = 'https://example.com/alice.atom'

      expect(githubGist.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for an invalid URL', () => {
      const value = 'not-a-url'

      expect(githubGist.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a gists feed of a name with a dot', () => {
      const value = 'https://gist.github.com/robots.txt.atom'

      expect(githubGist.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a starred feed under the discover page', () => {
      const value = 'https://gist.github.com/discover/starred.atom'

      expect(githubGist.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the discover feed', () => {
      const expected = 'https://gist.github.com/discover.atom'

      expect(githubGist.feeds.getFeedUrl('discover')).toBe(expected)
    })

    it('should build the starred feed of a user', () => {
      const value = { username: 'alice' }
      const expected = 'https://gist.github.com/alice/starred.atom'

      expect(githubGist.feeds.getFeedUrl('starred', value)).toBe(expected)
    })

    it('should build the forks feed of a user at /forked.atom', () => {
      const value = { username: 'alice' }
      const expected = 'https://gist.github.com/alice/forked.atom'

      expect(githubGist.feeds.getFeedUrl('forks', value)).toBe(expected)
    })

    it('should build the gists feed of a user', () => {
      const value = { username: 'alice' }
      const expected = 'https://gist.github.com/alice.atom'

      expect(githubGist.feeds.getFeedUrl('gists', value)).toBe(expected)
    })

    it('should return undefined for the gists feed without a username', () => {
      const value = {}

      expect(githubGist.feeds.getFeedUrl('gists', value)).toBeUndefined()
    })

    it('should return undefined for the gists feed of a name with a dot', () => {
      const value = { username: 'robots.txt' }

      expect(githubGist.feeds.getFeedUrl('gists', value)).toBeUndefined()
    })

    it('should return undefined for the starred feed of the discover page', () => {
      const value = { username: 'discover' }

      expect(githubGist.feeds.getFeedUrl('starred', value)).toBeUndefined()
    })
  })

  describe('getFeedEntry', () => {
    it('should return the gists feed of a user with its hint', () => {
      const value = { username: 'alice' }
      const expected: FeedEntry = {
        uri: 'https://gist.github.com/alice.atom',
        hint: { key: 'github-gist:gists' },
      }

      expect(githubGist.feeds.getFeedEntry('gists', value)).toEqual(expected)
    })
  })

  describe('getFeedSpellings', () => {
    it('should return the gists feed at /{username}.atom and at /forks.atom', () => {
      const value = { username: 'alice' }
      const expected: FeedEntry = {
        uri: ['https://gist.github.com/alice.atom', 'https://gist.github.com/alice/forks.atom'],
        hint: { key: 'github-gist:gists' },
      }

      expect(githubGist.feeds.getFeedSpellings('gists', value)).toEqual(expected)
    })

    it('should return the forks feed in its one spelling', () => {
      const value = { username: 'alice' }
      const expected: FeedEntry = {
        uri: 'https://gist.github.com/alice/forked.atom',
        hint: { key: 'github-gist:forks' },
      }

      expect(githubGist.feeds.getFeedSpellings('forks', value)).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(mainUrlCases)('should write %s as its main URL', (value, expected) => {
      expect(getMainFeedUrl(value, [githubGist])).toBe(expected)
    })

    it('should return undefined for a gists feed already on its main URL', () => {
      const value = 'https://gist.github.com/alice.atom'

      expect(getMainFeedUrl(value, [githubGist])).toBeUndefined()
    })

    it('should return undefined for a forked feed, which is no alias of the gists feed', () => {
      const value = 'https://gist.github.com/alice/forked.atom'

      expect(getMainFeedUrl(value, [githubGist])).toBeUndefined()
    })

    it('should return undefined for a user page', () => {
      const value = 'https://gist.github.com/alice'

      expect(getMainFeedUrl(value, [githubGist])).toBeUndefined()
    })

    it('should return undefined for a forks feed of a name with a dot', () => {
      const value = 'https://gist.github.com/alice.example/forks.atom'

      expect(getMainFeedUrl(value, [githubGist])).toBeUndefined()
    })
  })
})
