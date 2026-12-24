import { isString } from 'trousse'
import type { UrlValues } from 'urlmason'
import { defineFeedUrls, withFeedBuildHooks } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { getHostLabel } from '../../utils/values.js'
import { checks, hosts } from '../pages/dreamwidth.js'

// A journal the site's own host names in the path serves its feeds from its own host, which the
// build-only rows write from the journal's name.
const feeds = feedRows([
  {
    key: 'posts-tag',
    main: '{scheme}://{journal}.dreamwidth.org/data/rss?tag={tag}',
    format: 'rss',
    isBuildOnly: true,
  },
  { key: 'posts-tag', main: '{scheme}://{host}/data/rss?tag={tag}', format: 'rss' },
  {
    key: 'posts-tag',
    main: '{scheme}://{journal}.dreamwidth.org/data/atom?tag={tag}',
    format: 'atom',
    isBuildOnly: true,
  },
  { key: 'posts-tag', main: '{scheme}://{host}/data/atom?tag={tag}', format: 'atom' },
  {
    key: 'posts',
    main: '{scheme}://{journal}.dreamwidth.org/data/rss',
    format: 'rss',
    isBuildOnly: true,
  },
  { key: 'posts', main: '{scheme}://{host}/data/rss', format: 'rss' },
  {
    key: 'posts',
    main: '{scheme}://{journal}.dreamwidth.org/data/atom',
    format: 'atom',
    isBuildOnly: true,
  },
  { key: 'posts', main: '{scheme}://{host}/data/atom', format: 'atom' },
  {
    key: 'userpics',
    main: '{scheme}://{journal}.dreamwidth.org/data/userpics',
    format: 'atom',
    isBuildOnly: true,
  },
  { key: 'userpics', main: '{scheme}://{host}/data/userpics', format: 'atom' },
])

const table = defineFeedUrls('dreamwidth', feeds, {
  hosts,
  checks,
  lenient: { trailingSlash: true },
})

// A journal's host writes `_` in its name as `-`: `alice_b` gives
// `https://alice-b.dreamwidth.org/data/rss`.
const getJournalValues = (values: UrlValues): UrlValues => {
  if (!isString(values.journal)) {
    return values
  }

  return { ...values, journal: getHostLabel(values.journal) }
}

export const dreamwidth = withFeedBuildHooks(table, { values: getJournalValues })
