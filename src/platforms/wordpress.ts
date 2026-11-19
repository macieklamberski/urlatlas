import type { FeedFormat, FeedUrlRow, Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'

const hosts = {
  tenants: [
    'edublogs.org',
    'home.blog',
    'hypotheses.org',
    'unblog.fr',
    'wordpress.com',
    'wpcomstaging.com',
  ],
}

// WordPress serves every feed of a page both under its /feed/ path and as a ?feed= query, so each
// spelling after the first is an alias of it.
const feedSpellings: Array<[FeedFormat, Array<string>]> = [
  ['rss', ['/feed/', '/?feed=rss', '/feed/rss2/', '/?feed=rss2']],
  ['atom', ['/feed/atom/', '/?feed=atom']],
  ['rdf', ['/feed/rdf/', '/?feed=rdf']],
]

const postsFormats: Array<FeedFormat> = ['rss', 'atom', 'rdf']
// WordPress has no RDF comment template, so the RDF form of a comment feed lists posts.
const commentsFormats: Array<FeedFormat> = ['rss', 'atom']

const archiveKeys = ['category', 'tag', 'author', 'date-archive']

const getFeedRows = (key: string, page: string, formats: Array<FeedFormat>): Array<FeedUrlRow> => {
  return feedSpellings
    .filter(([format]) => formats.includes(format))
    .map(([format, [main, ...aliases]]) => {
      return {
        key,
        main: `{root}${page}${main}`,
        format,
        aliases: aliases.map((alias) => `{root}${page}${alias}`),
      }
    })
}

// A site on any host is a WordPress site, so the feeds are built under the page's origin and
// never claimed. The site-wide comments feed takes its query form from the site root, not
// /comments. Without pretty permalinks, ?feed=comments-rss serves the RSS 0.92 posts template.
const feeds = defineFeedUrls('wordpress', [
  ...archiveKeys.flatMap((key) => getFeedRows(key, '/{path*}', postsFormats)),
  ...getFeedRows('post-comments', '/{path*}', commentsFormats),
  ...getFeedRows('posts', '', postsFormats),
  {
    key: 'comments',
    main: '{root}/comments/feed/',
    format: 'rss',
    aliases: ['{root}/comments/feed/rss2/', '{root}/?feed=comments-rss2'],
  },
  {
    key: 'comments',
    main: '{root}/comments/feed/atom/',
    format: 'atom',
    aliases: ['{root}/?feed=comments-atom'],
  },
])

export const wordpress = {
  hosts,
  feeds,
} satisfies Platform
