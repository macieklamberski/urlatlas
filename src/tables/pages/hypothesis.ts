import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

export const hosts = { exact: ['hypothes.is'] }

// A user or a tag written without quotes ends at the first space, and the rest is a search of its own.
const spacelessRegex = /^\S+$/

const pages = urlRows([
  {
    key: 'user',
    main: '{scheme}://hypothes.is/users/{username}',
    aliases: [
      '{scheme}://hypothes.is/u/{username}',
      '{scheme}://hypothes.is/u/acct:{username}@hypothes.is',
      '{scheme}://hypothes.is/search?q=user:{username}',
      '{scheme}://hypothes.is/stream?q=user:{username}',
      '{scheme}://hypothes.is/stream.atom?user={username}',
      '{scheme}://hypothes.is/stream.atom?user=acct:{username}@hypothes.is',
      '{scheme}://hypothes.is/stream.rss?user={username}',
      '{scheme}://hypothes.is/stream.rss?user=acct:{username}@hypothes.is',
    ],
    checks: { username: spacelessRegex },
  },
  {
    key: 'tag',
    main: '{scheme}://hypothes.is/search?q=tag:"{tag}"',
    aliases: [
      "{scheme}://hypothes.is/search?q=tag:'{tag}'",
      '{scheme}://hypothes.is/stream.atom?tags={tag}',
      "{scheme}://hypothes.is/stream.atom?tags='{tag}'",
      '{scheme}://hypothes.is/stream.atom?tags="{tag}"',
      '{scheme}://hypothes.is/stream.atom?tag={tag}',
      '{scheme}://hypothes.is/stream.rss?tags={tag}',
      "{scheme}://hypothes.is/stream.rss?tags='{tag}'",
      '{scheme}://hypothes.is/stream.rss?tags="{tag}"',
      '{scheme}://hypothes.is/stream.rss?tag={tag}',
    ],
  },
  {
    key: 'tag',
    main: '{scheme}://hypothes.is/search?q=tag:"{tag}"',
    aliases: [
      '{scheme}://hypothes.is/search?q=tag:{tag}',
      '{scheme}://hypothes.is/stream?q=tag:{tag}',
    ],
    checks: { tag: spacelessRegex },
  },
])

export const hypothesis = definePageUrls(pages, {
  hosts,
  lenient: { valueCase: ['username', 'tag'], trailingSlash: true },
})
