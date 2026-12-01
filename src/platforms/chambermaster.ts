import { isSubdomainOf } from 'trousse'
import type { UrlTableOptions } from 'urlmason'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'

// A chamber's feeds on its chambermaster.com or memberzone.com subdomain redirect to the sign-in
// page over http and https alike, so the table only claims them there.
const hosts = { tenant: ['chambermaster.com', 'memberzone.com'] }
// A preview host keeps the page's own scheme, and serves the feeds over both. It is one label
// under gochambermaster.com or under its preview subdomain.
const previewDomains = ['gochambermaster.com', 'preview.gochambermaster.com']

const options: UrlTableOptions = { hosts: { tenant: [...hosts.tenant, ...previewDomains] } }

// A page on a platform subdomain gets no feeds, so it goes on to the other methods.
const isChamberHost = (host: string): boolean => {
  return !isSubdomainOf(`https://${host}`, hosts.tenant)
}

const checks = { host: isChamberHost }

// A chamber's subdomain on chambermaster.com and memberzone.com serves https and redirects http
// there. A preview host and a custom domain keep the page's own scheme. A custom domain is known
// only by its marker, so its feeds are built here but not claimed.
const feeds = feedRows([
  {
    key: 'upcoming-events',
    main: 'https://{chamber}.chambermaster.com/Feed/rss/UpcomingEvents.rss',
    aliases: ['{scheme}://{chamber}.chambermaster.com/Feed/rss/UpcomingEvents.rss'],
  },
  {
    key: 'new-events',
    main: 'https://{chamber}.chambermaster.com/Feed/rss/NewEvents.rss',
    aliases: ['{scheme}://{chamber}.chambermaster.com/Feed/rss/NewEvents.rss'],
  },
  {
    key: 'featured-events',
    main: 'https://{chamber}.chambermaster.com/Feed/rss/FeaturedEvents.rss',
    aliases: ['{scheme}://{chamber}.chambermaster.com/Feed/rss/FeaturedEvents.rss'],
  },
  {
    key: 'new-members',
    main: 'https://{chamber}.chambermaster.com/Feed/rss/NewMembers.rss',
    aliases: ['{scheme}://{chamber}.chambermaster.com/Feed/rss/NewMembers.rss'],
  },
  {
    key: 'featured-members',
    main: 'https://{chamber}.chambermaster.com/Feed/rss/FeaturedMembers.rss',
    aliases: ['{scheme}://{chamber}.chambermaster.com/Feed/rss/FeaturedMembers.rss'],
  },
  {
    key: 'new-jobs',
    main: 'https://{chamber}.chambermaster.com/Feed/rss/NewJobs.rss',
    aliases: ['{scheme}://{chamber}.chambermaster.com/Feed/rss/NewJobs.rss'],
  },
  {
    key: 'new-coupons',
    main: 'https://{chamber}.chambermaster.com/Feed/rss/NewCoupons.rss',
    aliases: ['{scheme}://{chamber}.chambermaster.com/Feed/rss/NewCoupons.rss'],
  },
  {
    key: 'new-market-items',
    main: 'https://{chamber}.chambermaster.com/Feed/rss/NewMarketItems.rss',
    aliases: ['{scheme}://{chamber}.chambermaster.com/Feed/rss/NewMarketItems.rss'],
  },
  {
    key: 'news-releases',
    main: 'https://{chamber}.chambermaster.com/Feed/rss/NewsReleases.rss',
    aliases: ['{scheme}://{chamber}.chambermaster.com/Feed/rss/NewsReleases.rss'],
  },
  {
    key: 'new-m2m-deals',
    main: 'https://{chamber}.chambermaster.com/Feed/rss/NewM2MDeals.rss',
    aliases: ['{scheme}://{chamber}.chambermaster.com/Feed/rss/NewM2MDeals.rss'],
  },
  // The page parser reads no store page, so the store rows only claim.
  {
    key: 'new-products',
    main: 'https://{chamber}.chambermaster.com/store/newproducts/rss',
    aliases: ['{scheme}://{chamber}.chambermaster.com/store/newproducts/rss'],
  },
  {
    key: 'upcoming-events',
    main: 'https://{chamber}.memberzone.com/Feed/rss/UpcomingEvents.rss',
    aliases: ['{scheme}://{chamber}.memberzone.com/Feed/rss/UpcomingEvents.rss'],
  },
  {
    key: 'new-events',
    main: 'https://{chamber}.memberzone.com/Feed/rss/NewEvents.rss',
    aliases: ['{scheme}://{chamber}.memberzone.com/Feed/rss/NewEvents.rss'],
  },
  {
    key: 'featured-events',
    main: 'https://{chamber}.memberzone.com/Feed/rss/FeaturedEvents.rss',
    aliases: ['{scheme}://{chamber}.memberzone.com/Feed/rss/FeaturedEvents.rss'],
  },
  {
    key: 'new-members',
    main: 'https://{chamber}.memberzone.com/Feed/rss/NewMembers.rss',
    aliases: ['{scheme}://{chamber}.memberzone.com/Feed/rss/NewMembers.rss'],
  },
  {
    key: 'featured-members',
    main: 'https://{chamber}.memberzone.com/Feed/rss/FeaturedMembers.rss',
    aliases: ['{scheme}://{chamber}.memberzone.com/Feed/rss/FeaturedMembers.rss'],
  },
  {
    key: 'new-jobs',
    main: 'https://{chamber}.memberzone.com/Feed/rss/NewJobs.rss',
    aliases: ['{scheme}://{chamber}.memberzone.com/Feed/rss/NewJobs.rss'],
  },
  {
    key: 'new-coupons',
    main: 'https://{chamber}.memberzone.com/Feed/rss/NewCoupons.rss',
    aliases: ['{scheme}://{chamber}.memberzone.com/Feed/rss/NewCoupons.rss'],
  },
  {
    key: 'new-market-items',
    main: 'https://{chamber}.memberzone.com/Feed/rss/NewMarketItems.rss',
    aliases: ['{scheme}://{chamber}.memberzone.com/Feed/rss/NewMarketItems.rss'],
  },
  {
    key: 'news-releases',
    main: 'https://{chamber}.memberzone.com/Feed/rss/NewsReleases.rss',
    aliases: ['{scheme}://{chamber}.memberzone.com/Feed/rss/NewsReleases.rss'],
  },
  {
    key: 'new-m2m-deals',
    main: 'https://{chamber}.memberzone.com/Feed/rss/NewM2MDeals.rss',
    aliases: ['{scheme}://{chamber}.memberzone.com/Feed/rss/NewM2MDeals.rss'],
  },
  {
    key: 'new-products',
    main: 'https://{chamber}.memberzone.com/store/newproducts/rss',
    aliases: ['{scheme}://{chamber}.memberzone.com/store/newproducts/rss'],
  },
  { key: 'upcoming-events', main: '{scheme}://{host}/Feed/rss/UpcomingEvents.rss' },
  { key: 'new-events', main: '{scheme}://{host}/Feed/rss/NewEvents.rss' },
  { key: 'featured-events', main: '{scheme}://{host}/Feed/rss/FeaturedEvents.rss' },
  { key: 'new-members', main: '{scheme}://{host}/Feed/rss/NewMembers.rss' },
  { key: 'featured-members', main: '{scheme}://{host}/Feed/rss/FeaturedMembers.rss' },
  { key: 'new-jobs', main: '{scheme}://{host}/Feed/rss/NewJobs.rss' },
  { key: 'new-coupons', main: '{scheme}://{host}/Feed/rss/NewCoupons.rss' },
  { key: 'new-market-items', main: '{scheme}://{host}/Feed/rss/NewMarketItems.rss' },
  { key: 'news-releases', main: '{scheme}://{host}/Feed/rss/NewsReleases.rss' },
  { key: 'new-m2m-deals', main: '{scheme}://{host}/Feed/rss/NewM2MDeals.rss' },
  { key: 'new-products', main: '{scheme}://{host}/store/newproducts/rss' },
])

// A chamber's site runs on its own domain, and its first segment names a section.
const pages = pageRows([
  { key: 'events', main: '{scheme}://{host}/events{/tail*}' },
  { key: 'directory', main: '{scheme}://{host}/list{/tail*}' },
  { key: 'jobs', main: '{scheme}://{host}/jobs{/tail*}' },
  { key: 'hotDeals', main: '{scheme}://{host}/hotdeals{/tail*}' },
  {
    key: 'marketSpace',
    main: '{scheme}://{host}/marketspace{/tail*}',
    aliases: [
      // The market items feed links its items here, and the page renders the same listing.
      '{scheme}://{host}/marketplace{/tail*}',
    ],
  },
  { key: 'news', main: '{scheme}://{host}/news{/tail*}' },
  { key: 'memberToMember', main: '{scheme}://{host}/membertomember{/tail*}' },
])

export const chambermasterFeeds = defineFeedUrls('chambermaster', feeds, {
  ...options,
  lenient: { fixedCase: true },
})

export const chambermasterPages = definePageUrls(pages, { ...options, checks })

export const chambermaster = definePlatform({
  hosts,
  feeds: chambermasterFeeds,
  pages: chambermasterPages,
})
