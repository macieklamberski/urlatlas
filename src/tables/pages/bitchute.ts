import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

export const hosts = {
  exact: ['bitchute.com', 'www.bitchute.com', 'old.bitchute.com', 'api.bitchute.com'],
}

// A feed URL reads as its channel.
const pages = urlRows([
  {
    key: 'channel',
    main: '{scheme}://{host}/channel/{channel}{/tail*}',
    aliases: ['{scheme}://{host}/feeds/rss/channel/{channel}{/tail*}'],
  },
])

export const bitchute = definePageUrls(pages, { hosts, lenient: { textCase: true } })
