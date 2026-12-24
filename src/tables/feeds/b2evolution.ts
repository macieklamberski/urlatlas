import { coerceArray } from 'trousse'
import type { UrlMap, UrlMatch, UrlReadOptions } from 'urlmason'
import type { FeedFormat, FeedUrlRow } from '../../types.js'
import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { defineTable } from '../../utils/tables.js'
import { digitsRegex } from '../../utils/urls.js'

const checks = { postId: digitsRegex }

// An install runs on its own domain and is known only by its marker, so its feeds are built here
// but not claimed, and these rows only build. A feed is the blog's feed link with another skin:
// the base holds the folder of the link, the script its file when the link names one, and the
// query the pairs that name the blog, as `blog=2`. A post's comments feed narrows the blog's by
// the post's `p`, on the post's link or on the blog's. On a posts feed `p` leaves that one post, so
// it stays in the query. The `_rss` skin writes RSS 0.92, so its rows are a variant.
const feeds = feedRows([
  {
    key: 'post-comments',
    main: '{scheme}://{host}{/base*}/{script}?tempskin=_rss2&disp=comments&p={postId}{&query*}',
    format: 'rss',
    isBuildOnly: true,
  },
  {
    key: 'post-comments',
    main: '{scheme}://{host}{/base*}/?tempskin=_rss2&disp=comments&p={postId}{&query*}',
    format: 'rss',
    isBuildOnly: true,
  },
  {
    key: 'post-comments',
    main: '{scheme}://{host}{/base*}/{script}?tempskin=_atom&disp=comments&p={postId}{&query*}',
    format: 'atom',
    isBuildOnly: true,
  },
  {
    key: 'post-comments',
    main: '{scheme}://{host}{/base*}/?tempskin=_atom&disp=comments&p={postId}{&query*}',
    format: 'atom',
    isBuildOnly: true,
  },
  {
    key: 'posts',
    main: '{scheme}://{host}{/base*}/{script}?tempskin=_rss2{&query*}',
    format: 'rss',
    isBuildOnly: true,
  },
  {
    key: 'posts',
    main: '{scheme}://{host}{/base*}/?tempskin=_rss2{&query*}',
    format: 'rss',
    isBuildOnly: true,
  },
  {
    key: 'posts',
    main: '{scheme}://{host}{/base*}/{script}?tempskin=_atom{&query*}',
    format: 'atom',
    isBuildOnly: true,
  },
  {
    key: 'posts',
    main: '{scheme}://{host}{/base*}/?tempskin=_atom{&query*}',
    format: 'atom',
    isBuildOnly: true,
  },
  {
    key: 'comments',
    main: '{scheme}://{host}{/base*}/{script}?tempskin=_rss2&disp=comments{&query*}',
    format: 'rss',
    isBuildOnly: true,
  },
  {
    key: 'comments',
    main: '{scheme}://{host}{/base*}/?tempskin=_rss2&disp=comments{&query*}',
    format: 'rss',
    isBuildOnly: true,
  },
  {
    key: 'comments',
    main: '{scheme}://{host}{/base*}/{script}?tempskin=_atom&disp=comments{&query*}',
    format: 'atom',
    isBuildOnly: true,
  },
  {
    key: 'comments',
    main: '{scheme}://{host}{/base*}/?tempskin=_atom&disp=comments{&query*}',
    format: 'atom',
    isBuildOnly: true,
  },
  {
    key: 'post-comments',
    main: '{scheme}://{host}{/base*}/{script}?tempskin=_rss&disp=comments&p={postId}{&query*}',
    format: 'rss',
    variant: 'rss092',
    isBuildOnly: true,
  },
  {
    key: 'post-comments',
    main: '{scheme}://{host}{/base*}/?tempskin=_rss&disp=comments&p={postId}{&query*}',
    format: 'rss',
    variant: 'rss092',
    isBuildOnly: true,
  },
  {
    key: 'post-comments',
    main: '{scheme}://{host}{/base*}/{script}?tempskin=_rdf&disp=comments&p={postId}{&query*}',
    format: 'rdf',
    isBuildOnly: true,
  },
  {
    key: 'post-comments',
    main: '{scheme}://{host}{/base*}/?tempskin=_rdf&disp=comments&p={postId}{&query*}',
    format: 'rdf',
    isBuildOnly: true,
  },
  {
    key: 'posts',
    main: '{scheme}://{host}{/base*}/{script}?tempskin=_rss{&query*}',
    format: 'rss',
    variant: 'rss092',
    isBuildOnly: true,
  },
  {
    key: 'posts',
    main: '{scheme}://{host}{/base*}/?tempskin=_rss{&query*}',
    format: 'rss',
    variant: 'rss092',
    isBuildOnly: true,
  },
  {
    key: 'posts',
    main: '{scheme}://{host}{/base*}/{script}?tempskin=_rdf{&query*}',
    format: 'rdf',
    isBuildOnly: true,
  },
  {
    key: 'posts',
    main: '{scheme}://{host}{/base*}/?tempskin=_rdf{&query*}',
    format: 'rdf',
    isBuildOnly: true,
  },
  {
    key: 'comments',
    main: '{scheme}://{host}{/base*}/{script}?tempskin=_rss&disp=comments{&query*}',
    format: 'rss',
    variant: 'rss092',
    isBuildOnly: true,
  },
  {
    key: 'comments',
    main: '{scheme}://{host}{/base*}/?tempskin=_rss&disp=comments{&query*}',
    format: 'rss',
    variant: 'rss092',
    isBuildOnly: true,
  },
  {
    key: 'comments',
    main: '{scheme}://{host}{/base*}/{script}?tempskin=_rdf&disp=comments{&query*}',
    format: 'rdf',
    isBuildOnly: true,
  },
  {
    key: 'comments',
    main: '{scheme}://{host}{/base*}/?tempskin=_rdf&disp=comments{&query*}',
    format: 'rdf',
    isBuildOnly: true,
  },
  // A link is read by its whole query, which `readFeedUrl` sorts into a feed below.
  { key: 'posts', main: '{scheme}://{host}{/base*}/{script}{?query*}', format: 'rss' },
  { key: 'posts', main: '{scheme}://{host}{/base*}/{?query*}', format: 'rss' },
])

const table = defineFeedUrls('b2evolution', feeds, { checks })
const urls = defineTable(feeds, { checks })

// The skins of a feed, each with the format and the variant of its rows.
const skins: Record<string, { format: FeedFormat; variant?: string }> = {
  _rss2: { format: 'rss' },
  _rss: { format: 'rss', variant: 'rss092' },
  _atom: { format: 'atom' },
  _rdf: { format: 'rdf' },
}

// A link may name `tempskin` or `disp` twice, as `?tempskin=x&tempskin=_rss2`, and b2evolution's
// PHP reads the last copy, so the read takes the last copy of each. A query that names no feed
// skin reads as no feed, and a feed skin with another `disp` than comments reads as posts, since
// `disp=single` serves one post. The match comes back as the build row's, with the post as
// `postId` and the pairs that pick the feed out of the query.
type FeedKey = 'posts' | 'comments' | 'post-comments'

const readFeedUrl = (
  url: string,
  options?: UrlReadOptions,
): UrlMatch<FeedKey, FeedUrlRow> | undefined => {
  const match = table.readUrl(url, options)
  const query = match?.values.query as UrlMap | undefined

  if (!match || !query) {
    return
  }

  const getLast = (name: string): string | undefined => coerceArray(query[name]).at(-1)
  const skin = skins[getLast('tempskin') ?? '']
  const disp = getLast('disp')
  const postId = getLast('p')

  if (!skin) {
    return
  }

  const commentsKey: FeedKey = postId === undefined ? 'comments' : 'post-comments'
  const key: FeedKey = disp === 'comments' ? commentsKey : 'posts'

  if (key === 'post-comments' && !digitsRegex.test(postId ?? '')) {
    return
  }

  const isScript = match.values.script !== undefined
  const row = table.rows.find((candidate) => {
    return (
      candidate.key === key &&
      candidate.format === skin.format &&
      candidate.variant === skin.variant &&
      candidate.isBuildOnly &&
      candidate.main.includes('{script}') === isScript
    )
  })

  if (!row) {
    return
  }

  const { tempskin, disp: _disp, p, ...rest } = query

  if (key === 'posts' && p !== undefined) {
    rest.p = p
  }

  if (key === 'posts' && disp !== undefined && disp !== 'posts') {
    rest.disp = disp
  }

  const { query: _query, ...values } = match.values

  const feed: UrlMatch<FeedKey, FeedUrlRow> = {
    ...match,
    key,
    row,
    values: {
      ...values,
      ...(Object.keys(rest).length > 0 ? { query: rest } : {}),
      ...(key === 'post-comments' ? { postId } : {}),
    },
  }

  return feed
}

// The hint and the main URL follow the sorted read, since the table's own rows read any URL.
const getFeedHint: typeof table.getFeedHint = (url, options) => {
  const match = readFeedUrl(url, options)

  if (!match) {
    return
  }

  return { key: `${table.platform}:${match.key}`, format: match.row.format }
}

const getMainFeedUrl: typeof table.getMainFeedUrl = (url, options) => {
  const match = readFeedUrl(url, options)

  if (!match) {
    return
  }

  return urls.buildUrl(match.key, match.values, {
    encoding: options?.encoding,
    select: (row) => row.main === match.row.main,
  })
}

export const b2evolution = {
  ...table,
  getFeedHint,
  getMainFeedUrl,
  readUrl: readFeedUrl,
} as const
