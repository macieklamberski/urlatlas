import { isAnyOf, parseUrl } from 'trousse'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, urlRows } from '../utils/rows.js'
import { digitsRegex } from '../utils/urls.js'

// Planio hosts an install on a site subdomain of either domain. An install on its own domain is
// known only by its marker, so its feeds are built here but not claimed.
const hosts = { tenant: ['plan.io', 'planio.com'] }

// An issue id, a user id and a forum id are digits.
const checks = { issueId: digitsRegex, userId: digitsRegex, boardId: digitsRegex }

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

// The home link of the top menu names the install root, which can be a folder such as /redmine.
// Every page sits under it.
const pages = urlRows([
  { key: 'project-issues', main: '{scheme}://{host}{/base*}/projects/{project}/issues' },
  { key: 'project-news', main: '{scheme}://{host}{/base*}/projects/{project}/news' },
  { key: 'project-activity', main: '{scheme}://{host}{/base*}/projects/{project}/activity' },
  {
    key: 'board',
    main: '{scheme}://{host}{/base*}/projects/{project}/boards/{boardId}{/tail*}',
  },
  { key: 'repository', main: '{scheme}://{host}{/base*}/projects/{project}/repository{/tail*}' },
  { key: 'project', main: '{scheme}://{host}{/base*}/projects/{project}{/tail*}' },
  { key: 'issue', main: '{scheme}://{host}{/base*}/issues/{issueId}{/tail*}' },
  { key: 'user', main: '{scheme}://{host}{/base*}/users/{userId}' },
  { key: 'projects', main: '{scheme}://{host}{/base*}/projects' },
  { key: 'issues', main: '{scheme}://{host}{/base*}/issues' },
  { key: 'news', main: '{scheme}://{host}{/base*}/news' },
  { key: 'activity', main: '{scheme}://{host}{/base*}/activity' },
  // A news item, a version and a forum topic sit under the install root and never name a folder.
  { key: 'home', main: '{scheme}://{host}{/base*}/news/{newsId}' },
  { key: 'home', main: '{scheme}://{host}{/base*}/versions/{versionId}' },
  { key: 'home', main: '{scheme}://{host}{/base*}/boards/{boardId}/topics/{topicId}' },
  { key: 'home', main: '{scheme}://{host}{/base*}' },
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

  if (hint.key === 'redmine:project-issues') {
    return { key: 'redmine:project-filtered-issues' }
  }

  return { key: 'redmine:filtered-issues' }
}

export const redmine = definePlatform({
  hosts,
  feeds: { ...table, getFeedHint },
  pages: definePageUrls(pages, {
    hosts,
    checks,
    lenient: { textCase: true, trailingSlash: true },
  }),
})
