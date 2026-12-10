import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, urlRows } from '../utils/rows.js'

const hosts = { exact: ['sourceforge.net', 'www.sourceforge.net'] }

// SourceForge serves each feed at `feed`, `feed.rss` and `feed.atom`. The rows `resolve` never
// builds claim the other two spellings of each feed it emits.
const feeds = feedRows([
  {
    key: 'activity',
    main: 'https://sourceforge.net/p/{project}/activity/feed',
    format: 'rss',
    aliases: ['https://sourceforge.net/p/{project}/activity/feed.rss'],
  },
  {
    key: 'activity',
    main: 'https://sourceforge.net/p/{project}/activity/feed.atom',
    format: 'atom',
  },
  // The old keepsake export names the project by its numeric id and answers 301 to the activity
  // feed.
  {
    key: 'activity',
    main: 'https://sourceforge.net/export/rss2_keepsake.php?group_id={projectId}',
    format: 'rss',
  },
  {
    key: 'project-feed',
    main: 'https://sourceforge.net/p/{project}/feed',
    format: 'rss',
    aliases: ['https://sourceforge.net/p/{project}/feed.rss'],
  },
  {
    key: 'project-feed',
    main: 'https://sourceforge.net/p/{project}/feed.atom',
    format: 'atom',
  },
  {
    key: 'files',
    main: 'https://sourceforge.net/projects/{project}/rss',
    aliases: ['https://sourceforge.net/projects/{project}/rss?path=/'],
  },
  // The old file API names the project by its numeric id and answers 301 to the files feed.
  {
    key: 'files',
    main: 'https://sourceforge.net/api/file/index/project-id/{projectId}/mtime/desc/limit/20/rss',
    lenient: { trailingSlash: true },
  },
  // A folder path starts at the root folder, as `/Win64/Release`.
  {
    key: 'files-folder',
    main: 'https://sourceforge.net/projects/{project}/rss?path=/{path}',
  },
  {
    key: 'news',
    main: 'https://sourceforge.net/p/{project}/news/feed.rss',
    format: 'rss',
    aliases: ['https://sourceforge.net/p/{project}/news/feed'],
  },
  {
    key: 'news',
    main: 'https://sourceforge.net/p/{project}/news/feed.atom',
    format: 'atom',
  },
  {
    key: 'discussion',
    main: 'https://sourceforge.net/p/{project}/discussion/feed',
    format: 'rss',
    aliases: ['https://sourceforge.net/p/{project}/discussion/feed.rss'],
  },
  {
    key: 'discussion',
    main: 'https://sourceforge.net/p/{project}/discussion/feed.atom',
    format: 'atom',
  },
  // The bugs page links `feed.rss`, so that spelling is the one `resolve` builds.
  {
    key: 'bugs',
    main: 'https://sourceforge.net/p/{project}/bugs/feed.rss',
    format: 'rss',
    aliases: ['https://sourceforge.net/p/{project}/bugs/feed'],
  },
  {
    key: 'bugs',
    main: 'https://sourceforge.net/p/{project}/bugs/feed.atom',
    format: 'atom',
  },
  {
    key: 'activity',
    main: 'https://sourceforge.net/mirror/{project}/activity/feed',
    format: 'rss',
    aliases: ['https://sourceforge.net/mirror/{project}/activity/feed.rss'],
  },
  {
    key: 'activity',
    main: 'https://sourceforge.net/mirror/{project}/activity/feed.atom',
    format: 'atom',
  },
  {
    key: 'discussion-thread',
    main: 'https://sourceforge.net/p/{project}/discussion/{forum}/thread/{thread}/feed',
    format: 'rss',
    aliases: ['https://sourceforge.net/p/{project}/discussion/{forum}/thread/{thread}/feed.rss'],
  },
  {
    key: 'discussion-thread',
    main: 'https://sourceforge.net/p/{project}/discussion/{forum}/thread/{thread}/feed.atom',
    format: 'atom',
  },
  {
    key: 'discussion-forum',
    main: 'https://sourceforge.net/p/{project}/discussion/{forum}/feed',
    format: 'rss',
    aliases: ['https://sourceforge.net/p/{project}/discussion/{forum}/feed.rss'],
  },
  {
    key: 'discussion-forum',
    main: 'https://sourceforge.net/p/{project}/discussion/{forum}/feed.atom',
    format: 'atom',
  },
  // A tool mount names itself, as `wiki`, `blog` or a code repository, so these rows go after the
  // mounts above. Tool pages link `feed.rss`, so that spelling is the one `resolve` builds.
  {
    key: 'tool',
    main: 'https://sourceforge.net/p/{project}/{tool}/feed.rss',
    format: 'rss',
    aliases: ['https://sourceforge.net/p/{project}/{tool}/feed'],
  },
  {
    key: 'tool',
    main: 'https://sourceforge.net/p/{project}/{tool}/feed.atom',
    format: 'atom',
  },
  {
    key: 'tool-page',
    main: 'https://sourceforge.net/p/{project}/{tool}/{page}/feed.rss',
    format: 'rss',
    aliases: ['https://sourceforge.net/p/{project}/{tool}/{page}/feed'],
  },
  {
    key: 'tool-page',
    main: 'https://sourceforge.net/p/{project}/{tool}/{page}/feed.atom',
    format: 'atom',
  },
  {
    key: 'user',
    main: 'https://sourceforge.net/u/{user}/feed',
    format: 'rss',
    aliases: ['https://sourceforge.net/u/{user}/feed.rss'],
  },
  { key: 'user', main: 'https://sourceforge.net/u/{user}/feed.atom', format: 'atom' },
  {
    key: 'user-tool',
    main: 'https://sourceforge.net/u/{user}/{tool}/feed',
    format: 'rss',
    aliases: ['https://sourceforge.net/u/{user}/{tool}/feed.rss'],
  },
  {
    key: 'user-tool',
    main: 'https://sourceforge.net/u/{user}/{tool}/feed.atom',
    format: 'atom',
  },
])

// A project page sits under `/projects/{project}` or `/p/{project}`. A files page names its folder
// path, which the folder feed takes whole, a discussion page its forum and thread, and a tool page
// its tool and the page one segment below it. A deeper path, as a code tree, names the tool alone.
const pages = urlRows([
  { key: 'files', main: '{scheme}://{host}/projects/{project}/files/{+path}/' },
  { key: 'project', main: '{scheme}://{host}/projects/{project}{/tail*}' },
  {
    key: 'thread',
    main: '{scheme}://{host}/p/{project}/discussion/{forum}/thread/{thread}{/tail*}',
  },
  { key: 'forum', main: '{scheme}://{host}/p/{project}/discussion/{forum}{/tail*}' },
  { key: 'tool-page', main: '{scheme}://{host}/p/{project}/{tool}/{page}' },
  { key: 'tool', main: '{scheme}://{host}/p/{project}/{tool}{/tail*}' },
  { key: 'project', main: '{scheme}://{host}/p/{project}' },
])

export const sourceforge = definePlatform({
  hosts,
  feeds: defineFeedUrls('sourceforge', feeds),
  pages: definePageUrls(pages, { hosts, lenient: { trailingSlash: true, textCase: true } }),
})
