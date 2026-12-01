import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { htmlFileRegex, phpFileRegex } from '../utils/urls.js'

// A board is self-hosted on any domain, so the table only builds its feeds.
const feeds = feedRows([
  {
    key: 'forum',
    main: '{scheme}://{host}{/base*}/extern.php?action=feed&fid={forumId}&type=atom',
    format: 'atom',
  },
  {
    key: 'forum',
    main: '{scheme}://{host}{/base*}/extern.php?action=feed&fid={forumId}&type=rss',
    format: 'rss',
  },
  {
    key: 'topic',
    main: '{scheme}://{host}{/base*}/extern.php?action=feed&tid={topicId}&type=atom',
    format: 'atom',
  },
  {
    key: 'topic',
    main: '{scheme}://{host}{/base*}/extern.php?action=feed&tid={topicId}&type=rss',
    format: 'rss',
  },
  {
    key: 'posts',
    main: '{scheme}://{host}{/base*}/extern.php?action=feed&type=rss',
    format: 'rss',
  },
  {
    key: 'posts',
    main: '{scheme}://{host}{/base*}/extern.php?action=feed&type=atom',
    format: 'atom',
  },
])

// A board sits in a directory, which a page names with or without a script in it.
const pages = pageRows([
  { key: 'forum', main: '{scheme}://{host}{/base*}/viewforum.php?id={forumId}' },
  { key: 'topic', main: '{scheme}://{host}{/base*}/viewtopic.php?id={topicId}' },
  { key: 'board', main: '{scheme}://{host}{/base*}' },
  {
    key: 'board',
    main: '{scheme}://{host}{/base*}/{script}{/tail*}',
    checks: { script: phpFileRegex },
  },
  { key: 'board', main: '{scheme}://{host}{/base*}/{page}', checks: { page: htmlFileRegex } },
])

export const fluxbbFeeds = defineFeedUrls('fluxbb', feeds)

export const fluxbbPages = definePageUrls(pages)

export const fluxbb = definePlatform({
  feeds: fluxbbFeeds,
  pages: fluxbbPages,
})
