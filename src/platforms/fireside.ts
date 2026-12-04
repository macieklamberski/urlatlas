import { defineTable } from 'urlmason'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'

const hosts = { tenant: ['fireside.fm'] }

const feeds = feedRows([
  {
    key: 'podcast',
    main: 'https://feeds.fireside.fm/{slug}/rss',
    format: 'rss',
    // `/rss` on a show's own host answers 301 to its feed on feeds.fireside.fm under the same
    // slug, 3 of 3 shows probed. The host spelling builds the feed from a show page.
    aliases: ['{scheme}://{slug}.fireside.fm/rss', '{scheme}://{host}/rss'],
  },
  { key: 'podcast', main: '{scheme}://{host}/json', format: 'json' },
  { key: 'tag', main: '{scheme}://{host}/tags/{tag}/rss' },
  { key: 'blog', main: '{scheme}://{host}/articles/rss' },
])

// A tag page has a feed of the episodes with that tag.
const pages = pageRows([
  { key: 'podcast', main: '{scheme}://{slug}.{domain}/tags/{tag}' },
  { key: 'podcast', main: '{scheme}://{slug}.{domain}{/tail*}' },
])

// An episode token is `{show}+{episode}`, the `+` raw: `%2B` in its place answers 404. A player
// version is `v` and a digit.
const embedChecks = { token: /^[^+]+\+[^+]+$/, version: /^v\d$/i }

// A token of any version plays on the current player. `fireside.fm/player/v2/{token}` answers 301
// to the same path on player.fireside.fm. `fireside.fm/s/{token}/iframe` was the share route: it
// answers 301 to share.fireside.fm, which answers 404 for every token, and the token plays on the
// player.
const embeds = pageRows([
  {
    key: 'episode',
    main: 'https://player.fireside.fm/v3/{token}',
    aliases: [
      'https://player.fireside.fm/{version}/{token}',
      'https://fireside.fm/player/{version}/{token}',
      'https://fireside.fm/s/{token}/iframe',
    ],
  },
])

// A player keeps no parameter its rows do not name.
const embedOptions = {
  checks: embedChecks,
  isQueryKept: false,
  lenient: { trailingSlash: true },
}

export const fireside = definePlatform({
  hosts,
  feeds: defineFeedUrls('fireside', feeds, { hosts, lenient: { trailingSlash: true } }),
  pages: definePageUrls(pages, { hosts, lenient: { trailingSlash: true, textCase: true } }),
  embeds: /* @__PURE__ */ defineTable(embeds, embedOptions),
})
