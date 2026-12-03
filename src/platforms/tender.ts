import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'

const hosts = { tenant: ['tenderapp.com'] }

// The apex, its www host and a host nested under it are the platform's own.
const portalHostRegex = /^(?:www\.|(?:[a-z0-9-]+\.){2,})?tenderapp\.com$/

const pageHosts = { exact: [portalHostRegex], tenant: hosts.tenant }

// A discussion's id leads its path segment, and `new.atom` under a category is the form for a
// new discussion.
const discussionRegex = /^\d+[^/]*$/

const checks = { discussion: discussionRegex }

// A site's root comes from its settings script, which a feed URL does not carry, so the table
// claims a feed on a Tender host under its origin or `/help` only. A custom domain carries no
// marker in the URL alone, so its feeds are built here but not claimed.
const feeds = feedRows([
  { key: 'discussions', main: '{scheme}://{host}{/base*}/discussions.atom' },
  { key: 'discussions', main: '{scheme}://{host}{/base*}/help/discussions.atom' },
  { key: 'comments', main: '{scheme}://{host}{/base*}/comments/recent.atom' },
  { key: 'comments', main: '{scheme}://{host}{/base*}/help/comments/recent.atom' },
  // The page links its comments feed with the discussion repeated as `discussion_id`, and the
  // feed answers without it too.
  {
    key: 'discussion',
    main: '{scheme}://{host}{/base*}/discussions/{category}/{discussion}.atom?discussion_id={discussion}',
  },
  {
    key: 'discussion',
    main: '{scheme}://{host}{/base*}/discussions/{category}/{discussion}.atom',
  },
  {
    key: 'discussion',
    main: '{scheme}://{host}{/base*}/help/discussions/{category}/{discussion}.atom',
  },
])

// A site's root comes from its settings script, and a site with none in reach sits under /help
// when the page does.
const pages = pageRows([
  { key: 'platform', main: '{scheme}://{host}{/tail*}', checks: { host: portalHostRegex } },
  { key: 'discussion', main: '{scheme}://{host}{/base*}/discussions/{category}/{discussion}' },
  {
    key: 'discussion',
    main: '{scheme}://{host}{/base*}/help/discussions/{category}/{discussion}',
  },
  { key: 'help', main: '{scheme}://{host}/help{/tail*}' },
  { key: 'site', main: '{scheme}://{site}.{domain}{/tail*}' },
])

export const tender = definePlatform({
  hosts,
  feeds: defineFeedUrls('tender', feeds, { hosts, checks }),
  pages: definePageUrls(pages, {
    hosts: pageHosts,
    checks,
    lenient: { textCase: true, trailingSlash: true },
  }),
})
