import type { Platform, UrlTableOptions } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { feedRows, pageRows } from '../utils/rows.js'

// A chamber's feeds on its chambermaster.com or memberzone.com subdomain redirect to the sign-in
// page over http and https alike, so the table only claims them there.
const hosts = { tenants: ['chambermaster.com', 'memberzone.com'] }
// A preview host keeps the page's own scheme, and serves the feeds over both. It is one label
// under gochambermaster.com or under its preview subdomain.
const previewDomains = ['gochambermaster.com', 'preview.gochambermaster.com']

const options: UrlTableOptions = { hosts: { tenants: [...hosts.tenants, ...previewDomains] } }

// A custom domain is known only by its marker, so its feeds are built here but not claimed.
const feeds = feedRows([
  { key: 'upcoming-events', main: '{scheme}://{host}/Feed/rss/UpcomingEvents.rss' },
  { key: 'new-events', main: '{scheme}://{host}/Feed/rss/NewEvents.rss' },
  { key: 'featured-events', main: '{scheme}://{host}/Feed/rss/FeaturedEvents.rss' },
  { key: 'new-members', main: '{scheme}://{host}/Feed/rss/NewMembers.rss' },
  {
    key: 'featured-members',
    main: '{scheme}://{host}/Feed/rss/FeaturedMembers.rss',
  },
  { key: 'new-jobs', main: '{scheme}://{host}/Feed/rss/NewJobs.rss' },
  { key: 'new-coupons', main: '{scheme}://{host}/Feed/rss/NewCoupons.rss' },
  {
    key: 'new-market-items',
    main: '{scheme}://{host}/Feed/rss/NewMarketItems.rss',
  },
  { key: 'news-releases', main: '{scheme}://{host}/Feed/rss/NewsReleases.rss' },
  { key: 'new-m2m-deals', main: '{scheme}://{host}/Feed/rss/NewM2MDeals.rss' },
  // The page parser reads no store page, so this row only claims.
  { key: 'new-products', main: '{scheme}://{host}/store/newproducts/rss' },
])

const pages = pageRows([])

export const chambermaster = {
  hosts,
  feeds: defineFeedUrls('chambermaster', feeds, options),
  pages: definePageUrls(pages, options),
} satisfies Platform
