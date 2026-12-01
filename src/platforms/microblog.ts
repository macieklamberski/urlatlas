import { defineFaviconUrls } from '../utils/favicons.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { faviconRows, feedRows, pageRows } from '../utils/rows.js'

const hosts = { tenant: ['micro.blog'] }

const feeds = feedRows([
  {
    key: 'category',
    main: '{scheme}://{host}/categories/{category}/feed.xml',
    format: 'rss',
  },
  {
    key: 'category',
    main: '{scheme}://{host}/categories/{category}/feed.json',
    format: 'json',
  },
  { key: 'archive', main: '{scheme}://{host}/archive/index.json' },
  { key: 'photos', main: '{scheme}://{host}/photos/index.json' },
  {
    key: 'posts',
    main: '{scheme}://{host}/feed.xml',
    format: 'rss',
    aliases: [
      // replies.xml redirects to feed.xml, so a stored one is the posts feed.
      '{scheme}://{host}/replies.xml',
    ],
  },
  { key: 'posts', main: '{scheme}://{host}/feed.json', format: 'json' },
  { key: 'podcast', main: '{scheme}://{host}/podcast.xml', format: 'rss' },
  { key: 'podcast', main: '{scheme}://{host}/podcast.json', format: 'json' },
])

const pages = pageRows([
  { key: 'category', main: '{scheme}://{username}.{domain}/categories/{category}{/tail*}' },
  { key: 'archive', main: '{scheme}://{username}.{domain}/archive{/tail*}' },
  { key: 'photos', main: '{scheme}://{username}.{domain}/photos{/tail*}' },
  { key: 'blog', main: '{scheme}://{username}.{domain}{/tail*}' },
])

const favicons = faviconRows([{ key: 'icon', main: 'https://micro.blog/{username}/avatar.jpg' }])

export const microblogFeeds = defineFeedUrls('microblog', feeds, { hosts })

export const microblogPages = definePageUrls(pages, { hosts })

export const microblogFavicons = defineFaviconUrls('microblog', favicons)

export const microblog = definePlatform({
  hosts,
  feeds: microblogFeeds,
  pages: microblogPages,
  favicons: microblogFavicons,
})
