import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

export const hosts = { exact: ['postype.com', 'www.postype.com'], tenant: ['postype.com'] }

// A channel's own page and its feed, and under it a post or a tab of the channel. A channel also
// sits on its own subdomain.
const pages = urlRows([
  {
    key: 'channel',
    main: '{scheme}://www.postype.com/@{channel}',
    aliases: ['{scheme}://www.postype.com/@{channel}/rss'],
  },
  { key: 'post', main: '{scheme}://www.postype.com/@{channel}{/tail*}' },
  { key: 'subdomain', main: '{scheme}://{channel}.{domain}{/tail*}' },
])

export const postype = definePageUrls(pages, {
  hosts: { tenant: hosts.tenant },
  lenient: { trailingSlash: true },
})
