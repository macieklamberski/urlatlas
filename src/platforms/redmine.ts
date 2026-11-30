import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { feedRows, pageRows } from '../utils/rows.js'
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
const pages = pageRows([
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
  { key: 'home', main: '{scheme}://{host}{/base*}' },
])

export const redmine = {
  hosts,
  feeds: defineFeedUrls('redmine', feeds, { hosts, checks }),
  pages: definePageUrls(pages, {
    hosts,
    checks,
    lenient: { fixedCase: true, trailingSlash: true },
  }),
} satisfies Platform
