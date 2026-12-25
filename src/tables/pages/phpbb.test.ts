import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { phpbb, phpbbLegacy } from './phpbb.js'

// A feed URL of phpBB 2 and the page it is the feed of.
const legacyFeedPageCases: Array<PageCase> = [
  [
    'https://example.com/forum/rss.php?t=42',
    'topic',
    { scheme: 'https', host: 'example.com', base: ['forum'], topicId: '42' },
  ],
  [
    'https://example.com/forum/rss.php?p=678',
    'topic',
    { scheme: 'https', host: 'example.com', base: ['forum'], postId: '678' },
  ],
  [
    'https://example.com/forum/rss.php?f=7',
    'forum',
    { scheme: 'https', host: 'example.com', base: ['forum'], forumId: '7' },
  ],
  [
    'https://example.com/forum/rss.php?f=7&t=1',
    'forum',
    { scheme: 'https', host: 'example.com', base: ['forum'], forumId: '7', flag: '1' },
  ],
  [
    'https://example.com/forum/rss.php?atom&t=1&f=7',
    'forum',
    { scheme: 'https', host: 'example.com', base: ['forum'], forumId: '7', flag: '1' },
  ],
  [
    'https://example.com/forum/rss.php',
    'board',
    { scheme: 'https', host: 'example.com', base: ['forum'] },
  ],
]

const pageCases: Array<PageCase> = [
  ['https://example.com/', 'board', { scheme: 'https', host: 'example.com' }],
  [
    'https://example.com/community/',
    'board',
    { scheme: 'https', host: 'example.com', base: ['community'] },
  ],
  [
    'https://example.com/community/viewforum.php?f=12',
    'forum',
    { scheme: 'https', host: 'example.com', base: ['community'], forumId: '12' },
  ],
  [
    'https://example.com/community/viewforum.php?f=12abc',
    'board',
    { scheme: 'https', host: 'example.com', base: ['community'], script: 'viewforum.php' },
  ],
  [
    'https://example.com/community/viewtopic.php?f=12&t=345',
    'topic',
    { scheme: 'https', host: 'example.com', base: ['community'], forumId: '12', topicId: '345' },
  ],
  [
    'https://example.com/community/feed.php?f=12&t=345',
    'topic',
    { scheme: 'https', host: 'example.com', base: ['community'], forumId: '12', topicId: '345' },
  ],
  [
    'https://example.com/community/viewtopic.php?t=345',
    'topic',
    { scheme: 'https', host: 'example.com', base: ['community'], topicId: '345' },
  ],
  [
    'https://example.com/community/viewtopic.php?f=12&p=678',
    'topic',
    { scheme: 'https', host: 'example.com', base: ['community'], forumId: '12', postId: '678' },
  ],
  [
    'https://example.com/community/viewtopic.php?p=678',
    'topic',
    { postId: '678', scheme: 'https', host: 'example.com', base: ['community'] },
  ],
  [
    'https://example.com/community/viewtopic.php?t=345abc',
    'topic',
    { scheme: 'https', host: 'example.com', base: ['community'] },
  ],
  [
    'https://example.com/community/memberlist.php',
    'board',
    { scheme: 'https', host: 'example.com', base: ['community'], script: 'memberlist.php' },
  ],
  [
    'https://example.com/community/app.php/help/faq',
    'board',
    { scheme: 'https', host: 'example.com', base: ['community'] },
  ],
]

const edgePageCases: Array<PageCase> = [
  [
    'https://example.com/community/VIEWFORUM.PHP?f=12',
    'forum',
    { scheme: 'https', host: 'example.com', base: ['community'], forumId: '12' },
  ],
  [
    'https://example.com/community/viewforum.php?F=12',
    'forum',
    { scheme: 'https', host: 'example.com', base: ['community'], forumId: '12' },
  ],
  [
    'https://example.com/community/viewtopic.php?T=345',
    'topic',
    { scheme: 'https', host: 'example.com', base: ['community'], topicId: '345' },
  ],
]

describe('phpbb', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectRead(phpbb, [value, key, params], false, { isAnyHost: true })
  })

  it('should build the board from the read of a feed under app.php', () => {
    const value = 'https://example.com/app.php/feed'
    const expected = 'https://example.com'
    const values = phpbb.readUrl(value, { isAnyHost: true })?.values ?? {}

    expect(phpbb.buildUrl('board', values)).toBe(expected)
  })

  it('should read a topic page under the base given', () => {
    const value = 'http://www.example.com/community/viewtopic.php?t=345'
    const options = { base: '/community' }
    const expected = {
      scheme: 'http',
      host: 'www.example.com',
      base: ['community'],
      topicId: '345',
    }
    const page = phpbb.readUrl(value, options)

    expect(page?.values).toEqual(expected)
  })

  it('should return undefined for a URL that does not parse', () => {
    const value = 'not-a-url'
    const options = { isAnyHost: true }

    expect(phpbb.readUrl(value, options)).toBeUndefined()
  })

  it('should return undefined for a page read on no host', () => {
    const value = 'https://example.com/community/viewtopic.php?t=345'

    expect(phpbb.readUrl(value)).toBeUndefined()
  })

  it('should read a capitalized route word as a lenient match', () => {
    const value = 'https://example.com/community/Viewforum.php?f=12'
    const options = { isAnyHost: true }
    const page = phpbb.readUrl(value, options)

    expect(page?.key).toBe('forum')
    expect(page?.isLenientMatch).toBe(true)
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectRead(phpbb, [value, key, params], true, { isAnyHost: true })
    })
  })
})

describe('phpbbLegacy', () => {
  it.each(legacyFeedPageCases)('should read %s as the %s page', (value, key, params) => {
    expectRead(phpbbLegacy, [value, key, params], false, { isAnyHost: true })
  })

  it('should write the forum page as the main URL of its flagged feed', () => {
    const value = 'https://example.com/forum/rss.php?f=7&t=1'
    const expected = 'https://example.com/forum/viewforum.php?f=7'

    expect(phpbbLegacy.getMainUrl(value, { isAnyHost: true })).toBe(expected)
  })

  it('should write the topic page as the main URL of its feed', () => {
    const value = 'https://example.com/forum/rss.php?t=42'
    const expected = 'https://example.com/forum/viewtopic.php?t=42'

    expect(phpbbLegacy.getMainUrl(value, { isAnyHost: true })).toBe(expected)
  })
})
