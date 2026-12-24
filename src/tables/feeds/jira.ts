import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { digitsRegex } from '../../utils/urls.js'
import { hosts, projectKeyRegex } from '../pages/jira.js'

// A Data Center install runs on its own host, in a folder its page names.
const feeds = feedRows([
  {
    key: 'project',
    main: '{scheme}://{host}{/base*}/activity?key={key}',
    aliases: ['{scheme}://{host}{/base*}/plugins/servlet/streams?key={key}'],
  },
  {
    key: 'site',
    main: '{scheme}://{host}{/base*}/activity',
    aliases: ['{scheme}://{host}{/base*}/plugins/servlet/streams'],
  },
  // An issue's XML view is an RSS document of that one issue. Its key is the project key, a hyphen
  // and the issue's number, as ABC-12.
  {
    key: 'issue',
    main: '{scheme}://{host}{/base*}/si/jira.issueviews:issue-xml/{key}-{number}/{key}-{number}.xml',
    format: 'rss',
    checks: { key: projectKeyRegex, number: digitsRegex },
  },
])

export const jira = defineFeedUrls('jira', feeds, { hosts })
