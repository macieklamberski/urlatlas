import { isAnyOf } from 'trousse'
import { defineEmbedUrls } from '../../utils/embeds.js'
import { embedRows } from '../../utils/rows.js'
import { digitsRegex, wordOrHyphenRegex, wordRegex } from '../../utils/urls.js'
import { hosts } from '../pages/soundcloud.js'

// The tabs of a user's profile page, each the second segment of its path. `sets` alone is the
// playlists tab, and a playlist under it is a row of its own above the user row.
const userTabs = [
  'albums',
  'comments',
  'favorites',
  'followers',
  'following',
  'groups',
  'likes',
  'popular-tracks',
  'reposts',
  'sets',
  'spotlight',
  'tracks',
]

const isUserTab = (value: string): boolean => {
  return isAnyOf(value, userTabs)
}

// A track, playlist or user ID is digits, and a page's segments are a permalink's letters, digits,
// underscores and hyphens, so a file such as robots.txt is no page. A private track's token is
// `s-` followed by word characters. A playlist reference's route word reads in any case, as
// `/Playlists/`, and the main URL writes it in lowercase.
const checks = {
  trackId: digitsRegex,
  playlistId: digitsRegex,
  userId: digitsRegex,
  username: wordOrHyphenRegex,
  track: wordOrHyphenRegex,
  set: wordOrHyphenRegex,
  secret_token: /^s-\w+$/,
  code: wordRegex,
  playlists: /^playlists$/i,
  tab: isUserTab,
}

// The widget on w.soundcloud.com is the player: the site answers `x-frame-options: SAMEORIGIN`,
// so a framed page shows nothing. It names its item by a URL in `url=`, and keeps a private item's
// token and the track a list starts on. player.soundcloud.com served the Flash player under the
// same `url=` and has no DNS record, and old posts still carry it.
const widgetUrl = 'https://w.soundcloud.com/player/{?url,secret_token,start_track}'
const flashUrl = '{scheme}://player.soundcloud.com/player.swf{?url,secret_token,start_track}'

// The widget plays an API reference on `api` or `api-v2`, over http or https, or spelled as the
// URN `soundcloud:tracks:{id}` or `soundcloud:playlists:{id}`, as it plays the plain one. It plays
// a page on www or m as the page on the apex, and answers 404 for a page URL with a trailing slash.
// A private item's token, in the query of the URL in `url=` or in a page's path, is the widget's
// `secret_token`, which the widget's own query writes. A share link on
// on.soundcloud.com redirects to the page it names, and the widget plays it. A podcast feed's
// enclosure on feeds.soundcloud.com names the track by its id ahead of the file name, an `.mp3` or
// an `.m4a`. A tab of a user's profile, as `/likes`, plays nothing in the widget, and the profile's
// player plays, so a tab reads as the user above the track row that would read it as a track.
const embeds = embedRows([
  // The widget's and the Flash player's `url` holds the item's API reference or page URL.
  { key: 'track', main: widgetUrl, aliases: [flashUrl], unwrap: 'url' },
  { key: 'playlist', main: widgetUrl, aliases: [flashUrl], unwrap: 'url' },
  { key: 'user', main: widgetUrl, aliases: [flashUrl], unwrap: 'url' },
  { key: 'share', main: widgetUrl, aliases: [flashUrl], unwrap: 'url' },
  {
    key: 'track',
    main: 'https://api.soundcloud.com/tracks/{trackId}{?secret_token}',
    aliases: [
      'https://api-v2.soundcloud.com/tracks/{trackId}{?secret_token}',
      'https://api.soundcloud.com/tracks/soundcloud:tracks:{trackId}{?secret_token}',
      'https://api-v2.soundcloud.com/tracks/soundcloud:tracks:{trackId}{?secret_token}',
      '{scheme}://feeds.soundcloud.com/stream/{trackId}-{file}',
    ],
  },
  {
    key: 'user',
    main: 'https://api.soundcloud.com/users/{userId}',
    aliases: ['https://api-v2.soundcloud.com/users/{userId}'],
  },
  // Below the users row, since `{playlists}` reads `/users/{id}` and its check refuses it.
  {
    key: 'playlist',
    main: 'https://api.soundcloud.com/playlists/{playlistId}{?secret_token}',
    aliases: [
      'https://api-v2.soundcloud.com/playlists/{playlistId}{?secret_token}',
      'https://api.soundcloud.com/playlists/soundcloud:playlists:{playlistId}{?secret_token}',
      'https://api-v2.soundcloud.com/playlists/soundcloud:playlists:{playlistId}{?secret_token}',
      'https://api.soundcloud.com/{playlists}/{playlistId}{?secret_token}',
      'https://api-v2.soundcloud.com/{playlists}/{playlistId}{?secret_token}',
    ],
  },
  {
    key: 'playlist',
    main: 'https://soundcloud.com/{username}/sets/{set}?secret_token={secret_token}',
    aliases: [
      '{scheme}://{host}/{username}/sets/{set}/{secret_token}',
      '{scheme}://{host}/{username}/sets/{set}?secret_token={secret_token}',
    ],
  },
  {
    key: 'playlist',
    main: 'https://soundcloud.com/{username}/sets/{set}',
    aliases: ['{scheme}://{host}/{username}/sets/{set}'],
    page: { main: 'https://soundcloud.com/{username}/sets/{set}' },
  },
  // Above the user row: once its tab check refuses a track, only templates of the same shape read,
  // and a token in the query is another shape.
  {
    key: 'track',
    main: 'https://soundcloud.com/{username}/{track}?secret_token={secret_token}',
    aliases: [
      '{scheme}://{host}/{username}/{track}/{secret_token}',
      '{scheme}://{host}/{username}/{track}?secret_token={secret_token}',
    ],
  },
  {
    key: 'user',
    main: 'https://soundcloud.com/{username}',
    aliases: ['{scheme}://{host}/{username}', '{scheme}://{host}/{username}/{tab}'],
    page: { main: 'https://soundcloud.com/{username}' },
  },
  {
    key: 'track',
    main: 'https://soundcloud.com/{username}/{track}',
    aliases: ['{scheme}://{host}/{username}/{track}'],
    page: { main: 'https://soundcloud.com/{username}/{track}' },
  },
  {
    key: 'share',
    main: 'https://on.soundcloud.com/{code}',
    aliases: ['{scheme}://on.soundcloud.com/{code}'],
  },
])

const embedOptions = {
  hosts,
  checks,
  isQueryKept: false,
  lenient: { trailingSlash: true },
}

export const soundcloud = defineEmbedUrls(embeds, embedOptions)
