import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'

const hosts = {
  exact: ['buttondown.com', 'www.buttondown.com', 'buttondown.email', 'www.buttondown.email'],
}

// The legacy buttondown.email host redirects each feed to the same path on buttondown.com.
const feeds = feedRows([
  {
    key: 'newsletter',
    main: 'https://buttondown.com/{username}/rss',
    aliases: ['https://buttondown.email/{username}/rss'],
  },
])

const pages = pageRows([
  {
    key: 'newsletter',
    main: 'https://buttondown.com/{username}{/tail*}',
    aliases: ['https://buttondown.email/{username}{/tail*}'],
  },
])

export const buttondownFeeds = defineFeedUrls('buttondown', feeds)

export const buttondownPages = definePageUrls(pages)

export const buttondown = definePlatform({
  hosts,
  feeds: buttondownFeeds,
  pages: buttondownPages,
})
