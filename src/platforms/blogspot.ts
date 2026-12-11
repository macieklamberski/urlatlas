import { parseUrl } from 'trousse'
import type { UrlTableOptions } from 'urlmason'
import type { FeedUrlTable } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, urlRows } from '../utils/rows.js'
import { defineTable } from '../utils/tables.js'
import { digitsRegex, getBrandDomainCheck } from '../utils/urls.js'
import { altFeedQuery, blogger, feedQuery } from './blogger.js'

// blogspot.com and Blogger's country domains like .co.uk, .com.br and .de, which redirect to
// blogspot.com and still serve feeds.
const hosts = { tenant: [getBrandDomainCheck('blogspot')] }

const blogIdPathRegex = /^\/feeds\/[^/]+\//i

type HintTable = Pick<FeedUrlTable, 'getFeedHint'>

// Blogger serves a blog's feeds under its id on www.blogger.com too, where the path after the id
// names the feed as it does on the blog's own host.
const withBloggerFeedHint = <Table extends HintTable>(table: Table): Table => {
  return {
    ...table,
    getFeedHint: (url, options) => {
      const hint = table.getFeedHint(url, options)
      const parsedUrl = parseUrl(url)

      if (hint) {
        return hint
      }

      if (!parsedUrl || !blogger.feeds.readUrl(url, options)) {
        return
      }

      const path = parsedUrl.pathname.replace(blogIdPathRegex, '/feeds/')

      return table.getFeedHint(`https://blog.blogspot.com${path}${parsedUrl.search}`, options)
    },
  }
}

const options: UrlTableOptions = {
  hosts,
  isQueryKept: false,
  lenient: { tenantWww: true },
}

// A post path names its year and month in digits.
const checks = { year: digitsRegex, month: digitsRegex }

// A blog serves every feed on blogspot.com over https, and the certificate does not cover `www`
// in front of its name. Blogger serves the posts feed at /feeds/posts/full, /atom.xml and
// /rss.xml too, the comments feed at /feeds/comments/full, and the default feed with `alt=atom`.
const feeds = feedRows([
  {
    key: 'posts',
    main: `https://{blog}.blogspot.com/feeds/posts/default${feedQuery}`,
    format: 'atom',
    aliases: [
      `{scheme}://{blog}.{domain}/feeds/posts/default${feedQuery}`,
      `{scheme}://{blog}.{domain}/feeds/posts/default?alt=atom${altFeedQuery}`,
      `{scheme}://{blog}.{domain}/feeds/posts/full${feedQuery}`,
      `{scheme}://{blog}.{domain}/feeds/posts/full?alt=atom${altFeedQuery}`,
      `{scheme}://{blog}.{domain}/atom.xml${feedQuery}`,
      `{scheme}://{blog}.{domain}/atom.xml?alt=atom${altFeedQuery}`,
    ],
  },
  {
    key: 'posts',
    main: `https://{blog}.blogspot.com/feeds/posts/default?alt=rss${altFeedQuery}`,
    format: 'rss',
    aliases: [
      `{scheme}://{blog}.{domain}/feeds/posts/default?alt=rss${altFeedQuery}`,
      `{scheme}://{blog}.{domain}/feeds/posts/full?alt=rss${altFeedQuery}`,
      `{scheme}://{blog}.{domain}/rss.xml${feedQuery}`,
      `{scheme}://{blog}.{domain}/rss.xml?alt=atom${altFeedQuery}`,
    ],
  },
  {
    key: 'posts-summary',
    main: `https://{blog}.blogspot.com/feeds/posts/summary${feedQuery}`,
    format: 'atom',
    aliases: [
      `{scheme}://{blog}.{domain}/feeds/posts/summary${feedQuery}`,
      `{scheme}://{blog}.{domain}/feeds/posts/summary?alt=atom${altFeedQuery}`,
    ],
  },
  {
    key: 'posts-summary',
    main: `https://{blog}.blogspot.com/feeds/posts/summary?alt=rss${altFeedQuery}`,
    format: 'rss',
    aliases: [`{scheme}://{blog}.{domain}/feeds/posts/summary?alt=rss${altFeedQuery}`],
  },
  {
    key: 'comments',
    main: `https://{blog}.blogspot.com/feeds/comments/default${feedQuery}`,
    format: 'atom',
    aliases: [
      `{scheme}://{blog}.{domain}/feeds/comments/default${feedQuery}`,
      `{scheme}://{blog}.{domain}/feeds/comments/default?alt=atom${altFeedQuery}`,
      `{scheme}://{blog}.{domain}/feeds/comments/full${feedQuery}`,
      `{scheme}://{blog}.{domain}/feeds/comments/full?alt=atom${altFeedQuery}`,
    ],
  },
  {
    key: 'comments',
    main: `https://{blog}.blogspot.com/feeds/comments/default?alt=rss${altFeedQuery}`,
    format: 'rss',
    aliases: [`{scheme}://{blog}.{domain}/feeds/comments/default?alt=rss${altFeedQuery}`],
  },
  {
    key: 'comments-summary',
    main: `https://{blog}.blogspot.com/feeds/comments/summary${feedQuery}`,
    format: 'atom',
    aliases: [
      `{scheme}://{blog}.{domain}/feeds/comments/summary${feedQuery}`,
      `{scheme}://{blog}.{domain}/feeds/comments/summary?alt=atom${altFeedQuery}`,
    ],
  },
  {
    key: 'comments-summary',
    main: `https://{blog}.blogspot.com/feeds/comments/summary?alt=rss${altFeedQuery}`,
    format: 'rss',
    aliases: [`{scheme}://{blog}.{domain}/feeds/comments/summary?alt=rss${altFeedQuery}`],
  },
  {
    key: 'post-comments',
    main: `https://{blog}.blogspot.com/feeds/{postId}/comments/default${feedQuery}`,
    format: 'atom',
    aliases: [
      `{scheme}://{blog}.{domain}/feeds/{postId}/comments/default${feedQuery}`,
      `{scheme}://{blog}.{domain}/feeds/{postId}/comments/default?alt=atom${altFeedQuery}`,
    ],
  },
  {
    key: 'post-comments',
    main: `https://{blog}.blogspot.com/feeds/{postId}/comments/default?alt=rss${altFeedQuery}`,
    format: 'rss',
    aliases: [`{scheme}://{blog}.{domain}/feeds/{postId}/comments/default?alt=rss${altFeedQuery}`],
  },
  // Several labels, as `/-/{a}/{b}`, give the posts carrying all of them.
  {
    key: 'label',
    main: `https://{blog}.blogspot.com/feeds/posts/default/-{/labels*}${feedQuery}`,
    format: 'atom',
    aliases: [
      `{scheme}://{blog}.{domain}/feeds/posts/default/-{/labels*}${feedQuery}`,
      `{scheme}://{blog}.{domain}/feeds/posts/default/-{/labels*}?alt=atom${altFeedQuery}`,
    ],
  },
  {
    key: 'label',
    main: `https://{blog}.blogspot.com/feeds/posts/default/-{/labels*}?alt=rss${altFeedQuery}`,
    format: 'rss',
    aliases: [`{scheme}://{blog}.{domain}/feeds/posts/default/-{/labels*}?alt=rss${altFeedQuery}`],
  },
  {
    key: 'label-summary',
    main: `https://{blog}.blogspot.com/feeds/posts/summary/-{/labels*}${feedQuery}`,
    format: 'atom',
    aliases: [
      `{scheme}://{blog}.{domain}/feeds/posts/summary/-{/labels*}${feedQuery}`,
      `{scheme}://{blog}.{domain}/feeds/posts/summary/-{/labels*}?alt=atom${altFeedQuery}`,
    ],
  },
  {
    key: 'label-summary',
    main: `https://{blog}.blogspot.com/feeds/posts/summary/-{/labels*}?alt=rss${altFeedQuery}`,
    format: 'rss',
    aliases: [`{scheme}://{blog}.{domain}/feeds/posts/summary/-{/labels*}?alt=rss${altFeedQuery}`],
  },
  // A blog on its own domain has no blog name and is known only by its page's markup.
  {
    key: 'posts',
    main: `{scheme}://{host}/feeds/posts/default${feedQuery}`,
    format: 'atom',
    isBuildOnly: true,
  },
  {
    key: 'posts',
    main: `{scheme}://{host}/feeds/posts/default?alt=rss${altFeedQuery}`,
    format: 'rss',
    isBuildOnly: true,
  },
  {
    key: 'posts-summary',
    main: `{scheme}://{host}/feeds/posts/summary${feedQuery}`,
    format: 'atom',
    isBuildOnly: true,
  },
  {
    key: 'posts-summary',
    main: `{scheme}://{host}/feeds/posts/summary?alt=rss${altFeedQuery}`,
    format: 'rss',
    isBuildOnly: true,
  },
  {
    key: 'comments',
    main: `{scheme}://{host}/feeds/comments/default${feedQuery}`,
    format: 'atom',
    isBuildOnly: true,
  },
  {
    key: 'comments',
    main: `{scheme}://{host}/feeds/comments/default?alt=rss${altFeedQuery}`,
    format: 'rss',
    isBuildOnly: true,
  },
  {
    key: 'comments-summary',
    main: `{scheme}://{host}/feeds/comments/summary${feedQuery}`,
    format: 'atom',
    isBuildOnly: true,
  },
  {
    key: 'comments-summary',
    main: `{scheme}://{host}/feeds/comments/summary?alt=rss${altFeedQuery}`,
    format: 'rss',
    isBuildOnly: true,
  },
  {
    key: 'post-comments',
    main: `{scheme}://{host}/feeds/{postId}/comments/default${feedQuery}`,
    format: 'atom',
    isBuildOnly: true,
  },
  {
    key: 'post-comments',
    main: `{scheme}://{host}/feeds/{postId}/comments/default?alt=rss${altFeedQuery}`,
    format: 'rss',
    isBuildOnly: true,
  },
  // A post page on a blog's own domain links its comments feed, read on any host. A post
  // id is digits, so `/feeds/posts/comments/default` is no post.
  {
    key: 'post-comments',
    main: `{scheme}://{host}/feeds/{postId}/comments/default${feedQuery}`,
    format: 'atom',
    aliases: [`{scheme}://{host}/feeds/{postId}/comments/default?alt=atom${altFeedQuery}`],
    checks: { postId: digitsRegex },
  },
  {
    key: 'post-comments',
    main: `{scheme}://{host}/feeds/{postId}/comments/default?alt=rss${altFeedQuery}`,
    format: 'rss',
    checks: { postId: digitsRegex },
  },
  {
    key: 'label',
    main: `{scheme}://{host}/feeds/posts/default/-{/labels*}${feedQuery}`,
    format: 'atom',
    isBuildOnly: true,
  },
  {
    key: 'label',
    main: `{scheme}://{host}/feeds/posts/default/-{/labels*}?alt=rss${altFeedQuery}`,
    format: 'rss',
    isBuildOnly: true,
  },
  {
    key: 'label-summary',
    main: `{scheme}://{host}/feeds/posts/summary/-{/labels*}${feedQuery}`,
    format: 'atom',
    isBuildOnly: true,
  },
  {
    key: 'label-summary',
    main: `{scheme}://{host}/feeds/posts/summary/-{/labels*}?alt=rss${altFeedQuery}`,
    format: 'rss',
    isBuildOnly: true,
  },
])

// What holds for a feed's host holds for every page of the blog.
const sites = urlRows([
  {
    key: 'blog',
    main: 'https://{blog}.blogspot.com/{+rest}',
    aliases: ['{scheme}://{blog}.{domain}/{+rest}'],
  },
  { key: 'blog', main: 'https://{blog}.blogspot.com', aliases: ['{scheme}://{blog}.{domain}'] },
])

// A blog's host names it in its label. A blog on its own domain serves the same label and post
// paths, so those read on any host.
const pages = urlRows([
  // Blogger loads its widget script from this path on blogspot.com and custom domains alike,
  // whatever the theme.
  { key: 'asset', main: '{scheme}://www.blogger.com/static/v1/widgets{/tail*}' },
  { key: 'label', main: '{scheme}://{blog}.{domain}/search/label/{label}{/tail*}' },
  { key: 'post', main: '{scheme}://{blog}.{domain}/{year}/{month}/{slug}.html' },
  { key: 'blog', main: '{scheme}://{blog}.{domain}{/tail*}' },
  { key: 'label', main: '{scheme}://{host}/search/label/{label}{/tail*}' },
  { key: 'post', main: '{scheme}://{host}/{year}/{month}/{slug}.html' },
  { key: 'blog', main: '{scheme}://{host}{/tail*}' },
])

export const blogspot = definePlatform({
  hosts,
  feeds: withBloggerFeedHint(defineFeedUrls('blogspot', feeds, options)),
  sites: defineTable(sites, { hosts, lenient: { slashRun: true, hostWww: true, tenantWww: true } }),
  pages: definePageUrls(pages, {
    hosts,
    checks,
    lenient: { textCase: true },
  }),
})
