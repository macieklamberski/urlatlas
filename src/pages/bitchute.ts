import { definePageUrls } from '../utils/pages.js'
import { urlRows } from '../utils/rows.js'

export const hosts = { exact: ['bitchute.com', 'www.bitchute.com', 'old.bitchute.com'] }

// A feed URL reads as its channel. api.bitchute.com serves the feeds and no page.
const pages = urlRows([
  {
    key: 'channel',
    main: '{scheme}://www.bitchute.com/channel/{channel}{/tail*}',
    aliases: [
      '{scheme}://www.bitchute.com/feeds/rss/channel/{channel}{/tail*}',
      '{scheme}://api.bitchute.com/feeds/rss/channel/{channel}{/tail*}',
    ],
  },
  {
    key: 'channel',
    main: '{scheme}://old.bitchute.com/channel/{channel}{/tail*}',
    aliases: ['{scheme}://old.bitchute.com/feeds/rss/channel/{channel}{/tail*}'],
  },
])

export const bitchute = definePageUrls(pages, { lenient: { textCase: true } })
