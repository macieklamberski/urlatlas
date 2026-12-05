import { defineTable } from 'urlmason'
import { urlRows } from '../utils/rows.js'
import { digitsRegex, dotlessRegex, versionRegex } from '../utils/urls.js'

// The player serves on embeds.audioboom.com and on the site's own hosts. audioboo.fm was the
// pre-rename host and now serves another site, and old posts still carry it.
const playerHosts = {
  exact: ['audioboom.com', 'www.audioboom.com', 'embeds.audioboom.com', 'audioboo.fm'],
}

// A post id is digits, and a share link hangs a slug off it. A slug holds no dot, so the audio
// file `/posts/{id}-{slug}.mp3` is no player. A player version is `v` and digits.
const checks = { postId: digitsRegex, slug: dotlessRegex, version: versionRegex }

// Every version of the player plays the post, and v4 is the current one. The post page names the
// same post, and `/boos/` is the pre-rename route, which answers 301 to `/posts/`.
const embeds = urlRows([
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
  checks,
  isQueryKept: false,
  isFallThrough: true,
  lenient: { trailingSlash: true },
}

export const audioboom = /* @__PURE__ */ defineTable(embeds, embedOptions)
