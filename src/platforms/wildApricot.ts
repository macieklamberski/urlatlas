import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { feedRows, pageRows } from '../utils/rows.js'

const hosts = { tenants: ['wildapricot.org'] }

// A site on a custom domain is known only by its load balancer header, so its feeds are built
// under its root and claimed only on Wild Apricot's own domain. A module's feed also answers under
// the module's id, which names the blog or the events. A page's own `/RSS` can be either, so it is
// claimed under a key that names neither.
const feeds = feedRows([
  { key: 'blog', main: '{root}/page-{page}/BlogPost/{id}/RSS' },
  { key: 'events', main: '{root}/page-{page}/EventModule/{id}/RSS' },
  // A module's feed is its path with `/RSS` after it, which the page row below claims when the
  // path is one segment.
  { key: 'blog', main: '{root}/{path*}/RSS', isBuildOnly: true },
  { key: 'events', main: '{root}/{path*}/RSS', isBuildOnly: true },
  // A blog on the home page serves its feed at the root's `/RSS`.
  { key: 'site', main: '{root}/RSS', isBuildOnly: true },
  {
    key: 'page',
    main: '{scheme}://{host}/page-{page}/RSS',
    aliases: [
      // A page's feed answers under its friendly path too, and in its widget view, as `/news/RSS`
      // and `/widget/Events/RSS`. Each names its module feed as its self link.
      '{root}/RSS',
      '{root}/widget/RSS',
      '{root}/{path}/RSS',
      '{root}/widget/{path}/RSS',
    ],
  },
])

const pages = pageRows([])

export const wildApricot = {
  hosts,
  feeds: defineFeedUrls('wild-apricot', feeds, { hosts }),
  pages: definePageUrls(pages, { hosts }),
} satisfies Platform
