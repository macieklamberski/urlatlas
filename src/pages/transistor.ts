import { definePageUrls } from '../utils/pages.js'
import { urlRows } from '../utils/rows.js'

export const hosts = { tenant: ['transistor.fm'] }

const pages = urlRows([
  {
    key: 'show',
    main: '{scheme}://{slug}.{domain}{/tail*}',
    aliases: ['{scheme}://feeds.{domain}/{slug}{/tail*}'],
  },
])

export const transistor = definePageUrls(pages, { hosts })
