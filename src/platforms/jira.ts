import type { Platform } from '../types.js'
import { definePlatformFeeds } from '../utils/feeds.js'

const tenantDomains = ['atlassian.net']

// A Data Center install runs on its own host, under a root its page names.
const feeds = definePlatformFeeds(
  [
    { key: 'jira:project', template: '{root}/activity?key={key}' },
    { key: 'jira:project', template: '{root}/plugins/servlet/streams?key={key}', isAlias: true },
    { key: 'jira:site', template: '{root}/activity' },
    { key: 'jira:site', template: '{root}/plugins/servlet/streams', isAlias: true },
    // An issue's XML view is an RSS document of that one issue.
    {
      key: 'jira:issue',
      template: '{root}/si/jira.issueviews:issue-xml/{issue}/{issue}.xml',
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
