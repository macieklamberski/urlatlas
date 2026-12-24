import { definePageUrls } from '../utils/pages.js'
import { urlRows } from '../utils/rows.js'
import { digitsRegex } from '../utils/urls.js'

// A node's topics sit under `/topics/node{node}` at any root, and a user at the root itself, with
// the tabs of the profile below it. Every other page lists all topics.
const pages = urlRows([
  {
    key: 'node',
    main: '{scheme}://{host}/topics/node{node}{/tail*}',
    checks: { node: digitsRegex },
  },
  { key: 'topics', main: '{scheme}://{host}/topics{/tail*}' },
  {
    key: 'user',
    main: '{scheme}://{host}/{username}',
    aliases: [
      '{scheme}://{host}/{username}/feed',
      '{scheme}://{host}/{username}/topics',
      '{scheme}://{host}/{username}/replies',
      '{scheme}://{host}/{username}/favorites',
      '{scheme}://{host}/{username}/followers',
      '{scheme}://{host}/{username}/following',
    ],
  },
  { key: 'topics', main: '{scheme}://{host}{/tail*}' },
])

export const homeland = definePageUrls(pages, { lenient: { trailingSlash: true, textCase: true } })
