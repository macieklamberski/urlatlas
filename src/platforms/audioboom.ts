import { defineTable } from 'urlmason'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { digitsRegex, dotlessRegex } from '../utils/urls.js'

const hosts = { exact: ['audioboom.com', 'www.audioboom.com'] }

// A channel id and a playlist id are digits.
const checks = { channelId: digitsRegex, playlistId: digitsRegex }

// The player serves on embeds.audioboom.com and on the site's own hosts. audioboo.fm was the
// pre-rename host and now serves another site, and old posts still carry it.
const playerHosts = {
  exact: ['audioboom.com', 'www.audioboom.com', 'embeds.audioboom.com', 'audioboo.fm'],
}

// A post id is digits, and a share link hangs a slug off it. A slug holds no dot, so the audio
// file `/posts/{id}-{slug}.mp3` is no player. A player version is `v` and digits.
const embedChecks = { postId: digitsRegex, slug: dotlessRegex, version: /^v\d+$/ }

const feeds = feedRows([
  { key: 'podcast', main: 'https://audioboom.com/channels/{channelId}.rss' },
  { key: 'playlist', main: 'https://audioboom.com/playlists/{playlistId}.rss' },
])

// A page answers at /channels/{id} and at its canonical /channels/{id}-{slug}, and a playlist the
// same way.
const pages = pageRows([
  {
    key: 'playlist',
    main: '{scheme}://{host}/playlists/{playlistId}{/tail*}',
    aliases: ['{scheme}://{host}/playlists/{playlistId}-{slug}{/tail*}'],
  },
  {
    key: 'channel',
    main: '{scheme}://{host}/channels/{channelId}{/tail*}',
    aliases: ['{scheme}://{host}/channels/{channelId}-{slug}{/tail*}'],
  },
])

// Every version of the player plays the post, and v4 is the current one. The post page names the
// same post, and `/boos/` is the pre-rename route, which answers 301 to `/posts/`.
const embeds = pageRows([
  {
    key: 'post',
    main: 'https://embeds.audioboom.com/posts/{postId}/embed/v4',
    aliases: [
      '{scheme}://{host}/posts/{postId}/embed/{version}',
      '{scheme}://{host}/posts/{postId}-{slug}/embed/{version}',
      '{scheme}://{host}/posts/{postId}/embed',
      '{scheme}://{host}/posts/{postId}-{slug}/embed',
      '{scheme}://{host}/posts/{postId}',
      '{scheme}://{host}/posts/{postId}-{slug}',
      '{scheme}://{host}/boos/{postId}/embed/{version}',
      '{scheme}://{host}/boos/{postId}-{slug}/embed/{version}',
      '{scheme}://{host}/boos/{postId}/embed',
      '{scheme}://{host}/boos/{postId}-{slug}/embed',
      '{scheme}://{host}/boos/{postId}',
      '{scheme}://{host}/boos/{postId}-{slug}',
    ],
  },
])

// A player keeps no parameter its rows do not name. A post id the main URL's digits check refuses,
// as `{id}-{slug}`, passes on to the aliases that split off the slug.
const embedOptions = {
  hosts: playerHosts,
  checks: embedChecks,
  isQueryKept: false,
  isFallThrough: true,
  lenient: { trailingSlash: true },
}

export const audioboom = definePlatform({
  hosts,
  feeds: defineFeedUrls('audioboom', feeds, { checks }),
  pages: definePageUrls(pages, { hosts, checks, lenient: { textCase: true } }),
  embeds: /* @__PURE__ */ defineTable(embeds, embedOptions),
})
