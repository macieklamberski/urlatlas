import { defineFaviconUrls } from '../utils/favicons.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { faviconRows, feedRows, pageRows } from '../utils/rows.js'
import { digitsRegex, wordOrHyphenRegex } from '../utils/urls.js'

const hosts = { exact: ['soundcloud.com', 'www.soundcloud.com', 'm.soundcloud.com'] }

// A user or playlist id is digits, and a word in its place answers 400 or 404.
const checks = { userId: digitsRegex, playlistId: digitsRegex }

const feeds = feedRows([
  {
    key: 'tracks',
    main: 'https://feeds.soundcloud.com/users/soundcloud:users:{userId}/sounds.rss',
    aliases: [
      // The user path without sounds.rss serves the same feed.
      'https://feeds.soundcloud.com/users/soundcloud:users:{userId}',
    ],
  },
  {
    key: 'playlist',
    main: 'https://feeds.soundcloud.com/playlists/soundcloud:sets:{playlistId}/sounds.rss',
    aliases: [
      // The same feed without sounds.rss, and with playlists in place of sets.
      'https://feeds.soundcloud.com/playlists/soundcloud:sets:{playlistId}',
      'https://feeds.soundcloud.com/playlists/soundcloud:playlists:{playlistId}/sounds.rss',
    ],
  },
])

// A permalink holds only letters, digits, underscores and hyphens, so robots.txt is no user.
const pages = pageRows([
  {
    key: 'user',
    main: '{scheme}://{host}/{username}{/tail*}',
    checks: { username: wordOrHyphenRegex },
  },
])

const imageHosts = { exact: [/^i\d+\.sndcdn\.com$/] }

// A track or playlist with its own artwork carries an `artworks-` image instead.
const favicons = faviconRows([{ key: 'icon', main: '{scheme}://{host}/avatars-{image}' }])

export const soundcloudFeeds = defineFeedUrls('soundcloud', feeds, { checks })

export const soundcloudPages = definePageUrls(pages, { hosts, checks })

export const soundcloudFavicons = defineFaviconUrls('soundcloud', favicons, { hosts: imageHosts })

export const soundcloud = definePlatform({
  hosts,
  feeds: soundcloudFeeds,
  pages: soundcloudPages,
  favicons: soundcloudFavicons,
})
