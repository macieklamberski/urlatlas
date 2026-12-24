import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'

// SourceForge serves each feed at `feed`, `feed.rss` and `feed.atom`. The rows `resolve` never
// builds claim the other two spellings of each feed it emits.
const feeds = feedRows([
  {
    key: 'activity',
    main: '{scheme}://sourceforge.net/p/{project}/activity/feed',
    format: 'rss',
    aliases: ['{scheme}://sourceforge.net/p/{project}/activity/feed.rss'],
  },
  {
    key: 'activity',
    main: '{scheme}://sourceforge.net/p/{project}/activity/feed.atom',
    format: 'atom',
  },
  // The old keepsake export names the project by its numeric id and answers 301 to the activity
  // feed.
  {
    key: 'activity',
    main: '{scheme}://sourceforge.net/export/rss2_keepsake.php?group_id={projectId}',
    format: 'rss',
  },
  {
    key: 'project-feed',
    main: '{scheme}://sourceforge.net/p/{project}/feed',
    format: 'rss',
    aliases: ['{scheme}://sourceforge.net/p/{project}/feed.rss'],
  },
  {
    key: 'project-feed',
    main: '{scheme}://sourceforge.net/p/{project}/feed.atom',
    format: 'atom',
  },
  {
    key: 'files',
    main: '{scheme}://sourceforge.net/projects/{project}/rss',
    aliases: ['{scheme}://sourceforge.net/projects/{project}/rss?path=/'],
  },
  // The old file API names the project by its numeric id and answers 301 to the files feed.
  {
    key: 'files',
    main: '{scheme}://sourceforge.net/api/file/index/project-id/{projectId}/mtime/desc/limit/20/rss',
    lenient: { trailingSlash: true },
  },
  // A folder path starts at the root folder, as `/Win64/Release`.
  {
    key: 'files-folder',
    main: '{scheme}://sourceforge.net/projects/{project}/rss?path=/{path}',
  },
  {
    key: 'news',
    main: '{scheme}://sourceforge.net/p/{project}/news/feed.rss',
    format: 'rss',
    aliases: ['{scheme}://sourceforge.net/p/{project}/news/feed'],
  },
  {
    key: 'news',
    main: '{scheme}://sourceforge.net/p/{project}/news/feed.atom',
    format: 'atom',
  },
  {
    key: 'discussion',
    main: '{scheme}://sourceforge.net/p/{project}/discussion/feed',
    format: 'rss',
    aliases: ['{scheme}://sourceforge.net/p/{project}/discussion/feed.rss'],
  },
  {
    key: 'discussion',
    main: '{scheme}://sourceforge.net/p/{project}/discussion/feed.atom',
    format: 'atom',
  },
  // The bugs page links `feed.rss`, so that spelling is the one `resolve` builds.
  {
    key: 'bugs',
    main: '{scheme}://sourceforge.net/p/{project}/bugs/feed.rss',
    format: 'rss',
    aliases: ['{scheme}://sourceforge.net/p/{project}/bugs/feed'],
  },
  {
    key: 'bugs',
    main: '{scheme}://sourceforge.net/p/{project}/bugs/feed.atom',
    format: 'atom',
  },
  // A mirror repo under /mirror/ names its project as a /p/ project does, so only the variant tells
  // the two apart.
  {
    key: 'activity',
    variant: 'mirror',
    main: '{scheme}://sourceforge.net/mirror/{project}/activity/feed',
    format: 'rss',
    aliases: ['{scheme}://sourceforge.net/mirror/{project}/activity/feed.rss'],
  },
  {
    key: 'activity',
    variant: 'mirror',
    main: '{scheme}://sourceforge.net/mirror/{project}/activity/feed.atom',
    format: 'atom',
  },
  {
    key: 'discussion-thread',
    main: '{scheme}://sourceforge.net/p/{project}/discussion/{forum}/thread/{thread}/feed',
    format: 'rss',
    aliases: ['{scheme}://sourceforge.net/p/{project}/discussion/{forum}/thread/{thread}/feed.rss'],
  },
  {
    key: 'discussion-thread',
    main: '{scheme}://sourceforge.net/p/{project}/discussion/{forum}/thread/{thread}/feed.atom',
    format: 'atom',
  },
  {
    key: 'discussion-forum',
    main: '{scheme}://sourceforge.net/p/{project}/discussion/{forum}/feed',
    format: 'rss',
    aliases: ['{scheme}://sourceforge.net/p/{project}/discussion/{forum}/feed.rss'],
  },
  {
    key: 'discussion-forum',
    main: '{scheme}://sourceforge.net/p/{project}/discussion/{forum}/feed.atom',
    format: 'atom',
  },
  // A tool mount names itself, as `wiki`, `blog` or a code repository, so these rows go after the
  // mounts above. Tool pages link `feed.rss`, so that spelling is the one `resolve` builds.
  {
    key: 'tool',
    main: '{scheme}://sourceforge.net/p/{project}/{tool}/feed.rss',
    format: 'rss',
    aliases: ['{scheme}://sourceforge.net/p/{project}/{tool}/feed'],
  },
  {
    key: 'tool',
    main: '{scheme}://sourceforge.net/p/{project}/{tool}/feed.atom',
    format: 'atom',
  },
  {
    key: 'tool-page',
    main: '{scheme}://sourceforge.net/p/{project}/{tool}/{page}/feed.rss',
    format: 'rss',
    aliases: ['{scheme}://sourceforge.net/p/{project}/{tool}/{page}/feed'],
  },
  {
    key: 'tool-page',
    main: '{scheme}://sourceforge.net/p/{project}/{tool}/{page}/feed.atom',
    format: 'atom',
  },
  {
    key: 'user',
    main: '{scheme}://sourceforge.net/u/{user}/feed',
    format: 'rss',
    aliases: ['{scheme}://sourceforge.net/u/{user}/feed.rss'],
  },
  { key: 'user', main: '{scheme}://sourceforge.net/u/{user}/feed.atom', format: 'atom' },
  {
    key: 'user-tool',
    main: '{scheme}://sourceforge.net/u/{user}/{tool}/feed',
    format: 'rss',
    aliases: ['{scheme}://sourceforge.net/u/{user}/{tool}/feed.rss'],
  },
  {
    key: 'user-tool',
    main: '{scheme}://sourceforge.net/u/{user}/{tool}/feed.atom',
    format: 'atom',
  },
])

export const sourceforge = defineFeedUrls('sourceforge', feeds)
