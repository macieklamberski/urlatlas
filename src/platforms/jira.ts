import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { defineUrls } from '../utils/tables.js'

const hosts = { tenants: ['atlassian.net'] }

// An issue key is a project key, a hyphen and the issue's number, as ABC-12.
const issueKeyRegex = /^[a-z][a-z0-9_]+-\d+$/i

const checks = { issue: issueKeyRegex }

// A Data Center install runs on its own host, under a root its page names.
const feeds = [
  {
    key: 'project',
    main: '{root}/activity?key={key}',
    aliases: ['{root}/plugins/servlet/streams?key={key}'],
  },
  { key: 'site', main: '{root}/activity', aliases: ['{root}/plugins/servlet/streams'] },
  // An issue's XML view is an RSS document of that one issue.
  {
    key: 'issue',
    main: '{root}/si/jira.issueviews:issue-xml/{issue}/{issue}.xml',
    format: 'rss',
  },
] as const

const pages = [] as const

export const jira = {
  hosts,
  feeds: defineFeedUrls('jira', feeds, { hosts, checks }),
  pages: defineUrls(pages, { hosts, checks }),
} satisfies Platform
