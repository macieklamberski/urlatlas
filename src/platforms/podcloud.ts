import { defineTable } from 'urlmason'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'

const hosts = { tenant: ['lepodcast.fr'] }

const feeds = feedRows([
  { key: 'podcast', main: '{scheme}://{host}/rss', aliases: ['{scheme}://{host}/feed'] },
])

const pages = pageRows([{ key: 'show', main: '{scheme}://{host}{/tail*}' }])

// The player of a show answers 302 to the player of its latest episode. A show's and an episode's
// page name the same show and episode. The player reads every segment after `player` as an option,
// and `guid:` and `playlist:` among them pick another item, so a player with options stays
// unread.
const embeds = pageRows([
  {
    key: 'episode',
    main: 'https://podcloud.fr/podcast/{show}/episode/{episode}/player',
    aliases: ['https://podcloud.fr/podcast/{show}/episode/{episode}'],
  },
  {
    key: 'podcast',
    main: 'https://podcloud.fr/podcast/{show}/player',
    aliases: ['https://podcloud.fr/podcast/{show}'],
  },
])

// A player keeps no parameter its rows do not name.
const embedOptions = {
  isQueryKept: false,
  lenient: { hostWww: true, trailingSlash: true },
}

export const podcloud = definePlatform({
  hosts,
  feeds: defineFeedUrls('podcloud', feeds, { hosts, lenient: { trailingSlash: true } }),
  pages: definePageUrls(pages, { hosts }),
  embeds: /* @__PURE__ */ defineTable(embeds, embedOptions),
})
