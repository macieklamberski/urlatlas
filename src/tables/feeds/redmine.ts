import { isAnyOf, parseUrl } from 'trousse'
import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { checks, hosts } from '../pages/redmine.js'

const feeds = feedRows([
  { key: 'project-news', main: '{scheme}://{host}{/base*}/projects/{project}/news.atom' },
  { key: 'news', main: '{scheme}://{host}{/base*}/news.atom' },
  {
    key: 'project-user-activity',
    main: '{scheme}://{host}{/base*}/projects/{project}/activity.atom?user_id={userId}',
  },
  { key: 'project-activity', main: '{scheme}://{host}{/base*}/projects/{project}/activity.atom' },
  { key: 'user-activity', main: '{scheme}://{host}{/base*}/activity.atom?user_id={userId}' },
  { key: 'activity', main: '{scheme}://{host}{/base*}/activity.atom' },
  { key: 'projects', main: '{scheme}://{host}{/base*}/projects.atom' },
  { key: 'project-issues', main: '{scheme}://{host}{/base*}/projects/{project}/issues.atom' },
  { key: 'issues', main: '{scheme}://{host}{/base*}/issues.atom' },
  { key: 'issue', main: '{scheme}://{host}{/base*}/issues/{issueId}.atom' },
  { key: 'board', main: '{scheme}://{host}{/base*}/projects/{project}/boards/{boardId}.atom' },
  {
    key: 'revisions',
    main: '{scheme}://{host}{/base*}/projects/{project}/repository/{repository}/revisions.atom',
  },
  // A repository's changes, also as of a revision with `?rev=`, and a project's forums are linked
  // from pages the handler does not read, so these rows only claim.
  {
    key: 'changes',
    main: '{scheme}://{host}{/base*}/projects/{project}/repository/{repository}/changes.atom',
  },
  { key: 'boards', main: '{scheme}://{host}{/base*}/projects/{project}/boards.atom' },
])

const table = defineFeedUrls('redmine', feeds, { hosts, checks })

// The issue list parameters that lay the list out or turn its filters on, so an issues feed with
// only these holds the same issues. Any other one filters it, as `tracker_id` does in
// `/issues.atom?set_filter=1&tracker_id=1`.
const layoutParams = ['sort', 'per_page', 'page', 'c', 'group_by', 't', 'utf8', 'set_filter', 'key']

const getFeedHint: typeof table.getFeedHint = (url, options) => {
  const hint = table.getFeedHint(url, options)
  const parsedUrl = parseUrl(url)

  if (!parsedUrl || (hint?.key !== 'redmine:issues' && hint?.key !== 'redmine:project-issues')) {
    return hint
  }

  // A parameter name such as `f[]` or `op[status_id]` is read without its brackets.
  const isLayoutOnly = [...parsedUrl.searchParams.keys()].every((name) => {
    return isAnyOf(name.split('[')[0], layoutParams)
  })

  if (isLayoutOnly) {
    return hint
  }

  // Removal candidate: a feed of one setting the reader picks.
  if (hint.key === 'redmine:project-issues') {
    return { key: 'redmine:project-filtered-issues' }
  }

  return { key: 'redmine:filtered-issues' }
}

export const redmine = { ...table, getFeedHint } as const
