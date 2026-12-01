import { defineFaviconUrls } from '../utils/favicons.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { faviconRows, feedRows, pageRows } from '../utils/rows.js'
import { dotlessRegex } from '../utils/urls.js'

const hosts = { exact: ['note.com', 'note.mu'] }

// A note name carries no dot, so a dotted segment such as robots.txt is a file of the site.
const checks = { username: dotlessRegex }

// note.mu, the old domain, redirects every feed to the same path on note.com.
const feeds = feedRows([
  { key: 'featured', main: 'https://note.com/rss', aliases: ['https://note.mu/rss'] },
  {
    key: 'hashtag',
    main: 'https://note.com/hashtag/{tag}/rss',
    aliases: ['https://note.mu/hashtag/{tag}/rss'],
  },
  {
    key: 'magazine',
    main: 'https://note.com/{username}/m/{magazine}/rss',
    aliases: ['https://note.mu/{username}/m/{magazine}/rss'],
  },
  {
    key: 'blog',
    main: 'https://note.com/{username}/rss',
    aliases: ['https://note.mu/{username}/rss'],
  },
])

// A hashtag page redirects to /tag/{tag}. A note sits under its author, as /{username}/n/{note}.
const pages = pageRows([
  {
    key: 'hashtag',
    main: '{scheme}://{host}/hashtag/{tag}{/tail*}',
    aliases: ['{scheme}://{host}/tag/{tag}{/tail*}'],
  },
  { key: 'magazine', main: '{scheme}://{host}/{username}/m/{magazine}{/tail*}' },
  { key: 'note', main: '{scheme}://{host}/{username}/n/{note}{/tail*}' },
  { key: 'home', main: '{scheme}://{host}' },
  { key: 'user', main: '{scheme}://{host}/{username}{/tail*}' },
])

const favicons = faviconRows([
  {
    key: 'api',
    main: 'https://note.com/api/v2/creators/{username}',
    isBuildOnly: true,
    pointers: ['/data/profileImageUrl'],
  },
])

export const noteFeeds = defineFeedUrls('note', feeds, { checks })

export const notePages = definePageUrls(pages, { hosts, checks })

export const noteFavicons = defineFaviconUrls('note', favicons)

export const note = definePlatform({
  hosts,
  feeds: noteFeeds,
  pages: notePages,
  favicons: noteFavicons,
})
