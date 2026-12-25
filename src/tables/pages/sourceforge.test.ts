import { describe, expect, it } from 'bun:test'
import type { EmbedMainUrlCase, PageCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { sourceforge } from './sourceforge.js'

const pageCases: Array<PageCase> = [
  [
    'https://sourceforge.net/u/boruch-baum',
    'user',
    { host: 'sourceforge.net', user: 'boruch-baum', scheme: 'https' },
  ],
  [
    'https://sourceforge.net/u/boruch-baum/blog',
    'user-tool',
    { host: 'sourceforge.net', user: 'boruch-baum', tool: 'blog', scheme: 'https' },
  ],
  [
    'https://sourceforge.net/u/boruch-baum/blog/2019/01/some-post',
    'user-tool',
    { host: 'sourceforge.net', user: 'boruch-baum', tool: 'blog', scheme: 'https' },
  ],
  [
    'https://sourceforge.net/projects/SevenZip/',
    'project',
    { host: 'sourceforge.net', project: 'SevenZip', scheme: 'https' },
  ],
  [
    'https://sourceforge.net/projects/filezilla',
    'project',
    { host: 'sourceforge.net', project: 'filezilla', scheme: 'https' },
  ],
  [
    'https://sourceforge.net/p/nmap',
    'project',
    { host: 'sourceforge.net', project: 'nmap', scheme: 'https' },
  ],
  [
    'https://sourceforge.net/projects/nmap/reviews',
    'project',
    { host: 'sourceforge.net', project: 'nmap', scheme: 'https' },
  ],
  [
    'https://sourceforge.net/p/nmap/bugs/123',
    'tool-page',
    { host: 'sourceforge.net', project: 'nmap', tool: 'bugs', page: '123', scheme: 'https' },
  ],
  [
    'https://sourceforge.net/p/example/code/HEAD/tree/',
    'tool',
    {
      host: 'sourceforge.net',
      project: 'example',
      tool: 'code',
      scheme: 'https',
    },
  ],
  [
    'https://sourceforge.net/p/example/discussion/12345/',
    'forum',
    { host: 'sourceforge.net', project: 'example', forum: '12345', scheme: 'https' },
  ],
  [
    'https://sourceforge.net/projects/example/files/Win%2064/Release/',
    'files',
    { host: 'sourceforge.net', project: 'example', path: 'Win 64/Release', scheme: 'https' },
  ],
  [
    'https://sourceforge.net/projects/example/files/',
    'project',
    { host: 'sourceforge.net', project: 'example', scheme: 'https' },
  ],
  [
    'https://sourceforge.net/p/example/discussion/12345/thread/abc123/',
    'thread',
    {
      host: 'sourceforge.net',
      project: 'example',
      forum: '12345',
      thread: 'abc123',
      scheme: 'https',
    },
  ],
  [
    'https://sourceforge.net/projects/my-cool-project',
    'project',
    { host: 'sourceforge.net', project: 'my-cool-project', scheme: 'https' },
  ],
  [
    'https://www.sourceforge.net/projects/nmap',
    'project',
    { host: 'www.sourceforge.net', project: 'nmap', scheme: 'https' },
  ],
  [
    'https://SourceForge.net/projects/nmap',
    'project',
    { host: 'sourceforge.net', project: 'nmap', scheme: 'https' },
  ],
  [
    'https://sourceforge.net/projects/example/files/Win%2064/',
    'files',
    { host: 'sourceforge.net', project: 'example', path: 'Win 64', scheme: 'https' },
  ],
  [
    'https://sourceforge.net/p/example/news/',
    'tool',
    { host: 'sourceforge.net', project: 'example', tool: 'news', scheme: 'https' },
  ],
  [
    'http://sourceforge.net/projects/example',
    'project',
    { host: 'sourceforge.net', project: 'example', scheme: 'http' },
  ],
  [
    'https://www.sourceforge.net/p/example',
    'project',
    { host: 'www.sourceforge.net', project: 'example', scheme: 'https' },
  ],
  [
    'https://sourceforge.net/p/example/bugs/feed',
    'tool',
    { host: 'sourceforge.net', project: 'example', tool: 'bugs', scheme: 'https' },
  ],
]

const edgePageCases: Array<PageCase> = [
  [
    'https://sourceforge.net/u/boruch-baum/',
    'user',
    { host: 'sourceforge.net', user: 'boruch-baum', scheme: 'https' },
  ],
  [
    'https://sourceforge.net/u/boruch-baum/blog/',
    'user-tool',
    { host: 'sourceforge.net', user: 'boruch-baum', tool: 'blog', scheme: 'https' },
  ],
  [
    'https://sourceforge.net/P/nmap',
    'project',
    { host: 'sourceforge.net', project: 'nmap', scheme: 'https' },
  ],
  [
    'https://sourceforge.net/projects/example/files/Win64/Release?source=navbar',
    'files',
    { host: 'sourceforge.net', project: 'example', path: 'Win64/Release', scheme: 'https' },
  ],
  [
    'https://sourceforge.net/p/example/wiki/Home/',
    'tool-page',
    { host: 'sourceforge.net', project: 'example', tool: 'wiki', page: 'Home', scheme: 'https' },
  ],
  [
    'https://sourceforge.net/p/example/bugs/2500/',
    'tool-page',
    { host: 'sourceforge.net', project: 'example', tool: 'bugs', page: '2500', scheme: 'https' },
  ],
]

const refusedPageValues: Array<string> = [
  'https://sourceforge.net/projects/',
  'https://sourceforge.net/p',
  'https://sourceforge.net/u',
  'https://sourceforge.net/directory',
  'https://sourceforge.net/',
  'https://example.com/projects/nmap',
  'https://sourceforge.net',
  'https://example.com',
  'https://sourceforge.net/mirror/example/activity/feed.atom',
]

const feedPageCases: Array<PageCase> = [
  [
    'https://sourceforge.net/u/boruch-baum/feed',
    'user',
    { host: 'sourceforge.net', user: 'boruch-baum', scheme: 'https' },
  ],
  [
    'https://sourceforge.net/u/boruch-baum/blog/feed',
    'user-tool',
    { host: 'sourceforge.net', user: 'boruch-baum', tool: 'blog', scheme: 'https' },
  ],
  [
    'https://sourceforge.net/u/boruch-baum/feed.rss',
    'user',
    { host: 'sourceforge.net', user: 'boruch-baum', scheme: 'https' },
  ],
  [
    'https://sourceforge.net/u/boruch-baum/blog/feed.rss',
    'user-tool',
    { host: 'sourceforge.net', user: 'boruch-baum', tool: 'blog', scheme: 'https' },
  ],
  [
    'https://sourceforge.net/u/boruch-baum/feed.atom',
    'user',
    { host: 'sourceforge.net', user: 'boruch-baum', scheme: 'https' },
  ],
  [
    'https://sourceforge.net/u/boruch-baum/blog/feed.atom',
    'user-tool',
    { host: 'sourceforge.net', user: 'boruch-baum', tool: 'blog', scheme: 'https' },
  ],
  [
    'https://sourceforge.net/projects/example/rss',
    'project',
    {
      host: 'sourceforge.net',
      project: 'example',
      scheme: 'https',
    },
  ],
  [
    'https://sourceforge.net/projects/example/rss?path=/',
    'project',
    {
      host: 'sourceforge.net',
      project: 'example',
      path: '/',
      scheme: 'https',
    },
  ],
  [
    'https://sourceforge.net/projects/example/rss?path=/Win64',
    'files',
    {
      host: 'sourceforge.net',
      project: 'example',
      path: 'Win64',
      scheme: 'https',
    },
  ],
  [
    'https://sourceforge.net/p/example/feed',
    'project',
    {
      host: 'sourceforge.net',
      project: 'example',
      scheme: 'https',
    },
  ],
  [
    'https://sourceforge.net/p/example/feed.rss',
    'project',
    {
      host: 'sourceforge.net',
      project: 'example',
      scheme: 'https',
    },
  ],
  [
    'https://sourceforge.net/p/example/feed.atom',
    'project',
    {
      host: 'sourceforge.net',
      project: 'example',
      scheme: 'https',
    },
  ],
  [
    'https://sourceforge.net/p/example/news/feed',
    'tool',
    {
      host: 'sourceforge.net',
      project: 'example',
      tool: 'news',
      scheme: 'https',
    },
  ],
  [
    'https://sourceforge.net/p/example/news/feed.rss',
    'tool',
    {
      host: 'sourceforge.net',
      project: 'example',
      tool: 'news',
      scheme: 'https',
    },
  ],
  [
    'https://sourceforge.net/p/example/news/feed.atom',
    'tool',
    {
      host: 'sourceforge.net',
      project: 'example',
      tool: 'news',
      scheme: 'https',
    },
  ],
  [
    'https://sourceforge.net/p/example/discussion/general/feed',
    'forum',
    {
      host: 'sourceforge.net',
      project: 'example',
      forum: 'general',
      scheme: 'https',
    },
  ],
  [
    'https://sourceforge.net/p/example/discussion/general/feed.rss',
    'forum',
    {
      host: 'sourceforge.net',
      project: 'example',
      forum: 'general',
      scheme: 'https',
    },
  ],
  [
    'https://sourceforge.net/p/example/discussion/general/feed.atom',
    'forum',
    {
      host: 'sourceforge.net',
      project: 'example',
      forum: 'general',
      scheme: 'https',
    },
  ],
  [
    'https://sourceforge.net/p/example/discussion/general/thread/a1b2c3/feed',
    'thread',
    {
      host: 'sourceforge.net',
      project: 'example',
      forum: 'general',
      thread: 'a1b2c3',
      scheme: 'https',
    },
  ],
  [
    'https://sourceforge.net/p/example/discussion/general/thread/a1b2c3/feed.rss',
    'thread',
    {
      host: 'sourceforge.net',
      project: 'example',
      forum: 'general',
      thread: 'a1b2c3',
      scheme: 'https',
    },
  ],
  [
    'https://sourceforge.net/p/example/discussion/general/thread/a1b2c3/feed.atom',
    'thread',
    {
      host: 'sourceforge.net',
      project: 'example',
      forum: 'general',
      thread: 'a1b2c3',
      scheme: 'https',
    },
  ],
  [
    'https://sourceforge.net/p/example/wiki/Home/feed',
    'tool-page',
    {
      host: 'sourceforge.net',
      project: 'example',
      tool: 'wiki',
      page: 'Home',
      scheme: 'https',
    },
  ],
  [
    'https://sourceforge.net/p/example/wiki/Home/feed.rss',
    'tool-page',
    {
      host: 'sourceforge.net',
      project: 'example',
      tool: 'wiki',
      page: 'Home',
      scheme: 'https',
    },
  ],
  [
    'https://sourceforge.net/p/example/wiki/Home/feed.atom',
    'tool-page',
    {
      host: 'sourceforge.net',
      project: 'example',
      tool: 'wiki',
      page: 'Home',
      scheme: 'https',
    },
  ],
  [
    'https://sourceforge.net/projects/example/rss?path=/releases/1.0',
    'files',
    {
      host: 'sourceforge.net',
      project: 'example',
      path: 'releases/1.0',
      scheme: 'https',
    },
  ],
  [
    'https://sourceforge.net/projects/example/rss?path=/releases/1.0/',
    'files',
    {
      host: 'sourceforge.net',
      project: 'example',
      path: 'releases/1.0',
      scheme: 'https',
    },
  ],
  [
    'https://sourceforge.net/projects/example/rss?path=%2Freleases%2F1.0',
    'files',
    {
      host: 'sourceforge.net',
      project: 'example',
      path: 'releases/1.0',
      scheme: 'https',
    },
  ],
  [
    'https://sourceforge.net/projects/example/rss?path=/old%20files/1.0',
    'files',
    {
      host: 'sourceforge.net',
      project: 'example',
      path: 'old files/1.0',
      scheme: 'https',
    },
  ],
  [
    'https://sourceforge.net/projects/example/rss?path=',
    'project',
    {
      host: 'sourceforge.net',
      project: 'example',
      scheme: 'https',
    },
  ],
  [
    'https://sourceforge.net/p/example/bugs/feed/',
    'tool',
    {
      host: 'sourceforge.net',
      project: 'example',
      tool: 'bugs',
      scheme: 'https',
    },
  ],
  [
    'https://sourceforge.net/p/example/bugs/feed.rss/',
    'tool',
    {
      host: 'sourceforge.net',
      project: 'example',
      tool: 'bugs',
      scheme: 'https',
    },
  ],
  [
    'https://sourceforge.net/p/example/bugs/feed.atom/',
    'tool',
    {
      host: 'sourceforge.net',
      project: 'example',
      tool: 'bugs',
      scheme: 'https',
    },
  ],
]

const feedPageMainUrlCases: Array<EmbedMainUrlCase> = [
  ['https://sourceforge.net/projects/example/rss', 'https://sourceforge.net/projects/example'],
  [
    'https://sourceforge.net/projects/example/rss?path=/',
    'https://sourceforge.net/projects/example',
  ],
  [
    'https://sourceforge.net/projects/example/rss?path=/Win64',
    'https://sourceforge.net/projects/example/files/Win64/',
  ],
  ['https://sourceforge.net/p/example/feed', 'https://sourceforge.net/p/example'],
  ['https://sourceforge.net/p/example/feed.rss', 'https://sourceforge.net/p/example'],
  ['https://sourceforge.net/p/example/feed.atom', 'https://sourceforge.net/p/example'],
  ['https://sourceforge.net/p/example/news/feed', 'https://sourceforge.net/p/example/news'],
  ['https://sourceforge.net/p/example/news/feed.rss', 'https://sourceforge.net/p/example/news'],
  ['https://sourceforge.net/p/example/news/feed.atom', 'https://sourceforge.net/p/example/news'],
  [
    'https://sourceforge.net/p/example/discussion/general/feed',
    'https://sourceforge.net/p/example/discussion/general',
  ],
  [
    'https://sourceforge.net/p/example/discussion/general/feed.rss',
    'https://sourceforge.net/p/example/discussion/general',
  ],
  [
    'https://sourceforge.net/p/example/discussion/general/feed.atom',
    'https://sourceforge.net/p/example/discussion/general',
  ],
  [
    'https://sourceforge.net/p/example/discussion/general/thread/a1b2c3/feed',
    'https://sourceforge.net/p/example/discussion/general/thread/a1b2c3',
  ],
  [
    'https://sourceforge.net/p/example/discussion/general/thread/a1b2c3/feed.rss',
    'https://sourceforge.net/p/example/discussion/general/thread/a1b2c3',
  ],
  [
    'https://sourceforge.net/p/example/discussion/general/thread/a1b2c3/feed.atom',
    'https://sourceforge.net/p/example/discussion/general/thread/a1b2c3',
  ],
  [
    'https://sourceforge.net/p/example/wiki/Home/feed',
    'https://sourceforge.net/p/example/wiki/Home',
  ],
  [
    'https://sourceforge.net/p/example/wiki/Home/feed.rss',
    'https://sourceforge.net/p/example/wiki/Home',
  ],
  [
    'https://sourceforge.net/p/example/wiki/Home/feed.atom',
    'https://sourceforge.net/p/example/wiki/Home',
  ],
  [
    'https://sourceforge.net/projects/example/rss?path=/releases/1.0',
    'https://sourceforge.net/projects/example/files/releases/1.0/',
  ],
  [
    'https://sourceforge.net/projects/example/rss?path=/releases/1.0/',
    'https://sourceforge.net/projects/example/files/releases/1.0/',
  ],
  [
    'https://sourceforge.net/projects/example/rss?path=/releases/',
    'https://sourceforge.net/projects/example/files/releases/',
  ],
  [
    'https://sourceforge.net/projects/example/rss?path=%2Freleases%2F1.0',
    'https://sourceforge.net/projects/example/files/releases/1.0/',
  ],
  [
    'https://sourceforge.net/projects/example/rss?path=/old%20files/1.0',
    'https://sourceforge.net/projects/example/files/old%20files/1.0/',
  ],
  [
    'https://sourceforge.net/projects/example/rss?path=/releases/1.0&limit=20',
    'https://sourceforge.net/projects/example/files/releases/1.0/',
  ],
  [
    'https://sourceforge.net/projects/example/rss?path=/releases/1.0/&limit=20',
    'https://sourceforge.net/projects/example/files/releases/1.0/',
  ],
  [
    'https://sourceforge.net/projects/example/rss?limit=20',
    'https://sourceforge.net/projects/example',
  ],
  [
    'https://sourceforge.net/projects/example/rss?path=/&limit=20',
    'https://sourceforge.net/projects/example',
  ],
  [
    'https://sourceforge.net/projects/example/rss?path=',
    'https://sourceforge.net/projects/example',
  ],
  ['https://sourceforge.net/p/example/bugs/feed/', 'https://sourceforge.net/p/example/bugs'],
]

describe('sourceforge', () => {
  it.each(feedPageCases)('should read the feed %s as the %s page', (value, key, params) => {
    expectRead(sourceforge, [value, key, params], false)
  })

  it.each(feedPageMainUrlCases)('should write %s as the page %s', (value, expected) => {
    expectMainUrl(sourceforge, [value, expected], false)
  })

  it('should read a capitalized route word as a lenient match', () => {
    const value = 'https://sourceforge.net/P/nmap'
    const page = sourceforge.readUrl(value)

    expect(page?.key).toBe('project')
    expect(page?.isLenientMatch).toBe(true)
  })

  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectRead(sourceforge, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(sourceforge.readUrl(value)).toBeUndefined()
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectRead(sourceforge, [value, key, params], true)
    })
  })
})
