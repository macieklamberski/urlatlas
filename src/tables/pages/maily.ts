import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

export const hosts = { exact: ['maily.so'] }

const pages = urlRows([
  {
    key: 'newsletter',
    main: '{scheme}://maily.so/{newsletter}',
    aliases: ['{scheme}://maily.so/{newsletter}{/tail*}'],
  },
])

export const maily = definePageUrls(pages, {
  hosts,
  lenient: { valueCase: ['newsletter'], trailingSlash: true },
})
