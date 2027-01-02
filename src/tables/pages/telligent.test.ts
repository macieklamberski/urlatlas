import { describe, expect, it } from 'bun:test'
import type { EmbedMainUrlCase, PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { telligent } from './telligent.js'

const pageMainUrlCases: Array<EmbedMainUrlCase> = [
  ['https://example.com/members/anna/activities/rss', 'https://example.com/members/anna'],
  [
    'https://example.com/gardening/f/tomatoes/62606/late-blight/rss',
    'https://example.com/gardening/f/tomatoes/62606/late-blight',
  ],
  [
    'https://example.com/gardening/b/seasons/posts/winter-sowing',
    'https://example.com/gardening/b/seasons',
  ],
  ['https://example.com/gardening/m/photos/rss', 'https://example.com/gardening/m/photos'],
]

const pageVariantCases: Array<[string, 'aspx']> = [
  ['https://example.com/forums/p/221739/1456187.aspx', 'aspx'],
  ['https://example.com/forums/t/221739.aspx', 'aspx'],
  ['https://example.com/forums/thread/1456187.aspx', 'aspx'],
  ['https://example.com/forums/10.aspx', 'aspx'],
  ['https://example.com/cs/forums/14/ShowForum.aspx', 'aspx'],
  ['https://example.com/forums/', 'aspx'],
  ['https://example.com/blogs/', 'aspx'],
  ['https://example.com/blogs/anna/default.aspx', 'aspx'],
  ['https://example.com/members/anna/default.aspx', 'aspx'],
  ['https://example.com/members/anna.aspx', 'aspx'],
  ['https://example.com/members/anna/activities/default.aspx', 'aspx'],
  ['https://example.com/members/anna/activities/rss.aspx', 'aspx'],
]

const pageCases: Array<PageCase> = [
  [
    'https://example.com/forums/t/221739.aspx',
    'thread',
    { threadId: '221739', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/members/anna.aspx',
    'member',
    { user: 'anna', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/gardening/f',
    'site',
    { scheme: 'https', host: 'example.com', base: ['gardening'] },
  ],
  [
    'https://example.com/gardening/m',
    'site',
    { scheme: 'https', host: 'example.com', base: ['gardening'] },
  ],
  [
    'https://example.com/gardening/members',
    'site',
    { scheme: 'https', host: 'example.com', base: ['gardening'] },
  ],
  [
    'https://example.com/forums/p/221739/1456187.aspx',
    'thread',
    { threadId: '221739', postId: '1456187', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/forums/thread/1456187.aspx',
    'thread',
    { postId: '1456187', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/forums/1456187/ShowThread.aspx',
    'thread',
    { postId: '1456187', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/forums/rss.aspx?ForumID=10&PostID=1456187',
    'thread',
    { forumId: '10', postId: '1456187', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/forums/10.aspx',
    'forum',
    { forumId: '10', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/forums/rss.aspx?ForumID=10',
    'forum',
    { forumId: '10', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/cs/forums/14/ShowForum.aspx',
    'forum',
    { forumId: '14', scheme: 'https', host: 'example.com', base: ['cs'] },
  ],
  [
    'https://example.com/cs/forums/',
    'site',
    { scheme: 'https', host: 'example.com', base: ['cs'] },
  ],
  [
    'https://example.com/forums/aggregaterss.aspx?Mode=0',
    'site',
    { scheme: 'https', host: 'example.com' },
  ],
  ['https://example.com/cs/blogs/', 'site', { scheme: 'https', host: 'example.com', base: ['cs'] }],
  ['https://example.com/blogs/MainFeed.aspx', 'site', { scheme: 'https', host: 'example.com' }],
  [
    'https://example.com/blogs/anna/default.aspx',
    'blog',
    { blog: 'anna', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/blogs/anna/archive/2010/01/15/winter-sowing.aspx',
    'blog',
    { blog: 'anna', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/members/anna/default.aspx',
    'member',
    { user: 'anna', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/members/anna/activities/default.aspx',
    'member',
    { user: 'anna', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/members/anna/activities/rss.aspx',
    'member',
    { user: 'anna', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/members/anna',
    'member',
    { user: 'anna', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/members/anna/activities/rss',
    'member',
    { user: 'anna', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/gardening/f/tomatoes/62606/late-blight',
    'thread',
    {
      forum: 'tomatoes',
      threadId: '62606',
      slug: 'late-blight',
      scheme: 'https',
      host: 'example.com',
      base: ['gardening'],
    },
  ],
  [
    'https://example.com/gardening/f/tomatoes/62606/late-blight/rss',
    'thread',
    {
      forum: 'tomatoes',
      threadId: '62606',
      slug: 'late-blight',
      scheme: 'https',
      host: 'example.com',
      base: ['gardening'],
    },
  ],
  [
    'https://example.com/gardening/f/tomatoes',
    'forum',
    { forum: 'tomatoes', scheme: 'https', host: 'example.com', base: ['gardening'] },
  ],
  [
    'https://example.com/gardening/f/tomatoes/rss',
    'forum',
    { forum: 'tomatoes', scheme: 'https', host: 'example.com', base: ['gardening'] },
  ],
  [
    'https://example.com/gardening/b',
    'site',
    { scheme: 'https', host: 'example.com', base: ['gardening'] },
  ],
  [
    'https://example.com/gardening/b/mainfeed',
    'site',
    { scheme: 'https', host: 'example.com', base: ['gardening'] },
  ],
  [
    'https://example.com/gardening/b/seasons',
    'blog',
    { blog: 'seasons', scheme: 'https', host: 'example.com', base: ['gardening'] },
  ],
  [
    'https://example.com/gardening/b/seasons/posts/winter-sowing',
    'blog',
    { blog: 'seasons', scheme: 'https', host: 'example.com', base: ['gardening'] },
  ],
  [
    'https://example.com/gardening/m/photos',
    'gallery',
    { gallery: 'photos', scheme: 'https', host: 'example.com', base: ['gardening'] },
  ],
  [
    'https://example.com/gardening/m/photos/rss',
    'gallery',
    { gallery: 'photos', scheme: 'https', host: 'example.com', base: ['gardening'] },
  ],
  [
    'https://example.com/clubs/gardening',
    'site',
    { scheme: 'https', host: 'example.com', base: ['clubs', 'gardening'] },
  ],
  [
    'https://example.com/clubs/gardening/rss',
    'site',
    { scheme: 'https', host: 'example.com', base: ['clubs', 'gardening'] },
  ],
  ['https://example.com/', 'site', { scheme: 'https', host: 'example.com' }],
]

const edgePageCases: Array<PageCase> = [
  [
    'https://example.com/Forums/10.aspx',
    'forum',
    { forumId: '10', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/gardening/b/',
    'site',
    { scheme: 'https', host: 'example.com', base: ['gardening'] },
  ],
]

describe('telligent', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectRead(telligent, [value, key, params], false, { isAnyHost: true })
  })

  it('should return undefined for a list of blogs named as a file', () => {
    const value = 'https://example.com/blogs/default.aspx'
    const options = { isAnyHost: true }

    expect(telligent.readUrl(value, options)).toBeUndefined()
  })

  it('should return undefined for a post id that is no number', () => {
    const value = 'https://example.com/forums/p/221739/latest.aspx'
    const options = { isAnyHost: true }

    expect(telligent.readUrl(value, options)).toBeUndefined()
  })

  it('should return undefined for a thread id that is no number', () => {
    const value = 'https://example.com/forums/p/latest/1456187.aspx'
    const options = { isAnyHost: true }

    expect(telligent.readUrl(value, options)).toBeUndefined()
  })

  it('should return undefined for a message page of Community Server', () => {
    const value = 'https://example.com/msgs/default.aspx?MessageID=6'
    const options = { isAnyHost: true }

    expect(telligent.readUrl(value, options)).toBeUndefined()
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectRead(telligent, [value, key, params], true, { isAnyHost: true })
    })
  })

  it.each(pageMainUrlCases)('should write the page of %s as %s', (value, expected) => {
    const options = { isAnyHost: true }

    expect(telligent.getMainUrl(value, options)).toBe(expected)
  })

  it.each(pageVariantCases)('should read %s as a page of the %s variant', (value, expected) => {
    const options = { isAnyHost: true }
    const page = telligent.readUrl(value, options)

    expect(page?.row.variant).toBe(expected)
  })
})
