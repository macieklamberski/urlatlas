import { defineTable } from 'urlmason'
import { defineFaviconUrls } from '../utils/favicons.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { faviconRows, feedRows, pageRows } from '../utils/rows.js'
import { uuidRegex } from '../utils/urls.js'

// PeerTube writes a video or playlist id as a uuid or as the 22-character short form its
// translator writes over the flickrBase58 alphabet, which holds no 0, O, I or l. The shape is the
// whole guard, since an instance runs on any host: looser, it reads any site's `/w/{slug}`.
const shortIdRegex = /^[1-9A-HJ-NP-Za-km-z]{22}$/

const isPeertubeId = (value: string): boolean => {
  return uuidRegex.test(value) || shortIdRegex.test(value)
}

const embedChecks = { id: isPeertubeId }

// An instance is known only by its headers, so its feeds are built on the page's origin and
// claimed on no host.
const feeds = feedRows([
  { key: 'channel', main: '{scheme}://{host}/feeds/videos.xml?videoChannelName={name}' },
  {
    key: 'channel-podcast',
    main: '{scheme}://{host}/feeds/podcast/videos.xml?videoChannelId={channelId}',
  },
  { key: 'account', main: '{scheme}://{host}/feeds/videos.xml?accountName={name}' },
  { key: 'instance', main: '{scheme}://{host}/feeds/videos.xml' },
])

// A channel and an account each have a short path and a long one. Every other page is the
// instance's.
const pages = pageRows([
  {
    key: 'channel',
    main: '{scheme}://{host}/c/{name}{/tail*}',
    aliases: ['{scheme}://{host}/video-channels/{name}{/tail*}'],
  },
  {
    key: 'account',
    main: '{scheme}://{host}/a/{name}{/tail*}',
    aliases: ['{scheme}://{host}/accounts/{name}{/tail*}'],
  },
  { key: 'instance', main: '{scheme}://{host}{/tail*}' },
])

// `avatars` lists one image per size, each a path on the instance.
const favicons = faviconRows([
  {
    key: 'api',
    main: '{scheme}://{host}/api/v1/video-channels/{name}',
    isBuildOnly: true,
    variant: 'channel',
    pointers: ['/avatars'],
  },
  {
    key: 'api',
    main: '{scheme}://{host}/api/v1/accounts/{name}',
    isBuildOnly: true,
    variant: 'account',
    pointers: ['/avatars'],
  },
  { key: 'icon', main: '{scheme}://{host}/lazy-static/avatars/{file}' },
])

// The player is `/videos/embed/{id}` on the instance that hosts the video. The watch page,
// `/w/{id}`, and the one PeerTube served before 4.0, `/videos/watch/{id}`, play the same video. A
// playlist plays at `/video-playlists/embed/{id}`, and its watch page is `/w/p/{id}`. The video
// player keeps where it starts and stops and whether it loops, and the playlist player the video
// it opens on.
const embeds = pageRows([
  {
    key: 'playlist',
    main: '{scheme}://{host}/video-playlists/embed/{id}{?playlistPosition}',
    aliases: ['{scheme}://{host}/w/p/{id}{?playlistPosition}'],
  },
  {
    key: 'video',
    main: '{scheme}://{host}/videos/embed/{id}{?start,stop,loop}',
    aliases: [
      '{scheme}://{host}/w/{id}{?start,stop,loop}',
      '{scheme}://{host}/videos/watch/{id}{?start,stop,loop}',
    ],
  },
])

// An instance is read on any host. A player keeps no parameter its rows do not name.
const embedOptions = {
  checks: embedChecks,
  isQueryKept: false,
  lenient: { textCase: true, trailingSlash: true },
}

export const peertube = definePlatform({
  feeds: defineFeedUrls('peertube', feeds),
  pages: definePageUrls(pages, { lenient: { textCase: true } }),
  embeds: /* @__PURE__ */ defineTable(embeds, embedOptions),
  favicons: defineFaviconUrls('peertube', favicons),
})
