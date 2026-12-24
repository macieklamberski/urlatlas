import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

export const hosts = { tenant: ['fireside.fm'] }

// The feed host names the show in its path. A tag page has a feed of the episodes with that tag.
const pages = urlRows([
  {
    key: 'podcast',
    main: '{scheme}://{slug}.{domain}/tags/{tag}',
    aliases: ['{scheme}://{slug}.{domain}/tags/{tag}/rss'],
  },
  {
    key: 'podcast',
    main: '{scheme}://{slug}.{domain}{/tail*}',
    aliases: ['{scheme}://feeds.{domain}/{slug}{/tail*}'],
  },
])

export const fireside = definePageUrls(pages, {
  hosts,
  lenient: { trailingSlash: true, textCase: true },
})
