import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { feedRows, pageRows } from '../utils/rows.js'

const hosts = { tenants: ['wikidot.com'] }

// A site on its own domain is known only by its marker, so `{host}` claims only a wikidot.com site.
// A page comments feed takes the page's internal id, a front forum feed its module's name and a
// ListPages feed the module's arguments as path segments, so those three are claimed only.
const feeds = feedRows([
  { key: 'site-changes', main: '{scheme}://{host}/feed/site-changes.xml' },
  { key: 'forum-threads', main: '{scheme}://{host}/feed/forum/threads.xml' },
  { key: 'forum-posts', main: '{scheme}://{host}/feed/forum/posts.xml' },
  { key: 'forum-thread', main: '{scheme}://{host}/feed/forum/t-{threadId}.xml' },
  {
    key: 'forum-category-threads',
    main: '{scheme}://{host}/feed/forum/ct-{categoryId}.xml',
  },
  {
    key: 'forum-category-posts',
    main: '{scheme}://{host}/feed/forum/cp-{categoryId}.xml',
  },
  { key: 'page-comments', main: '{scheme}://{host}/feed/page/comments-{pageId}.xml' },
  { key: 'front-forum', main: '{scheme}://{host}/feed/front/{page}/{feed}.xml' },
  { key: 'pages', main: '{scheme}://{host}/feed/pages/{arguments*}' },
])

const pages = pageRows([])

export const wikidot = {
  hosts,
  feeds: defineFeedUrls('wikidot', feeds, { hosts }),
  pages: definePageUrls(pages, { hosts }),
} satisfies Platform
