import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { fluxbb } from './fluxbb.js'

const anyHostPageCases: Array<PageCase> = [
  [
    'https://example.com/forums/viewforum.php?id=3',
    'forum',
    { forumId: '3', scheme: 'https', host: 'example.com', base: ['forums'] },
  ],
  [
    'https://example.com/viewtopic.php?id=42',
    'topic',
    { topicId: '42', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/forums/viewforum.php',
    'board',
    { script: 'viewforum.php', scheme: 'https', host: 'example.com', base: ['forums'] },
  ],
  [
    'https://example.com/forums/index.php',
    'board',
    { script: 'index.php', scheme: 'https', host: 'example.com', base: ['forums'] },
  ],
  ['https://example.org/', 'board', { scheme: 'https', host: 'example.org' }],
  [
    'https://example.org/index.php',
    'board',
    { script: 'index.php', scheme: 'https', host: 'example.org' },
  ],
  [
    'https://example.org/viewforum.php?id=3',
    'forum',
    { forumId: '3', scheme: 'https', host: 'example.org' },
  ],
  [
    'https://example.org/viewtopic.php?id=7520',
    'topic',
    { topicId: '7520', scheme: 'https', host: 'example.org' },
  ],
  [
    'https://example.org/forums/index.php',
    'board',
    { script: 'index.php', scheme: 'https', host: 'example.org', base: ['forums'] },
  ],
  [
    'https://example.org/forums/index.PHP',
    'board',
    { script: 'index.PHP', scheme: 'https', host: 'example.org', base: ['forums'] },
  ],
  [
    'https://example.org/forums',
    'board',
    { scheme: 'https', host: 'example.org', base: ['forums'] },
  ],
]

const schemePageCases: Array<PageCase> = [
  [
    'https://example.com/forum/forum/3/',
    'forum',
    { forumId: '3', scheme: 'https', host: 'example.com', base: ['forum'] },
  ],
  [
    'https://example.com/forum/forum/3/brickfilms/page/2/',
    'forum',
    { forumId: '3', scheme: 'https', host: 'example.com', base: ['forum'] },
  ],
  [
    'https://example.com/forum3.html',
    'forum',
    { forumId: '3', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/forum3-brickfilms.html',
    'forum',
    { forumId: '3', slug: 'brickfilms', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/forum/feed/rss/forum/3/',
    'forum',
    { forumId: '3', scheme: 'https', host: 'example.com', base: ['forum'] },
  ],
  [
    'https://example.com/feed-rss-forum3.xml',
    'forum',
    { forumId: '3', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/forum/feed/atom/forum/3/',
    'forum',
    { forumId: '3', scheme: 'https', host: 'example.com', base: ['forum'] },
  ],
  [
    'https://example.com/feed-atom-forum3.xml',
    'forum',
    { forumId: '3', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/forum/topic/10043/',
    'topic',
    { topicId: '10043', scheme: 'https', host: 'example.com', base: ['forum'] },
  ],
  [
    'https://example.com/forum/topic/10043/new-film/page/2/',
    'topic',
    { topicId: '10043', scheme: 'https', host: 'example.com', base: ['forum'] },
  ],
  [
    'https://example.com/topic10043.html',
    'topic',
    { topicId: '10043', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/topic10043-new-film.html',
    'topic',
    { topicId: '10043', slug: 'new-film', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/forum/feed/rss/topic/10043/',
    'topic',
    { topicId: '10043', scheme: 'https', host: 'example.com', base: ['forum'] },
  ],
  [
    'https://example.com/feed-rss-topic10043.xml',
    'topic',
    { topicId: '10043', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/forum/feed/atom/topic/10043/',
    'topic',
    { topicId: '10043', scheme: 'https', host: 'example.com', base: ['forum'] },
  ],
  [
    'https://example.com/feed-atom-topic10043.xml',
    'topic',
    { topicId: '10043', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/forum/feed/rss/',
    'board',
    { scheme: 'https', host: 'example.com', base: ['forum'] },
  ],
  ['https://example.com/feed-rss.xml', 'board', { scheme: 'https', host: 'example.com' }],
  [
    'https://example.com/forum/feed/atom/',
    'board',
    { scheme: 'https', host: 'example.com', base: ['forum'] },
  ],
  ['https://example.com/feed-atom.xml', 'board', { scheme: 'https', host: 'example.com' }],
  [
    'https://example.com/topic/index.php',
    'board',
    { script: 'index.php', scheme: 'https', host: 'example.com', base: ['topic'] },
  ],
]

const edgeAnyHostPageCases: Array<PageCase> = [
  [
    'https://example.org/Viewforum.php?id=3',
    'forum',
    { forumId: '3', scheme: 'https', host: 'example.org' },
  ],
  [
    'https://example.org/Viewtopic.php?id=7520',
    'topic',
    { topicId: '7520', scheme: 'https', host: 'example.org' },
  ],
]

const refusedPageValues: Array<string> = ['example://example.org/viewforum.php?id=3']

describe('fluxbb', () => {
  it.each(anyHostPageCases)('should read %s as the %s page on any host', (value, key, params) => {
    expectRead(fluxbb, [value, key, params], false, { isAnyHost: true })
  })

  it.each(schemePageCases)(
    'should read %s of a PunBB URL scheme as the %s page',
    (value, key, params) => {
      expectRead(fluxbb, [value, key, params], false, { isAnyHost: true })
    },
  )

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    const options = { isAnyHost: true }

    expect(fluxbb.readUrl(value, options)).toBeUndefined()
  })

  it('should read a capitalized route word as a lenient match', () => {
    const value = 'https://example.com/forums/Viewforum.php?id=3'
    const options = { isAnyHost: true }
    const page = fluxbb.readUrl(value, options)

    expect(page?.key).toBe('forum')
    expect(page?.isLenientMatch).toBe(true)
  })

  describe('edge spellings', () => {
    it.each(edgeAnyHostPageCases)(
      'should read %s as the %s page on any host',
      (value, key, params) => {
        expectRead(fluxbb, [value, key, params], true, { isAnyHost: true })
      },
    )
  })
})
