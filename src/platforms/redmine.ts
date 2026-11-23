import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { digitsRegex } from '../utils/urls.js'

// Planio hosts an install on a site subdomain of either domain. An install on its own domain is
// known only by its marker, so its feeds are built here but not claimed.
const hosts = { tenants: ['plan.io', 'planio.com'] }

// An issue id, a user id and a forum id are digits.
const checks = { issueId: digitsRegex, userId: digitsRegex, boardId: digitsRegex }

const feeds = feedRows([
  { key: 'project-news', main: '{root}/projects/{project}/news.atom' },
  { key: 'news', main: '{root}/news.atom' },
  {
    key: 'project-user-activity',
    main: '{root}/projects/{project}/activity.atom?user_id={userId}',
  },
  { key: 'project-activity', main: '{root}/projects/{project}/activity.atom' },
  { key: 'user-activity', main: '{root}/activity.atom?user_id={userId}' },
  { key: 'activity', main: '{root}/activity.atom' },
  { key: 'projects', main: '{root}/projects.atom' },
  { key: 'project-issues', main: '{root}/projects/{project}/issues.atom' },
  { key: 'issues', main: '{root}/issues.atom' },
  { key: 'issue', main: '{root}/issues/{issueId}.atom' },
  { key: 'board', main: '{root}/projects/{project}/boards/{boardId}.atom' },
  {
    key: 'revisions',
    main: '{root}/projects/{project}/repository/{repository}/revisions.atom',
  },
  // A repository's changes, also as of a revision with `?rev=`, and a project's forums are linked
  // from pages the handler does not read, so these rows only claim.
  {
    key: 'changes',
    main: '{root}/projects/{project}/repository/{repository}/changes.atom',
  },
  { key: 'boards', main: '{root}/projects/{project}/boards.atom' },
])

const pages = pageRows([])

export const redmine = {
  hosts,
  feeds: defineFeedUrls('redmine', feeds, { hosts, checks }),
  pages: definePageUrls(pages, { hosts, checks }),
} satisfies Platform
