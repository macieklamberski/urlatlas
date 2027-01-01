import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

// A portlet adds its own path behind `/-/` to the page it sits on. A page that shows one names it
// only in the markup, and a blog post or an opened article names it in its address.
const pages = urlRows([
  {
    key: 'asset-publisher',
    main: '{scheme}://{host}{/page*}/-/asset_publisher/{instanceId}',
    aliases: [
      '{scheme}://{host}{/page*}/-/asset_publisher/{instanceId}/rss',
      '{scheme}://{host}{/page*}/-/asset_publisher/{instanceId}/rss;jsessionid={sessionId}',
      '{scheme}://{host}{/page*}/-/asset_publisher/{instanceId}/content/{article}',
    ],
  },
  {
    key: 'blogs',
    main: '{scheme}://{host}{/page*}/-/blogs',
    aliases: [
      '{scheme}://{host}{/page*}/-/blogs/rss',
      '{scheme}://{host}{/page*}/-/blogs/rss;jsessionid={sessionId}',
      '{scheme}://{host}{/page*}/-/blogs/{post}',
    ],
  },
  { key: 'page', main: '{scheme}://{host}{/page*}' },
  { key: 'home', main: '{scheme}://{host}' },
])

export const liferay = definePageUrls(pages, { lenient: { trailingSlash: true } })
