import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { defineUrls } from '../utils/tables.js'

const hosts = { tenants: ['campaign-archive.com'] }

// A feed on these answers 302 to the same feed on campaign-archive.com.
const feedDomains = [...hosts.tenants, 'campaign-archive1.com', 'campaign-archive2.com']

const feeds = [{ key: 'archive', main: '{scheme}://{host}/feed?u={userId}&id={listId}' }] as const

const pages = [] as const

export const mailchimp = {
  hosts,
  feeds: defineFeedUrls('mailchimp', feeds, { hosts: { tenants: feedDomains } }),
  pages: defineUrls(pages, { hosts: { tenants: feedDomains } }),
} satisfies Platform
