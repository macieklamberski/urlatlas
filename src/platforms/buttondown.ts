import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'

const hosts = {
  exact: ['buttondown.com', 'www.buttondown.com', 'buttondown.email', 'www.buttondown.email'],
}

// The legacy buttondown.email host redirects each feed to the same path on buttondown.com.
const feeds = defineFeedUrls('buttondown', [
  {
    key: 'newsletter',
    main: 'https://buttondown.com/{username}/rss',
    aliases: ['https://buttondown.email/{username}/rss'],
  },
])

export const buttondown = {
  hosts,
  feeds,
} satisfies Platform
