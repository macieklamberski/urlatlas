import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

export const hosts = { exact: ['myanimelist.net', 'www.myanimelist.net'] }

// The lists, the history and the tabs under a profile are pages of their user. Any other page
// reads as the news.
const pages = urlRows([
  { key: 'featured', main: '{scheme}://myanimelist.net/featured{/tail*}' },
  { key: 'profile', main: '{scheme}://myanimelist.net/profile/{username}' },
  {
    key: 'user',
    main: '{scheme}://myanimelist.net/profile/{username}{/tail*}',
    aliases: [
      '{scheme}://myanimelist.net/animelist/{username}{/tail*}',
      '{scheme}://myanimelist.net/mangalist/{username}{/tail*}',
      '{scheme}://myanimelist.net/history/{username}{/tail*}',
    ],
  },
  { key: 'news', main: '{scheme}://myanimelist.net{/tail*}' },
])

export const myanimelist = definePageUrls(pages, {
  lenient: { trailingSlash: true, textCase: true },
})
