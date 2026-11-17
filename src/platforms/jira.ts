import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'

const hosts = { tenants: ['atlassian.net'] }

// A Data Center install runs on its own host, under a root its page names.
const feeds = defineFeedUrls(
  'jira',
  [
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
  ],
  { hosts },
)

export const jira = {
  hosts,
  feeds,
  getFeedHint: feeds.getFeedHint,
} satisfies Platform
