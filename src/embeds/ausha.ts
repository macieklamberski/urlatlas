import { defineTable } from 'urlmason'
import { urlRows } from '../utils/rows.js'
import { digitsRegex } from '../utils/urls.js'

// The v3 player and the v2 widget take the same ids.
const playerHosts = { exact: ['player.ausha.co', 'widget.ausha.co'] }

// The widget names its version 2 in `v`, and the player plays an id of either.
const checks = { version: digitsRegex }

// A `podcastId` is one episode and a `showId` a show. Both hosts serve the player from the root,
// bare or as index.html, and the v3 player is the one Ausha's share dialog writes. An episode and
// its show are often named together, and the episode is the finer of the two. `t` is where
// playback starts.
const embeds = urlRows([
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
  checks,
  isQueryKept: false,
}

export const ausha = /* @__PURE__ */ defineTable(embeds, embedOptions)
