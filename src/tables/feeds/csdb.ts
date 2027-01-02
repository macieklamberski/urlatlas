import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { hosts } from '../pages/csdb.js'

const feeds = feedRows([
  { key: 'group-releases', main: '{scheme}://csdb.dk/rss/groupreleases.php?id={groupId}' },
  { key: 'topic', main: '{scheme}://csdb.dk/rss/latestforumposts.php?topicid={topicId}' },
  { key: 'forum-posts', main: '{scheme}://csdb.dk/rss/latestforumposts.php' },
  { key: 'releases', main: '{scheme}://csdb.dk/rss/latestreleases.php' },
  { key: 'additions', main: '{scheme}://csdb.dk/rss/latestadditions.php?type={type}' },
  { key: 'comments', main: '{scheme}://csdb.dk/rss/latestcomments.php' },
  { key: 'scene-news', main: '{scheme}://csdb.dk/rss/scenenews.php' },
  { key: 'events', main: '{scheme}://csdb.dk/rss/upcomingevents.php' },
])

export const csdb = defineFeedUrls('csdb', feeds, { hosts })
