import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'
import { digitsRegex } from '../../utils/urls.js'

export const hosts = {
  exact: ['www.newsblur.com', 'newsblur.com'],
  tenant: ['newsblur.com'],
}

const checks = { userId: digitsRegex }

const pages = urlRows([
  {
    key: 'user',
    main: '{scheme}://{username}.newsblur.com/',
    aliases: [
      '{scheme}://www.newsblur.com/social/rss/{userId}/{username}',
      '{scheme}://www.newsblur.com/social/{userId}/{username}',
      '{scheme}://{username}.newsblur.com{/tail*}',
    ],
  },
])

export const newsblur = definePageUrls(pages, {
  hosts,
  checks,
  lenient: { trailingSlash: true },
})
