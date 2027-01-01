import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

export const hosts = { exact: ['podster.fm', 'www.podster.fm'], tenant: ['podster.fm'] }

// A short link and the podcast's own host both redirect to the podcast's page. The id its feed
// takes is only in the page.
const pages = urlRows([
  {
    key: 'podcast',
    main: '{scheme}://podster.fm/podcasts/{podcast}{/tail*}',
    aliases: [
      '{scheme}://podster.fm/p/{podcast}{/tail*}',
      '{scheme}://{podcast}.podster.fm{/tail*}',
    ],
  },
  { key: 'home', main: '{scheme}://podster.fm{/tail*}' },
])

export const podster = definePageUrls(pages, { hosts, lenient: { textCase: true } })
