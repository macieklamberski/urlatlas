import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

export const hosts = { tenant: ['prose.sh'] }

// The apex lists the posts of every blog. A blog narrows its posts to a tag by the `tag` query.
const pages = urlRows([
  { key: 'home', main: '{scheme}://prose.sh{/tail*}' },
  { key: 'tag', main: '{scheme}://{username}.{domain}{/tail*}?tag={tag}' },
  { key: 'blog', main: '{scheme}://{username}.{domain}{/tail*}' },
])

export const prose = definePageUrls(pages, {
  hosts,
  isWwwTenant: true,
  lenient: { textCase: true },
})
