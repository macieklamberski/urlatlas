import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { digitsRegex } from '../utils/urls.js'

const hosts = { tenant: ['wikidot.com'] }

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
  { key: 'pages', main: '{scheme}://{host}/feed/pages{/arguments*}' },
])

// A thread page names its thread and a forum category page its category, after any title slug. A
// site on its own domain is read under its origin.
const pages = pageRows([
  {
    key: 'thread',
    main: '{scheme}://{host}/forum/t-{threadId}{/tail*}',
    checks: { threadId: digitsRegex },
  },
  {
    key: 'category',
    main: '{scheme}://{host}/forum/c-{categoryId}{/tail*}',
    checks: { categoryId: digitsRegex },
  },
  { key: 'site', main: '{scheme}://{host}{/tail*}' },
])

export const wikidotFeeds = defineFeedUrls('wikidot', feeds, {
  hosts,
  lenient: { trailingSlash: true },
})

export const wikidotPages = definePageUrls(pages, { hosts })

export const wikidot = definePlatform({
  hosts,
  feeds: wikidotFeeds,
  pages: wikidotPages,
})
