import { defineTable } from 'urlmason'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { digitsRegex } from '../utils/urls.js'

const hosts = { exact: ['podomatic.com', 'www.podomatic.com'], tenant: ['podomatic.com'] }

const feeds = feedRows([
  {
    key: 'show',
    main: '{scheme}://{host}/rss2.xml',
    aliases: ['{scheme}://{host}/archive/rss2.xml'],
  },
  // A directory page names its show by the label of the show's host, which the row above reads.
  { key: 'show', main: '{scheme}://{show}.podomatic.com/rss2.xml', isBuildOnly: true },
])

// The directory on the apex lists a show at /podcasts/{show}. The show sits on its own subdomain.
const pages = pageRows([
  { key: 'podcast', main: '{scheme}://{show}.{domain}{/tail*}' },
  { key: 'podcast', main: '{scheme}://www.podomatic.com/podcasts/{show}{/tail*}' },
])

// A podcast and an episode are named by numeric ids. `episode_id=latest` plays the podcast alone.
const embedChecks = { id: digitsRegex, podcastId: digitsRegex, episodeId: digitsRegex }

// The html5 player names an episode or a podcast in its path. The player Podomatic's snippet
// writes today names the podcast in its path and one episode of it in `episode_id`.
const embeds = pageRows([
  { key: 'episode', main: 'https://podomatic.com/embed/html5/episode/{id}' },
  { key: 'podcast', main: 'https://podomatic.com/embed/html5/podcast/{id}' },
  {
    key: 'episode',
    main: 'https://podomatic.com/embed/v2/podcast/{podcastId}?episode_id={episodeId}',
  },
  { key: 'podcast', main: 'https://podomatic.com/embed/v2/podcast/{podcastId}' },
])

// A player keeps no parameter its rows do not name.
const embedOptions = {
  checks: embedChecks,
  isQueryKept: false,
  lenient: { hostWww: true, trailingSlash: true },
}

export const podomatic = definePlatform({
  hosts,
  feeds: defineFeedUrls('podomatic', feeds, { hosts: { tenant: hosts.tenant } }),
  pages: definePageUrls(pages, {
    hosts: { tenant: hosts.tenant },
    lenient: { textCase: true },
  }),
  embeds: /* @__PURE__ */ defineTable(embeds, embedOptions),
})
