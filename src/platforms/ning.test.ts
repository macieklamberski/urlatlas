import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow, UrlValues } from 'urlmason'
import type { FeedSpellings } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedClaimCase, FeedMainUrlCase, PageCase } from './cases.js'
import { ning } from './ning.js'

type NingKey = Parameters<typeof ning.feeds.getFeedUrl>[0]

const networkUrl = 'https://example.com/forum'

const feedClaimCases: Array<FeedClaimCase> = [
  [
    'https://example.ning.com/forum/topics/tour-and-travel?feed=yes&xn_auth=no',
    { key: 'ning:topic' },
  ],
  [
    'https://example.ning.com/forum/topics/a-trail?groupUrl=hikers&feed=yes&xn_auth=no',
    { key: 'ning:topic' },
  ],
  [
    'https://example.ning.com/group/hikers/forum/topics/a-trail?feed=yes&xn_auth=no',
    { key: 'ning:topic' },
  ],
  [
    'https://example.ning.com/forum/topic/show?feed=yes&id=1234567%3ATopic%3A89&xn_auth=no',
    { key: 'ning:topic' },
  ],
  [
    'https://example.ning.com/group/hikers/forum/topic/show?feed=yes&id=1234567%3ATopic%3A89&xg_source=msg&xn_auth=no',
    { key: 'ning:topic' },
  ],
  ['https://example.ning.com/activity/log/list?fmt=rss', { key: 'ning:activity' }],
  ['http://example.ning.com/activity/log/list?fmt=rss', { key: 'ning:activity' }],
  [
    'https://example.ning.com/activity/log/list?fmt=rss&screenName=1abcdefghij2k',
    { key: 'ning:activity-member' },
  ],
  ['https://example.ning.com/profiles/blog/feed?xn_auth=no', { key: 'ning:blog' }],
  [
    'https://example.ning.com/profiles/blog/feed?user=1abcdefghij2k&xn_auth=no',
    { key: 'ning:blog-author' },
  ],
  ['https://example.ning.com/profiles/blog/feed?tag=travel&xn_auth=no', { key: 'ning:blog-tag' }],
  [
    'https://example.ning.com/profiles/blog/feed?promoted=1&xn_auth=no',
    { key: 'ning:blog-featured' },
  ],
  ['https://example.ning.com/forum/topic/list?feed=yes&xn_auth=no', { key: 'ning:forum' }],
  ['https://example.ning.com/forum?feed=yes&xn_auth=no', { key: 'ning:forum' }],
  ['https://example.ning.com/forum/index?feed=yes&page=2&xn_auth=no', { key: 'ning:forum' }],
  [
    'https://example.ning.com/forum/topic/list?featured=1&feed=yes&xn_auth=no',
    { key: 'ning:forum-featured' },
  ],
  [
    'https://example.ning.com/groups/group/forum?feed=yes&groupUrl=hikers&id=1234567%3AGroup%3A89&page=2&xn_auth=no',
    { key: 'ning:forum-group' },
  ],
  [
    'https://example.ning.com/forum/topic/list?feed=yes&groupUrl=hikers&xn_auth=no',
    { key: 'ning:forum-group' },
  ],
  ['https://example.ning.com/group/hikers/forum?feed=yes&xn_auth=no', { key: 'ning:forum-group' }],
  [
    'https://example.ning.com/group/hikers/forum/topic/list?feed=yes&sort=mostRecent&xn_auth=no',
    { key: 'ning:forum-group' },
  ],
  [
    'https://example.ning.com/group/hikers/forum/topic/list?featured=1&feed=yes&xn_auth=no',
    { key: 'ning:forum-group-featured' },
  ],
  [
    'https://example.ning.com/forum/topic/list?featured=1&feed=yes&groupUrl=hikers&xn_auth=no',
    { key: 'ning:forum-group-featured' },
  ],
  [
    'https://example.ning.com/forum/categories/general/listForCategory?categoryId=1234567%3ACategory%3A89&feed=yes&xn_auth=no',
    { key: 'ning:forum-category' },
  ],
  [
    'https://example.ning.com/forum/topic/listForContributor?feed=yes&user=1abcdefghij2k&xn_auth=no',
    { key: 'ning:forum-member' },
  ],
  [
    'https://example.ning.com/group/hikers/forum/topic/listForContributor?user=1abcdefghij2k&feed=yes&xn_auth=no',
    { key: 'ning:forum-group-member' },
  ],
  [
    'https://example.ning.com/forum/topic/listForContributor?feed=yes&groupUrl=hikers&user=1abcdefghij2k&xn_auth=no',
    { key: 'ning:forum-group-member' },
  ],
  [
    'https://example.ning.com/forum/topic/listForTag?feed=yes&tag=travel&xn_auth=no',
    { key: 'ning:forum-tag' },
  ],
  [
    'https://example.ning.com/group/hikers/forum/topic/listForTag?tag=travel&feed=yes&xn_auth=no',
    { key: 'ning:forum-group-tag' },
  ],
  [
    'https://example.ning.com/forum/topic/listForTag?feed=yes&groupUrl=hikers&tag=travel&xn_auth=no',
    { key: 'ning:forum-group-tag' },
  ],
  [
    'https://example.ning.com/profiles/comment/feed?attachedTo=1234567%3ABlogPost%3A89&xn_auth=no',
    { key: 'ning:blog-post-comments' },
  ],
  [
    'https://example.ning.com/profiles/statuscomment/feed?attachedTo=1234567%3AStatus%3A89&xn_auth=no',
    { key: 'ning:status-comments' },
  ],
  [
    'https://example.ning.com/photo/albumcomment/feed?attachedTo=1234567%3AAlbum%3A89&xn_auth=no',
    { key: 'ning:album-comments' },
  ],
  [
    'https://example.ning.com/photo/photo/listForContributor?rss=yes&screenName=1abcdefghij2k&xn_auth=no',
    { key: 'ning:photos-member' },
  ],
  [
    'https://example.ning.com/video/video/listForContributor?rss=yes&screenName=1abcdefghij2k&xn_auth=no',
    { key: 'ning:videos-member' },
  ],
  [
    'https://example.ning.com/video/video/listTagged?rss=yes&tag=travel&xn_auth=no',
    { key: 'ning:videos-tag' },
  ],
  [
    'https://example.ning.com/events/comment/feed?attachedTo=1234567%3AEvent%3A89&xn_auth=no',
    { key: 'ning:event-comments' },
  ],
  [
    'https://example.ning.com/activity/log/rss?sitePageId=1234567%3ASitePage%3A89',
    { key: 'ning:activity-page' },
  ],
  [
    'https://example.ning.com/profiles/friend/feed?page=2&sort=mostRecent&xn_auth=no',
    { key: 'ning:members' },
  ],
  [
    'https://example.ning.com/profiles/friend/feed?featured=1&xn_auth=no',
    { key: 'ning:members-featured' },
  ],
  [
    'https://example.ning.com/profiles/friend/feed?category=1234567%3AMemberCategory%3A89&sort=mostRecent&xn_auth=no',
    { key: 'ning:members-category' },
  ],
  ['https://example.ning.com/photo/photo/rss?xn_auth=no', { key: 'ning:photos' }],
  [
    'https://example.ning.com/photo/photo/listFeatured?rss=yes&xn_auth=no',
    { key: 'ning:photos-featured' },
  ],
  [
    'https://example.ning.com/photo/photo/listTagged?rss=yes&tag=travel&xn_auth=no',
    { key: 'ning:photos-tag' },
  ],
  ['https://example.ning.com/video/video/rss?xn_auth=no', { key: 'ning:videos' }],
  ['https://example.ning.com/video/video/rss', { key: 'ning:videos' }],
  ['http://example.ning.com/video/video/rss', { key: 'ning:videos' }],
  [
    'https://example.ning.com/video/video/rss?featured=1&xn_auth=no',
    { key: 'ning:videos-featured' },
  ],
  [
    'https://example.ning.com/video/video/listForLocation?location=Rome&rss=yes&xn_auth=no',
    { key: 'ning:videos-location' },
  ],
  ['https://example.ning.com/events/event/feed?xn_auth=no', { key: 'ning:events' }],
  [
    'https://example.ning.com/events/event/feed?user=1abcdefghij2k&xn_auth=no',
    { key: 'ning:events-member' },
  ],
  ['https://example.ning.com/groups/group/feed?xn_auth=no', { key: 'ning:groups' }],
  [
    'https://example.ning.com/groups/group/feed?featured=1&xn_auth=no',
    { key: 'ning:groups-featured' },
  ],
  [
    'https://example.ning.com/page/page/list?feed=yes&sort=mostRecent&xn_auth=no',
    { key: 'ning:pages' },
  ],
  [
    'https://example.ning.com/page/page/list?feed=yes&groupUrl=hikers&sort=mostRecent&xn_auth=no',
    { key: 'ning:pages-group' },
  ],
  [
    'https://example.ning.com/group/hikers/page/page/list?feed=yes&sort=mostRecent&xn_auth=no',
    { key: 'ning:pages-group' },
  ],
  [
    'https://example.ning.com/page/page/listForContributor?feed=yes&sort=mostRecent&user=1abcdefghij2k&xn_auth=no',
    { key: 'ning:pages-member' },
  ],
  [
    'https://example.ning.com/notes/index/feed?sort=updated&type=all&xn_auth=no',
    { key: 'ning:notes' },
  ],
  [
    'https://example.ning.com/leaderboards/photos/month?feed=yes&imageMaxSize=240&images=yes&n=20&xn_auth=no',
    { key: 'ning:leaderboard' },
  ],
  ['https://example.ning.com/blog/feed/all', { key: 'ning:section' }],
  ['https://example.ning.com/profiles/blogs/feed/all', { key: 'ning:section' }],
  ['https://example.ning.com/profiles/blogs/feed/featured', { key: 'ning:section-featured' }],
  ['https://example.ning.com/profiles/blogs/feed/tag/travel', { key: 'ning:section-tag' }],
  ['https://example.ning.com/forum/topics/feed/tag/travel', { key: 'ning:section-tag' }],
  ['https://example.ning.com/events/feed/by/alice', { key: 'ning:section-author' }],
  ['https://example.ning.com/photo/feed/category/Travel+Photos', { key: 'ning:section-category' }],
  ['https://example.ning.com/videos/feed/at/rome', { key: 'ning:section-location' }],
  ['https://example.ning.com/groups/hikers/photos/feed/all', { key: 'ning:group-section' }],
  ['http://example.ning.com/group/hikers/forum/topics/feed/all', { key: 'ning:group-section' }],
  ['https://example.ning.com/group/hikers/forum/topics/feed/all', { key: 'ning:group-section' }],
  [
    'https://example.ning.com/groups/hikers/forum/feed/featured',
    { key: 'ning:group-section-featured' },
  ],
  [
    'https://example.ning.com/group/hikers/forum/feed/featured',
    { key: 'ning:group-section-featured' },
  ],
  [
    'https://example.ning.com/groups/hikers/forum/feed/tag/travel',
    { key: 'ning:group-section-tag' },
  ],
  [
    'https://example.ning.com/group/hikers/forum/feed/tag/travel',
    { key: 'ning:group-section-tag' },
  ],
  [
    'https://example.ning.com/groups/hikers/photos/feed/category/Trails',
    { key: 'ning:group-section-category' },
  ],
  [
    'https://example.ning.com/group/hikers/photos/feed/category/Trails',
    { key: 'ning:group-section-category' },
  ],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  [
    'http://example.ning.com/forum/topics/tour-and-travel/?xn_auth=no&feed=yes',
    { key: 'ning:topic' },
  ],
  ['https://example.ning.com/profiles/blog/feed/?xn_auth=no', { key: 'ning:blog' }],
  ['https://example.ning.com/forum/index/?feed=yes&page=2&xn_auth=no', { key: 'ning:forum' }],
  ['https://example.ning.com/blog/feed/all/', { key: 'ning:section' }],
  ['https://example.ning.com/groups/hikers/photos/feed/all/', { key: 'ning:group-section' }],
]

const feedBuildCases: Array<[NingKey, UrlValues, string]> = [
  [
    'topic',
    { topic: 'a-trail', group: 'hikers' },
    'https://example.com/forum/topics/a-trail?groupUrl=hikers&feed=yes&xn_auth=no',
  ],
  ['activity', {}, 'https://example.com/activity/log/list?fmt=rss'],
  [
    'activity-member',
    { member: '1abcdefghij2k' },
    'https://example.com/activity/log/list?fmt=rss&screenName=1abcdefghij2k',
  ],
  ['blog', {}, 'https://example.com/profiles/blog/feed?xn_auth=no'],
  [
    'blog-author',
    { user: '1abcdefghij2k' },
    'https://example.com/profiles/blog/feed?user=1abcdefghij2k&xn_auth=no',
  ],
  ['blog-tag', { tag: 'travel' }, 'https://example.com/profiles/blog/feed?tag=travel&xn_auth=no'],
  ['blog-featured', {}, 'https://example.com/profiles/blog/feed?promoted=1&xn_auth=no'],
  ['forum', {}, 'https://example.com/forum/topic/list?feed=yes&xn_auth=no'],
  ['forum-featured', {}, 'https://example.com/forum/topic/list?featured=1&feed=yes&xn_auth=no'],
  [
    'forum-group',
    { group: 'hikers' },
    'https://example.com/group/hikers/forum?feed=yes&xn_auth=no',
  ],
  [
    'forum-group-featured',
    { group: 'hikers' },
    'https://example.com/group/hikers/forum/topic/list?featured=1&feed=yes&xn_auth=no',
  ],
  [
    'forum-category',
    { category: 'general' },
    'https://example.com/forum/categories/general/listForCategory?feed=yes&xn_auth=no',
  ],
  [
    'forum-member',
    { user: '1abcdefghij2k' },
    'https://example.com/forum/topic/listForContributor?user=1abcdefghij2k&feed=yes&xn_auth=no',
  ],
  [
    'forum-group-member',
    { group: 'hikers', user: '1abcdefghij2k' },
    'https://example.com/group/hikers/forum/topic/listForContributor?user=1abcdefghij2k&feed=yes&xn_auth=no',
  ],
  [
    'forum-tag',
    { tag: 'travel' },
    'https://example.com/forum/topic/listForTag?tag=travel&feed=yes&xn_auth=no',
  ],
  [
    'forum-group-tag',
    { group: 'hikers', tag: 'travel' },
    'https://example.com/group/hikers/forum/topic/listForTag?tag=travel&feed=yes&xn_auth=no',
  ],
  [
    'blog-post-comments',
    { post: '1234567:BlogPost:89' },
    'https://example.com/profiles/comment/feed?attachedTo=1234567:BlogPost:89&xn_auth=no',
  ],
  [
    'status-comments',
    { status: '1234567:Status:89' },
    'https://example.com/profiles/statuscomment/feed?attachedTo=1234567:Status:89&xn_auth=no',
  ],
  [
    'album-comments',
    { album: '1234567:Album:89' },
    'https://example.com/photo/albumcomment/feed?attachedTo=1234567:Album:89&xn_auth=no',
  ],
  [
    'photos-member',
    { member: '1abcdefghij2k' },
    'https://example.com/photo/photo/listForContributor?screenName=1abcdefghij2k&rss=yes&xn_auth=no',
  ],
  [
    'videos-member',
    { member: '1abcdefghij2k' },
    'https://example.com/video/video/listForContributor?screenName=1abcdefghij2k&rss=yes&xn_auth=no',
  ],
  [
    'videos-tag',
    { tag: 'travel' },
    'https://example.com/video/video/listTagged?tag=travel&rss=yes&xn_auth=no',
  ],
  [
    'event-comments',
    { event: '1234567:Event:89' },
    'https://example.com/events/comment/feed?attachedTo=1234567:Event:89&xn_auth=no',
  ],
  [
    'activity-page',
    { page: '1234567:SitePage:89' },
    'https://example.com/activity/log/rss?sitePageId=1234567:SitePage:89',
  ],
  ['members', {}, 'https://example.com/profiles/friend/feed?xn_auth=no'],
  ['members-featured', {}, 'https://example.com/profiles/friend/feed?xn_auth=no&featured=1'],
  [
    'members-category',
    { category: '1234567:MemberCategory:89' },
    'https://example.com/profiles/friend/feed?category=1234567:MemberCategory:89&xn_auth=no',
  ],
  ['photos', {}, 'https://example.com/photo/photo/rss?xn_auth=no'],
  ['photos-featured', {}, 'https://example.com/photo/photo/listFeatured?rss=yes&xn_auth=no'],
  [
    'photos-tag',
    { tag: 'travel' },
    'https://example.com/photo/photo/listTagged?tag=travel&rss=yes&xn_auth=no',
  ],
  ['videos', {}, 'https://example.com/video/video/rss?xn_auth=no'],
  ['videos-featured', {}, 'https://example.com/video/video/rss?xn_auth=no&featured=1'],
  [
    'videos-location',
    { location: 'Rome' },
    'https://example.com/video/video/listForLocation?rss=yes&xn_auth=no&location=Rome',
  ],
  ['events', {}, 'https://example.com/events/event/feed?xn_auth=no'],
  [
    'events-member',
    { user: '1abcdefghij2k' },
    'https://example.com/events/event/feed?user=1abcdefghij2k&xn_auth=no',
  ],
  ['groups', {}, 'https://example.com/groups/group/feed?xn_auth=no'],
  ['groups-featured', {}, 'https://example.com/groups/group/feed?xn_auth=no&featured=1'],
  ['pages', {}, 'https://example.com/page/page/list?feed=yes&xn_auth=no'],
  [
    'pages-group',
    { group: 'hikers' },
    'https://example.com/page/page/list?groupUrl=hikers&feed=yes&xn_auth=no',
  ],
  [
    'pages-member',
    { user: '1abcdefghij2k' },
    'https://example.com/page/page/listForContributor?feed=yes&user=1abcdefghij2k&xn_auth=no',
  ],
  ['notes', {}, 'https://example.com/notes/index/feed?xn_auth=no'],
  [
    'leaderboard',
    { type: 'photos', period: 'month' },
    'https://example.com/leaderboards/photos/month?feed=yes&xn_auth=no',
  ],
  [
    'group-section-tag',
    { group: 'hikers', section: 'forum', tag: 'travel' },
    'https://example.com/group/hikers/forum/feed/tag/travel',
  ],
  [
    'group-section-category',
    { group: 'hikers', section: 'photos', category: 'Trails' },
    'https://example.com/group/hikers/photos/feed/category/Trails',
  ],
  [
    'group-section-featured',
    { group: 'hikers', section: 'forum' },
    'https://example.com/group/hikers/forum/feed/featured',
  ],
  [
    'group-section',
    { group: 'hikers', section: 'forum/topics' },
    'https://example.com/group/hikers/forum/topics/feed/all',
  ],
  [
    'section-tag',
    { section: 'profiles/blogs', tag: 'travel' },
    'https://example.com/profiles/blogs/feed/tag/travel',
  ],
  [
    'section-author',
    { section: 'events', user: 'alice' },
    'https://example.com/events/feed/by/alice',
  ],
  [
    'section-category',
    { section: 'photo', category: 'Travel' },
    'https://example.com/photo/feed/category/Travel',
  ],
  [
    'section-location',
    { section: 'videos', location: 'rome' },
    'https://example.com/videos/feed/at/rome',
  ],
  [
    'section-featured',
    { section: 'profiles/blogs' },
    'https://example.com/profiles/blogs/feed/featured',
  ],
  ['section', { section: 'blog' }, 'https://example.com/blog/feed/all'],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  [
    'https://example.ning.com/group/hikers/forum/topics/a-trail?feed=yes&xn_auth=no',
    'https://example.ning.com/forum/topics/a-trail?groupUrl=hikers&feed=yes&xn_auth=no',
  ],
  [
    'https://example.ning.com/forum?feed=yes&xn_auth=no',
    'https://example.ning.com/forum/topic/list?feed=yes&xn_auth=no',
  ],
  [
    'http://example.ning.com/forum?feed=yes&xn_auth=no',
    'http://example.ning.com/forum/topic/list?feed=yes&xn_auth=no',
  ],
  [
    'https://example.ning.com/forum/index?feed=yes&xn_auth=no',
    'https://example.ning.com/forum/topic/list?feed=yes&xn_auth=no',
  ],
  [
    'https://example.ning.com/forum/index?feed=yes&page=2&xn_auth=no',
    'https://example.ning.com/forum/topic/list?feed=yes&xn_auth=no&page=2',
  ],
  [
    'https://example.ning.com/forum/topic/list?feed=yes&groupUrl=hikers&xn_auth=no',
    'https://example.ning.com/group/hikers/forum?feed=yes&xn_auth=no',
  ],
  [
    'https://example.ning.com/groups/group/forum?groupUrl=hikers&feed=yes&xn_auth=no',
    'https://example.ning.com/group/hikers/forum?feed=yes&xn_auth=no',
  ],
  [
    'https://example.ning.com/group/hikers/forum?feed=yes&groupUrl=hikers&page=2&xn_auth=no',
    'https://example.ning.com/group/hikers/forum?feed=yes&xn_auth=no&page=2',
  ],
  [
    'https://example.ning.com/group/hikers/forum/topic/list?feed=yes&sort=mostRecent&xn_auth=no',
    'https://example.ning.com/group/hikers/forum?feed=yes&xn_auth=no&sort=mostRecent',
  ],
  [
    'https://example.ning.com/forum/topic/list?featured=1&feed=yes&groupUrl=hikers&xn_auth=no',
    'https://example.ning.com/group/hikers/forum/topic/list?featured=1&feed=yes&xn_auth=no',
  ],
  [
    'https://example.ning.com/forum/topic/listForContributor?feed=yes&groupUrl=hikers&user=1abcdefghij2k&xn_auth=no',
    'https://example.ning.com/group/hikers/forum/topic/listForContributor?user=1abcdefghij2k&feed=yes&xn_auth=no',
  ],
  [
    'https://example.ning.com/forum/topic/listForTag?feed=yes&groupUrl=hikers&tag=travel&xn_auth=no',
    'https://example.ning.com/group/hikers/forum/topic/listForTag?tag=travel&feed=yes&xn_auth=no',
  ],
  [
    'https://example.ning.com/group/hikers/page/page/list?feed=yes&xn_auth=no',
    'https://example.ning.com/page/page/list?groupUrl=hikers&feed=yes&xn_auth=no',
  ],
  [
    'https://example.ning.com/video/video/rss',
    'https://example.ning.com/video/video/rss?xn_auth=no',
  ],
]

const pageCases: Array<PageCase> = [
  [
    'https://example.ning.com/forum/topics/tour-and-travel',
    'topic',
    { topic: 'tour-and-travel', scheme: 'https', host: 'example.ning.com' },
  ],
  [
    'https://example.ning.com/group/hikers/forum/topics/best-trails',
    'topic',
    { group: 'hikers', topic: 'best-trails', scheme: 'https', host: 'example.ning.com' },
  ],
  [
    'https://example.ning.com/group/hikers',
    'group',
    { group: 'hikers', scheme: 'https', host: 'example.ning.com' },
  ],
  [
    'https://example.ning.com/group/hikers/page/about',
    'group',
    { group: 'hikers', scheme: 'https', host: 'example.ning.com' },
  ],
  ['https://example.ning.com/', 'home', { scheme: 'https', host: 'example.ning.com' }],
  ['https://example.com/profiles/blogs/a-post', 'home', { scheme: 'https', host: 'example.com' }],
  ['https://example.com/forum/topics/', 'home', { scheme: 'https', host: 'example.com' }],
  ['https://example.com/forum/topics/a/b', 'home', { scheme: 'https', host: 'example.com' }],
]

const refusedPageValues: Array<string> = ['not-a-url']

describe('ning', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      const exactRead = ning.feeds.readUrl(value)

      expect(ning.feeds.getFeedHint(value)).toEqual(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should return undefined for a topic page', () => {
      const value = 'https://example.ning.com/forum/topics/tour-and-travel'

      expect(ning.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a topic feed without xn_auth', () => {
      const value = 'https://example.ning.com/forum/topics/tour-and-travel?feed=yes'

      expect(ning.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a topic page with xn_auth and no feed parameter', () => {
      const value = 'https://example.ning.com/forum/topics/tour-and-travel?xn_auth=no'

      expect(ning.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the activity list without a format', () => {
      const value = 'https://example.ning.com/activity/log/list'

      expect(ning.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the activity list in a format that is not rss', () => {
      const value = 'https://example.ning.com/activity/log/list?fmt=atom'

      expect(ning.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the blog feed without xn_auth', () => {
      const value = 'https://example.ning.com/profiles/blog/feed'

      expect(ning.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the blog feed with xn_auth=yes', () => {
      const value = 'https://example.ning.com/profiles/blog/feed?xn_auth=yes'

      expect(ning.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the featured videos feed without xn_auth', () => {
      const value = 'https://example.ning.com/video/video/rss?featured=1'

      expect(ning.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a blog post page', () => {
      const value = 'https://example.ning.com/profiles/blogs/a-post'

      expect(ning.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a group page', () => {
      const value = 'https://example.ning.com/group/hikers'

      expect(ning.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a section feed path without a filter', () => {
      const value = 'https://example.ning.com/blog/feed'

      expect(ning.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a section feed path without a section', () => {
      const value = 'https://example.ning.com/feed/all'

      expect(ning.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on a custom domain', () => {
      const value = 'https://example.com/activity/log/list?fmt=rss'

      expect(ning.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on the apex', () => {
      const value = 'https://ning.com/activity/log/list?fmt=rss'

      expect(ning.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on www', () => {
      const value = 'https://www.ning.com/profiles/blog/feed?xn_auth=no'

      expect(ning.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on a nested subdomain', () => {
      const value = 'https://forum.example.ning.com/forum/topic/list?feed=yes&xn_auth=no'

      expect(ning.feeds.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expect(ning.feeds.getFeedHint(value)).toEqual(expected)
      })
    })
  })

  describe('getFeedUrl', () => {
    it.each(feedBuildCases)('should build the %s feed', (key, value, expected) => {
      const pageFeeds = ning.feeds.forSite(networkUrl)

      expect(pageFeeds?.getFeedUrl(key, { values: value })).toBe(expected)
    })

    it('should build the topic feed without groupUrl for a topic outside a group', () => {
      const value = { topic: 'a-trail' }
      const expected = 'https://example.com/forum/topics/a-trail?feed=yes&xn_auth=no'
      const pageFeeds = ning.feeds.forSite(networkUrl)

      expect(pageFeeds?.getFeedUrl('topic', { values: value })).toBe(expected)
    })

    it('should return undefined for the topic feed without a topic', () => {
      const value = {}
      const pageFeeds = ning.feeds.forSite(networkUrl)

      expect(pageFeeds?.getFeedUrl('topic', { values: value })).toBeUndefined()
    })

    it('should return undefined for the group forum feed when the group is undefined', () => {
      const value = { group: undefined }
      const pageFeeds = ning.feeds.forSite(networkUrl)

      expect(pageFeeds?.getFeedUrl('forum-group', { values: value })).toBeUndefined()
    })

    it('should encode a blog tag that holds & and spaces', () => {
      const value = { tag: 'road trips & hikes' }
      const expected =
        'https://example.com/profiles/blog/feed?tag=road%20trips%20%26%20hikes&xn_auth=no'
      const pageFeeds = ning.feeds.forSite(networkUrl)

      expect(pageFeeds?.getFeedUrl('blog-tag', { values: value })).toBe(expected)
    })

    it('should encode a space in a video location', () => {
      const value = { location: 'New York' }
      const expected =
        'https://example.com/video/video/listForLocation?rss=yes&xn_auth=no&location=New%20York'
      const pageFeeds = ning.feeds.forSite(networkUrl)

      expect(pageFeeds?.getFeedUrl('videos-location', { values: value })).toBe(expected)
    })

    it('should encode a space in a section tag', () => {
      const value = {
        section: 'blog',
        tag: 'road trips',
      }
      const expected = 'https://example.com/blog/feed/tag/road%20trips'
      const pageFeeds = ning.feeds.forSite(networkUrl)

      expect(pageFeeds?.getFeedUrl('section-tag', { values: value })).toBe(expected)
    })

    it('should build a feed on the host of a network subdomain', () => {
      const value = 'https://example.ning.com/group/hikers'
      const expected = 'https://example.ning.com/profiles/blog/feed?xn_auth=no'
      const pageFeeds = ning.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('blog')).toBe(expected)
    })

    it('should keep the scheme of an http network', () => {
      const value = 'http://example.ning.com/group/hikers'
      const expected = 'http://example.ning.com/activity/log/list?fmt=rss'
      const pageFeeds = ning.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('activity')).toBe(expected)
    })

    it('should return undefined for a feed without the page of a network', () => {
      expect(ning.feeds.getFeedUrl('activity')).toBeUndefined()
    })
  })

  describe('getFeedSpellings', () => {
    it('should return the topic feed of a group topic under each of its paths', () => {
      const value = {
        topic: 'a-trail',
        group: 'hikers',
      }
      const expected: FeedSpellings = {
        uri: [
          'https://example.com/forum/topics/a-trail?groupUrl=hikers&feed=yes&xn_auth=no',
          'https://example.com/group/hikers/forum/topics/a-trail?feed=yes&xn_auth=no',
          'https://example.com/group/hikers/forum/topic/show?feed=yes&id=a-trail&xn_auth=no',
        ],
        hint: { key: 'ning:topic' },
      }
      const pageFeeds = ning.feeds.forSite(networkUrl)

      expect(pageFeeds?.getFeedSpellings('topic', { values: value })).toEqual(expected)
    })

    it('should return the forum feed under each of its paths', () => {
      const expected: FeedSpellings = {
        uri: [
          'https://example.com/forum/topic/list?feed=yes&xn_auth=no',
          'https://example.com/forum?feed=yes&xn_auth=no',
          'https://example.com/forum/index?feed=yes&xn_auth=no',
        ],
        hint: { key: 'ning:forum' },
      }
      const pageFeeds = ning.feeds.forSite(networkUrl)

      expect(pageFeeds?.getFeedSpellings('forum')).toEqual(expected)
    })

    it('should return the group forum feed under each of its paths', () => {
      const value = { group: 'hikers' }
      const expected: FeedSpellings = {
        uri: [
          'https://example.com/group/hikers/forum?feed=yes&xn_auth=no',
          'https://example.com/groups/group/forum?groupUrl=hikers&feed=yes&xn_auth=no',
          'https://example.com/forum/topic/list?feed=yes&groupUrl=hikers&xn_auth=no',
          'https://example.com/group/hikers/forum/topic/list?feed=yes&xn_auth=no',
          'https://example.com/group/hikers/forum?groupUrl=hikers&feed=yes&xn_auth=no',
        ],
        hint: { key: 'ning:forum-group' },
      }
      const pageFeeds = ning.feeds.forSite(networkUrl)

      expect(pageFeeds?.getFeedSpellings('forum-group', { values: value })).toEqual(expected)
    })

    it('should return the videos feed with and without xn_auth', () => {
      const expected: FeedSpellings = {
        uri: [
          'https://example.com/video/video/rss?xn_auth=no',
          'https://example.com/video/video/rss',
        ],
        hint: { key: 'ning:videos' },
      }
      const pageFeeds = ning.feeds.forSite(networkUrl)

      expect(pageFeeds?.getFeedSpellings('videos')).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      const exactRead = ning.feeds.readUrl(value)

      expect(getMainFeedUrl(value, [ning])).toBe(expected)
      expect(exactRead?.isLenientMatch).not.toBe(true)
    })

    it('should keep a topic feed already on its main URL', () => {
      const value = 'https://example.ning.com/forum/topics/tour-and-travel?feed=yes&xn_auth=no'

      expect(getMainFeedUrl(value, [ning])).toBe(value)
    })

    it('should keep a group forum feed whose groupUrl names another group as written', () => {
      const value = 'https://example.ning.com/group/hikers/forum?feed=yes&groupUrl=other&xn_auth=no'
      const expected =
        'https://example.ning.com/group/hikers/forum?feed=yes&xn_auth=no&groupUrl=other'

      expect(getMainFeedUrl(value, [ning])).toBe(expected)
    })

    it('should keep a group forum feed already on its main URL', () => {
      const value = 'https://example.ning.com/group/hikers/forum?feed=yes&xn_auth=no'

      expect(getMainFeedUrl(value, [ning])).toBe(value)
    })

    it('should keep the activity feed over http', () => {
      const value = 'http://example.ning.com/activity/log/list?fmt=rss'

      expect(getMainFeedUrl(value, [ning])).toBe(value)
    })

    it('should return undefined for a videos feed without xn_auth on a custom domain', () => {
      const value = 'https://example.com/video/video/rss'

      expect(getMainFeedUrl(value, [ning])).toBeUndefined()
    })

    it('should return undefined for a topic page', () => {
      const value = 'https://example.ning.com/forum/topics/tour-and-travel'

      expect(getMainFeedUrl(value, [ning])).toBeUndefined()
    })

    it('should drop www in front of a network under http', () => {
      const value = 'http://www.example.ning.com/activity/log/list?fmt=rss'
      const expected = 'http://example.ning.com/activity/log/list?fmt=rss'

      expect(getMainFeedUrl(value, [ning])).toBe(expected)
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page under its origin', (value, key, params) => {
      const options = { base: [] }
      const page: UrlMatch<string, UrlRow> | undefined = ning.pages.readUrl(value, options)

      expect(page?.key).toBe(key)
      expect(page?.values).toEqual(params)
      expect(page?.isLenientMatch).not.toBe(true)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      const options = { base: [] }

      expect(ning.pages.readUrl(value, options)).toBeUndefined()
    })

    it('should read a capitalized route word as a lenient match', () => {
      const value = 'https://example.ning.com/Forum/topics/tour-and-travel'
      const page = ning.pages.readUrl(value)

      expect(page?.key).toBe('topic')
      expect(page?.isLenientMatch).toBe(true)
    })
  })
})
