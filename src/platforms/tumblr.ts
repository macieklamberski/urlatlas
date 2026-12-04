import { defineTable } from 'urlmason'
import { defineFaviconUrls } from '../utils/favicons.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { faviconRows, feedRows, pageRows } from '../utils/rows.js'
import { alphanumericOrHyphenRegex, digitsRegex } from '../utils/urls.js'

const hosts = { exact: ['tumblr.com', 'www.tumblr.com'], tenant: ['tumblr.com'] }

// A blog name is one host label of letters, digits and hyphens.
const checks = { blog: alphanumericOrHyphenRegex }

// `?format=rss` holds the posts as the theme renders them, `/podcast` the audio posts. Both
// answer a plain request with a browser check. `/podcast/rss` is a spelling of the podcast.
const feeds = feedRows([
  { key: 'tag', main: '{scheme}://{blog}.tumblr.com/tagged/{tag}/rss' },
  { key: 'posts', main: '{scheme}://{blog}.tumblr.com/rss' },
  { key: 'theme-posts', main: '{scheme}://{blog}.tumblr.com/?format=rss' },
  {
    key: 'podcast',
    main: '{scheme}://{blog}.tumblr.com/podcast',
    aliases: ['{scheme}://{blog}.tumblr.com/podcast/rss'],
  },
])

// www.tumblr.com shows a blog at /{blog} and at the legacy /blog/view/{blog}, and its tagged posts
// at /{blog}/tagged/{tag}.
const pages = pageRows([
  { key: 'blog', main: '{scheme}://tumblr.com/blog/view/{blog}{/tail*}' },
  { key: 'tag', main: '{scheme}://tumblr.com/{blog}/tagged/{tag}{/tail*}' },
  { key: 'blog', main: '{scheme}://tumblr.com/{blog}{/tail*}' },
  { key: 'tag', main: '{scheme}://{blog}.tumblr.com/tagged/{tag}{/tail*}' },
  { key: 'blog', main: '{scheme}://{blog}.tumblr.com{/tail*}' },
])

// A blog key in a post frame is written `t:` and the key, and `T:` frames another page. The bare
// key the older frame wrote names the same post, but its player adds the prefix, which no row
// writes.
const blogKeyRegex = /^t:.+$/

const embedChecks = { blogKey: blogKeyRegex, postId: digitsRegex }

// The post frame answers with or without its `/v2`, and `/v2/` answers 404.
const embeds = pageRows([
  {
    key: 'post',
    main: 'https://embed.tumblr.com/embed/post/{blogKey}/{postId}/v2',
    aliases: ['https://embed.tumblr.com/embed/post/{blogKey}/{postId}'],
  },
])

// A frame keeps no parameter.
const embedOptions = {
  checks: embedChecks,
  isQueryKept: false,
}

const favicons = faviconRows([
  { key: 'icon', main: 'https://api.tumblr.com/v2/blog/{blog}/avatar/512' },
])

export const tumblr = definePlatform({
  hosts,
  feeds: defineFeedUrls('tumblr', feeds, {
    hosts: { tenant: hosts.tenant },
    checks,
    lenient: { trailingSlash: true },
  }),
  pages: definePageUrls(pages, {
    hosts: { tenant: hosts.tenant },
    checks,
    lenient: { textCase: true },
  }),
  embeds: /* @__PURE__ */ defineTable(embeds, embedOptions),
  favicons: defineFaviconUrls('tumblr', favicons),
})
