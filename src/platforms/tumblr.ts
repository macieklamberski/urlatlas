import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, urlRows } from '../utils/rows.js'
import { alphanumericOrHyphenRegex } from '../utils/urls.js'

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

// www.tumblr.com shows a blog at /{blog}, at the legacy /blog/view/{blog} and in the dashboard at
// /blog/{blog}, and its tagged posts at /{blog}/tagged/{tag}. A bare /blog/view is the login.
const pages = urlRows([
  { key: 'blog', main: '{scheme}://tumblr.com/blog/view/{blog}{/tail*}' },
  { key: 'app', main: '{scheme}://tumblr.com/blog/view', lenient: { trailingSlash: true } },
  { key: 'blog', main: '{scheme}://tumblr.com/blog/{blog}{/tail*}' },
  { key: 'tag', main: '{scheme}://tumblr.com/{blog}/tagged/{tag}{/tail*}' },
  { key: 'blog', main: '{scheme}://tumblr.com/{blog}{/tail*}' },
  { key: 'tag', main: '{scheme}://{blog}.tumblr.com/tagged/{tag}{/tail*}' },
  { key: 'blog', main: '{scheme}://{blog}.tumblr.com{/tail*}' },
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
})
