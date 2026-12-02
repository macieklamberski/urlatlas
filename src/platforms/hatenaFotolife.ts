import { decodeSegment, parseUrl } from 'trousse'
import { defineFeedUrls, withFeedBuildHooks } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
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
  { key: 'model', main: 'https://f.hatena.ne.jp/{username}/rss?model={model}' },
  { key: 'user', main: 'https://f.hatena.ne.jp/{username}/rss{/tail*}' },
  // A folder page ends in a slash, and `/{username}/{folder}` without it answers 404.
  {
    key: 'folder',
    main: 'https://f.hatena.ne.jp/{username}/{folder}/',
    lenient: { trailingSlash: false },
  },
  { key: 'folder', main: 'https://f.hatena.ne.jp/{username}/{folder}/rss' },
  { key: 'model', main: 'https://f.hatena.ne.jp/{username}{/tail*}?model={model}' },
  { key: 'user', main: 'https://f.hatena.ne.jp/{username}{/tail*}' },
])

const table = defineFeedUrls('hatena-fotolife', feeds, { hosts, checks })

// The marks `encodeURIComponent` leaves as they are.
const unreservedMarkRegex = /[-.!~*'()]/g

// A user's photos, model, folder and tag feeds name themselves with every byte outside letters,
// digits and `_` escaped, `-` and `.` included: the feed of `kumapu-` is `/kumapu%2D/rss`, and
// `/kumapu-/rss` serves the same bytes. A user's stars feeds are linked unescaped. The fixed words
// of a path are letters only, so the whole path is escaped. An escape that decodes to no character
// stays as written.
const escapedKeys = ['photos', 'model', 'folder', 'tag']

const escapeSegment = (value: string): string => {
  return encodeURIComponent(value).replace(unreservedMarkRegex, (mark) => {
    return `%${mark.charCodeAt(0).toString(16).toUpperCase()}`
  })
}

const escapeFeedUrl = (url: string, key: string): string => {
  const parsedUrl = parseUrl(url)

  if (!parsedUrl || !escapedKeys.includes(key)) {
    return url
  }

  const { origin, pathname, search } = parsedUrl
  const path = pathname
    .split('/')
    .map((segment) => {
      const value = decodeSegment(segment)

      return value === undefined ? segment : escapeSegment(value)
    })
    .join('/')

  return `${origin}${path}${search}`
}

export const hatenaFotolife = definePlatform({
  hosts,
  feeds: withFeedBuildHooks(table, { url: escapeFeedUrl }),
  pages: definePageUrls(pages, { hosts, checks, lenient: { textCase: true, trailingSlash: true } }),
})
