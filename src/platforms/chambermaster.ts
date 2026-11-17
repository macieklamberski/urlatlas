import type { Platform } from '../types.js'
import { definePlatformFeeds } from '../utils/feeds.js'

// A chamber's feeds on its chambermaster.com or memberzone.com subdomain redirect to the sign-in
// page over http and https alike, so the table only claims them there.
const hosts = { tenants: ['chambermaster.com', 'memberzone.com'] }
// A preview host keeps the page's own scheme, and serves the feeds over both. It is one label
// under gochambermaster.com or under its preview subdomain.
const previewDomains = ['gochambermaster.com', 'preview.gochambermaster.com']

// A custom domain is known only by its marker, so its feeds are built here but not claimed.
const feeds = definePlatformFeeds(
  [
    { key: 'chambermaster:upcoming-events', main: '{scheme}://{host}/Feed/rss/UpcomingEvents.rss' },
    { key: 'chambermaster:new-events', main: '{scheme}://{host}/Feed/rss/NewEvents.rss' },
    { key: 'chambermaster:featured-events', main: '{scheme}://{host}/Feed/rss/FeaturedEvents.rss' },
    { key: 'chambermaster:new-members', main: '{scheme}://{host}/Feed/rss/NewMembers.rss' },
    {
      key: 'chambermaster:featured-members',
      main: '{scheme}://{host}/Feed/rss/FeaturedMembers.rss',
    },
    { key: 'chambermaster:new-jobs', main: '{scheme}://{host}/Feed/rss/NewJobs.rss' },
    { key: 'chambermaster:new-coupons', main: '{scheme}://{host}/Feed/rss/NewCoupons.rss' },
    {
      key: 'chambermaster:new-market-items',
      main: '{scheme}://{host}/Feed/rss/NewMarketItems.rss',
    },
    { key: 'chambermaster:news-releases', main: '{scheme}://{host}/Feed/rss/NewsReleases.rss' },
    { key: 'chambermaster:new-m2m-deals', main: '{scheme}://{host}/Feed/rss/NewM2MDeals.rss' },
    // The page parser reads no store page, so this row only claims.
    { key: 'chambermaster:new-products', main: '{scheme}://{host}/store/newproducts/rss' },
  ],
  { hosts: { tenants: [...hosts.tenants, ...previewDomains] } },
)

export const chambermaster = {
  hosts,
  feeds,
  getFeedHint: feeds.getFeedHint,
} satisfies Platform
