import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'

const hosts = { tenants: ['legistar.com'] }

// A feed on a client's custom domain carries nothing that names Legistar, so the table claims a
// feed only on a Legistar host and builds it on any.
const feeds = defineFeedUrls(
  'legistar',
  [
    { key: 'legislation', main: '{scheme}://{host}/Feed.ashx?M=LD&ID={id}&GUID={guid}' },
    {
      key: 'meeting',
      main: '{scheme}://{host}/Feed.ashx?M=CalendarDetail&ID={id}&GUID={guid}',
    },
  ],
  // Legistar's server reads `&amp;` between parameters as `&`.
  { hosts: { tenants: hosts.tenants }, lenient: { ampersandEntity: true } },
)

export const legistar = {
  hosts,
  feeds,
} satisfies Platform
