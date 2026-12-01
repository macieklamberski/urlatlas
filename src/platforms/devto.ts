import { defineFaviconUrls } from '../utils/favicons.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { faviconRows, feedRows, pageRows } from '../utils/rows.js'

const hosts = { exact: ['dev.to', 'www.dev.to'] }

// An owner, a user or an organization, is named in letters, digits, underscores and hyphens.
const ownerRegex = /^[a-z0-9_-]+$/i

const checks = { owner: ownerRegex }

// `/feed/latest` reads before `/feed/{owner}`, so a user named latest reads as the latest feed.
// `/rss` serves the same channel as `/feed`, which the page links, so its row only claims.
const feeds = feedRows([
  { key: 'community', main: 'https://dev.to/feed', aliases: ['https://dev.to/rss'] },
  { key: 'latest', main: 'https://dev.to/feed/latest' },
  { key: 'tag', main: 'https://dev.to/feed/tag/{tag}' },
  { key: 'posts', main: 'https://dev.to/feed/{owner}' },
])

// An article sits under its author, a user or an organization, so any deeper page is the owner's.
const pages = pageRows([
  { key: 'home', main: 'https://dev.to' },
  { key: 'latest', main: 'https://dev.to/latest' },
  { key: 'tag', main: 'https://dev.to/t/{tag}{/tail*}' },
  { key: 'profile', main: 'https://dev.to/{owner}{/tail*}' },
])

// An organization's name answers 404 from the users API, and the organizations API has it.
const favicons = faviconRows([
  {
    key: 'api',
    main: 'https://dev.to/api/users/by_username?url={owner}',
    isBuildOnly: true,
    variant: 'user',
    pointers: ['/profile_image'],
  },
  {
    key: 'api',
    main: 'https://dev.to/api/organizations/{owner}',
    isBuildOnly: true,
    variant: 'organization',
    pointers: ['/profile_image'],
  },
])

export const devtoFeeds = defineFeedUrls('devto', feeds, {
  checks,
  lenient: { trailingSlash: true },
})

export const devtoPages = definePageUrls(pages, { checks, lenient: { trailingSlash: true } })

export const devtoFavicons = defineFaviconUrls('devto', favicons)

export const devto = definePlatform({
  hosts,
  feeds: devtoFeeds,
  pages: devtoPages,
  favicons: devtoFavicons,
})
