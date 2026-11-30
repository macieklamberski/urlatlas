import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { feedRows, pageRows } from '../utils/rows.js'

const hosts = { exact: ['f.hatena.ne.jp'] }

// A Hatena ID starts with a letter. Old IDs such as `kumapu-` end in a hyphen, which a feed link
// spells `%2D`.
const usernameRegex = /^[a-z](?:[\w-]|%2D)*$/i
// A photo id is the 14-digit time it was uploaded.
const photoIdRegex = /^\d{14}$/

// A second segment that is a photo id names no folder.
const isFolder = (value: string): boolean => {
  return !photoIdRegex.test(value)
}

const checks = { username: usernameRegex, folder: isFolder }

const feeds = feedRows([
  // Site-wide listings: the newest photos, and photos by camera model, focal length or color. They
  // sit above the user rows, so a listing route reads as itself and not as a Hatena ID.
  { key: 'recent', main: 'https://f.hatena.ne.jp/userlist?mode=rss' },
  { key: 'site-model', main: 'https://f.hatena.ne.jp/model/{model}?mode=rss' },
  {
    key: 'focal-length',
    main: 'https://f.hatena.ne.jp/focallength/{focalLength}?mode=rss',
  },
  { key: 'color', main: 'https://f.hatena.ne.jp/fotocolor/{color}?mode=rss' },
  { key: 'photos', main: 'https://f.hatena.ne.jp/{username}/rss' },
  { key: 'model', main: 'https://f.hatena.ne.jp/{username}/rss?model={model}' },
  { key: 'folder', main: 'https://f.hatena.ne.jp/{username}/{folder}/rss' },
  { key: 'tag', main: 'https://f.hatena.ne.jp/{username}/t/{tag}?mode=rss' },
  { key: 'stars', main: 'https://f.hatena.ne.jp/{username}/favorite?mode=rss' },
  {
    key: 'star-friends',
    main: 'https://f.hatena.ne.jp/{username}/starfriends?mode=rss',
  },
])

// A folder page ends in a slash, and `/{username}/{folder}` without it answers 404. A bare `/t`
// and `/rss` are the user's.
const pages = pageRows([
  { key: 'userlist', main: 'https://f.hatena.ne.jp/userlist{/tail*}' },
  { key: 'site-model', main: 'https://f.hatena.ne.jp/model/{model}{/tail*}' },
  { key: 'focal-length', main: 'https://f.hatena.ne.jp/focallength/{focalLength}{/tail*}' },
  { key: 'color', main: 'https://f.hatena.ne.jp/fotocolor/{color}{/tail*}' },
  { key: 'tag', main: 'https://f.hatena.ne.jp/{username}/t/{tag}{/tail*}' },
  { key: 'user', main: 'https://f.hatena.ne.jp/{username}/t{/tail*}' },
  { key: 'favorite', main: 'https://f.hatena.ne.jp/{username}/favorite{/tail*}' },
  { key: 'star-friends', main: 'https://f.hatena.ne.jp/{username}/starfriends{/tail*}' },
  { key: 'user', main: 'https://f.hatena.ne.jp/{username}/rss{/tail*}' },
  { key: 'folder', main: 'https://f.hatena.ne.jp/{username}/{folder}/' },
  { key: 'folder', main: 'https://f.hatena.ne.jp/{username}/{folder}/rss' },
  { key: 'model', main: 'https://f.hatena.ne.jp/{username}{/tail*}?model={model}' },
  { key: 'user', main: 'https://f.hatena.ne.jp/{username}{/tail*}' },
])

export const hatenaFotolife = {
  hosts,
  feeds: defineFeedUrls('hatena-fotolife', feeds, { hosts, checks }),
  pages: definePageUrls(pages, { hosts, checks }),
} satisfies Platform
