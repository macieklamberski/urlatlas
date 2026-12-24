import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { checks, hosts } from '../pages/tender.js'

// Every site serves each feed under its origin and under `/help` alike, whichever root its
// settings script names. A custom domain carries no marker in the URL alone, so its feeds are
// built here but not claimed.
const feeds = feedRows([
  {
    key: 'discussions',
    main: '{scheme}://{host}{/base*}/discussions.atom',
    aliases: ['{scheme}://{host}/help/discussions.atom'],
  },
  {
    key: 'comments',
    main: '{scheme}://{host}{/base*}/comments/recent.atom',
    aliases: ['{scheme}://{host}/help/comments/recent.atom'],
  },
  // The page links its comments feed with the discussion repeated as `discussion_id`, and the
  // feed answers without it too.
  {
    key: 'discussion',
    main: '{scheme}://{host}{/base*}/discussions/{category}/{discussion}.atom?discussion_id={discussion}',
  },
  {
    key: 'discussion',
    main: '{scheme}://{host}{/base*}/discussions/{category}/{discussion}.atom',
    aliases: ['{scheme}://{host}/help/discussions/{category}/{discussion}.atom'],
  },
])

export const tender = defineFeedUrls('tender', feeds, { hosts, checks })
