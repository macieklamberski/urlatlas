import { isAnyOf } from 'trousse'
import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { feedRows, pageRows } from '../utils/rows.js'

const hosts = { exact: ['f.hatena.ne.jp'] }

// The fixed routes of the site-wide listings, which also read as a Hatena ID.
const listingRoutes = ['userlist', 'model', 'focallength', 'fotocolor']

// A Hatena ID starts with a letter. Old IDs such as `kumapu-` end in a hyphen, which a feed link
// spells `%2D`.
const usernameRegex = /^[a-z](?:[\w-]|%2D)*$/i
// A photo id is the 14-digit time it was uploaded.
const photoIdRegex = /^\d{14}$/

const isUsername = (value: string): boolean => {
  return !isAnyOf(value, listingRoutes) && usernameRegex.test(value)
}

// A second segment that is `rss` or a photo id names no folder.
const isFolder = (value: string): boolean => {
  return !isAnyOf(value, 'rss') && !photoIdRegex.test(value)
}

const checks = { username: isUsername, folder: isFolder }

const feeds = feedRows([
  { key: 'photos', main: 'https://f.hatena.ne.jp/{username}/rss' },
  { key: 'model', main: 'https://f.hatena.ne.jp/{username}/rss?model={model}' },
  { key: 'folder', main: 'https://f.hatena.ne.jp/{username}/{folder}/rss' },
  { key: 'tag', main: 'https://f.hatena.ne.jp/{username}/t/{tag}?mode=rss' },
  { key: 'stars', main: 'https://f.hatena.ne.jp/{username}/favorite?mode=rss' },
  {
    key: 'star-friends',
    main: 'https://f.hatena.ne.jp/{username}/starfriends?mode=rss',
  },
  // Site-wide listings: the newest photos, and photos by camera model, focal length or color.
  { key: 'recent', main: 'https://f.hatena.ne.jp/userlist?mode=rss' },
  { key: 'site-model', main: 'https://f.hatena.ne.jp/model/{model}?mode=rss' },
  {
    key: 'focal-length',
    main: 'https://f.hatena.ne.jp/focallength/{focalLength}?mode=rss',
  },
  { key: 'color', main: 'https://f.hatena.ne.jp/fotocolor/{color}?mode=rss' },
])

const pages = pageRows([])

export const hatenaFotolife = {
  hosts,
  feeds: defineFeedUrls('hatena-fotolife', feeds, { hosts, checks }),
  pages: definePageUrls(pages, { hosts, checks }),
} satisfies Platform
