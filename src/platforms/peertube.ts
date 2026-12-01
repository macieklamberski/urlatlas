import { defineFaviconUrls } from '../utils/favicons.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { faviconRows, feedRows, pageRows } from '../utils/rows.js'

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

export const peertubeFeeds = defineFeedUrls('peertube', feeds)

export const peertubePages = definePageUrls(pages)

export const peertubeFavicons = defineFaviconUrls('peertube', favicons)

export const peertube = definePlatform({
  feeds: peertubeFeeds,
  pages: peertubePages,
  favicons: peertubeFavicons,
})
