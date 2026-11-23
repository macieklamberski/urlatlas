import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { feedRows, pageRows } from '../utils/rows.js'

// A board is self-hosted on any domain, so the table only builds its feeds.
const feeds = feedRows([
  { key: 'forum', main: '{root}/extern.php?action=feed&fid={forumId}&type=atom' },
  { key: 'topic', main: '{root}/extern.php?action=feed&tid={topicId}&type=atom' },
  { key: 'posts', main: '{root}/extern.php?action=feed&type=RSS', format: 'rss' },
  { key: 'posts', main: '{root}/extern.php?action=feed&type=atom', format: 'atom' },
])

// A board sits in a directory, which a page names with or without a script in it.
const pages = pageRows([
  { key: 'forum', main: '{root}/viewforum.php?id={forumId}' },
  { key: 'topic', main: '{root}/viewtopic.php?id={topicId}' },
  { key: 'board', main: '{root}' },
  { key: 'board', main: '{root}/{script}/{*}', checks: { script: /^.*\.php$/i } },
  { key: 'board', main: '{root}/{page}', checks: { page: /^.*\.html?$/i } },
])

export const fluxbb = {
  feeds: defineFeedUrls('fluxbb', feeds),
  pages: definePageUrls(pages),
} satisfies Platform
