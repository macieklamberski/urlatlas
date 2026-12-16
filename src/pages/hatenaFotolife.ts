import { definePageUrls } from '../utils/pages.js'
import { urlRows } from '../utils/rows.js'

export const hosts = { exact: ['f.hatena.ne.jp'] }

// A Hatena ID starts with a letter. Old IDs such as `kumapu-` end in a hyphen, which a feed link
// spells `%2D`.
const usernameRegex = /^[a-z](?:[\w-]|%2D)*$/i
// A photo id is the 14-digit time it was uploaded.
const photoIdRegex = /^\d{14}$/

// A second segment that is a photo id names no folder.
const isFolder = (value: string): boolean => {
  return !photoIdRegex.test(value)
}

export const checks = { username: usernameRegex, folder: isFolder }

// A folder page ends in a slash, and `/{username}/{folder}` without it answers 404. A bare `/t`
// and `/rss` are the user's.
const pages = urlRows([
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

export const hatenaFotolife = definePageUrls(pages, {
  hosts,
  checks,
  lenient: { textCase: true, trailingSlash: true },
})
