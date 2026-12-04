import { defineTable } from 'urlmason'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { digitsRegex } from '../utils/urls.js'

const hosts = { exact: ['podcast.ausha.co', 'smartlink.ausha.co'] }

// The v3 player and the v2 widget take the same ids.
const playerHosts = { exact: ['player.ausha.co', 'widget.ausha.co'] }

// The widget names its version 2 in `v`, and the player plays an id of either.
const embedChecks = { version: digitsRegex }

const feeds = feedRows([{ key: 'podcast', main: 'https://feed.ausha.co/{feedId}' }])

// A show's page and its episodes sit under the show's slug.
const pages = pageRows([{ key: 'show', main: '{scheme}://{host}/{show}{/tail*}' }])

// A `podcastId` is one episode and a `showId` a show. Both hosts serve the player from the root,
// bare or as index.html, and the v3 player is the one Ausha's share dialog writes. An episode and
// its show are often named together, and the episode is the finer of the two. `t` is where
// playback starts.
const embeds = pageRows([
  {
    key: 'episode',
    main: 'https://player.ausha.co/?podcastId={podcastId}&v=3{&t}',
    aliases: [
      '{scheme}://{host}/?podcastId={podcastId}&v={version}{&t}',
      '{scheme}://{host}/?podcastId={podcastId}{&t}',
      '{scheme}://{host}/index.html?podcastId={podcastId}&v={version}{&t}',
      '{scheme}://{host}/index.html?podcastId={podcastId}{&t}',
    ],
  },
  {
    key: 'show',
    main: 'https://player.ausha.co/?showId={showId}&v=3{&t}',
    aliases: [
      '{scheme}://{host}/?showId={showId}&v={version}{&t}',
      '{scheme}://{host}/?showId={showId}{&t}',
      '{scheme}://{host}/index.html?showId={showId}&v={version}{&t}',
      '{scheme}://{host}/index.html?showId={showId}{&t}',
    ],
  },
])

// A player keeps no parameter its rows do not name.
const embedOptions = {
  hosts: playerHosts,
  checks: embedChecks,
  isQueryKept: false,
}

export const ausha = definePlatform({
  hosts,
  feeds: defineFeedUrls('ausha', feeds),
  pages: definePageUrls(pages, { hosts }),
  embeds: /* @__PURE__ */ defineTable(embeds, embedOptions),
})
