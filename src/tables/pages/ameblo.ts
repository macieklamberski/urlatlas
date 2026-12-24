import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

export const hosts = { exact: ['ameblo.jp', 'www.ameblo.jp'] }

// An embed route names the blog behind the route, as a reblog card and an image page do.
const pages = urlRows([
  { key: 'blog', main: '{scheme}://{host}/s/embed/reblog-card/{username}/entry-{entry}.html' },
  { key: 'blog', main: '{scheme}://{host}/p/embed/{username}/image-{image}.html' },
  { key: 'blog', main: '{scheme}://{host}/{username}{/tail*}' },
])

export const ameblo = definePageUrls(pages, { hosts, lenient: { textCase: true } })
