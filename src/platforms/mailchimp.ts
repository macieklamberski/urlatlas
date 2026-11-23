import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { defineUrls } from '../utils/tables.js'

const hosts = { tenants: ['campaign-archive.com'] }

// A feed on these answers 302 to the same feed on campaign-archive.com.
const feedDomains = [...hosts.tenants, 'campaign-archive1.com', 'campaign-archive2.com']

const feeds = feedRows([{ key: 'archive', main: '{scheme}://{host}/feed?u={userId}&id={listId}' }])

// The archive page names its list in `id`. On any other page `id` names one campaign.
const pages = pageRows([
  { key: 'archive', main: '{scheme}://{host}/home?u={userId}&id={listId}' },
  { key: 'campaign', main: '{scheme}://{host}/{*}?u={userId}&id={campaignId}' },
])

export const mailchimp = {
  hosts,
  feeds: defineFeedUrls('mailchimp', feeds, { hosts: { tenants: feedDomains } }),
  pages: defineUrls(pages, { hosts, isFallThrough: true }),
} satisfies Platform
