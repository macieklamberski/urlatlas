import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { feedRows, pageRows } from '../utils/rows.js'

const hosts = { tenants: ['wildapricot.org'] }

// A site on a custom domain is known only by its load balancer header, so its feeds are built
// on its host and claimed only on Wild Apricot's own domain. A module's feed also answers under
// the module's id, which names the blog or the events. A page's own `/RSS` can be either, so it is
// claimed under a key that names neither.
const feeds = feedRows([
  { key: 'blog', main: '{scheme}://{host}/page-{page}/BlogPost/{id}/RSS' },
  { key: 'events', main: '{scheme}://{host}/page-{page}/EventModule/{id}/RSS' },
  // A module's feed is its path with `/RSS` after it, which the page row below claims when the
  // path is one segment.
  { key: 'blog', main: '{scheme}://{host}{/path*}/RSS', isBuildOnly: true },
  { key: 'events', main: '{scheme}://{host}{/path*}/RSS', isBuildOnly: true },
  // A blog on the home page serves its feed at the site's `/RSS`.
  { key: 'site', main: '{scheme}://{host}/RSS', isBuildOnly: true },
  {
    key: 'page',
    main: '{scheme}://{host}/page-{page}/RSS',
    aliases: [
      // A page's feed answers under its friendly path too, and in its widget view, as `/news/RSS`
      // and `/widget/Events/RSS`. Each names its module feed as its self link.
      '{scheme}://{host}/RSS',
      '{scheme}://{host}/widget/RSS',
      '{scheme}://{host}/{path}/RSS',
      '{scheme}://{host}/widget/{path}/RSS',
    ],
  },
])

const pages = pageRows([])

export const wildApricot = {
  hosts,
  feeds: defineFeedUrls('wild-apricot', feeds, { hosts }),
  pages: definePageUrls(pages, { hosts }),
} satisfies Platform
