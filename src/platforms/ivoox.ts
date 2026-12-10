import { isLocale } from 'trousse'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, urlRows } from '../utils/rows.js'
import { digitsRegex } from '../utils/urls.js'

const hosts = { exact: ['ivoox.com', 'www.ivoox.com'] }

// A country host, as `de.ivoox.com` or `mx.ivoox.com`, serves the feed paths of `www`: a show's
// feed redirects to the feed host, and a group's or playlist's answers with the same bytes. A
// two-letter label that names no country, as `uk`, redirects to the home page.
const countryHostRegex = /^[a-z]{2}\.ivoox\.com$/

const feedHosts = { exact: [countryHostRegex] }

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
      // The country hosts, which `{host}` stands for alone, so a build never writes one.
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
    aliases: ['https://www.ivoox.com/{locale}/{slug}_sq_f{podcastId}_{page}.html'],
    checks: { podcastId: digitsRegex, page: digitsRegex },
  },
  {
    key: 'episode',
    main: 'https://www.ivoox.com/{slug}_rf_{episodeId}_{page}.html',
    aliases: ['https://www.ivoox.com/{locale}/{slug}_rf_{episodeId}_{page}.html'],
    checks: { episodeId: digitsRegex, page: digitsRegex },
  },
])

export const ivoox = definePlatform({
  hosts,
  feeds: defineFeedUrls('ivoox', feeds, { hosts: feedHosts, checks }),
  pages: definePageUrls(pages, { checks, lenient: { textCase: true } }),
})
