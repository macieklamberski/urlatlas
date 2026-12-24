import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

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

// A user or a folder page ends in a slash. Without it a folder answers 404, and a user redirects
// and loses the `model`. A bare `/t` and `/rss` are the user's.
const pages = urlRows([
  { key: 'userlist', main: '{scheme}://f.hatena.ne.jp/userlist{/tail*}' },
  { key: 'site-model', main: '{scheme}://f.hatena.ne.jp/model/{model}{/tail*}' },
  { key: 'focal-length', main: '{scheme}://f.hatena.ne.jp/focallength/{focalLength}{/tail*}' },
  { key: 'color', main: '{scheme}://f.hatena.ne.jp/fotocolor/{color}{/tail*}' },
  { key: 'tag', main: '{scheme}://f.hatena.ne.jp/{username}/t/{tag}{/tail*}' },
  { key: 'user', main: '{scheme}://f.hatena.ne.jp/{username}/t{/tail*}' },
  { key: 'favorite', main: '{scheme}://f.hatena.ne.jp/{username}/favorite{/tail*}' },
  { key: 'star-friends', main: '{scheme}://f.hatena.ne.jp/{username}/starfriends{/tail*}' },
  {
    key: 'model',
    main: '{scheme}://f.hatena.ne.jp/{username}/?model={model}',
    aliases: [
      '{scheme}://f.hatena.ne.jp/{username}/rss?model={model}',
      '{scheme}://f.hatena.ne.jp/{username}/rss/?model={model}',
    ],
    lenient: { trailingSlash: false },
  },
  {
    key: 'user',
    main: '{scheme}://f.hatena.ne.jp/{username}/',
    aliases: [
      '{scheme}://f.hatena.ne.jp/{username}/rss{/tail*}',
      '{scheme}://f.hatena.ne.jp/{username}/rss/',
    ],
    lenient: { trailingSlash: false },
  },
  {
    key: 'folder',
    main: '{scheme}://f.hatena.ne.jp/{username}/{folder}/',
    aliases: [
      '{scheme}://f.hatena.ne.jp/{username}/{folder}/rss',
      '{scheme}://f.hatena.ne.jp/{username}/{folder}/rss/',
    ],
    lenient: { trailingSlash: false },
  },
  { key: 'model', main: '{scheme}://f.hatena.ne.jp/{username}{/tail*}?model={model}' },
  { key: 'user', main: '{scheme}://f.hatena.ne.jp/{username}{/tail*}' },
])

export const hatenaFotolife = definePageUrls(pages, {
  hosts,
  checks,
  lenient: { textCase: true, trailingSlash: true },
})
