import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'
import { digitsRegex } from '../../utils/urls.js'

export const hosts = { exact: ['vimeo.com', 'www.vimeo.com'] }

// A first path segment of digits is a video id, never a username.
export const isUsername = (value: string): boolean => {
  return !digitsRegex.test(value)
}

const pageChecks = { username: isUsername }

// A channel, a group and an album are fixed routes above the user's own pages. `/album/{id}`
// redirects to `/showcase/{id}`, and only `/album/{id}/rss` serves the feed. An album page
// reads any id, and the feed build refuses one that is not digits.
const pages = urlRows([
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

export const vimeo = definePageUrls(pages, {
  hosts,
  checks: pageChecks,
  lenient: { textCase: true },
})
