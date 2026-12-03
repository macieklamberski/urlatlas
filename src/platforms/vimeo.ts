import { defineTable } from 'urlmason'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { digitsRegex, hexRegex } from '../utils/urls.js'

const hosts = { exact: ['vimeo.com', 'www.vimeo.com'] }

// A first path segment of digits is a video id, never a username.
const isUsername = (value: string): boolean => {
  return !digitsRegex.test(value)
}

const feedChecks = { albumId: digitsRegex, username: isUsername }

const pageChecks = { username: isUsername }

const feeds = feedRows([
  { key: 'channel', main: 'https://vimeo.com/channels/{channel}/videos/rss' },
  { key: 'group', main: 'https://vimeo.com/groups/{group}/videos/rss' },
  { key: 'album', main: 'https://vimeo.com/album/{albumId}/rss' },
  { key: 'likes', main: 'https://vimeo.com/{username}/likes/rss' },
  {
    key: 'videos',
    main: 'https://vimeo.com/{username}/videos/rss',
    aliases: ['https://vimeo.com/{username}/videos/all/rss'],
  },
])

// A channel, a group and an album are fixed routes above the user's own pages. `/album/{id}`
// redirects to `/showcase/{id}`, and only `/album/{id}/rss` serves the feed. An album page
// reads any id, and the feed build refuses one that is not digits.
const pages = pageRows([
  { key: 'channel', main: '{scheme}://{host}/channels/{channel}{/tail*}' },
  { key: 'group', main: '{scheme}://{host}/groups/{group}{/tail*}' },
  {
    key: 'album',
    main: '{scheme}://{host}/album/{albumId}{/tail*}',
    aliases: ['{scheme}://{host}/showcase/{albumId}{/tail*}'],
  },
  { key: 'likes', main: '{scheme}://{host}/{username}/likes{/tail*}' },
  { key: 'user', main: '{scheme}://{host}/{username}{/tail*}' },
])

// An unlisted video or event carries a hash beside its id, and the player takes a video's hash
// only as `h=`. A page path names it as a segment after the id.
const embedChecks = { id: digitsRegex, h: hexRegex, eventId: digitsRegex, showcaseId: digitsRegex }

// The player keeps the hash and whether it loops. It seeks to the start offset in the fragment,
// which a main URL keeps. A video page, a channel's, a group's or a showcase's frame of it, and
// the Flash
// player's `moogaloop.swf?clip_id=` name the same video: the Flash route answers 404 today and old
// posts still carry it. `player2.vimeo.com` has no DNS today and real players still name it. An
// album is what Vimeo called a showcase before 2018, and `/album/{id}` answers 301 to the
// showcase. An event's page and its interaction panel play the same livestream as its embed.
const embeds = pageRows([
  {
    key: 'video',
    main: 'https://player.vimeo.com/video/{id}{?h,loop}',
    aliases: [
      'https://player2.vimeo.com/video/{id}{?h,loop}',
      'https://vimeo.com/{id}/{h}{?loop}',
      'https://vimeo.com/{id}{?h,loop}',
      'https://vimeo.com/channels/{channel}/{id}{?loop}',
      'https://vimeo.com/groups/{group}/videos/{id}{?loop}',
      'https://vimeo.com/showcase/{showcaseId}/video/{id}{?loop}',
      'https://vimeo.com/album/{showcaseId}/video/{id}{?loop}',
      'https://vimeo.com/moogaloop.swf?clip_id={id}',
    ],
  },
  {
    key: 'showcase',
    main: 'https://vimeo.com/showcase/{showcaseId}/embed',
    aliases: [
      'https://vimeo.com/showcase/{showcaseId}',
      'https://vimeo.com/album/{showcaseId}/embed',
      'https://vimeo.com/album/{showcaseId}',
    ],
  },
  {
    key: 'event',
    main: 'https://vimeo.com/event/{eventId}/embed/{h}',
    aliases: [
      'https://vimeo.com/event/{eventId}/embed/{h}/interaction',
      'https://vimeo.com/event/{eventId}/{h}',
    ],
  },
  {
    key: 'event',
    main: 'https://vimeo.com/event/{eventId}/embed',
    aliases: [
      'https://vimeo.com/event/{eventId}/embed/interaction',
      'https://vimeo.com/event/{eventId}',
    ],
  },
])

// A player keeps no parameter its rows do not name.
const embedOptions = {
  checks: embedChecks,
  isQueryKept: false,
  lenient: { hostWww: true, trailingSlash: true },
}

export const vimeo = definePlatform({
  hosts,
  feeds: defineFeedUrls('vimeo', feeds, { checks: feedChecks }),
  pages: definePageUrls(pages, {
    hosts,
    checks: pageChecks,
    lenient: { textCase: true },
  }),
  embeds: /* @__PURE__ */ defineTable(embeds, embedOptions),
})
