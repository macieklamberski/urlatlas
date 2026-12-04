import { defineTable } from 'urlmason'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { uuidRegex } from '../utils/urls.js'

const hosts = { exact: ['art19.com', 'www.art19.com'] }

// Stored feeds also name a show by its uuid, and the one segment placeholder claims both spellings.
const feeds = feedRows([
  { key: 'show', main: 'https://rss.art19.com/{slug}' },
  // A listener's private feed, such as an ad-free one, under a token no page gives.
  { key: 'private', main: 'https://rss.art19.com/alternate_feeds/user/{slug}/{token}' },
])

// A show page also answers under the show's uuid, and rss.art19.com serves a feed only under the
// slug, which the page alone names.
const isPageSlug = (value: string): boolean => {
  return !uuidRegex.test(value)
}

const pages = pageRows([
  { key: 'show', main: 'https://art19.com/shows/{slug}{/tail*}', checks: { slug: isPageSlug } },
])

// The player answers on www as on the apex, with a trailing slash or without, and drops any
// layout or theme in the query. It matches the route words in lowercase only, and old posts carry
// them in capitals, so the main URL writes them in lowercase. A show is its slug, matched in its
// case only, or its uuid, matched in any case, and the episode uuid is matched in any case. An
// episode's and a show's page name the same episode and show, and refuse framing.
const embeds = pageRows([
  {
    key: 'episode',
    main: 'https://art19.com/shows/{show}/episodes/{episode}/embed',
    aliases: [
      '{scheme}://{host}/shows/{show}/episodes/{episode}/embed',
      '{scheme}://{host}/shows/{show}/episodes/{episode}',
    ],
  },
  {
    key: 'show',
    main: 'https://art19.com/shows/{show}/embed',
    aliases: ['{scheme}://{host}/shows/{show}/embed', '{scheme}://{host}/shows/{show}'],
  },
])

// A player keeps no parameter its rows do not name.
const embedOptions = {
  hosts,
  isQueryKept: false,
  lenient: { textCase: true, trailingSlash: true },
}

export const art19 = definePlatform({
  hosts,
  feeds: defineFeedUrls('art19', feeds, { lenient: { trailingSlash: true } }),
  pages: definePageUrls(pages, { lenient: { textCase: true } }),
  embeds: /* @__PURE__ */ defineTable(embeds, embedOptions),
})
