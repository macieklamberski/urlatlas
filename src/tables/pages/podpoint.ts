import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

// Both hosts serve every podcast, and every page names `podpoint.com` as its canonical host.
export const hosts = { exact: ['podpoint.com', 'media.podpoint.com'] }

// The feed of a podcast holds its id and no slug, so it reads as the home page.
const pages = urlRows([
  {
    key: 'home',
    main: '{scheme}://podpoint.com',
    aliases: [
      '{scheme}://{host}',
      '{scheme}://{host}/feed/{podcastId}{/tail*}',
      '{scheme}://{host}/index.php/feed/{podcastId}{/tail*}',
    ],
  },
  {
    key: 'podcast',
    main: '{scheme}://podpoint.com/{podcast}',
    aliases: [
      '{scheme}://{host}/index.php/{podcast}{/tail*}',
      '{scheme}://{host}/{podcast}{/tail*}',
    ],
  },
])

export const podpoint = definePageUrls(pages, { hosts, lenient: { trailingSlash: true } })
