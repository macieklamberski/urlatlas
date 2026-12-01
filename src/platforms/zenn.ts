import { defineFaviconUrls } from '../utils/favicons.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { faviconRows, feedRows, pageRows } from '../utils/rows.js'

const hosts = { exact: ['zenn.dev', 'www.zenn.dev'] }

// A user's feed lists only the posts on their own page. With `all=1` it adds their posts in
// publications.
const feeds = feedRows([
  { key: 'topic', main: 'https://zenn.dev/topics/{topic}/feed' },
  { key: 'publication', main: 'https://zenn.dev/p/{publication}/feed' },
  { key: 'posts', main: 'https://zenn.dev/{username}/feed' },
  { key: 'all-posts', main: 'https://zenn.dev/{username}/feed?all=1' },
  { key: 'trending', main: 'https://zenn.dev/feed' },
])

// A second segment under a user is one of their articles, books or scraps.
const pages = pageRows([
  { key: 'topic', main: 'https://zenn.dev/topics/{topic}{/tail*}' },
  { key: 'publication', main: 'https://zenn.dev/p/{publication}{/tail*}' },
  { key: 'home', main: 'https://zenn.dev' },
  { key: 'user', main: 'https://zenn.dev/{username}' },
  { key: 'post', main: 'https://zenn.dev/{username}{/tail*}' },
])

// Zenn serves its own logo for a missing profile and a generic topic.png for a topic without an
// image, both under /images/, and serves the logo under /Images/ too. Uploaded icons live under
// /user-upload/.
const favicons = faviconRows([
  {
    key: 'placeholder',
    main: 'https://static.zenn.studio/images{/path*}',
    aliases: ['https://static.zenn.studio/Images{/path*}'],
  },
  { key: 'placeholder', main: 'https://zenn.dev/images{/path*}' },
])

export const zennFeeds = defineFeedUrls('zenn', feeds)

export const zennPages = definePageUrls(pages)

export const zennFavicons = defineFaviconUrls('zenn', favicons)

export const zenn = definePlatform({
  hosts,
  feeds: zennFeeds,
  pages: zennPages,
  favicons: zennFavicons,
})
