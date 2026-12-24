import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

export const hosts = { exact: ['togetter.com', 'www.togetter.com', 'posfie.com'] }

const pages = urlRows([
  { key: 'user', main: '{scheme}://togetter.com/id/{username}{/tail*}' },
  // A curator's summaries moved to posfie.com. Each feed URL of the curator reads as this page.
  {
    key: 'user',
    main: '{scheme}://posfie.com/@{username}',
    aliases: ['{scheme}://posfie.com/@{username}/rss', '{scheme}://togetter.com/rss/id/{username}'],
  },
  { key: 'recent', main: '{scheme}://togetter.com/recent{/tail*}' },
  { key: 'home', main: '{scheme}://togetter.com{/tail*}' },
])

export const togetter = definePageUrls(pages, { lenient: { textCase: true } })
