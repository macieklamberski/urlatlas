import type { Platform } from '../types.js'
import { definePlatformFeeds } from '../utils/feeds.js'

const tenantDomains = ['atlassian.net']

// A Data Center install runs on its own host, under a root its page names.
const feeds = definePlatformFeeds(
  [
    {
      key: 'jira:project',
      main: '{root}/activity?key={key}',
      aliases: ['{root}/plugins/servlet/streams?key={key}'],
    },
    { key: 'jira:site', main: '{root}/activity', aliases: ['{root}/plugins/servlet/streams'] },
    // An issue's XML view is an RSS document of that one issue.
    {
      key: 'jira:issue',
      main: '{root}/si/jira.issueviews:issue-xml/{issue}/{issue}.xml',
      format: 'rss',
    },
  ],
  { tenantDomains },
)

export const jira = {
  tenantDomains,
  feeds,
  getFeedHint: feeds.getFeedHint,
} satisfies Platform
