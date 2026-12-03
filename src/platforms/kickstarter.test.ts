import { describe, expect, it } from 'bun:test'
import type { FeedEntry } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type {
  FeedClaimCase,
  FeedMainUrlCase,
  PageCase,
  PlayerCase,
  PlayerMainUrlCase,
} from './cases.js'
import { expectFeedHint, expectMainFeedUrl, expectMainUrl, expectRead } from './cases.js'
import { kickstarter } from './kickstarter.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://www.kickstarter.com/projects/alice/example/posts.atom', { key: 'kickstarter:updates' }],
  ['https://www.kickstarter.com/projects/12345/example/posts.atom', { key: 'kickstarter:updates' }],
  ['http://www.kickstarter.com/projects/alice/example/posts.atom', { key: 'kickstarter:updates' }],
  ['https://www.kickstarter.com/projects/feed.atom', { key: 'kickstarter:projects' }],
  ['http://www.kickstarter.com/projects/feed.atom', { key: 'kickstarter:projects' }],
  ['https://www.kickstarter.com/pages/example.atom', { key: 'kickstarter:page' }],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  ['https://kickstarter.com/projects/alice/example/posts.atom', { key: 'kickstarter:updates' }],
  ['https://kickstarter.com/projects/feed.atom', { key: 'kickstarter:projects' }],
  ['http://kickstarter.com/pages/example.atom', { key: 'kickstarter:page' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  [
    'http://www.kickstarter.com/projects/alice/example/posts.atom',
    'https://www.kickstarter.com/projects/alice/example/posts.atom',
  ],
  [
    'http://www.kickstarter.com/projects/feed.atom',
    'https://www.kickstarter.com/projects/feed.atom',
  ],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  [
    'https://kickstarter.com/projects/alice/example/posts.atom',
    'https://www.kickstarter.com/projects/alice/example/posts.atom',
  ],
  ['https://kickstarter.com/projects/feed.atom', 'https://www.kickstarter.com/projects/feed.atom'],
  ['http://kickstarter.com/pages/example.atom', 'https://www.kickstarter.com/pages/example.atom'],
]

const feedMainUrls = [
  'https://www.kickstarter.com/projects/alice/example/posts.atom',
  'https://www.kickstarter.com/projects/feed.atom',
  'https://www.kickstarter.com/pages/example.atom',
]

const feedLeftAloneUrls = ['https://kickstarter.com/projects/alice/example']

const pageCases: Array<PageCase> = [
  [
    'https://www.kickstarter.com/projects/creator/project',
    'project',
    { creator: 'creator', project: 'project' },
  ],
  ['https://www.kickstarter.com/pages/example', 'page', { name: 'example' }],
  ['https://www.kickstarter.com/discover', 'home', {}],
  [
    'https://www.kickstarter.com/projects/alicesplace/alices-place',
    'project',
    { creator: 'alicesplace', project: 'alices-place' },
  ],
  [
    'https://www.kickstarter.com/projects/alicesplace/alices-place/description',
    'project',
    { creator: 'alicesplace', project: 'alices-place' },
  ],
  ['https://www.kickstarter.com/', 'home', {}],
  ['https://www.kickstarter.com/help', 'home', {}],
  [
    'https://www.kickstarter.com/projects/creator/project?ref=discovery',
    'project',
    { creator: 'creator', project: 'project' },
  ],
  [
    'https://www.kickstarter.com/projects/creator/project/',
    'project',
    { creator: 'creator', project: 'project' },
  ],
]

const edgePageCases: Array<PageCase> = [
  [
    'https://kickstarter.com/projects/creator/project',
    'project',
    { creator: 'creator', project: 'project' },
  ],
  ['https://kickstarter.com/discover', 'home', {}],
  ['https://kickstarter.com', 'home', {}],
]

const refusedPageValues: Array<string> = [
  'https://example.com/',
  'https://example.com',
  'not-a-url',
]

const playerCases: Array<PlayerCase> = [
  [
    'https://www.kickstarter.com/projects/78929588/cthulhu-dark/widget/card.html',
    'card',
    { creator: '78929588', project: 'cthulhu-dark' },
  ],
  [
    'https://www.kickstarter.com/projects/larianstudios/divinity-original-sin-2/widget/video.html',
    'video',
    { creator: 'larianstudios', project: 'divinity-original-sin-2' },
  ],
  [
    'https://www.kickstarter.com/projects/78929588/cthulhu-dark/widget/card.html?v=2',
    'card',
    { creator: '78929588', project: 'cthulhu-dark' },
  ],
]

const edgePlayerCases: Array<PlayerCase> = [
  [
    'https://kickstarter.com/projects/78929588/cthulhu-dark/widget/card.html',
    'card',
    { creator: '78929588', project: 'cthulhu-dark' },
  ],
  [
    'https://www.kickstarter.com/projects/claralehenaff/child-of-the-pyre//widget/card.html?v=2',
    'card',
    { creator: 'claralehenaff', project: 'child-of-the-pyre' },
  ],
  [
    'https://www.kickstarter.com/projects/78929588/cthulhu-dark/widget/video.html/',
    'video',
    { creator: '78929588', project: 'cthulhu-dark' },
  ],
]

const refusedPlayerValues: Array<string> = [
  'https://www.kickstarter.com/projects/78929588/cthulhu-dark',
  'https://www.kickstarter.com/projects/78929588/cthulhu-dark/embed/video.html',
  'https://www.kickstarter.com/projects/78929588/cthulhu-dark/widget/card.js',
  'https://www.kickstarter.com/projects/78929588/cthulhu-dark/widget/video.html/extra',
  'https://www.kickstarter.com/creators/78929588/cthulhu-dark/widget/video.html',
  'https://evil.test/projects/78929588/cthulhu-dark/widget/video.html',
]

const playerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://www.kickstarter.com/projects/2081578473/pillars-of-eternity-lords-of-the-eastern-reach-car/widget/card.html?v=2',
    'https://www.kickstarter.com/projects/2081578473/pillars-of-eternity-lords-of-the-eastern-reach-car/widget/card.html',
  ],
  [
    'https://www.kickstarter.com/projects/ConflictRPG/combat-description-cards-for-storytellers-and-gms/widget/video.html',
    'https://www.kickstarter.com/projects/ConflictRPG/combat-description-cards-for-storytellers-and-gms/widget/video.html',
  ],
]

const edgePlayerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://kickstarter.com/projects/78929588/cthulhu-dark/widget/card.html',
    'https://www.kickstarter.com/projects/78929588/cthulhu-dark/widget/card.html',
  ],
  [
    'https://www.kickstarter.com/projects/claralehenaff/child-of-the-pyre//widget/card.html?v=2',
    'https://www.kickstarter.com/projects/claralehenaff/child-of-the-pyre/widget/card.html',
  ],
  [
    'https://www.kickstarter.com/projects/78929588/cthulhu-dark/widget/video.html/',
    'https://www.kickstarter.com/projects/78929588/cthulhu-dark/widget/video.html',
  ],
]

describe('kickstarter', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(kickstarter, [value, expected], false)
    })

    it('should return undefined for the site blog feed', () => {
      const value = 'https://www.kickstarter.com/blog.atom'

      expect(kickstarter.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a curated page', () => {
      const value = 'https://www.kickstarter.com/pages/example'

      expect(kickstarter.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a project page', () => {
      const value = 'https://www.kickstarter.com/projects/alice/example'

      expect(kickstarter.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for an updates feed path without a project', () => {
      const value = 'https://www.kickstarter.com/projects/alice/posts.atom'

      expect(kickstarter.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed below a curated page', () => {
      const value = 'https://www.kickstarter.com/pages/example/more.atom'

      expect(kickstarter.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the projects feed path on a subdomain', () => {
      const value = 'https://status.kickstarter.com/projects/feed.atom'

      expect(kickstarter.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the updates feed path on another host', () => {
      const value = 'https://example.com/projects/alice/example/posts.atom'

      expect(kickstarter.feeds.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expectFeedHint(kickstarter, [value, expected], true)
      })
    })
  })

  describe('getFeedUrl', () => {
    it('should build the new projects feed', () => {
      const expected = 'https://www.kickstarter.com/projects/feed.atom'

      expect(kickstarter.feeds.getFeedUrl('projects')).toBe(expected)
    })

    it('should build the updates feed of a project', () => {
      const value = {
        creator: 'alice',
        project: 'example',
      }
      const expected = 'https://www.kickstarter.com/projects/alice/example/posts.atom'

      expect(kickstarter.feeds.getFeedUrl('updates', { values: value })).toBe(expected)
    })

    it('should return undefined for the updates feed without a project', () => {
      const value = { creator: 'alice' }

      expect(kickstarter.feeds.getFeedUrl('updates', { values: value })).toBeUndefined()
    })

    it('should return undefined for the updates feed without a creator', () => {
      const value = { project: 'example' }

      expect(kickstarter.feeds.getFeedUrl('updates', { values: value })).toBeUndefined()
    })

    it('should build the feed of a curated page', () => {
      const value = { name: 'tees' }
      const expected = 'https://www.kickstarter.com/pages/tees.atom'

      expect(kickstarter.feeds.getFeedUrl('page', { values: value })).toBe(expected)
    })

    it('should return undefined for the curated page feed without a name', () => {
      const value = {}

      expect(kickstarter.feeds.getFeedUrl('page', { values: value })).toBeUndefined()
    })
  })

  describe('getFeedEntry', () => {
    it('should return the updates feed of a project with its hint', () => {
      const value = {
        creator: 'alice',
        project: 'example',
      }
      const expected: FeedEntry = {
        uri: 'https://www.kickstarter.com/projects/alice/example/posts.atom',
        hint: { key: 'kickstarter:updates' },
      }

      expect(kickstarter.feeds.getFeedEntry('updates', { values: value })).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainFeedUrl(kickstarter, [value, expected], false)
    })

    it.each(feedMainUrls)('should keep %s, already a main URL', (value) => {
      expectMainFeedUrl(kickstarter, [value, value], false)
    })

    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(getMainFeedUrl(value, [kickstarter])).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should write %s as its main URL', (value, expected) => {
        expectMainFeedUrl(kickstarter, [value, expected], true)
      })
    })
  })

  describe('pages', () => {
    it('should read a capitalized route word as a lenient match', () => {
      const value = 'https://www.kickstarter.com/Projects/alicesplace/alices-place'
      const expected = 'project'
      const page = kickstarter.pages.readUrl(value)

      expect(page?.key).toBe(expected)
      expect(page?.isLenientMatch).toBe(true)
    })

    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      expectRead(kickstarter.pages, [value, key, params], false)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(kickstarter.pages.readUrl(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
        expectRead(kickstarter.pages, [value, key, params], true)
      })
    })
  })

  describe('embeds', () => {
    it.each(playerCases)('should read %s as the %s player', (value, key, params) => {
      expectRead(kickstarter.embeds, [value, key, params], false)
    })

    it.each(refusedPlayerValues)('should return undefined for %s', (value) => {
      expect(kickstarter.embeds.readUrl(value)).toBeUndefined()
    })

    it.each(playerMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(kickstarter.embeds, [value, expected], false)
    })

    describe('edge spellings', () => {
      it.each(edgePlayerCases)('should read %s as the %s player', (value, key, params) => {
        expectRead(kickstarter.embeds, [value, key, params], true)
      })

      it.each(edgePlayerMainUrlCases)('should write %s as its main URL', (value, expected) => {
        expectMainUrl(kickstarter.embeds, [value, expected], true)
      })
    })
  })
})
