import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'

const hosts = { tenants: ['wildapricot.org'] }

// A site on a custom domain is known only by its load balancer header, so its feeds are built in
// resolve and claimed only on Wild Apricot's own domain. A module's feed also answers under the
// module's id, which names the blog or the events. A page's own `/RSS` can be either, so it is
// claimed under a key that names neither.
const feeds = defineFeedUrls(
  'wild-apricot',
  [
    { key: 'blog', main: '{root}/page-{page}/BlogPost/{id}/RSS' },
    { key: 'events', main: '{root}/page-{page}/EventModule/{id}/RSS' },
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
  ],
  {
    hosts: { tenants: hosts.tenants },
  },
)

export const wildApricot = {
  hosts,
  feeds,
} satisfies Platform
