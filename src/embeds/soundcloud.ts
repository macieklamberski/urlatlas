import { isAnyOf } from 'trousse'
import { hosts } from '../platforms/soundcloud.js'
import { urlRows } from '../utils/rows.js'
import { defineTable } from '../utils/tables.js'
import { digitsRegex, wordOrHyphenRegex, wordRegex } from '../utils/urls.js'

// The widget names its item by a URL in `url=`: an API reference on `api` or `api-v2`, over http or
// https, or a page on any page host. A track, playlist or user ID is digits, and a page's segments
// are a permalink's letters, digits, underscores and hyphens, so a file such as robots.txt is no
// page. A private track's token is `s-` followed by word characters. A playlist reference's route
// word reads in any case, as `/Playlists/`, and the main URL writes it in lowercase.
const apiOriginRegex = /^https?:\/\/api(?:-v2)?\.soundcloud\.com$/
const pageOriginRegex = /^https?:\/\/(?:www\.|m\.)?soundcloud\.com$/

// The tabs of a user's profile page, each the second segment of its path.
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
  'spotlight',
  'tracks',
]

const isUserTab = (value: string): boolean => {
  return isAnyOf(value, userTabs)
}

const checks = {
  trackId: digitsRegex,
  playlistId: digitsRegex,
  userId: digitsRegex,
  apiOrigin: apiOriginRegex,
  pageOrigin: pageOriginRegex,
  username: wordOrHyphenRegex,
  track: wordOrHyphenRegex,
  set: wordOrHyphenRegex,
  secret_token: /^s-\w+$/,
  code: wordRegex,
  playlists: /^playlists$/i,
  tab: isUserTab,
}

// The parameters a widget keeps: a private item's token and the track a list starts on.
const widgetQuery = '{&secret_token,start_track}'

// A private item's token inside the URL in `url=`, which the main URL moves into the widget's own
// query.
const nestedQuery = '?secret_token={secret_token}{&start_track}'

// A page URL copied from the share dialog carries `?si=` and its utm pairs inside `url=`, and one
// copied at a position carries `#t=`. The widget's parameters hold no start time, so both are read
// and dropped.
const shareQuery = '?si={si}{&start_track}'
const startFragment = '%23t={t}{&start_track}'

// The widget on w.soundcloud.com is the player: the site answers `x-frame-options: SAMEORIGIN`,
// so a framed page shows nothing. The widget plays a reference on `api-v2`, over http, or spelled
// as the URN `soundcloud:tracks:{id}` or `soundcloud:playlists:{id}`, its colons escaped or not,
// as it plays the plain one. player.soundcloud.com served the Flash player under the same `url=`
// and has no DNS record, and old posts still carry it. A page on www or m plays as the page on the
// apex, and a private track's or set's token in the page's path is the widget's `secret_token`.
// The widget answers 404 for a page URL with a trailing slash, so the main URL writes none. A
// share link on on.soundcloud.com redirects to the page it names, and the widget plays it as its
// `url=`. A tab of a user's profile, as `/likes`, plays nothing in the widget, and the profile's
// player plays, so a tab reads as the user above the track row that would read it as a track.
const embeds = urlRows([
  {
    key: 'track',
    main: `https://w.soundcloud.com/player/?url=https://api.soundcloud.com/tracks/{trackId}${widgetQuery}`,
    aliases: [
      `https://w.soundcloud.com/player/?url={apiOrigin}/tracks/{trackId}${widgetQuery}`,
      `https://w.soundcloud.com/player/?url={apiOrigin}/tracks/soundcloud:tracks:{trackId}${widgetQuery}`,
      `https://w.soundcloud.com/player/?url={apiOrigin}/tracks/soundcloud%253Atracks%253A{trackId}${widgetQuery}`,
      `{scheme}://player.soundcloud.com/player.swf?url={apiOrigin}/tracks/{trackId}${widgetQuery}`,
      `https://w.soundcloud.com/player/?url={apiOrigin}/tracks/{trackId}${nestedQuery}`,
      `{scheme}://player.soundcloud.com/player.swf?url={apiOrigin}/tracks/{trackId}${nestedQuery}`,
    ],
  },
  {
    key: 'playlist',
    main: `https://w.soundcloud.com/player/?url=https://api.soundcloud.com/playlists/{playlistId}${widgetQuery}`,
    aliases: [
      `https://w.soundcloud.com/player/?url={apiOrigin}/playlists/{playlistId}${widgetQuery}`,
      `https://w.soundcloud.com/player/?url={apiOrigin}/playlists/soundcloud:playlists:{playlistId}${widgetQuery}`,
      `https://w.soundcloud.com/player/?url={apiOrigin}/playlists/soundcloud%253Aplaylists%253A{playlistId}${widgetQuery}`,
      `{scheme}://player.soundcloud.com/player.swf?url={apiOrigin}/playlists/{playlistId}${widgetQuery}`,
      `https://w.soundcloud.com/player/?url={apiOrigin}/playlists/{playlistId}${nestedQuery}`,
      `{scheme}://player.soundcloud.com/player.swf?url={apiOrigin}/playlists/{playlistId}${nestedQuery}`,
      `https://w.soundcloud.com/player/?url={apiOrigin}/{playlists}/{playlistId}${widgetQuery}`,
      `{scheme}://player.soundcloud.com/player.swf?url={apiOrigin}/{playlists}/{playlistId}${widgetQuery}`,
      `https://w.soundcloud.com/player/?url={apiOrigin}/{playlists}/{playlistId}${nestedQuery}`,
      `{scheme}://player.soundcloud.com/player.swf?url={apiOrigin}/{playlists}/{playlistId}${nestedQuery}`,
    ],
  },
  {
    key: 'user',
    main: `https://w.soundcloud.com/player/?url=https://api.soundcloud.com/users/{userId}${widgetQuery}`,
    aliases: [
      `https://w.soundcloud.com/player/?url={apiOrigin}/users/{userId}${widgetQuery}`,
      `{scheme}://player.soundcloud.com/player.swf?url={apiOrigin}/users/{userId}${widgetQuery}`,
    ],
  },
  {
    key: 'playlist',
    main: `https://w.soundcloud.com/player/?url=https://soundcloud.com/{username}/sets/{set}${widgetQuery}`,
    aliases: [
      `https://w.soundcloud.com/player/?url={pageOrigin}/{username}/sets/{set}${widgetQuery}`,
      `{scheme}://player.soundcloud.com/player.swf?url={pageOrigin}/{username}/sets/{set}${widgetQuery}`,
      `https://w.soundcloud.com/player/?url={pageOrigin}/{username}/sets/{set}${nestedQuery}`,
      `{scheme}://player.soundcloud.com/player.swf?url={pageOrigin}/{username}/sets/{set}${nestedQuery}`,
      `https://w.soundcloud.com/player/?url={pageOrigin}/{username}/sets/{set}${shareQuery}`,
      '{scheme}://{host}/{username}/sets/{set}/{secret_token}',
      '{scheme}://{host}/{username}/sets/{set}',
    ],
  },
  {
    key: 'user',
    main: `https://w.soundcloud.com/player/?url=https://soundcloud.com/{username}${widgetQuery}`,
    aliases: [
      `https://w.soundcloud.com/player/?url={pageOrigin}/{username}${widgetQuery}`,
      `{scheme}://player.soundcloud.com/player.swf?url={pageOrigin}/{username}${widgetQuery}`,
      `https://w.soundcloud.com/player/?url={pageOrigin}/{username}${shareQuery}`,
      '{scheme}://{host}/{username}',
      `https://w.soundcloud.com/player/?url={pageOrigin}/{username}/{tab}${widgetQuery}`,
      `{scheme}://player.soundcloud.com/player.swf?url={pageOrigin}/{username}/{tab}${widgetQuery}`,
      `https://w.soundcloud.com/player/?url={pageOrigin}/{username}/{tab}${shareQuery}`,
      '{scheme}://{host}/{username}/{tab}',
    ],
  },
  {
    key: 'track',
    main: `https://w.soundcloud.com/player/?url=https://soundcloud.com/{username}/{track}${widgetQuery}`,
    aliases: [
      `https://w.soundcloud.com/player/?url={pageOrigin}/{username}/{track}${widgetQuery}`,
      `{scheme}://player.soundcloud.com/player.swf?url={pageOrigin}/{username}/{track}${widgetQuery}`,
      `https://w.soundcloud.com/player/?url={pageOrigin}/{username}/{track}${nestedQuery}`,
      `{scheme}://player.soundcloud.com/player.swf?url={pageOrigin}/{username}/{track}${nestedQuery}`,
      `https://w.soundcloud.com/player/?url={pageOrigin}/{username}/{track}${shareQuery}`,
      `https://w.soundcloud.com/player/?url={pageOrigin}/{username}/{track}${startFragment}`,
      '{scheme}://{host}/{username}/{track}/{secret_token}',
      '{scheme}://{host}/{username}/{track}',
    ],
  },
  {
    key: 'share',
    main: `https://w.soundcloud.com/player/?url=https://on.soundcloud.com/{code}${widgetQuery}`,
    aliases: ['{scheme}://on.soundcloud.com/{code}'],
  },
])

const embedOptions = {
  hosts,
  checks,
  isQueryKept: false,
  lenient: { trailingSlash: true },
}

export const soundcloud = defineTable(embeds, embedOptions)
