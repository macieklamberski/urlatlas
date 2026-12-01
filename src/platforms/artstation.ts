import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { dotlessRegex } from '../utils/urls.js'

const hosts = { exact: ['artstation.com', 'www.artstation.com'], tenant: ['artstation.com'] }

// A username carries no dot, so a dotted segment such as robots.txt is a file of the site.
const checks = { username: dotlessRegex }

// `/artwork.rss` reads before `/{username}.rss`, so the site feed never reads as a user's.
const feeds = feedRows([
  // Removal candidate: a feed of one setting the reader picks.
  { key: 'artwork', main: 'https://www.artstation.com/artwork.rss?sorting={sorting}' },
  { key: 'artwork', main: 'https://www.artstation.com/artwork.rss' },
  { key: 'portfolio', main: 'https://www.artstation.com/{username}.rss' },
])

// The home page lists the site's artwork, and a single artwork at `/artwork/{id}` names its artist
// only in the page.
const pages = pageRows([
  { key: 'project', main: 'https://artstation.com/artwork/{artworkId}{/tail*}' },
  { key: 'artwork', main: 'https://artstation.com/artwork' },
  { key: 'artwork', main: 'https://artstation.com' },
  { key: 'profile', main: 'https://{username}.artstation.com{/tail*}' },
  { key: 'profile', main: 'https://artstation.com/{username}{/tail*}' },
])

export const artstationFeeds = defineFeedUrls('artstation', feeds, { checks })

export const artstationPages = definePageUrls(pages, { checks })

export const artstation = definePlatform({
  hosts,
  feeds: artstationFeeds,
  pages: artstationPages,
})
