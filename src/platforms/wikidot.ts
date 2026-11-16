import type { Platform } from '../types.js'
import { definePlatformFeeds } from '../utils/feeds.js'

const tenantDomains = ['wikidot.com']

// A site on its own domain is known only by its marker, so `{host}` claims only a wikidot.com site.
// A page comments feed takes the page's internal id, a front forum feed its module's name and a
// ListPages feed the module's arguments as path segments, so those three are claimed only.
const feeds = definePlatformFeeds(
  [
    { key: 'wikidot:site-changes', main: '{scheme}://{host}/feed/site-changes.xml' },
    { key: 'wikidot:forum-threads', main: '{scheme}://{host}/feed/forum/threads.xml' },
    { key: 'wikidot:forum-posts', main: '{scheme}://{host}/feed/forum/posts.xml' },
    { key: 'wikidot:forum-thread', main: '{scheme}://{host}/feed/forum/t-{threadId}.xml' },
    {
      key: 'wikidot:forum-category-threads',
      main: '{scheme}://{host}/feed/forum/ct-{categoryId}.xml',
    },
    {
      key: 'wikidot:forum-category-posts',
      main: '{scheme}://{host}/feed/forum/cp-{categoryId}.xml',
    },
    { key: 'wikidot:page-comments', main: '{scheme}://{host}/feed/page/comments-{pageId}.xml' },
    { key: 'wikidot:front-forum', main: '{scheme}://{host}/feed/front/{page}/{feed}.xml' },
    { key: 'wikidot:pages', main: '{scheme}://{host}/feed/pages/{arguments*}' },
  ],
  { tenantDomains },
)

export const wikidot = {
  tenantDomains,
  feeds,
  getFeedHint: feeds.getFeedHint,
} satisfies Platform
