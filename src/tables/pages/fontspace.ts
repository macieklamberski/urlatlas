import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'
import { digitsRegex } from '../../utils/urls.js'

export const hosts = { exact: ['www.fontspace.com'] }

const checks = { fontId: digitsRegex }

// The font row keeps a font from reading as a designer.
const pages = urlRows([
  {
    key: 'latest',
    main: '{scheme}://www.fontspace.com/new/fonts',
    aliases: ['{scheme}://www.fontspace.com/rss'],
  },
  { key: 'font', main: '{scheme}://www.fontspace.com/{slug}-font-f{fontId}' },
  {
    key: 'designer',
    main: '{scheme}://www.fontspace.com/{designer}',
    aliases: ['{scheme}://www.fontspace.com/{designer}/~rss'],
  },
  {
    key: 'home',
    main: '{scheme}://www.fontspace.com/',
    aliases: ['{scheme}://www.fontspace.com{/tail*}'],
  },
])

export const fontspace = definePageUrls(pages, {
  checks,
  lenient: { trailingSlash: true, valueCase: ['designer'] },
})
