import { options } from '../pages/chambermaster.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows } from '../utils/rows.js'

// A chamber's subdomain on chambermaster.com and memberzone.com serves https and redirects http
// there. A preview host and a custom domain keep the page's own scheme. A custom domain is known
// only by its marker, so its feeds are built here but not claimed.
const feeds = feedRows([
  {
    key: 'upcoming-events',
    main: '{scheme}://{chamber}.chambermaster.com/Feed/rss/UpcomingEvents.rss',
    aliases: ['{scheme}://{chamber}.chambermaster.com/Feed/rss/UpcomingEvents.rss'],
  },
  {
    key: 'new-events',
    main: '{scheme}://{chamber}.chambermaster.com/Feed/rss/NewEvents.rss',
    aliases: ['{scheme}://{chamber}.chambermaster.com/Feed/rss/NewEvents.rss'],
  },
  {
    key: 'featured-events',
    main: '{scheme}://{chamber}.chambermaster.com/Feed/rss/FeaturedEvents.rss',
    aliases: ['{scheme}://{chamber}.chambermaster.com/Feed/rss/FeaturedEvents.rss'],
  },
  {
    key: 'new-members',
    main: '{scheme}://{chamber}.chambermaster.com/Feed/rss/NewMembers.rss',
    aliases: ['{scheme}://{chamber}.chambermaster.com/Feed/rss/NewMembers.rss'],
  },
  {
    key: 'featured-members',
    main: '{scheme}://{chamber}.chambermaster.com/Feed/rss/FeaturedMembers.rss',
    aliases: ['{scheme}://{chamber}.chambermaster.com/Feed/rss/FeaturedMembers.rss'],
  },
  {
    key: 'new-jobs',
    main: '{scheme}://{chamber}.chambermaster.com/Feed/rss/NewJobs.rss',
    aliases: ['{scheme}://{chamber}.chambermaster.com/Feed/rss/NewJobs.rss'],
  },
  {
    key: 'new-coupons',
    main: '{scheme}://{chamber}.chambermaster.com/Feed/rss/NewCoupons.rss',
    aliases: ['{scheme}://{chamber}.chambermaster.com/Feed/rss/NewCoupons.rss'],
  },
  {
    key: 'new-market-items',
    main: '{scheme}://{chamber}.chambermaster.com/Feed/rss/NewMarketItems.rss',
    aliases: ['{scheme}://{chamber}.chambermaster.com/Feed/rss/NewMarketItems.rss'],
  },
  {
    key: 'news-releases',
    main: '{scheme}://{chamber}.chambermaster.com/Feed/rss/NewsReleases.rss',
    aliases: ['{scheme}://{chamber}.chambermaster.com/Feed/rss/NewsReleases.rss'],
  },
  {
    key: 'new-m2m-deals',
    main: '{scheme}://{chamber}.chambermaster.com/Feed/rss/NewM2MDeals.rss',
    aliases: ['{scheme}://{chamber}.chambermaster.com/Feed/rss/NewM2MDeals.rss'],
  },
  // The page parser reads no store page, so the store rows only claim.
  {
    key: 'new-products',
    main: '{scheme}://{chamber}.chambermaster.com/store/newproducts/rss',
    aliases: ['{scheme}://{chamber}.chambermaster.com/store/newproducts/rss'],
  },
  {
    key: 'upcoming-events',
    main: '{scheme}://{chamber}.memberzone.com/Feed/rss/UpcomingEvents.rss',
    aliases: ['{scheme}://{chamber}.memberzone.com/Feed/rss/UpcomingEvents.rss'],
  },
  {
    key: 'new-events',
    main: '{scheme}://{chamber}.memberzone.com/Feed/rss/NewEvents.rss',
    aliases: ['{scheme}://{chamber}.memberzone.com/Feed/rss/NewEvents.rss'],
  },
  {
    key: 'featured-events',
    main: '{scheme}://{chamber}.memberzone.com/Feed/rss/FeaturedEvents.rss',
    aliases: ['{scheme}://{chamber}.memberzone.com/Feed/rss/FeaturedEvents.rss'],
  },
  {
    key: 'new-members',
    main: '{scheme}://{chamber}.memberzone.com/Feed/rss/NewMembers.rss',
    aliases: ['{scheme}://{chamber}.memberzone.com/Feed/rss/NewMembers.rss'],
  },
  {
    key: 'featured-members',
    main: '{scheme}://{chamber}.memberzone.com/Feed/rss/FeaturedMembers.rss',
    aliases: ['{scheme}://{chamber}.memberzone.com/Feed/rss/FeaturedMembers.rss'],
  },
  {
    key: 'new-jobs',
    main: '{scheme}://{chamber}.memberzone.com/Feed/rss/NewJobs.rss',
    aliases: ['{scheme}://{chamber}.memberzone.com/Feed/rss/NewJobs.rss'],
  },
  {
    key: 'new-coupons',
    main: '{scheme}://{chamber}.memberzone.com/Feed/rss/NewCoupons.rss',
    aliases: ['{scheme}://{chamber}.memberzone.com/Feed/rss/NewCoupons.rss'],
  },
  {
    key: 'new-market-items',
    main: '{scheme}://{chamber}.memberzone.com/Feed/rss/NewMarketItems.rss',
    aliases: ['{scheme}://{chamber}.memberzone.com/Feed/rss/NewMarketItems.rss'],
  },
  {
    key: 'news-releases',
    main: '{scheme}://{chamber}.memberzone.com/Feed/rss/NewsReleases.rss',
    aliases: ['{scheme}://{chamber}.memberzone.com/Feed/rss/NewsReleases.rss'],
  },
  {
    key: 'new-m2m-deals',
    main: '{scheme}://{chamber}.memberzone.com/Feed/rss/NewM2MDeals.rss',
    aliases: ['{scheme}://{chamber}.memberzone.com/Feed/rss/NewM2MDeals.rss'],
  },
  {
    key: 'new-products',
    main: '{scheme}://{chamber}.memberzone.com/store/newproducts/rss',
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

export const chambermaster = defineFeedUrls('chambermaster', feeds, {
  ...options,
  lenient: { textCase: true },
})
