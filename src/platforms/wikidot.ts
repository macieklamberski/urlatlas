import type { Platform } from '../types.js'
import { definePlatformFeeds } from '../utils/feeds.js'

const tenantDomains = ['wikidot.com']

// A site on its own domain is known only by its marker, so `{host}` claims only a wikidot.com site.
// A page comments feed takes the page's internal id, a front forum feed its module's name and a
// ListPages feed the module's arguments as path segments, so those three are claimed only.
const feeds = definePlatformFeeds(
  [
    { key: 'wikidot:site-changes', template: '{scheme}://{host}/feed/site-changes.xml' },
    { key: 'wikidot:forum-threads', template: '{scheme}://{host}/feed/forum/threads.xml' },
    { key: 'wikidot:forum-posts', template: '{scheme}://{host}/feed/forum/posts.xml' },
    { key: 'wikidot:forum-thread', template: '{scheme}://{host}/feed/forum/t-{threadId}.xml' },
    {
      key: 'wikidot:forum-category-threads',
      template: '{scheme}://{host}/feed/forum/ct-{categoryId}.xml',
    },
    {
      key: 'wikidot:forum-category-posts',
      template: '{scheme}://{host}/feed/forum/cp-{categoryId}.xml',
    },
    {
      key: 'wikidot:page-comments',
      template: '{scheme}://{host}/feed/page/comments-{pageId}.xml',
    },
    { key: 'wikidot:front-forum', template: '{scheme}://{host}/feed/front/{page}/{feed}.xml' },
    { key: 'wikidot:pages', template: '{scheme}://{host}/feed/pages/{arguments*}' },
  ],
  { tenantDomains },
)

export const wikidot = {
  tenantDomains,
  feeds,
  getFeedHint: feeds.getFeedHint,
} satisfies Platform
