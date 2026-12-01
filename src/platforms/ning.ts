import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'

const hosts = { tenant: ['ning.com'] }

// A network on its own domain is known only by its marker, so its feeds are built here but not
// claimed. Past the feeds `resolve` builds, the table only claims. A topic in a group, or one
// named by its id, is still that one topic. A group topic page links its feed with `groupUrl`, so
// that row goes first and builds when the page names a group.
const feeds = feedRows([
  {
    key: 'topic',
    main: '{scheme}://{host}/forum/topics/{topic}?groupUrl={group}&feed=yes&xn_auth=no',
    aliases: [
      '{scheme}://{host}/group/{group}/forum/topics/{topic}?feed=yes&xn_auth=no',
      '{scheme}://{host}/group/{group}/forum/topic/show?feed=yes&id={topic}&xn_auth=no',
    ],
  },
  {
    key: 'topic',
    main: '{scheme}://{host}/forum/topics/{topic}?feed=yes&xn_auth=no',
    aliases: ['{scheme}://{host}/forum/topic/show?feed=yes&id={topic}&xn_auth=no'],
  },
  { key: 'activity', main: '{scheme}://{host}/activity/log/list?fmt=rss' },
  {
    key: 'activity-member',
    main: '{scheme}://{host}/activity/log/list?fmt=rss&screenName={member}',
  },
  { key: 'blog', main: '{scheme}://{host}/profiles/blog/feed?xn_auth=no' },
  {
    key: 'blog-author',
    main: '{scheme}://{host}/profiles/blog/feed?user={user}&xn_auth=no',
  },
  { key: 'blog-tag', main: '{scheme}://{host}/profiles/blog/feed?tag={tag}&xn_auth=no' },
  {
    key: 'blog-featured',
    main: '{scheme}://{host}/profiles/blog/feed?promoted=1&xn_auth=no',
  },
  // The bare `/forum?feed=yes` answers with the forum page on some networks.
  {
    key: 'forum',
    main: '{scheme}://{host}/forum/topic/list?feed=yes&xn_auth=no',
    aliases: [
      '{scheme}://{host}/forum?feed=yes&xn_auth=no',
      '{scheme}://{host}/forum/index?feed=yes&xn_auth=no',
    ],
  },
  {
    key: 'forum-featured',
    main: '{scheme}://{host}/forum/topic/list?featured=1&feed=yes&xn_auth=no',
  },
  // The feed names this spelling as itself.
  {
    key: 'forum-group',
    main: '{scheme}://{host}/group/{group}/forum?feed=yes&xn_auth=no',
    aliases: [
      '{scheme}://{host}/groups/group/forum?groupUrl={group}&feed=yes&xn_auth=no',
      '{scheme}://{host}/forum/topic/list?feed=yes&groupUrl={group}&xn_auth=no',
      '{scheme}://{host}/group/{group}/forum/topic/list?feed=yes&xn_auth=no',
      // The feed answers with the group repeated as `groupUrl` too.
      '{scheme}://{host}/group/{group}/forum?groupUrl={group}&feed=yes&xn_auth=no',
    ],
  },
  {
    key: 'forum-group-featured',
    main: '{scheme}://{host}/group/{group}/forum/topic/list?featured=1&feed=yes&xn_auth=no',
    aliases: ['{scheme}://{host}/forum/topic/list?featured=1&feed=yes&groupUrl={group}&xn_auth=no'],
  },
  {
    key: 'forum-category',
    main: '{scheme}://{host}/forum/categories/{category}/listForCategory?feed=yes&xn_auth=no',
  },
  {
    key: 'forum-member',
    main: '{scheme}://{host}/forum/topic/listForContributor?user={user}&feed=yes&xn_auth=no',
  },
  {
    key: 'forum-group-member',
    main: '{scheme}://{host}/group/{group}/forum/topic/listForContributor?user={user}&feed=yes&xn_auth=no',
    aliases: [
      '{scheme}://{host}/forum/topic/listForContributor?feed=yes&groupUrl={group}&user={user}&xn_auth=no',
    ],
  },
  {
    key: 'forum-tag',
    main: '{scheme}://{host}/forum/topic/listForTag?tag={tag}&feed=yes&xn_auth=no',
  },
  {
    key: 'forum-group-tag',
    main: '{scheme}://{host}/group/{group}/forum/topic/listForTag?tag={tag}&feed=yes&xn_auth=no',
    aliases: [
      '{scheme}://{host}/forum/topic/listForTag?feed=yes&groupUrl={group}&tag={tag}&xn_auth=no',
    ],
  },
  {
    key: 'blog-post-comments',
    main: '{scheme}://{host}/profiles/comment/feed?attachedTo={post}&xn_auth=no',
  },
  {
    key: 'status-comments',
    main: '{scheme}://{host}/profiles/statuscomment/feed?attachedTo={status}&xn_auth=no',
  },
  {
    key: 'album-comments',
    main: '{scheme}://{host}/photo/albumcomment/feed?attachedTo={album}&xn_auth=no',
  },
  {
    key: 'photos-member',
    main: '{scheme}://{host}/photo/photo/listForContributor?screenName={member}&rss=yes&xn_auth=no',
  },
  {
    key: 'videos-member',
    main: '{scheme}://{host}/video/video/listForContributor?screenName={member}&rss=yes&xn_auth=no',
  },
  {
    key: 'videos-tag',
    main: '{scheme}://{host}/video/video/listTagged?tag={tag}&rss=yes&xn_auth=no',
  },
  {
    key: 'event-comments',
    main: '{scheme}://{host}/events/comment/feed?attachedTo={event}&xn_auth=no',
  },
  { key: 'activity-page', main: '{scheme}://{host}/activity/log/rss?sitePageId={page}' },
  { key: 'members', main: '{scheme}://{host}/profiles/friend/feed?xn_auth=no' },
  {
    key: 'members-featured',
    main: '{scheme}://{host}/profiles/friend/feed?xn_auth=no&featured=1',
  },
  {
    key: 'members-category',
    main: '{scheme}://{host}/profiles/friend/feed?category={category}&xn_auth=no',
  },
  { key: 'photos', main: '{scheme}://{host}/photo/photo/rss?xn_auth=no' },
  {
    key: 'photos-featured',
    main: '{scheme}://{host}/photo/photo/listFeatured?rss=yes&xn_auth=no',
  },
  {
    key: 'photos-tag',
    main: '{scheme}://{host}/photo/photo/listTagged?tag={tag}&rss=yes&xn_auth=no',
  },
  {
    key: 'videos',
    main: '{scheme}://{host}/video/video/rss?xn_auth=no',
    aliases: ['{scheme}://{host}/video/video/rss'],
  },
  {
    key: 'videos-featured',
    main: '{scheme}://{host}/video/video/rss?xn_auth=no&featured=1',
  },
  {
    key: 'videos-location',
    main: '{scheme}://{host}/video/video/listForLocation?rss=yes&xn_auth=no&location={location}',
  },
  { key: 'events', main: '{scheme}://{host}/events/event/feed?xn_auth=no' },
  {
    key: 'events-member',
    main: '{scheme}://{host}/events/event/feed?user={user}&xn_auth=no',
  },
  { key: 'groups', main: '{scheme}://{host}/groups/group/feed?xn_auth=no' },
  {
    key: 'groups-featured',
    main: '{scheme}://{host}/groups/group/feed?xn_auth=no&featured=1',
  },
  { key: 'pages', main: '{scheme}://{host}/page/page/list?feed=yes&xn_auth=no' },
  {
    key: 'pages-group',
    main: '{scheme}://{host}/page/page/list?groupUrl={group}&feed=yes&xn_auth=no',
    aliases: ['{scheme}://{host}/group/{group}/page/page/list?feed=yes&xn_auth=no'],
  },
  {
    key: 'pages-member',
    main: '{scheme}://{host}/page/page/listForContributor?feed=yes&user={user}&xn_auth=no',
  },
  { key: 'notes', main: '{scheme}://{host}/notes/index/feed?xn_auth=no' },
  {
    key: 'leaderboard',
    main: '{scheme}://{host}/leaderboards/{type}/{period}?feed=yes&xn_auth=no',
  },
  // Ning 3 networks name their sections, so a section path takes any segments. The group rows
  // go first, and a filtered row before the bare one, so the longer shape wins.
  {
    key: 'group-section-tag',
    main: '{scheme}://{host}/group/{group}{/section*}/feed/tag/{tag}',
  },
  {
    key: 'group-section-tag',
    main: '{scheme}://{host}/groups/{group}{/section*}/feed/tag/{tag}',
  },
  {
    key: 'group-section-category',
    main: '{scheme}://{host}/group/{group}{/section*}/feed/category/{category}',
  },
  {
    key: 'group-section-category',
    main: '{scheme}://{host}/groups/{group}{/section*}/feed/category/{category}',
  },
  {
    key: 'group-section-featured',
    main: '{scheme}://{host}/group/{group}{/section*}/feed/featured',
  },
  {
    key: 'group-section-featured',
    main: '{scheme}://{host}/groups/{group}{/section*}/feed/featured',
  },
  { key: 'group-section', main: '{scheme}://{host}/group/{group}{/section*}/feed/all' },
  { key: 'group-section', main: '{scheme}://{host}/groups/{group}{/section*}/feed/all' },
  { key: 'section-tag', main: '{scheme}://{host}{/section*}/feed/tag/{tag}' },
  { key: 'section-author', main: '{scheme}://{host}{/section*}/feed/by/{user}' },
  { key: 'section-category', main: '{scheme}://{host}{/section*}/feed/category/{category}' },
  { key: 'section-location', main: '{scheme}://{host}{/section*}/feed/at/{location}' },
  { key: 'section-featured', main: '{scheme}://{host}{/section*}/feed/featured' },
  { key: 'section', main: '{scheme}://{host}{/section*}/feed/all' },
])

// A network sits on a Ning host or on its own domain, so its pages are read under the origin.
const pages = pageRows([
  { key: 'topic', main: '{scheme}://{host}/group/{group}/forum/topics/{topic}' },
  { key: 'topic', main: '{scheme}://{host}/forum/topics/{topic}' },
  { key: 'group', main: '{scheme}://{host}/group/{group}{/tail*}' },
  { key: 'home', main: '{scheme}://{host}{/tail*}' },
])

export const ningFeeds = defineFeedUrls('ning', feeds, { hosts, lenient: { trailingSlash: true } })

export const ningPages = definePageUrls(pages, { hosts, lenient: { trailingSlash: true } })

export const ning = definePlatform({
  hosts,
  feeds: ningFeeds,
  pages: ningPages,
})
