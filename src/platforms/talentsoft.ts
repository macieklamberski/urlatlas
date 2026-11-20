import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'

const hosts = { tenants: ['profils.org', 'talent-soft.com'] }

// A career site on a custom domain is known only by its marker, so its feeds are built here but
// claimed only on Talentsoft's own domains. The site's own feed list spells the language as `LCID`,
// and the feed answers without it. The feed list page's own link serves the same offers.
const feeds = defineFeedUrls(
  'talentsoft',
  [
    {
      key: 'offers',
      main: '{scheme}://{host}/handlers/offerRss.ashx?LCID={lcid}',
      aliases: [
        '{scheme}://{host}/handlers/offerRss.ashx',
        '{scheme}://{host}/offre-de-emploi/flux-rss.ashx',
      ],
    },
  ],
  {
    hosts: { tenants: hosts.tenants },
  },
)

export const talentsoft = {
  hosts,
  feeds,
} satisfies Platform
