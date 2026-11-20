import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { defineUrls } from '../utils/tables.js'
import { feedParams, withDefaultAltDropped } from './blogger.js'

// blogspot.com and Blogger's country domains like .co.uk, .com.br and .de, which redirect to
// blogspot.com and still serve feeds.
const hosts = { tenants: [/^blogspot\.(?:com|(?:co|com)\.[a-z]{2}|[a-z]{2})$/] }

// Every host a row of the feeds table is on.
const feedHostRegex = /\.blogspot\.[a-z.]+$/

// A blog serves every feed on blogspot.com over https, and the certificate does not cover `www`
// in front of its name. Blogger serves the posts feed at /feeds/posts/full, /atom.xml and
// /rss.xml too, and the comments feed at /feeds/comments/full.
const feeds = defineFeedUrls(
  'blogspot',
  [
    {
      key: 'posts',
      main: 'https://{blog}.blogspot.com/feeds/posts/default',
      format: 'atom',
      aliases: [
        '{scheme}://{blog}.{domain}/feeds/posts/default',
        '{scheme}://{blog}.{domain}/feeds/posts/full',
        '{scheme}://{blog}.{domain}/atom.xml',
      ],
    },
    {
      key: 'posts',
      main: 'https://{blog}.blogspot.com/feeds/posts/default?alt=rss',
      format: 'rss',
      aliases: [
        '{scheme}://{blog}.{domain}/feeds/posts/default?alt=rss',
        '{scheme}://{blog}.{domain}/feeds/posts/full?alt=rss',
        '{scheme}://{blog}.{domain}/rss.xml',
      ],
    },
    {
      key: 'posts-summary',
      main: 'https://{blog}.blogspot.com/feeds/posts/summary',
      format: 'atom',
      aliases: ['{scheme}://{blog}.{domain}/feeds/posts/summary'],
    },
    {
      key: 'posts-summary',
      main: 'https://{blog}.blogspot.com/feeds/posts/summary?alt=rss',
      format: 'rss',
      aliases: ['{scheme}://{blog}.{domain}/feeds/posts/summary?alt=rss'],
    },
    {
      key: 'comments',
      main: 'https://{blog}.blogspot.com/feeds/comments/default',
      format: 'atom',
      aliases: [
        '{scheme}://{blog}.{domain}/feeds/comments/default',
        '{scheme}://{blog}.{domain}/feeds/comments/full',
      ],
    },
    {
      key: 'comments',
      main: 'https://{blog}.blogspot.com/feeds/comments/default?alt=rss',
      format: 'rss',
      aliases: ['{scheme}://{blog}.{domain}/feeds/comments/default?alt=rss'],
    },
    {
      key: 'comments-summary',
      main: 'https://{blog}.blogspot.com/feeds/comments/summary',
      format: 'atom',
      aliases: ['{scheme}://{blog}.{domain}/feeds/comments/summary'],
    },
    {
      key: 'comments-summary',
      main: 'https://{blog}.blogspot.com/feeds/comments/summary?alt=rss',
      format: 'rss',
      aliases: ['{scheme}://{blog}.{domain}/feeds/comments/summary?alt=rss'],
    },
    {
      key: 'post-comments',
      main: 'https://{blog}.blogspot.com/feeds/{postId}/comments/default',
      format: 'atom',
      aliases: ['{scheme}://{blog}.{domain}/feeds/{postId}/comments/default'],
    },
    {
      key: 'post-comments',
      main: 'https://{blog}.blogspot.com/feeds/{postId}/comments/default?alt=rss',
      format: 'rss',
      aliases: ['{scheme}://{blog}.{domain}/feeds/{postId}/comments/default?alt=rss'],
    },
    // Several labels, as `/-/{a}/{b}`, give the posts carrying all of them.
    {
      key: 'label',
      main: 'https://{blog}.blogspot.com/feeds/posts/default/-/{labels*}',
      format: 'atom',
      aliases: ['{scheme}://{blog}.{domain}/feeds/posts/default/-/{labels*}'],
    },
    {
      key: 'label',
      main: 'https://{blog}.blogspot.com/feeds/posts/default/-/{labels*}?alt=rss',
      format: 'rss',
      aliases: ['{scheme}://{blog}.{domain}/feeds/posts/default/-/{labels*}?alt=rss'],
    },
    {
      key: 'label-summary',
      main: 'https://{blog}.blogspot.com/feeds/posts/summary/-/{labels*}',
      format: 'atom',
      aliases: ['{scheme}://{blog}.{domain}/feeds/posts/summary/-/{labels*}'],
    },
    {
      key: 'label-summary',
      main: 'https://{blog}.blogspot.com/feeds/posts/summary/-/{labels*}?alt=rss',
      format: 'rss',
      aliases: ['{scheme}://{blog}.{domain}/feeds/posts/summary/-/{labels*}?alt=rss'],
    },
    // A blog on its own domain has no blog name and is known only by its page's markup.
    {
      key: 'posts',
      main: '{scheme}://{host}/feeds/posts/default',
      format: 'atom',
      isBuildOnly: true,
    },
    {
      key: 'posts',
      main: '{scheme}://{host}/feeds/posts/default?alt=rss',
      format: 'rss',
      isBuildOnly: true,
    },
    {
      key: 'posts-summary',
      main: '{scheme}://{host}/feeds/posts/summary',
      format: 'atom',
      isBuildOnly: true,
    },
    {
      key: 'posts-summary',
      main: '{scheme}://{host}/feeds/posts/summary?alt=rss',
      format: 'rss',
      isBuildOnly: true,
    },
    {
      key: 'comments',
      main: '{scheme}://{host}/feeds/comments/default',
      format: 'atom',
      isBuildOnly: true,
    },
    {
      key: 'comments',
      main: '{scheme}://{host}/feeds/comments/default?alt=rss',
      format: 'rss',
      isBuildOnly: true,
    },
    {
      key: 'comments-summary',
      main: '{scheme}://{host}/feeds/comments/summary',
      format: 'atom',
      isBuildOnly: true,
    },
    {
      key: 'comments-summary',
      main: '{scheme}://{host}/feeds/comments/summary?alt=rss',
      format: 'rss',
      isBuildOnly: true,
    },
    {
      key: 'post-comments',
      main: '{scheme}://{host}/feeds/{postId}/comments/default',
      format: 'atom',
      isBuildOnly: true,
    },
    {
      key: 'post-comments',
      main: '{scheme}://{host}/feeds/{postId}/comments/default?alt=rss',
      format: 'rss',
      isBuildOnly: true,
    },
    {
      key: 'label',
      main: '{scheme}://{host}/feeds/posts/default/-/{labels*}',
      format: 'atom',
      isBuildOnly: true,
    },
    {
      key: 'label',
      main: '{scheme}://{host}/feeds/posts/default/-/{labels*}?alt=rss',
      format: 'rss',
      isBuildOnly: true,
    },
    {
      key: 'label-summary',
      main: '{scheme}://{host}/feeds/posts/summary/-/{labels*}',
      format: 'atom',
      isBuildOnly: true,
    },
    {
      key: 'label-summary',
      main: '{scheme}://{host}/feeds/posts/summary/-/{labels*}?alt=rss',
      format: 'rss',
      isBuildOnly: true,
    },
  ],
  {
    hosts,
    isWwwTenantPrefix: true,
    keptParams: feedParams,
  },
)

// What holds for a feed's host holds for every page of the blog.
const sites = defineUrls(
  [{ key: 'blog', main: 'https://{blog}.blogspot.com', aliases: ['{scheme}://{blog}.{domain}'] }],
  {
    hosts,
    isWwwTenantPrefix: true,
  },
)

export const blogspot = {
  hosts,
  feeds: withDefaultAltDropped(feeds, feedHostRegex),
  sites,
} satisfies Platform
