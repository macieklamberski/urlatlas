import { isLocale } from 'trousse'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, urlRows } from '../utils/rows.js'
import { digitsRegex, getRegionHostCheck } from '../utils/urls.js'

// A country host, as `de.ivoox.com` or `mx.ivoox.com`, serves the paths of `www`: a show's feed
// redirects to the feed host, and a group's or playlist's answers with the same bytes. A show's or
// episode's page redirects to its `www` page.
const countryHostCheck = getRegionHostCheck('ivoox.com')

const hosts = { exact: ['ivoox.com', 'www.ivoox.com', countryHostCheck] }

// The tables read `{host}` as a country host alone, so a build never writes one.
const countryHosts = { exact: [countryHostCheck] }

const checks = { locale: isLocale }

const feeds = feedRows([
  {
    key: 'podcast',
    main: 'https://feeds.ivoox.com/feed_fg_f{podcastId}_filtro_1.xml',
    aliases: [
      // Served spellings with the same items, under any slug. Claimed, never built.
      'https://feeds.ivoox.com/{slug}_fg_f{podcastId}_filtro_1.xml',
      'https://www.ivoox.com/{slug}_fg_f{podcastId}_filtro_1.xml',
      'https://www.ivoox.com/{locale}/{slug}_fg_f{podcastId}_filtro_1.xml',
      // The same feed with no slug at all, the spelling podcast directories list.
      'https://www.ivoox.com/_fg_f{podcastId}_filtro_1.xml',
      // The country hosts.
      '{scheme}://{host}/{slug}_fg_f{podcastId}_filtro_1.xml',
      '{scheme}://{host}/{locale}/{slug}_fg_f{podcastId}_filtro_1.xml',
      '{scheme}://{host}/_fg_f{podcastId}_filtro_1.xml',
    ],
  },
  // A group of shows, and a listener's playlist, under ids only their own pages give. The same feed
  // answers under a locale, as `/en/`, with the same entries.
  {
    key: 'group',
    main: 'https://www.ivoox.com/feed_fl_{groupId}_{page}.xml',
    aliases: [
      'https://www.ivoox.com/{locale}/feed_fl_{groupId}_{page}.xml',
      '{scheme}://{host}/feed_fl_{groupId}_{page}.xml',
      '{scheme}://{host}/{locale}/feed_fl_{groupId}_{page}.xml',
    ],
  },
  {
    key: 'playlist',
    main: 'https://www.ivoox.com/itunes-feed_fp_{playlistId}-_{date}_{page}.xml',
    aliases: [
      'https://www.ivoox.com/{locale}/itunes-feed_fp_{playlistId}-_{date}_{page}.xml',
      '{scheme}://{host}/itunes-feed_fp_{playlistId}-_{date}_{page}.xml',
      '{scheme}://{host}/{locale}/itunes-feed_fp_{playlistId}-_{date}_{page}.xml',
    ],
  },
])

// A show's page ends in `_sq_f{podcastId}_{page}.html` and an episode's in
// `_rf_{episodeId}_{page}.html`, under any slug.
const pages = urlRows([
  {
    key: 'podcast',
    main: 'https://www.ivoox.com/{slug}_sq_f{podcastId}_{page}.html',
    aliases: [
      'https://www.ivoox.com/{locale}/{slug}_sq_f{podcastId}_{page}.html',
      '{scheme}://{host}/{slug}_sq_f{podcastId}_{page}.html',
      '{scheme}://{host}/{locale}/{slug}_sq_f{podcastId}_{page}.html',
    ],
    checks: { podcastId: digitsRegex, page: digitsRegex },
  },
  {
    key: 'episode',
    main: 'https://www.ivoox.com/{slug}_rf_{episodeId}_{page}.html',
    aliases: [
      'https://www.ivoox.com/{locale}/{slug}_rf_{episodeId}_{page}.html',
      '{scheme}://{host}/{slug}_rf_{episodeId}_{page}.html',
      '{scheme}://{host}/{locale}/{slug}_rf_{episodeId}_{page}.html',
    ],
    checks: { episodeId: digitsRegex, page: digitsRegex },
  },
])

export const ivoox = definePlatform({
  hosts,
  feeds: defineFeedUrls('ivoox', feeds, { hosts: countryHosts, checks }),
  pages: definePageUrls(pages, {
    hosts: countryHosts,
    checks,
    lenient: { textCase: true },
  }),
})
