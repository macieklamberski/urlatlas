import type { UrlReadOptions } from 'urlmason'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { digitsRegex } from '../utils/urls.js'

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
// redirects to `/showcase/{id}`, and only `/album/{id}/rss` serves the feed.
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

const pageTable = definePageUrls(pages, {
  hosts,
  checks: pageChecks,
  lenient: { textCase: true },
})

// An album id is digits. `/album/holiday` names no album, and `album` is no user either.
const readPageUrl = (url: string, options?: UrlReadOptions) => {
  const page = pageTable.readUrl(url, options)

  if (page?.key === 'album' && !digitsRegex.test(page.values.albumId)) {
    return
  }

  return page
}

export const vimeo = definePlatform({
  hosts,
  feeds: defineFeedUrls('vimeo', feeds, { checks: feedChecks }),
  pages: { ...pageTable, readUrl: readPageUrl },
})
