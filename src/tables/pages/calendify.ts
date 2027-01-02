import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

export const hosts = { exact: ['calendify.com'] }

const pages = urlRows([
  {
    key: 'calendar',
    main: '{scheme}://calendify.com/@{username}/{calendar}',
    aliases: [
      '{scheme}://calendify.com/@{username}/{calendar}/atom',
      '{scheme}://calendify.com/@{username}/{calendar}/rss',
      '{scheme}://calendify.com/@{username}/{calendar}{/tail*}',
    ],
  },
  { key: 'user', main: '{scheme}://calendify.com/@{username}' },
  { key: 'home', main: '{scheme}://calendify.com{/tail*}' },
])

export const calendify = definePageUrls(pages, {
  hosts,
  lenient: { valueCase: ['username', 'calendar'], trailingSlash: true },
})
