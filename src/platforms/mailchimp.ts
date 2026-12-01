import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'

const hosts = { tenant: ['campaign-archive.com'] }

// A feed on these answers 302 to the same feed on campaign-archive.com.
const feedDomains = [...hosts.tenant, 'campaign-archive1.com', 'campaign-archive2.com']

const feeds = feedRows([{ key: 'archive', main: '{scheme}://{host}/feed?u={userId}&id={listId}' }])

// The archive page names its list in `id`. On any other page `id` names one campaign.
const pages = pageRows([
  { key: 'archive', main: '{scheme}://{host}/home?u={userId}&id={listId}' },
  { key: 'campaign', main: '{scheme}://{host}{/tail*}?u={userId}&id={campaignId}' },
])

export const mailchimpFeeds = defineFeedUrls('mailchimp', feeds, { hosts: { tenant: feedDomains } })

export const mailchimpPages = definePageUrls(pages, { hosts, lenient: { trailingSlash: true } })

export const mailchimp = definePlatform({
  hosts,
  feeds: mailchimpFeeds,
  pages: mailchimpPages,
})
