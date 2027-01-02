import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

export const hosts = { exact: ['play.pod.space', 'pod.space', 'www.pod.space', 'feed.pod.space'] }

// `pod.space` redirects each page to `play.pod.space`, and its front page to the company's site.
const pages = urlRows([
  {
    key: 'show',
    main: '{scheme}://play.pod.space/{show}',
    aliases: ['{scheme}://{host}/{show}{/tail*}'],
  },
])

export const podSpace = definePageUrls(pages, {
  hosts,
  lenient: { trailingSlash: true },
})
