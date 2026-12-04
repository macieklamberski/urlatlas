import { defineTable, type UrlTableOptions } from 'urlmason'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { digitsRegex } from '../utils/urls.js'

// A blog is one label under fc2.net.
const hosts = { tenant: ['fc2.net'] }

// A blog on fc2.com is one label under blog.fc2.com or a numbered blog{n}.fc2.com.
const blogDomainRegex = /^blog\d*\.fc2\.com$/i

// A category is named by its number, as in /blog-category-12.html, and so is a later page of it.
const checks = { category: digitsRegex, pageNumber: digitsRegex }

const options: UrlTableOptions = { hosts: { tenant: [...hosts.tenant, blogDomainRegex] } }

const feeds = feedRows([
  { key: 'posts', main: '{scheme}://{host}/?xml' },
  { key: 'comments', main: '{scheme}://{host}/?xml&comment' },
  { key: 'trackbacks', main: '{scheme}://{host}/?xml&trackback' },
  // The posts narrowed to one category or one tag. Their pages link only the posts feed.
  { key: 'category', main: '{scheme}://{host}/?xml&category={category}' },
  { key: 'tag', main: '{scheme}://{host}/?xml&utag={tag}' },
])

// A category page and its later pages, /blog-category-{n}.html and /blog-category-{n}-{page}.html.
// A tag page names its tag in `tag`, on any path.
const pages = pageRows([
  {
    key: 'category',
    main: '{scheme}://{host}/blog-category-{category}.html',
    aliases: ['{scheme}://{host}/blog-category-{category}-{pageNumber}.html'],
  },
  { key: 'tag', main: '{scheme}://{host}{/tail*}?tag={tag}' },
  { key: 'blog', main: '{scheme}://{host}{/tail*}' },
])

// FC2 Video's player plays a video by its content id. It answers the route words in any case, and
// a URL without the trailing slash answers 302 to an error page, so the main URL writes the slash.
// The retired Flash player named the same content id in `i`, and old posts still carry it.
const embeds = pageRows([
  {
    key: 'video',
    main: 'https://video.fc2.com/embed/player/{videoId}/',
    aliases: [
      '{scheme}://video.fc2.com/embed/player/{videoId}/',
      '{scheme}://video.fc2.com/flv2.swf?i={videoId}',
    ],
  },
])

// A player keeps no parameter its rows do not name.
const embedOptions = {
  isQueryKept: false,
  lenient: { slashRun: true, textCase: true, trailingSlash: true },
}

export const fc2 = definePlatform({
  hosts,
  feeds: defineFeedUrls('fc2', feeds, { ...options, checks }),
  pages: definePageUrls(pages, { ...options, checks, lenient: { textCase: true } }),
  embeds: /* @__PURE__ */ defineTable(embeds, embedOptions),
})
