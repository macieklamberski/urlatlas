import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'
import { digitsRegex } from '../../utils/urls.js'

// A node's topics sit under `/topics/node{node}` at any root, and a user at the root itself. The
// root and every other page under `/topics` list all topics.
const pages = urlRows([
  {
    key: 'node',
    main: '{scheme}://{host}/topics/node{node}{/tail*}',
    checks: { node: digitsRegex },
  },
  { key: 'topics', main: '{scheme}://{host}/topics{/tail*}' },
  {
    key: 'user',
    main: '{scheme}://{host}/{username}{/tail*}',
    aliases: ['{scheme}://{host}/{username}/feed'],
  },
  { key: 'topics', main: '{scheme}://{host}/' },
])

export const homeland = definePageUrls(pages, { lenient: { textCase: true } })
