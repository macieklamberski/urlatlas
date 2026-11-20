import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'

const hosts = { tenants: ['campaign-archive.com'] }

// A feed on these answers 302 to the same feed on campaign-archive.com.
const feedDomains = [...hosts.tenants, 'campaign-archive1.com', 'campaign-archive2.com']

const feeds = defineFeedUrls(
  'mailchimp',
  [{ key: 'archive', main: '{scheme}://{host}/feed?u={userId}&id={listId}' }],
  {
    hosts: { tenants: feedDomains },
  },
)

export const mailchimp = {
  hosts,
  feeds,
} satisfies Platform
