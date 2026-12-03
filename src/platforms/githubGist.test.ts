import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import type { FeedEntry, FeedHint, FeedSpellings } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedClaimCase, FeedMainUrlCase, PageCase } from './cases.js'
import { githubGist } from './githubGist.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://gist.github.com/discover.atom', { key: 'github-gist:discover' }],
  ['http://gist.github.com/discover.atom', { key: 'github-gist:discover' }],
  ['https://gist.github.com/alice/starred.atom', { key: 'github-gist:starred' }],
  ['http://gist.github.com/alice/starred.atom', { key: 'github-gist:starred' }],
  ['https://gist.github.com/alice/forked.atom', { key: 'github-gist:forks' }],
  ['http://gist.github.com/alice/forked.atom', { key: 'github-gist:forks' }],
  ['https://gist.github.com/alice.atom', { key: 'github-gist:gists' }],
  ['http://gist.github.com/alice.atom', { key: 'github-gist:gists' }],
  ['https://gist.github.com/alice/forks.atom', { key: 'github-gist:gists' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://gist.github.com/alice/forks.atom', 'https://gist.github.com/alice.atom'],
  ['http://gist.github.com/alice.atom', 'https://gist.github.com/alice.atom'],
  ['http://gist.github.com/discover.atom', 'https://gist.github.com/discover.atom'],
]

const feedLeftAloneUrls = ['https://gist.github.com/alice.atom/']

const pageCases: Array<PageCase> = [
  [
    'https://gist.github.com/alice',
    'user',
    { host: 'gist.github.com', username: 'alice', scheme: 'https' },
  ],
  [
    'https://gist.github.com/alice/1234567890abcdef',
    'user',
    { host: 'gist.github.com', username: 'alice', scheme: 'https' },
  ],
  [
    'https://gist.github.com/alice/public',
    'user',
    { host: 'gist.github.com', username: 'alice', scheme: 'https' },
  ],
  [
    'https://gist.github.com/alice/secret',
    'user',
    { host: 'gist.github.com', username: 'alice', scheme: 'https' },
  ],
  [
    'https://gist.github.com/alice.atom',
    'user',
    { host: 'gist.github.com', username: 'alice', scheme: 'https' },
  ],
  [
    'https://gist.github.com/discover.atom',
    'discover',
    { host: 'gist.github.com', scheme: 'https' },
  ],
  [
    'https://gist.github.com/alice/starred',
    'starred',
    { host: 'gist.github.com', username: 'alice', scheme: 'https' },
  ],
  [
    'https://gist.github.com/alice/forks',
    'forks',
    { host: 'gist.github.com', username: 'alice', scheme: 'https' },
  ],
  [
    'https://gist.github.com/alice/forked',
    'forks',
    { host: 'gist.github.com', username: 'alice', scheme: 'https' },
  ],
  ['https://gist.github.com/discover', 'discover', { host: 'gist.github.com', scheme: 'https' }],
]

const edgePageCases: Array<PageCase> = [
  [
    'https://gist.github.com/alice/Starred',
    'starred',
    { host: 'gist.github.com', username: 'alice', scheme: 'https' },
  ],
  [
    'https://gist.github.com/alice/forks/',
    'forks',
    { host: 'gist.github.com', username: 'alice', scheme: 'https' },
  ],
  [
    'https://gist.github.com/alice/Forks',
    'forks',
    { host: 'gist.github.com', username: 'alice', scheme: 'https' },
  ],
  ['https://gist.github.com/Discover/', 'discover', { host: 'gist.github.com', scheme: 'https' }],
  ['https://gist.github.com/Discover', 'discover', { host: 'gist.github.com', scheme: 'https' }],
  ['https://gist.github.com/discover/', 'discover', { host: 'gist.github.com', scheme: 'https' }],
]

const refusedPageValues: Array<string> = [
  'https://gist.github.com/robots.txt',
  'https://gist.github.com/',
  'https://www.gist.github.com/octocat',
  'https://github.com/alice',
  'https://example.com/gist',
  'not-a-url',
]

describe('githubGist', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      const exactRead = githubGist.feeds.readUrl(value)

      expect(githubGist.feeds.getFeedHint(value)).toEqual(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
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

    it('should return the starred hint for a starred feed of a user named discover', () => {
      const value = 'https://gist.github.com/discover/starred.atom'
      const expected: FeedHint = { key: 'github-gist:starred' }

      expect(githubGist.feeds.getFeedHint(value)).toEqual(expected)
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

      expect(githubGist.feeds.getFeedUrl('starred', { values: value })).toBe(expected)
    })

    it('should build the forks feed of a user at /forked.atom', () => {
      const value = { username: 'alice' }
      const expected = 'https://gist.github.com/alice/forked.atom'

      expect(githubGist.feeds.getFeedUrl('forks', { values: value })).toBe(expected)
    })

    it('should build the gists feed of a user', () => {
      const value = { username: 'alice' }
      const expected = 'https://gist.github.com/alice.atom'

      expect(githubGist.feeds.getFeedUrl('gists', { values: value })).toBe(expected)
    })

    it('should return undefined for the gists feed without a username', () => {
      const value = {}

      expect(githubGist.feeds.getFeedUrl('gists', { values: value })).toBeUndefined()
    })

    it('should return undefined for the gists feed of a name with a dot', () => {
      const value = { username: 'robots.txt' }

      expect(githubGist.feeds.getFeedUrl('gists', { values: value })).toBeUndefined()
    })
  })

  describe('getFeedEntry', () => {
    it('should return the gists feed of a user with its hint', () => {
      const value = { username: 'alice' }
      const expected: FeedEntry = {
        uri: 'https://gist.github.com/alice.atom',
        hint: { key: 'github-gist:gists' },
      }

      expect(githubGist.feeds.getFeedEntry('gists', { values: value })).toEqual(expected)
    })
  })

  describe('getFeedSpellings', () => {
    it('should return the gists feed at /{username}.atom and at /forks.atom', () => {
      const value = { username: 'alice' }
      const expected: FeedSpellings = {
        uri: ['https://gist.github.com/alice.atom', 'https://gist.github.com/alice/forks.atom'],
        hint: { key: 'github-gist:gists' },
      }

      expect(githubGist.feeds.getFeedSpellings('gists', { values: value })).toEqual(expected)
    })

    it('should return the forks feed in its one spelling', () => {
      const value = { username: 'alice' }
      const expected: FeedEntry = {
        uri: 'https://gist.github.com/alice/forked.atom',
        hint: { key: 'github-gist:forks' },
      }

      expect(githubGist.feeds.getFeedSpellings('forks', { values: value })).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(getMainFeedUrl(value, [githubGist])).toBeUndefined()
    })

    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      const exactRead = githubGist.feeds.readUrl(value)

      expect(getMainFeedUrl(value, [githubGist])).toBe(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should keep a gists feed already on its main URL', () => {
      const value = 'https://gist.github.com/alice.atom'

      expect(getMainFeedUrl(value, [githubGist])).toBe(value)
    })

    it('should keep a forked feed, which is no alias of the gists feed', () => {
      const value = 'https://gist.github.com/alice/forked.atom'

      expect(getMainFeedUrl(value, [githubGist])).toBe(value)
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

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      const page: UrlMatch<string, UrlRow> | undefined = githubGist.pages.readUrl(value)

      expect(page?.key).toBe(key)
      expect(page?.values).toEqual(params)
      expect(page?.isLenientMatch).not.toBe(true)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(githubGist.pages.readUrl(value)).toBeUndefined()
    })

    it('should read a capitalized route word as a lenient match', () => {
      const value = 'https://gist.github.com/Discover.atom'
      const page = githubGist.pages.readUrl(value)

      expect(page?.key).toBe('discover')
      expect(page?.isLenientMatch).toBe(true)
    })

    describe('edge spellings', () => {
      it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
        const page: UrlMatch<string, UrlRow> | undefined = githubGist.pages.readUrl(value)

        expect(page?.key).toBe(key)
        expect(page?.values).toEqual(params)
      })
    })
  })

  describe('favicons', () => {
    it('should build the avatar of a user', () => {
      const value = { username: 'octocat' }
      const expected = 'https://github.com/octocat.png'

      expect(githubGist.favicons.getFaviconUrl('icon', { values: value })).toBe(expected)
    })
  })
})
