import { defineFaviconUrls } from '../utils/favicons.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { faviconRows, feedRows, urlRows } from '../utils/rows.js'
import { digitsRegex, wordOrHyphenRegex } from '../utils/urls.js'

export const hosts = { exact: ['soundcloud.com', 'www.soundcloud.com', 'm.soundcloud.com'] }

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
const pages = urlRows([
  {
    key: 'user',
    main: '{scheme}://{host}/{username}{/tail*}',
    checks: { username: wordOrHyphenRegex },
  },
])

const imageHosts = { exact: [/^i\d+\.sndcdn\.com$/] }

// A track or playlist with its own artwork carries an `artworks-` image instead, which is the
// item's cover and no icon of the user. An avatar comes in named sizes, `-large` at 100 pixels up
// to `-t500x500`. `-original` is the upload as it was, so it is read as written.
const favicons = faviconRows([
  {
    key: 'icon',
    main: '{scheme}://{host}/avatars-{image}-t500x500.{extension}',
    aliases: ['{scheme}://{host}/avatars-{image}-{size}.{extension}'],
    checks: { size: /^(?:mini|tiny|small|badge|t67x67|large|t300x300|crop)$/ },
  },
  { key: 'icon', main: '{scheme}://{host}/avatars-{image}' },
  {
    key: 'artwork',
    main: '{scheme}://{host}/artworks-{image}-t500x500.{extension}',
    aliases: ['{scheme}://{host}/artworks-{image}-{size}.{extension}'],
    checks: { size: /^(?:mini|tiny|small|badge|t67x67|large|t300x300|crop)$/ },
  },
  { key: 'artwork', main: '{scheme}://{host}/artworks-{image}' },
])

export const soundcloud = definePlatform({
  hosts,
  feeds: defineFeedUrls('soundcloud', feeds, { checks }),
  pages: definePageUrls(pages, { hosts, checks }),
  favicons: defineFaviconUrls('soundcloud', favicons, { hosts: imageHosts }),
})
