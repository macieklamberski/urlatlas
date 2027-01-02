import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { checks } from '../pages/mathnet.js'

// The titles and texts of a feed follow `option_lang`, and a feed without one is Russian. `mode`
// narrows the new issues to the current ones or to those added to the archive.
const feeds = feedRows([
  {
    key: 'last-issue',
    main: '{scheme}://www.mathnet.ru/rss/rssLastIssue.phtml?jrnid={journal}&option_lang={option_lang}',
  },
  {
    key: 'last-issue',
    main: '{scheme}://www.mathnet.ru/rss/rssLastIssue.phtml?jrnid={journal}&option_lang=rus',
    aliases: ['{scheme}://www.mathnet.ru/rss/rssLastIssue.phtml?jrnid={journal}'],
  },
  {
    key: 'recent-issues',
    main: '{scheme}://www.mathnet.ru/rss/rssRecentIssues.phtml?jrnid={journal}&option_lang={option_lang}{&mode}',
  },
  {
    key: 'recent-issues',
    main: '{scheme}://www.mathnet.ru/rss/rssRecentIssues.phtml?jrnid={journal}&option_lang=rus{&mode}',
    aliases: ['{scheme}://www.mathnet.ru/rss/rssRecentIssues.phtml?jrnid={journal}{&mode}'],
  },
  {
    key: 'all-recent-issues',
    main: '{scheme}://www.mathnet.ru/rss/rssRecentIssues.phtml?option_lang={option_lang}{&mode}',
  },
  {
    key: 'all-recent-issues',
    main: '{scheme}://www.mathnet.ru/rss/rssRecentIssues.phtml?option_lang=rus{&mode}',
    aliases: ['{scheme}://www.mathnet.ru/rss/rssRecentIssues.phtml{?mode}'],
  },
  {
    key: 'conferences',
    main: '{scheme}://www.mathnet.ru/rss/rssConference.phtml?option_lang={option_lang}',
  },
  {
    key: 'conferences',
    main: '{scheme}://www.mathnet.ru/rss/rssConference.phtml?option_lang=rus',
    aliases: ['{scheme}://www.mathnet.ru/rss/rssConference.phtml'],
  },
  {
    key: 'seminars',
    main: '{scheme}://www.mathnet.ru/rss/rssSeminars.phtml?option_lang={option_lang}',
  },
  {
    key: 'seminars',
    main: '{scheme}://www.mathnet.ru/rss/rssSeminars.phtml?option_lang=rus',
    aliases: ['{scheme}://www.mathnet.ru/rss/rssSeminars.phtml'],
  },
  {
    key: 'videos',
    main: '{scheme}://www.mathnet.ru/rss/rssVideolibrary.phtml?option_lang={option_lang}',
  },
  {
    key: 'videos',
    main: '{scheme}://www.mathnet.ru/rss/rssVideolibrary.phtml?option_lang=rus',
    aliases: ['{scheme}://www.mathnet.ru/rss/rssVideolibrary.phtml'],
  },
])

export const mathnet = defineFeedUrls('mathnet', feeds, {
  checks,
  lenient: { trailingSlash: true },
})
