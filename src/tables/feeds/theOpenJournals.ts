import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { hosts } from '../pages/theOpenJournals.js'

const feeds = feedRows([
  { key: 'author', main: '{scheme}://{host}/papers/by/{author}.atom' },
  { key: 'tag', main: '{scheme}://{host}/papers/tagged/{tag}.atom' },
  { key: 'language', main: '{scheme}://{host}/papers/in/{language}.atom' },
  { key: 'reviewer', main: '{scheme}://{host}/papers/reviewed_by/{reviewer}.atom' },
  { key: 'editor', main: '{scheme}://{host}/papers/edited_by/{editor}.atom' },
  { key: 'published', main: '{scheme}://{host}/papers/published.atom' },
  { key: 'active', main: '{scheme}://{host}/papers/active.atom' },
  { key: 'papers', main: '{scheme}://{host}/papers.atom' },
])

export const theOpenJournals = defineFeedUrls('the-open-journals', feeds, { hosts })
