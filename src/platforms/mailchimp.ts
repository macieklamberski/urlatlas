import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { defineUrls } from '../utils/tables.js'

const hosts = { tenants: ['campaign-archive.com'] }

// A feed on these answers 302 to the same feed on campaign-archive.com.
const feedDomains = [...hosts.tenants, 'campaign-archive1.com', 'campaign-archive2.com']

const feeds = [{ key: 'archive', main: '{scheme}://{host}/feed?u={userId}&id={listId}' }] as const

// The archive page names its list in `id`. On any other page `id` names one campaign.
const pages = [
  { key: 'archive', main: '{scheme}://{host}/home?u={userId}&id={listId}' },
  { key: 'campaign', main: '{scheme}://{host}/{*}?u={userId}&id={campaignId}' },
] as const

export const mailchimp = {
  hosts,
  feeds: defineFeedUrls('mailchimp', feeds, { hosts: { tenants: feedDomains } }),
  pages: defineUrls(pages, { hosts, isFallThrough: true }),
} satisfies Platform
