import { defineTable } from 'urlmason'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { digitsRegex, wordOrHyphenRegex } from '../utils/urls.js'

const hosts = { exact: ['spreaker.com', 'www.spreaker.com'] }

// A show id is digits, and a word in its place answers 404.
const checks = { showId: digitsRegex }

const feeds = feedRows([
  { key: 'podcast', main: 'https://www.spreaker.com/show/{showId}/episodes/feed' },
  // Removal candidate: a feed of one setting the reader picks.
  // The same feed cut to its newest episodes, as `items/3`.
  {
    key: 'podcast',
    main: 'https://www.spreaker.com/show/{showId}/episodes/feed/items/{count}',
  },
])

// `/show/{showId}` answers 301 to the show's page, which ends its slug with the show id.
const pages = pageRows([
  { key: 'show', main: 'https://www.spreaker.com/show/{showId}{/tail*}' },
  {
    key: 'show',
    main: 'https://www.spreaker.com/podcast/{slug}--{showId}{/tail*}',
    checks: { slug: wordOrHyphenRegex },
  },
])

// An id is digits: `episode_id=latest` names no episode.
const embedChecks = { episodeId: digitsRegex, showId: digitsRegex, slug: wordOrHyphenRegex }

// The player is widget.spreaker.com/player, given an episode or a show, and keeps whether it goes
// on to the next episode when one ends. `/embed/player/{variant}` on the site host served the
// player until it was retired and answers 404, and old posts still carry it. An episode's and a
// show's page answer 301 to their slugged page, which ends with the id.
const embeds = pageRows([
  {
    key: 'episode',
    main: 'https://widget.spreaker.com/player?episode_id={episodeId}{&playlist-continuous}',
    aliases: [
      '{scheme}://{host}/embed/player/{variant}?episode_id={episodeId}',
      '{scheme}://{host}/episode/{episodeId}',
      '{scheme}://{host}/episode/{slug}--{episodeId}',
    ],
  },
  {
    key: 'show',
    main: 'https://widget.spreaker.com/player?show_id={showId}{&playlist-continuous}',
    aliases: ['{scheme}://{host}/show/{showId}', '{scheme}://{host}/podcast/{slug}--{showId}'],
  },
])

// A player keeps no parameter its rows do not name.
const embedOptions = {
  hosts,
  checks: embedChecks,
  isQueryKept: false,
  lenient: { trailingSlash: true },
}

export const spreaker = definePlatform({
  hosts,
  feeds: defineFeedUrls('spreaker', feeds, { checks }),
  pages: definePageUrls(pages, { checks, lenient: { textCase: true } }),
  embeds: /* @__PURE__ */ defineTable(embeds, embedOptions),
})
