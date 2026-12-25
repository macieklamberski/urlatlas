import { isLocale } from 'trousse'
import { defineEmbedUrls } from '../../utils/embeds.js'
import { embedRows } from '../../utils/rows.js'

// An item id is letters and digits.
const itemIdRegex = /^[\da-z]+$/i

const checks = { id: itemIdRegex, language: isLocale }

// The player names the item's kind and id, and reads `t` as an episode's start position. The
// item's page names the same item, and its `intl-{language}` spelling answers 302 to it. The
// podcast player's `embed-podcast` route and a show's or an episode's `/video` player play the same
// item. A playlist under its owner answers 301 to the playlist. The `uri` parameter names the item
// as a Spotify URI, on the player route and on the retired `embed.spotify.com`. Its owner spelling
// answers 404 on both today. The retired web player on `play.spotify.com` answers 301 to the
// item's page on `open.spotify.com`, the same path. `embed.spotify.com` answers the path form with
// the player too. A share link's query is often escaped onto the id, as `{id}%3Fsi%3D…`, and the
// player still plays the item.
const embeds = embedRows([
  {
    key: 'track',
    main: 'https://open.spotify.com/embed/track/{id}{?t}',
    aliases: [
      'https://open.spotify.com/embed-podcast/track/{id}{?t}',
      'https://open.spotify.com/intl-{language}/track/{id}{?t}',
      'https://open.spotify.com/track/{id}{?t}',
      'https://play.spotify.com/track/{id}',
      'https://open.spotify.com/Track/{id}{?t}',
      'https://embed.spotify.com/track/{id}',
      'https://open.spotify.com/embed/track/{id}%3F{settings}',
      'https://open.spotify.com/embed?uri=spotify:track:{id}',
      'https://open.spotify.com/embed?uri=spotify:track:{id}?{settings}',
      'https://embed.spotify.com/?uri=spotify:track:{id}',
      'https://embed.spotify.com/?uri=spotify:track:{id}?{settings}',
    ],
    page: { main: 'https://open.spotify.com/track/{id}' },
  },
  {
    key: 'album',
    main: 'https://open.spotify.com/embed/album/{id}{?t}',
    aliases: [
      'https://open.spotify.com/embed-podcast/album/{id}{?t}',
      'https://open.spotify.com/intl-{language}/album/{id}{?t}',
      'https://open.spotify.com/album/{id}{?t}',
      'https://play.spotify.com/album/{id}',
      'https://embed.spotify.com/album/{id}',
      'https://open.spotify.com/embed/album/{id}%3F{settings}',
      'https://open.spotify.com/embed?uri=spotify:album:{id}',
      'https://open.spotify.com/embed?uri=spotify:album:{id}?{settings}',
      'https://embed.spotify.com/?uri=spotify:album:{id}',
      'https://embed.spotify.com/?uri=spotify:album:{id}?{settings}',
    ],
    page: { main: 'https://open.spotify.com/album/{id}' },
  },
  {
    key: 'playlist',
    main: 'https://open.spotify.com/embed/playlist/{id}{?t}',
    aliases: [
      'https://open.spotify.com/embed-podcast/playlist/{id}{?t}',
      'https://open.spotify.com/intl-{language}/playlist/{id}{?t}',
      'https://open.spotify.com/playlist/{id}{?t}',
      'https://play.spotify.com/playlist/{id}',
      'https://open.spotify.com/embed/user/{user}/playlist/{id}{?t}',
      'https://open.spotify.com/embed/user/{user}/playlist/{id}%3F{settings}',
      'https://open.spotify.com/user/{user}/playlist/{id}{?t}',
      'https://play.spotify.com/user/{user}/playlist/{id}',
      'https://embed.spotify.com/playlist/{id}',
      'https://open.spotify.com/embed/playlist/{id}%3F{settings}',
      'https://open.spotify.com/embed?uri=spotify:playlist:{id}',
      'https://open.spotify.com/embed?uri=spotify:playlist:{id}?{settings}',
      'https://open.spotify.com/embed?uri=spotify:user:{user}:playlist:{id}',
      'https://open.spotify.com/embed?uri=spotify:user:{user}:playlist:{id}?{settings}',
      'https://embed.spotify.com/?uri=spotify:playlist:{id}',
      'https://embed.spotify.com/?uri=spotify:playlist:{id}?{settings}',
      'https://embed.spotify.com/?uri=spotify:user:{user}:playlist:{id}',
      'https://embed.spotify.com/?uri=spotify:user:{user}:playlist:{id}?{settings}',
    ],
    page: { main: 'https://open.spotify.com/playlist/{id}' },
  },
  {
    key: 'artist',
    main: 'https://open.spotify.com/embed/artist/{id}{?t}',
    aliases: [
      'https://open.spotify.com/embed-podcast/artist/{id}{?t}',
      'https://open.spotify.com/intl-{language}/artist/{id}{?t}',
      'https://open.spotify.com/artist/{id}{?t}',
      'https://play.spotify.com/artist/{id}',
      'https://embed.spotify.com/artist/{id}',
      'https://open.spotify.com/embed/artist/{id}%3F{settings}',
      'https://open.spotify.com/embed?uri=spotify:artist:{id}',
      'https://open.spotify.com/embed?uri=spotify:artist:{id}?{settings}',
      'https://embed.spotify.com/?uri=spotify:artist:{id}',
      'https://embed.spotify.com/?uri=spotify:artist:{id}?{settings}',
    ],
    page: { main: 'https://open.spotify.com/artist/{id}' },
  },
  {
    key: 'show',
    main: 'https://open.spotify.com/embed/show/{id}{?t}',
    aliases: [
      'https://open.spotify.com/embed-podcast/show/{id}{?t}',
      'https://open.spotify.com/intl-{language}/show/{id}{?t}',
      'https://open.spotify.com/show/{id}{?t}',
      'https://play.spotify.com/show/{id}',
      'https://open.spotify.com/embed/show/{id}/video{?t}',
      'https://embed.spotify.com/show/{id}',
      'https://open.spotify.com/embed/show/{id}%3F{settings}',
      'https://open.spotify.com/embed?uri=spotify:show:{id}',
      'https://open.spotify.com/embed?uri=spotify:show:{id}?{settings}',
      'https://embed.spotify.com/?uri=spotify:show:{id}',
      'https://embed.spotify.com/?uri=spotify:show:{id}?{settings}',
    ],
    page: { main: 'https://open.spotify.com/show/{id}' },
  },
  {
    key: 'episode',
    main: 'https://open.spotify.com/embed/episode/{id}{?t}',
    aliases: [
      'https://open.spotify.com/embed-podcast/episode/{id}{?t}',
      'https://open.spotify.com/intl-{language}/episode/{id}{?t}',
      'https://open.spotify.com/episode/{id}{?t}',
      'https://play.spotify.com/episode/{id}',
      'https://open.spotify.com/embed/episode/{id}/video{?t}',
      'https://embed.spotify.com/episode/{id}',
      'https://open.spotify.com/embed/episode/{id}%3F{settings}',
      'https://open.spotify.com/embed?uri=spotify:episode:{id}',
      'https://open.spotify.com/embed?uri=spotify:episode:{id}?{settings}',
      'https://embed.spotify.com/?uri=spotify:episode:{id}',
      'https://embed.spotify.com/?uri=spotify:episode:{id}?{settings}',
    ],
    page: { main: 'https://open.spotify.com/episode/{id}' },
  },
  // A release not out yet, under an id of its own.
  {
    key: 'prerelease',
    main: 'https://open.spotify.com/embed/prerelease/{id}{?t}',
    page: { main: 'https://open.spotify.com/prerelease/{id}' },
  },
  // The player's `uri` also holds the item's page URL, of any kind of item, and so does the
  // retired player's. A kind's player plays the item its `uri` names, of whatever kind.
  {
    key: 'track',
    main: 'https://open.spotify.com/embed{?uri}',
    aliases: [
      'https://open.spotify.com/embed/track{?uri}',
      'https://open.spotify.com/embed/album{?uri}',
      'https://open.spotify.com/embed/playlist{?uri}',
      'https://open.spotify.com/embed/artist{?uri}',
      'https://open.spotify.com/embed/show{?uri}',
      'https://open.spotify.com/embed/episode{?uri}',
      'https://embed.spotify.com/{?uri}',
    ],
    unwrap: 'uri',
  },
])

const embedOptions = {
  checks,
  isQueryKept: false,
  lenient: { trailingSlash: true },
}

export const spotify = defineEmbedUrls(embeds, embedOptions)
