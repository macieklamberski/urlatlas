import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

export const hosts = { exact: ['csdb.dk'] }

// A topic page opens only with its room, which the topic's feed leaves out, so that feed reads as
// the list of rooms.
const pages = urlRows([
  {
    key: 'group',
    main: '{scheme}://csdb.dk/group/?id={groupId}',
    aliases: ['{scheme}://csdb.dk/rss/groupreleases.php?id={groupId}'],
  },
  { key: 'topic', main: '{scheme}://csdb.dk/forums/?roomid={roomId}&topicid={topicId}' },
  {
    key: 'forum',
    main: '{scheme}://csdb.dk/forums/',
    aliases: ['{scheme}://csdb.dk/rss/latestforumposts.php?topicid={topicId}'],
  },
  {
    key: 'forum-posts',
    main: '{scheme}://csdb.dk/latestforumposts.php',
    aliases: ['{scheme}://csdb.dk/rss/latestforumposts.php'],
  },
  {
    key: 'releases',
    main: '{scheme}://csdb.dk/latestreleases.php',
    aliases: ['{scheme}://csdb.dk/rss/latestreleases.php'],
  },
  {
    key: 'additions',
    main: '{scheme}://csdb.dk/latestadditions.php?type={type}',
    aliases: ['{scheme}://csdb.dk/rss/latestadditions.php?type={type}'],
  },
  {
    key: 'comments',
    main: '{scheme}://csdb.dk/latestcomments.php',
    aliases: ['{scheme}://csdb.dk/rss/latestcomments.php'],
  },
  {
    key: 'events',
    main: '{scheme}://csdb.dk/upcomingevents.php',
    aliases: ['{scheme}://csdb.dk/rss/upcomingevents.php'],
  },
  { key: 'home', main: '{scheme}://csdb.dk{/tail*}' },
])

export const csdb = definePageUrls(pages, {
  hosts,
  lenient: { trailingSlash: true },
})
