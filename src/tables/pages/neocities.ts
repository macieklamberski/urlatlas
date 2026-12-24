import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

export const hosts = { exact: ['neocities.org', 'www.neocities.org'], tenant: ['neocities.org'] }

// A site's profile and its feed sit on the apex, and the site itself on its own subdomain.
const pages = urlRows([
  {
    key: 'site',
    main: '{scheme}://neocities.org/site/{username}{/tail*}',
    aliases: ['{scheme}://neocities.org/site/{username}.rss'],
  },
  { key: 'site', main: '{scheme}://{username}.neocities.org{/tail*}' },
])

export const neocities = definePageUrls(pages, { hosts, lenient: { textCase: true } })
