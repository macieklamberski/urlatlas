import { describe, expect, it } from 'bun:test'
import type { FeedEntry, FeedSpellings } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { EmbedMainUrlCase, FeedClaimCase, FeedMainUrlCase, PageCase } from './cases.js'
import { expectFeedHint, expectMainFeedUrl, expectMainUrl, expectRead } from './cases.js'
import { sourceforge } from './sourceforge.js'

const feedClaimCases: Array<FeedClaimCase> = [
  [
    'https://sourceforge.net/p/example/activity/feed',
    { key: 'sourceforge:activity', format: 'rss' },
  ],
  [
    'https://sourceforge.net/p/example/activity/feed.rss',
    { key: 'sourceforge:activity', format: 'rss' },
  ],
  [
    'https://sourceforge.net/p/example/activity/feed.atom',
    { key: 'sourceforge:activity', format: 'atom' },
  ],
  [
    'http://sourceforge.net/p/example/activity/feed',
    { key: 'sourceforge:activity', format: 'rss' },
  ],
  [
    'https://sourceforge.net/export/rss2_keepsake.php?group_id=190375',
    { key: 'sourceforge:activity', format: 'rss' },
  ],
  [
    'https://sourceforge.net/mirror/example/activity/feed',
    { key: 'sourceforge:activity', format: 'rss' },
  ],
  [
    'https://sourceforge.net/mirror/example/activity/feed.rss',
    { key: 'sourceforge:activity', format: 'rss' },
  ],
  [
    'https://sourceforge.net/mirror/example/activity/feed.atom',
    { key: 'sourceforge:activity', format: 'atom' },
  ],
  ['https://sourceforge.net/p/example/feed', { key: 'sourceforge:project-feed', format: 'rss' }],
  [
    'https://sourceforge.net/p/example/feed.rss',
    { key: 'sourceforge:project-feed', format: 'rss' },
  ],
  [
    'https://sourceforge.net/p/example/feed.atom',
    { key: 'sourceforge:project-feed', format: 'atom' },
  ],
  ['https://sourceforge.net/projects/example/rss', { key: 'sourceforge:files' }],
  ['https://sourceforge.net/projects/example/rss?path=/', { key: 'sourceforge:files' }],
  [
    'https://sourceforge.net/api/file/index/project-id/1922577/mtime/desc/limit/20/rss',
    { key: 'sourceforge:files' },
  ],
  [
    'https://sourceforge.net/projects/example/rss?path=%2FExpect',
    { key: 'sourceforge:files-folder' },
  ],
  [
    'https://sourceforge.net/projects/example/rss?path=/Expect',
    { key: 'sourceforge:files-folder' },
  ],
  ['https://sourceforge.net/p/example/news/feed.rss', { key: 'sourceforge:news', format: 'rss' }],
  ['https://sourceforge.net/p/example/news/feed', { key: 'sourceforge:news', format: 'rss' }],
  ['https://sourceforge.net/p/example/news/feed.atom', { key: 'sourceforge:news', format: 'atom' }],
  [
    'https://sourceforge.net/p/example/discussion/feed',
    { key: 'sourceforge:discussion', format: 'rss' },
  ],
  [
    'https://sourceforge.net/p/example/discussion/feed.rss',
    { key: 'sourceforge:discussion', format: 'rss' },
  ],
  [
    'https://sourceforge.net/p/example/discussion/feed.atom',
    { key: 'sourceforge:discussion', format: 'atom' },
  ],
  ['https://sourceforge.net/p/example/bugs/feed.rss', { key: 'sourceforge:bugs', format: 'rss' }],
  ['https://sourceforge.net/p/example/bugs/feed', { key: 'sourceforge:bugs', format: 'rss' }],
  ['https://sourceforge.net/p/example/bugs/feed.atom', { key: 'sourceforge:bugs', format: 'atom' }],
  [
    'https://sourceforge.net/p/example/discussion/12345/thread/abc123/feed',
    { key: 'sourceforge:discussion-thread', format: 'rss' },
  ],
  [
    'https://sourceforge.net/p/example/discussion/12345/thread/abc123/feed.rss',
    { key: 'sourceforge:discussion-thread', format: 'rss' },
  ],
  [
    'https://sourceforge.net/p/example/discussion/12345/thread/abc123/feed.atom',
    { key: 'sourceforge:discussion-thread', format: 'atom' },
  ],
  [
    'https://sourceforge.net/p/example/discussion/12345/feed',
    { key: 'sourceforge:discussion-forum', format: 'rss' },
  ],
  [
    'https://sourceforge.net/p/example/discussion/12345/feed.rss',
    { key: 'sourceforge:discussion-forum', format: 'rss' },
  ],
  [
    'https://sourceforge.net/p/example/discussion/12345/feed.atom',
    { key: 'sourceforge:discussion-forum', format: 'atom' },
  ],
  ['https://sourceforge.net/p/example/wiki/feed.rss', { key: 'sourceforge:tool', format: 'rss' }],
  ['https://sourceforge.net/p/example/wiki/feed', { key: 'sourceforge:tool', format: 'rss' }],
  [
    'https://sourceforge.net/p/example/example-git/feed.atom',
    { key: 'sourceforge:tool', format: 'atom' },
  ],
  [
    'https://sourceforge.net/p/example/wiki/Home/feed.rss',
    { key: 'sourceforge:tool-page', format: 'rss' },
  ],
  [
    'https://sourceforge.net/p/example/wiki/Home/feed',
    { key: 'sourceforge:tool-page', format: 'rss' },
  ],
  [
    'https://sourceforge.net/p/example/wiki/Home/feed.atom',
    { key: 'sourceforge:tool-page', format: 'atom' },
  ],
  [
    'https://sourceforge.net/p/example/bugs/12345/feed.rss',
    { key: 'sourceforge:tool-page', format: 'rss' },
  ],
  ['https://sourceforge.net/u/alice/feed', { key: 'sourceforge:user', format: 'rss' }],
  ['https://sourceforge.net/u/alice/feed.rss', { key: 'sourceforge:user', format: 'rss' }],
  ['https://sourceforge.net/u/alice/feed.atom', { key: 'sourceforge:user', format: 'atom' }],
  ['https://sourceforge.net/u/alice/blog/feed', { key: 'sourceforge:user-tool', format: 'rss' }],
  [
    'https://sourceforge.net/u/alice/blog/feed.rss',
    { key: 'sourceforge:user-tool', format: 'rss' },
  ],
  [
    'https://sourceforge.net/u/alice/blog/feed.atom',
    { key: 'sourceforge:user-tool', format: 'atom' },
  ],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  ['https://www.sourceforge.net/projects/example/rss', { key: 'sourceforge:files' }],
  [
    'https://sourceforge.net/api/file/index/project-id/1922577/mtime/desc/limit/20/rss/',
    { key: 'sourceforge:files' },
  ],
]

const feedMainUrls = [
  'https://sourceforge.net/p/example/activity/feed',
  'https://sourceforge.net/projects/example/rss?path=/Expect',
  'https://sourceforge.net/export/rss2_keepsake.php?group_id=190375',
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  [
    'https://sourceforge.net/p/example/activity/feed.rss',
    'https://sourceforge.net/p/example/activity/feed',
  ],
  [
    'https://sourceforge.net/mirror/example/activity/feed.rss',
    'https://sourceforge.net/mirror/example/activity/feed',
  ],
  ['https://sourceforge.net/p/example/feed.rss', 'https://sourceforge.net/p/example/feed'],
  [
    'https://sourceforge.net/projects/example/rss?path=/',
    'https://sourceforge.net/projects/example/rss',
  ],
  [
    'https://sourceforge.net/p/example/news/feed',
    'https://sourceforge.net/p/example/news/feed.rss',
  ],
  [
    'https://sourceforge.net/p/example/discussion/feed.rss',
    'https://sourceforge.net/p/example/discussion/feed',
  ],
  [
    'https://sourceforge.net/p/example/bugs/feed',
    'https://sourceforge.net/p/example/bugs/feed.rss',
  ],
  [
    'https://sourceforge.net/p/example/discussion/12345/thread/abc123/feed.rss',
    'https://sourceforge.net/p/example/discussion/12345/thread/abc123/feed',
  ],
  [
    'https://sourceforge.net/p/example/discussion/12345/feed.rss',
    'https://sourceforge.net/p/example/discussion/12345/feed',
  ],
  [
    'https://sourceforge.net/p/example/wiki/feed',
    'https://sourceforge.net/p/example/wiki/feed.rss',
  ],
  [
    'https://sourceforge.net/p/example/wiki/Home/feed',
    'https://sourceforge.net/p/example/wiki/Home/feed.rss',
  ],
  ['https://sourceforge.net/u/alice/feed.rss', 'https://sourceforge.net/u/alice/feed'],
  ['https://sourceforge.net/u/alice/blog/feed.rss', 'https://sourceforge.net/u/alice/blog/feed'],
  [
    'http://sourceforge.net/p/example/activity/feed',
    'http://sourceforge.net/p/example/activity/feed',
  ],
  [
    'http://sourceforge.net/p/example/news/feed.atom',
    'http://sourceforge.net/p/example/news/feed.atom',
  ],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  [
    'https://www.sourceforge.net/projects/example/rss',
    'https://sourceforge.net/projects/example/rss',
  ],
  [
    'http://sourceforge.net/api/file/index/project-id/126892/mtime/desc/limit/20/rss/',
    'http://sourceforge.net/api/file/index/project-id/126892/mtime/desc/limit/20/rss',
  ],
  [
    'http://www.sourceforge.net/export/rss2_keepsake.php?group_id=190375',
    'http://sourceforge.net/export/rss2_keepsake.php?group_id=190375',
  ],
]

const feedUnchangedValues: Array<string> = ['https://sourceforge.net/projects/example']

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
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(sourceforge, [value, expected], false)
    })

    it('should return undefined for a project page', () => {
      const value = 'https://sourceforge.net/projects/example'

      expect(sourceforge.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a tool page', () => {
      const value = 'https://sourceforge.net/p/example/activity/'

      expect(sourceforge.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the homepage', () => {
      const value = 'https://sourceforge.net/'

      expect(sourceforge.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed under another extension', () => {
      const value = 'https://sourceforge.net/p/example/activity/feed.json'

      expect(sourceforge.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a files feed with an empty path', () => {
      const value = 'https://sourceforge.net/projects/example/rss?path='

      expect(sourceforge.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path under /projects', () => {
      const value = 'https://sourceforge.net/projects/example/feed'

      expect(sourceforge.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed below a page of a tool page', () => {
      const value = 'https://sourceforge.net/p/example/wiki/Home/Sub/feed'

      expect(sourceforge.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a mirror feed other than activity', () => {
      const value = 'https://sourceforge.net/mirror/example/news/feed'

      expect(sourceforge.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed below a page of a user tool', () => {
      const value = 'https://sourceforge.net/u/alice/blog/2020/feed'

      expect(sourceforge.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a files feed on the downloads host', () => {
      const value = 'https://downloads.sourceforge.net/projects/example/rss'

      expect(sourceforge.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on another host', () => {
      const value = 'https://example.com/p/example/activity/feed'

      expect(sourceforge.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for an invalid URL', () => {
      const value = 'not a url'

      expect(sourceforge.feeds.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expectFeedHint(sourceforge, [value, expected], true)
      })
    })
  })

  describe('getFeedUrl', () => {
    it('should build the RSS activity feed of a project', () => {
      const value = { project: 'example' }
      const expected = 'https://sourceforge.net/p/example/activity/feed'

      expect(sourceforge.feeds.getFeedUrl('activity', { values: value, format: 'rss' })).toBe(
        expected,
      )
    })

    it('should build the Atom activity feed of a project', () => {
      const value = { project: 'example' }
      const expected = 'https://sourceforge.net/p/example/activity/feed.atom'

      expect(sourceforge.feeds.getFeedUrl('activity', { values: value, format: 'atom' })).toBe(
        expected,
      )
    })

    it('should build the RSS activity feed of a mirror repo', () => {
      const value = { project: 'tor-browser' }
      const expected = 'https://sourceforge.net/mirror/tor-browser/activity/feed'
      const feedUrl = sourceforge.feeds.getFeedUrl('activity', {
        values: value,
        format: 'rss',
        variant: 'mirror',
      })

      expect(feedUrl).toBe(expected)
    })

    it('should read a mirror activity feed as the mirror variant', () => {
      const value = 'https://sourceforge.net/mirror/tor-browser/activity/feed'
      const variant = sourceforge.feeds.readUrl(value)?.row.variant

      expect(variant).toBe('mirror')
    })

    it('should build the RSS project feed', () => {
      const value = { project: 'example' }
      const expected = 'https://sourceforge.net/p/example/feed'

      expect(sourceforge.feeds.getFeedUrl('project-feed', { values: value, format: 'rss' })).toBe(
        expected,
      )
    })

    it('should build the Atom project feed', () => {
      const value = { project: 'example' }
      const expected = 'https://sourceforge.net/p/example/feed.atom'

      expect(sourceforge.feeds.getFeedUrl('project-feed', { values: value, format: 'atom' })).toBe(
        expected,
      )
    })

    it('should build the files feed of a project', () => {
      const value = { project: 'example' }
      const expected = 'https://sourceforge.net/projects/example/rss'

      expect(sourceforge.feeds.getFeedUrl('files', { values: value })).toBe(expected)
    })

    it('should build the files feed of a folder', () => {
      const value = {
        project: 'example',
        path: 'Expect',
      }
      const expected = 'https://sourceforge.net/projects/example/rss?path=/Expect'

      expect(sourceforge.feeds.getFeedUrl('files-folder', { values: value })).toBe(expected)
    })

    it('should build the files feed of the folder a files page names', () => {
      const value = 'https://sourceforge.net/projects/example/files/Win%2064/Release/'
      const page = sourceforge.pages.readUrl(value)
      const expected = 'https://sourceforge.net/projects/example/rss?path=/Win%2064/Release'

      expect(sourceforge.feeds.getFeedUrl('files-folder', { values: page?.values ?? {} })).toBe(
        expected,
      )
    })

    it('should encode a space in a folder path', () => {
      const value = {
        project: 'example',
        path: 'Expect/5.45 beta',
      }
      const expected = 'https://sourceforge.net/projects/example/rss?path=/Expect/5.45%20beta'

      expect(sourceforge.feeds.getFeedUrl('files-folder', { values: value })).toBe(expected)
    })

    it('should build the RSS news feed with the rss extension', () => {
      const value = { project: 'example' }
      const expected = 'https://sourceforge.net/p/example/news/feed.rss'

      expect(sourceforge.feeds.getFeedUrl('news', { values: value, format: 'rss' })).toBe(expected)
    })

    it('should build the Atom news feed', () => {
      const value = { project: 'example' }
      const expected = 'https://sourceforge.net/p/example/news/feed.atom'

      expect(sourceforge.feeds.getFeedUrl('news', { values: value, format: 'atom' })).toBe(expected)
    })

    it('should build the RSS discussion feed', () => {
      const value = { project: 'example' }
      const expected = 'https://sourceforge.net/p/example/discussion/feed'

      expect(sourceforge.feeds.getFeedUrl('discussion', { values: value, format: 'rss' })).toBe(
        expected,
      )
    })

    it('should build the Atom discussion feed', () => {
      const value = { project: 'example' }
      const expected = 'https://sourceforge.net/p/example/discussion/feed.atom'

      expect(sourceforge.feeds.getFeedUrl('discussion', { values: value, format: 'atom' })).toBe(
        expected,
      )
    })

    it('should build the RSS bugs feed with the rss extension', () => {
      const value = { project: 'example' }
      const expected = 'https://sourceforge.net/p/example/bugs/feed.rss'

      expect(sourceforge.feeds.getFeedUrl('bugs', { values: value, format: 'rss' })).toBe(expected)
    })

    it('should build the Atom bugs feed', () => {
      const value = { project: 'example' }
      const expected = 'https://sourceforge.net/p/example/bugs/feed.atom'

      expect(sourceforge.feeds.getFeedUrl('bugs', { values: value, format: 'atom' })).toBe(expected)
    })

    it('should build the RSS feed of a discussion thread', () => {
      const value = {
        project: 'example',
        forum: '12345',
        thread: 'abc123',
      }
      const expected = 'https://sourceforge.net/p/example/discussion/12345/thread/abc123/feed'
      const feedUrl = sourceforge.feeds.getFeedUrl('discussion-thread', {
        values: value,
        format: 'rss',
      })

      expect(feedUrl).toBe(expected)
    })

    it('should build the Atom feed of a discussion thread', () => {
      const value = {
        project: 'example',
        forum: '12345',
        thread: 'abc123',
      }
      const expected = 'https://sourceforge.net/p/example/discussion/12345/thread/abc123/feed.atom'
      const feedUrl = sourceforge.feeds.getFeedUrl('discussion-thread', {
        values: value,
        format: 'atom',
      })

      expect(feedUrl).toBe(expected)
    })

    it('should build the RSS feed of a discussion forum', () => {
      const value = {
        project: 'example',
        forum: '12345',
      }
      const expected = 'https://sourceforge.net/p/example/discussion/12345/feed'
      const feedUrl = sourceforge.feeds.getFeedUrl('discussion-forum', {
        values: value,
        format: 'rss',
      })

      expect(feedUrl).toBe(expected)
    })

    it('should build the Atom feed of a discussion forum', () => {
      const value = {
        project: 'example',
        forum: '12345',
      }
      const expected = 'https://sourceforge.net/p/example/discussion/12345/feed.atom'
      const feedUrl = sourceforge.feeds.getFeedUrl('discussion-forum', {
        values: value,
        format: 'atom',
      })

      expect(feedUrl).toBe(expected)
    })

    it('should build the RSS feed of a tool with the rss extension', () => {
      const value = {
        project: 'example',
        tool: 'wiki',
      }
      const expected = 'https://sourceforge.net/p/example/wiki/feed.rss'

      expect(sourceforge.feeds.getFeedUrl('tool', { values: value, format: 'rss' })).toBe(expected)
    })

    it('should build the Atom feed of a tool', () => {
      const value = {
        project: 'example',
        tool: 'wiki',
      }
      const expected = 'https://sourceforge.net/p/example/wiki/feed.atom'

      expect(sourceforge.feeds.getFeedUrl('tool', { values: value, format: 'atom' })).toBe(expected)
    })

    it('should build the RSS feed of a tool page with the rss extension', () => {
      const value = {
        project: 'example',
        tool: 'wiki',
        page: 'Home',
      }
      const expected = 'https://sourceforge.net/p/example/wiki/Home/feed.rss'

      expect(sourceforge.feeds.getFeedUrl('tool-page', { values: value, format: 'rss' })).toBe(
        expected,
      )
    })

    it('should build the Atom feed of a tool page', () => {
      const value = {
        project: 'example',
        tool: 'wiki',
        page: 'Home',
      }
      const expected = 'https://sourceforge.net/p/example/wiki/Home/feed.atom'

      expect(sourceforge.feeds.getFeedUrl('tool-page', { values: value, format: 'atom' })).toBe(
        expected,
      )
    })

    it('should build the RSS feed of a user', () => {
      const value = { user: 'alice' }
      const expected = 'https://sourceforge.net/u/alice/feed'

      expect(sourceforge.feeds.getFeedUrl('user', { values: value, format: 'rss' })).toBe(expected)
    })

    it('should build the Atom feed of a user', () => {
      const value = { user: 'alice' }
      const expected = 'https://sourceforge.net/u/alice/feed.atom'

      expect(sourceforge.feeds.getFeedUrl('user', { values: value, format: 'atom' })).toBe(expected)
    })

    it('should build the RSS feed of a user tool', () => {
      const value = {
        user: 'alice',
        tool: 'blog',
      }
      const expected = 'https://sourceforge.net/u/alice/blog/feed'

      expect(sourceforge.feeds.getFeedUrl('user-tool', { values: value, format: 'rss' })).toBe(
        expected,
      )
    })

    it('should build the Atom feed of a user tool', () => {
      const value = {
        user: 'alice',
        tool: 'blog',
      }
      const expected = 'https://sourceforge.net/u/alice/blog/feed.atom'

      expect(sourceforge.feeds.getFeedUrl('user-tool', { values: value, format: 'atom' })).toBe(
        expected,
      )
    })
  })

  describe('getFeedEntry', () => {
    it('should return the Atom news feed of a project with its hint', () => {
      const value = { project: 'example' }
      const expected: FeedEntry = {
        uri: 'https://sourceforge.net/p/example/news/feed.atom',
        hint: { key: 'sourceforge:news', format: 'atom' },
      }

      expect(sourceforge.feeds.getFeedEntry('news', { values: value, format: 'atom' })).toEqual(
        expected,
      )
    })

    it('should return the files feed of a project with its hint', () => {
      const value = { project: 'example' }
      const expected: FeedEntry = {
        uri: 'https://sourceforge.net/projects/example/rss',
        hint: { key: 'sourceforge:files' },
      }

      expect(sourceforge.feeds.getFeedEntry('files', { values: value })).toEqual(expected)
    })
  })

  describe('getFeedSpellings', () => {
    it('should return the RSS activity feed with and without the rss extension', () => {
      const value = { project: 'example' }
      const expected: FeedSpellings = {
        uri: [
          'https://sourceforge.net/p/example/activity/feed',
          'https://sourceforge.net/p/example/activity/feed.rss',
        ],
        hint: { key: 'sourceforge:activity', format: 'rss' },
      }
      const spellings = sourceforge.feeds.getFeedSpellings('activity', {
        values: value,
        format: 'rss',
      })

      expect(spellings).toEqual(expected)
    })

    it('should return the Atom activity feed alone', () => {
      const value = { project: 'example' }
      const expected: FeedEntry = {
        uri: 'https://sourceforge.net/p/example/activity/feed.atom',
        hint: { key: 'sourceforge:activity', format: 'atom' },
      }
      const spellings = sourceforge.feeds.getFeedSpellings('activity', {
        values: value,
        format: 'atom',
      })

      expect(spellings).toEqual(expected)
    })

    it('should return the RSS bugs feed with the rss extension first', () => {
      const value = { project: 'example' }
      const expected: FeedSpellings = {
        uri: [
          'https://sourceforge.net/p/example/bugs/feed.rss',
          'https://sourceforge.net/p/example/bugs/feed',
        ],
        hint: { key: 'sourceforge:bugs', format: 'rss' },
      }

      expect(sourceforge.feeds.getFeedSpellings('bugs', { values: value, format: 'rss' })).toEqual(
        expected,
      )
    })

    it('should return the files feed with and without the root folder path', () => {
      const value = { project: 'example' }
      const expected: FeedSpellings = {
        uri: [
          'https://sourceforge.net/projects/example/rss',
          'https://sourceforge.net/projects/example/rss?path=/',
        ],
        hint: { key: 'sourceforge:files' },
      }

      expect(sourceforge.feeds.getFeedSpellings('files', { values: value })).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrls)('should keep %s, already a main URL', (value) => {
      expectMainFeedUrl(sourceforge, [value, value], false)
    })

    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainFeedUrl(sourceforge, [value, expected], false)
    })

    it.each(feedUnchangedValues)('should return undefined for %s', (value) => {
      expect(getMainFeedUrl(value, [sourceforge])).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should write %s as its main URL', (value, expected) => {
        expectMainFeedUrl(sourceforge, [value, expected], true)
      })
    })
  })

  describe('pages', () => {
    it.each(feedPageCases)('should read the feed %s as the %s page', (value, key, params) => {
      expectRead(sourceforge.pages, [value, key, params], false)
    })

    it.each(feedPageMainUrlCases)('should write %s as the page %s', (value, expected) => {
      expectMainUrl(sourceforge.pages, [value, expected], false)
    })

    it('should read a capitalized route word as a lenient match', () => {
      const value = 'https://sourceforge.net/P/nmap'
      const page = sourceforge.pages.readUrl(value)

      expect(page?.key).toBe('project')
      expect(page?.isLenientMatch).toBe(true)
    })

    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      expectRead(sourceforge.pages, [value, key, params], false)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(sourceforge.pages.readUrl(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
        expectRead(sourceforge.pages, [value, key, params], true)
      })
    })
  })
})
