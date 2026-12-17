import { definePageUrls } from '../utils/pages.js'
import { urlRows } from '../utils/rows.js'

export const hosts = { tenant: ['podbean.com'] }

// The feed hosts serve every show by path, so their labels name no show.
const pages = urlRows([
  {
    key: 'feedHost',
    main: 'https://feed.podbean.com{/tail*}',
    aliases: ['https://feedsrc.podbean.com{/tail*}'],
  },
  { key: 'podcast', main: 'https://{show}.podbean.com{/tail*}' },
])

export const podbean = definePageUrls(pages, { hosts })
