import { describe, expect, it } from 'bun:test'
import type { UrlValues } from 'urlmason'
import type { FeedMainUrlCase } from '../../platforms/cases.js'
import type { FeedBuildOptions } from '../../types.js'
import { telligent } from './telligent.js'

type TelligentKey = Parameters<typeof telligent.getFeedUrl>[0]

type FeedPick = Pick<FeedBuildOptions, 'format' | 'variant'>

const feedKeyCases: Array<[string, TelligentKey]> = [
  ['https://example.com/rss', 'site'],
  ['https://example.com/clubs/gardening/rss', 'site'],
  ['https://example.com/gardening/f/tomatoes/rss', 'forum'],
  ['https://example.com/f/tomatoes/rss?Threadless=1', 'forum-posts'],
  ['https://example.com/f/tomatoes/62606/late-blight/rss', 'thread'],
  ['https://example.com/gardening/b/mainfeed', 'blogs'],
  ['https://example.com/b/seasons/rss', 'blog'],
  ['https://example.com/b/seasons/rsscomments', 'blog-comments'],
  ['https://example.com/m/photos/rss', 'gallery'],
  ['https://example.com/members/anna/activities/rss', 'member'],
  ['https://example.com/cs/forums/rss.aspx?ForumID=14', 'forum'],
  ['https://example.com/forums/rss.aspx?ForumID=10&PostID=1456187', 'thread'],
  ['https://example.com/forums/aggregaterss.aspx?Mode=0', 'forums'],
  ['https://example.com/forums/rss.aspx?ForumID=10', 'forum'],
  ['https://example.com/b/seasons/atom', 'blog'],
  ['https://example.com/blogs/MainFeed.aspx', 'blogs'],
  ['https://example.com/blogs/anna/rss.aspx', 'blog'],
  ['https://example.com/blogs/anna/atom.aspx', 'blog'],
  ['https://example.com/blogs/anna/rsscomments.aspx', 'blog-comments'],
  ['https://example.com/members/anna/activities/rss.aspx', 'member'],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://example.com/f/tomatoes/rss?Mode=0', 'https://example.com/f/tomatoes/rss'],
  ['https://example.com/f/tomatoes/rss.aspx', 'https://example.com/f/tomatoes/rss'],
  [
    'https://example.com/f/tomatoes/62606/late-blight/rss?ContentTypeId=0',
    'https://example.com/f/tomatoes/62606/late-blight/rss',
  ],
  [
    'https://example.com/f/tomatoes/rss?Threadless=1',
    'https://example.com/f/tomatoes/rss?Threadless=1',
  ],
  [
    'https://example.com/forums/rss.aspx?ForumID=10&Mode=0',
    'https://example.com/forums/rss.aspx?ForumID=10',
  ],
  [
    'https://example.com/forums/rss.aspx?forumid=10&postid=6928',
    'https://example.com/forums/rss.aspx?ForumID=10&PostID=6928',
  ],
]

const feedBuildCases: Array<[TelligentKey, UrlValues, string]> = [
  ['site', { scheme: 'https', host: 'example.com' }, 'https://example.com/rss'],
  [
    'site',
    { scheme: 'https', host: 'example.com', base: ['clubs', 'gardening'] },
    'https://example.com/clubs/gardening/rss',
  ],
  [
    'forum',
    { scheme: 'https', host: 'example.com', base: ['gardening'], forum: 'tomatoes' },
    'https://example.com/gardening/f/tomatoes/rss',
  ],
  [
    'forum-posts',
    { scheme: 'https', host: 'example.com', forum: 'tomatoes' },
    'https://example.com/f/tomatoes/rss?Threadless=1',
  ],
  [
    'thread',
    {
      scheme: 'https',
      host: 'example.com',
      forum: 'tomatoes',
      threadId: '62606',
      slug: 'late-blight',
    },
    'https://example.com/f/tomatoes/62606/late-blight/rss',
  ],
  [
    'blogs',
    { scheme: 'https', host: 'example.com', base: ['gardening'] },
    'https://example.com/gardening/b/mainfeed',
  ],
  [
    'blog',
    { scheme: 'https', host: 'example.com', blog: 'seasons' },
    'https://example.com/b/seasons/rss',
  ],
  [
    'blog-comments',
    { scheme: 'https', host: 'example.com', blog: 'seasons' },
    'https://example.com/b/seasons/rsscomments',
  ],
  [
    'gallery',
    { scheme: 'https', host: 'example.com', gallery: 'photos' },
    'https://example.com/m/photos/rss',
  ],
  [
    'member',
    { scheme: 'https', host: 'example.com', user: 'anna' },
    'https://example.com/members/anna/activities/rss',
  ],
  [
    'forum',
    { scheme: 'https', host: 'example.com', base: ['cs'], forumId: '14' },
    'https://example.com/cs/forums/rss.aspx?ForumID=14',
  ],
  [
    'thread',
    { scheme: 'https', host: 'example.com', forumId: '10', postId: '1456187' },
    'https://example.com/forums/rss.aspx?ForumID=10&PostID=1456187',
  ],
  [
    'forums',
    { scheme: 'https', host: 'example.com' },
    'https://example.com/forums/aggregaterss.aspx?Mode=0',
  ],
]

const feedPickedCases: Array<[TelligentKey, UrlValues, FeedPick, string]> = [
  [
    'thread',
    {
      scheme: 'https',
      host: 'example.com',
      forum: 'tomatoes',
      threadId: '62606',
      slug: 'late-blight',
      forumId: '10',
      postId: '1456187',
    },
    { variant: 'aspx' },
    'https://example.com/forums/rss.aspx?ForumID=10&PostID=1456187',
  ],
  [
    'forum',
    { scheme: 'https', host: 'example.com', forum: 'tomatoes', forumId: '10' },
    { variant: 'aspx' },
    'https://example.com/forums/rss.aspx?ForumID=10',
  ],
  [
    'forums',
    { scheme: 'https', host: 'example.com' },
    { variant: 'aspx' },
    'https://example.com/forums/aggregaterss.aspx?Mode=0',
  ],
  [
    'blog',
    { scheme: 'https', host: 'example.com', blog: 'seasons' },
    { format: 'atom' },
    'https://example.com/b/seasons/atom',
  ],
  [
    'blogs',
    { scheme: 'https', host: 'example.com' },
    { variant: 'aspx' },
    'https://example.com/blogs/MainFeed.aspx',
  ],
  [
    'blog',
    { scheme: 'https', host: 'example.com', blog: 'anna' },
    { format: 'rss', variant: 'aspx' },
    'https://example.com/blogs/anna/rss.aspx',
  ],
  [
    'blog',
    { scheme: 'https', host: 'example.com', blog: 'anna' },
    { format: 'atom', variant: 'aspx' },
    'https://example.com/blogs/anna/atom.aspx',
  ],
  [
    'blog-comments',
    { scheme: 'https', host: 'example.com', blog: 'anna' },
    { variant: 'aspx' },
    'https://example.com/blogs/anna/rsscomments.aspx',
  ],
  [
    'member',
    { scheme: 'https', host: 'example.com', user: 'anna' },
    { variant: 'aspx' },
    'https://example.com/members/anna/activities/rss.aspx',
  ],
]

describe('telligent', () => {
  describe('getFeedHint', () => {
    it.each(feedKeyCases)('should return undefined for %s, which names no platform', (value) => {
      expect(telligent.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('readUrl', () => {
    it.each(feedKeyCases)('should read %s as the %s feed on any host', (value, expected) => {
      const options = { isAnyHost: true }
      const feed = telligent.readUrl(value, options)

      expect(feed?.key).toBe(expected)
    })

    it('should return undefined for a forum id that is no number', () => {
      const value = 'https://example.com/forums/rss.aspx?ForumID=general'
      const options = { isAnyHost: true }

      expect(telligent.readUrl(value, options)).toBeUndefined()
    })

    it('should return undefined for a post id that is no number', () => {
      const value = 'https://example.com/forums/rss.aspx?ForumID=10&PostID=latest'
      const options = { isAnyHost: true }

      expect(telligent.readUrl(value, options)).toBeUndefined()
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should rewrite %s to %s on any host', (value, expected) => {
      const options = { isAnyHost: true }

      expect(telligent.getMainFeedUrl(value, options)).toBe(expected)
    })
  })

  describe('getFeedUrl', () => {
    it.each(feedBuildCases)('should build the %s feed', (key, value, expected) => {
      expect(telligent.getFeedUrl(key, { values: value })).toBe(expected)
    })

    it.each(feedPickedCases)(
      'should build the %s feed of the format and product asked for',
      (key, value, pick, expected) => {
        expect(telligent.getFeedUrl(key, { values: value, ...pick })).toBe(expected)
      },
    )
  })
})
