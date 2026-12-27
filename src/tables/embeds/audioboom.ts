import { defineEmbedUrls } from '../../utils/embeds.js'
import { embedRows } from '../../utils/rows.js'
import { digitsRegex, dotlessRegex } from '../../utils/urls.js'

// The player serves on embeds.audioboom.com and on the site's own hosts. audioboo.fm was the
// pre-rename host and now serves another site, and old posts still carry it.
const embedHosts = {
  exact: ['audioboom.com', 'www.audioboom.com', 'embeds.audioboom.com', 'audioboo.fm'],
}

// A post id is digits, and a share link hangs a slug off it. A slug holds no dot, so the audio
// file `/posts/{id}-{slug}.mp3` is no player. A player version is `v` and digits, or `hero`.
const playerVersionRegex = /^(?:v\d+|hero)$/

const checks = { postId: digitsRegex, slug: dotlessRegex, version: playerVersionRegex }

// Every version of the player plays the post, and v4 is the current one. The post page names the
// same post, and `/boos/` is the pre-rename route, which answers 301 to `/posts/`.
const embeds = embedRows([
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

// A post id the main URL's digits check refuses, as `{id}-{slug}`, passes on to the aliases that
// split off the slug.
const embedOptions = {
  hosts: embedHosts,
  checks,
  isQueryKept: false,
  isFallThrough: true,
  lenient: { trailingSlash: true },
}

export const audioboom = defineEmbedUrls(embeds, embedOptions)
