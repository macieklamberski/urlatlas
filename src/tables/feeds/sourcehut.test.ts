import { describe, expect, it } from 'bun:test'
import type { FeedClaimCase, FeedMainUrlCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import type { FeedEntry, FeedHint } from '../../types.js'
import { sourcehut } from './sourcehut.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://git.sr.ht/~alice/project/log/rss.xml', { key: 'sourcehut:commits' }],
  ['http://git.sr.ht/~alice/project/log/rss.xml', { key: 'sourcehut:commits' }],
  ['https://git.sr.ht/~alice/example.org/log/rss.xml', { key: 'sourcehut:commits' }],
  ['https://git.sr.ht/~alice/project/log/master/rss.xml', { key: 'sourcehut:commits' }],
  ['https://git.sr.ht/~alice/project/log/v1.0/rss.xml', { key: 'sourcehut:commits' }],
  [
    'https://git.sr.ht/~alice/project/log/0123456789abcdef0123456789abcdef01234567/rss.xml',
    { key: 'sourcehut:commit-history' },
  ],
  [
    'http://git.sr.ht/~alice/project/log/0123456789abcdef0123456789abcdef01234567/rss.xml',
    { key: 'sourcehut:commit-history' },
  ],
  [
    'https://git.sr.ht/~alice/project/log/0123456789ABCDEF0123456789ABCDEF01234567/rss.xml',
    { key: 'sourcehut:commit-history' },
  ],
  ['https://git.sr.ht/~alice/project/refs/rss.xml', { key: 'sourcehut:refs' }],
  ['http://git.sr.ht/~alice/project/refs/rss.xml', { key: 'sourcehut:refs' }],
  ['https://sr.ht/~alice/project/feed.rss', { key: 'sourcehut:project' }],
  ['http://sr.ht/~alice/project/feed.rss', { key: 'sourcehut:project' }],
  ['https://sr.ht/~alice/example.org/feed.rss', { key: 'sourcehut:project' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  ['http://git.sr.ht/~alice/project/log/rss.xml', 'http://git.sr.ht/~alice/project/log/rss.xml'],
  [
    'http://git.sr.ht/~alice/project/log/master/rss.xml',
    'http://git.sr.ht/~alice/project/log/master/rss.xml',
  ],
  [
    'http://git.sr.ht/~alice/project/log/0123456789abcdef0123456789abcdef01234567/rss.xml',
    'http://git.sr.ht/~alice/project/log/0123456789abcdef0123456789abcdef01234567/rss.xml',
  ],
  ['http://git.sr.ht/~alice/project/refs/rss.xml', 'http://git.sr.ht/~alice/project/refs/rss.xml'],
  ['http://sr.ht/~alice/project/feed.rss', 'http://sr.ht/~alice/project/feed.rss'],
]

const feedLeftAloneUrls = [
  'http://git.sr.ht/~alice/project',
  'http://example.com/~alice/project/log/rss.xml',
]

const builtFeedUrls = ['https://git.sr.ht/~sircmpwn/hare/log/master/rss.xml']

describe('sourcehut', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(sourcehut, [value, expected], false)
    })

    it('should return the commits hint for a log feed of a short commit hash', () => {
      const value = 'https://git.sr.ht/~alice/project/log/0123456/rss.xml'
      const expected: FeedHint = { key: 'sourcehut:commits' }

      expect(sourcehut.getFeedHint(value)).toEqual(expected)
    })

    it('should return the commits hint for a ref of 41 hex characters', () => {
      const value =
        'https://git.sr.ht/~alice/project/log/0123456789abcdef0123456789abcdef012345678/rss.xml'
      const expected: FeedHint = { key: 'sourcehut:commits' }

      expect(sourcehut.getFeedHint(value)).toEqual(expected)
    })

    it('should return the commits hint for a ref of 40 characters that is not hex', () => {
      const value =
        'https://git.sr.ht/~alice/project/log/g123456789abcdef0123456789abcdef01234567/rss.xml'
      const expected: FeedHint = { key: 'sourcehut:commits' }

      expect(sourcehut.getFeedHint(value)).toEqual(expected)
    })

    it('should return undefined for a project activity page', () => {
      const value = 'https://sr.ht/~alice/project/feed'

      expect(sourcehut.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a repository page', () => {
      const value = 'https://git.sr.ht/~alice/project'

      expect(sourcehut.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a log page', () => {
      const value = 'https://git.sr.ht/~alice/project/log'

      expect(sourcehut.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a log page at a commit hash', () => {
      const value = 'https://git.sr.ht/~alice/project/log/0123456789abcdef0123456789abcdef01234567'

      expect(sourcehut.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a log feed path without the tilde prefix', () => {
      const value = 'https://git.sr.ht/alice/project/log/rss.xml'

      expect(sourcehut.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a log feed path on the project host', () => {
      const value = 'https://sr.ht/~alice/project/log/rss.xml'

      expect(sourcehut.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a project feed path on the repository host', () => {
      const value = 'https://git.sr.ht/~alice/project/feed.rss'

      expect(sourcehut.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a project feed path on the tracker host', () => {
      const value = 'https://todo.sr.ht/~alice/project/feed.rss'

      expect(sourcehut.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a commit history feed path on another host', () => {
      const value =
        'https://example.com/~alice/project/log/0123456789abcdef0123456789abcdef01234567/rss.xml'

      expect(sourcehut.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a log feed path on another host', () => {
      const value = 'https://example.com/~alice/project/log/rss.xml'

      expect(sourcehut.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it.each(builtFeedUrls)('should build %s back from its values', (value) => {
      const feed = sourcehut.readUrl(value)
      const built = feed && sourcehut.getFeedUrl(feed.key, { values: feed.values })

      expect(built).toBe(value)
    })

    it('should build the commits feed of a repository', () => {
      const value = {
        owner: 'alice',
        repo: 'project',
      }
      const expected = 'https://git.sr.ht/~alice/project/log/rss.xml'

      expect(sourcehut.getFeedUrl('commits', { values: value })).toBe(expected)
    })

    it('should build the refs feed of a repository', () => {
      const value = {
        owner: 'alice',
        repo: 'project',
      }
      const expected = 'https://git.sr.ht/~alice/project/refs/rss.xml'

      expect(sourcehut.getFeedUrl('refs', { values: value })).toBe(expected)
    })

    it('should build the feed of a project', () => {
      const value = {
        owner: 'alice',
        project: 'project',
      }
      const expected = 'https://sr.ht/~alice/project/feed.rss'

      expect(sourcehut.getFeedUrl('project', { values: value })).toBe(expected)
    })

    it('should build the commit history feed of a commit hash', () => {
      const value = {
        owner: 'alice',
        repo: 'project',
        hash: '0123456789abcdef0123456789abcdef01234567',
      }
      const expected =
        'https://git.sr.ht/~alice/project/log/0123456789abcdef0123456789abcdef01234567/rss.xml'

      expect(sourcehut.getFeedUrl('commit-history', { values: value })).toBe(expected)
    })

    it('should return undefined for the commit history feed of a branch name', () => {
      const value = {
        owner: 'alice',
        repo: 'project',
        hash: 'master',
      }

      expect(sourcehut.getFeedUrl('commit-history', { values: value })).toBeUndefined()
    })
  })

  describe('getFeedEntry', () => {
    it('should return the refs feed of a repository with its hint', () => {
      const value = {
        owner: 'alice',
        repo: 'project',
      }
      const expected: FeedEntry = {
        uri: 'https://git.sr.ht/~alice/project/refs/rss.xml',
        hint: { key: 'sourcehut:refs' },
      }

      expect(sourcehut.getFeedEntry('refs', { values: value })).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainFeedUrl(sourcehut, [value, expected], false)
    })

    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(sourcehut.getMainFeedUrl(value)).toBeUndefined()
    })
  })
})
