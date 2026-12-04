import { defineTable } from 'urlmason'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { uuidRegex } from '../utils/urls.js'

const hosts = { exact: ['redcircle.com', 'www.redcircle.com'] }

// A feed is named by its show's uuid, never by the slug of the show page.
const checks = { showUuid: uuidRegex }

const feeds = feedRows([{ key: 'show', main: 'https://feeds.redcircle.com/{showUuid}' }])

// A show page under its slug names the show uuid in its `og:url` alone.
const pages = pageRows([
  { key: 'show', main: '{scheme}://{host}/shows/{showUuid}{/tail*}' },
  { key: 'slug', main: '{scheme}://{host}/shows/{slug}{/tail*}' },
])

// The loader script serves on api.podcache.net under the player's own path.
const playerHosts = { exact: ['redcircle.com', 'api.podcache.net'] }

// A player names its show and episode by uuid: `/ep/latest` renders an empty player.
const embedChecks = { showUuid: uuidRegex, episodeUuid: uuidRegex }

// An episode plays at `/embedded-player/sh/{show}/ep/{episode}` and a show at
// `/embedded-show-webplayer/{show}`: `/embedded-show-player/sh/{show}` answers 404 on
// redcircle.com. An episode's and a show's page name the same episode and show. The show loader
// on api.podcache.net answers 401, and old posts still carry it.
const embeds = pageRows([
  {
    key: 'episode',
    main: 'https://redcircle.com/embedded-player/sh/{showUuid}/ep/{episodeUuid}',
    aliases: [
      '{scheme}://{host}/embedded-player/sh/{showUuid}/ep/{episodeUuid}',
      'https://redcircle.com/shows/{showUuid}/episodes/{episodeUuid}',
    ],
  },
  {
    key: 'show',
    main: 'https://redcircle.com/embedded-show-webplayer/{showUuid}',
    aliases: [
      'https://redcircle.com/shows/{showUuid}',
      'https://api.podcache.net/embedded-show-player/sh/{showUuid}',
    ],
  },
])

// A player keeps no parameter its rows do not name.
const embedOptions = {
  hosts: playerHosts,
  checks: embedChecks,
  isQueryKept: false,
  lenient: { hostWww: true, trailingSlash: true },
}

export const redcircle = definePlatform({
  hosts,
  feeds: defineFeedUrls('redcircle', feeds, { checks, lenient: { trailingSlash: true } }),
  pages: definePageUrls(pages, { hosts, checks, lenient: { textCase: true } }),
  embeds: /* @__PURE__ */ defineTable(embeds, embedOptions),
})
