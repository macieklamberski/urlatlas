import { describe, expect, it } from 'bun:test'
import type { UrlValues } from 'urlmason'
import type { FeedEntry, FeedFormat, FeedSpellings } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type {
  FeedClaimCase,
  FeedMainUrlCase,
  PageCase,
  PlayerCase,
  PlayerMainUrlCase,
} from './cases.js'
import { expectFeedHint, expectMainFeedUrl, expectMainUrl, expectRead } from './cases.js'
import { flickr, isFlickrNsid } from './flickr.js'

type FlickrKey = Parameters<typeof flickr.feeds.getFeedUrl>[0]

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://www.flickr.com/services/feeds/forums.gne', { key: 'flickr:forum', format: 'atom' }],
  ['https://api.flickr.com/services/feeds/forums.gne', { key: 'flickr:forum', format: 'atom' }],
  ['http://www.flickr.com/services/feeds/forums.gne', { key: 'flickr:forum', format: 'atom' }],
  [
    'https://www.flickr.com/services/feeds/forums.gne?lang=en-us',
    { key: 'flickr:forum', format: 'atom' },
  ],
  [
    'https://www.flickr.com/services/feeds/forums.gne?format=atom',
    { key: 'flickr:forum', format: 'atom' },
  ],
  [
    'https://www.flickr.com/services/feeds/forums.gne?format=atom_1',
    { key: 'flickr:forum', format: 'atom' },
  ],
  [
    'https://www.flickr.com/services/feeds/forums.gne?format=atom_03',
    { key: 'flickr:forum', format: 'atom' },
  ],
  [
    'https://www.flickr.com/services/feeds/forums.gne?format=ATOM',
    { key: 'flickr:forum', format: 'atom' },
  ],
  [
    'https://www.flickr.com/services/feeds/forums.gne?format=rss_200',
    { key: 'flickr:forum', format: 'rss' },
  ],
  [
    'https://api.flickr.com/services/feeds/forums.gne?format=rss_200',
    { key: 'flickr:forum', format: 'rss' },
  ],
  [
    'https://www.flickr.com/services/feeds/forums.gne?format=rss',
    { key: 'flickr:forum', format: 'rss' },
  ],
  [
    'https://www.flickr.com/services/feeds/forums.gne?format=rss2',
    { key: 'flickr:forum', format: 'rss' },
  ],
  [
    'https://www.flickr.com/services/feeds/forums.gne?format=rss_091',
    { key: 'flickr:forum', format: 'rss' },
  ],
  [
    'https://www.flickr.com/services/feeds/forums.gne?format=rss_092',
    { key: 'flickr:forum', format: 'rss' },
  ],
  [
    'https://www.flickr.com/services/feeds/forums.gne?format=RSS2',
    { key: 'flickr:forum', format: 'rss' },
  ],
  [
    'https://www.flickr.com/services/feeds/photos_public.gne',
    { key: 'flickr:recent', format: 'atom' },
  ],
  [
    'https://flickr.com/services/feeds/photos_public.gne?format=atom_1',
    { key: 'flickr:recent', format: 'atom' },
  ],
  [
    'https://api.flickr.com/services/feeds/photos_public.gne?format=rss_200',
    { key: 'flickr:recent', format: 'rss' },
  ],
  [
    'http://api.flickr.com/services/feeds/photos_public.gne?format=rss_200',
    { key: 'flickr:recent', format: 'rss' },
  ],
  [
    'https://www.flickr.com/services/feeds/photos_public.gne?format=rss2',
    { key: 'flickr:recent', format: 'rss' },
  ],
  ['https://www.flickr.com/services/feeds/geo', { key: 'flickr:recent-geo', format: 'atom' }],
  [
    'https://api.flickr.com/services/feeds/geo?format=atom',
    { key: 'flickr:recent-geo', format: 'atom' },
  ],
  [
    'https://www.flickr.com/services/feeds/geo?format=rss_200',
    { key: 'flickr:recent-geo', format: 'rss' },
  ],
  [
    'https://flickr.com/services/feeds/geo?format=rss_091',
    { key: 'flickr:recent-geo', format: 'rss' },
  ],
  [
    'https://www.flickr.com/services/feeds/photos_public.gne?tags=cats',
    { key: 'flickr:tag', format: 'atom' },
  ],
  [
    'https://www.flickr.com/services/feeds/photos_public.gne?id=&tags=cats',
    { key: 'flickr:tag', format: 'atom' },
  ],
  [
    'https://api.flickr.com/services/feeds/photos_public.gne?tags=cats&format=atom_03',
    { key: 'flickr:tag', format: 'atom' },
  ],
  [
    'https://www.flickr.com/services/feeds/photos_public.gne?tags=cats&format=rss_200',
    { key: 'flickr:tag', format: 'rss' },
  ],
  [
    'https://api.flickr.com/services/feeds/photos_public.gne?format=rss_200&lang=en-us&tags=cats',
    { key: 'flickr:tag', format: 'rss' },
  ],
  [
    'https://www.flickr.com/services/feeds/photos_public.gne?tags=cats&format=rss',
    { key: 'flickr:tag', format: 'rss' },
  ],
  [
    'https://www.flickr.com/services/feeds/photos_public.gne?id=87654321@N07',
    { key: 'flickr:photos', format: 'atom' },
  ],
  [
    'http://api.flickr.com/services/feeds/photos_public.gne?id=87654321@N07',
    { key: 'flickr:photos', format: 'atom' },
  ],
  [
    'https://api.flickr.com/services/feeds/photos_public.gne?format=atom&id=87654321%40N07&lang=en-us',
    { key: 'flickr:photos', format: 'atom' },
  ],
  [
    'https://www.flickr.com/services/feeds/photos_public.gne?id=87654321@N07&format=rss2',
    { key: 'flickr:photos', format: 'rss' },
  ],
  [
    'https://www.flickr.com/services/feeds/photos_faves.gne?id=87654321@N07',
    { key: 'flickr:faves', format: 'atom' },
  ],
  [
    'https://www.flickr.com/services/feeds/photos_faves.gne?id=87654321@N07&tags=cats',
    { key: 'flickr:faves', format: 'atom' },
  ],
  [
    'https://www.flickr.com/services/feeds/photos_faves.gne?nsid=87654321@N07',
    { key: 'flickr:faves', format: 'atom' },
  ],
  [
    'https://api.flickr.com/services/feeds/photos_faves.gne?id=87654321@N07&format=atom',
    { key: 'flickr:faves', format: 'atom' },
  ],
  [
    'https://www.flickr.com/services/feeds/photos_faves.gne?nsid=87654321@N07&format=atom_1',
    { key: 'flickr:faves', format: 'atom' },
  ],
  [
    'https://www.flickr.com/services/feeds/photos_faves.gne?id=87654321@N07&format=rss_200',
    { key: 'flickr:faves', format: 'rss' },
  ],
  [
    'https://api.flickr.com/services/feeds/photos_faves.gne?format=rss_200&lang=en-us&nsid=87654321%40N07',
    { key: 'flickr:faves', format: 'rss' },
  ],
  [
    'https://www.flickr.com/services/feeds/photos_faves.gne?id=87654321@N07&format=rss_092',
    { key: 'flickr:faves', format: 'rss' },
  ],
  [
    'https://www.flickr.com/services/feeds/photos_faves.gne?nsid=87654321@N07&format=rss',
    { key: 'flickr:faves', format: 'rss' },
  ],
  [
    'https://www.flickr.com/services/feeds/groups_pool.gne?id=42097308@N00',
    { key: 'flickr:group-pool', format: 'atom' },
  ],
  [
    'https://www.flickr.com/services/feeds/groups_pool.gne?id=42097308@N00&tags=cats',
    { key: 'flickr:group-pool', format: 'atom' },
  ],
  [
    'https://api.flickr.com/services/feeds/groups_pool.gne?format=atom&id=42097308@N00&lang=en-us',
    { key: 'flickr:group-pool', format: 'atom' },
  ],
  [
    'https://www.flickr.com/services/feeds/groups_pool.gne?id=42097308@N00&format=rss_200',
    { key: 'flickr:group-pool', format: 'rss' },
  ],
  [
    'https://www.flickr.com/services/feeds/groups_pool.gne?id=42097308@N00&format=rss2',
    { key: 'flickr:group-pool', format: 'rss' },
  ],
  [
    'https://www.flickr.com/services/feeds/groups_discuss.gne?id=42097308@N00',
    { key: 'flickr:group-discuss', format: 'atom' },
  ],
  [
    'https://www.flickr.com/services/feeds/groups_discuss.gne?id=42097308@N00&tags=cats',
    { key: 'flickr:group-discuss', format: 'atom' },
  ],
  [
    'https://flickr.com/services/feeds/groups_discuss.gne?id=42097308@N00&format=atom_1',
    { key: 'flickr:group-discuss', format: 'atom' },
  ],
  [
    'https://api.flickr.com/services/feeds/groups_discuss.gne?format=rss_200&id=42097308%40N00&lang=en-us',
    { key: 'flickr:group-discuss', format: 'rss' },
  ],
  [
    'https://www.flickr.com/services/feeds/groups_discuss.gne?id=42097308@N00&format=rss_092',
    { key: 'flickr:group-discuss', format: 'rss' },
  ],
  [
    'https://www.flickr.com/services/feeds/photos_public.gne?g=42097308@N00',
    { key: 'flickr:group-photos', format: 'atom' },
  ],
  [
    'https://flickr.com/services/feeds/photos_public.gne?g=42097308@N00&format=atom',
    { key: 'flickr:group-photos', format: 'atom' },
  ],
  [
    'https://api.flickr.com/services/feeds/photos_public.gne?format=rss_200&g=42097308%40N00',
    { key: 'flickr:group-photos', format: 'rss' },
  ],
  [
    'https://www.flickr.com/services/feeds/photos_public.gne?g=42097308@N00&format=rss',
    { key: 'flickr:group-photos', format: 'rss' },
  ],
  [
    'https://www.flickr.com/services/feeds/geo/?g=42097308@N00',
    { key: 'flickr:group-geo', format: 'atom' },
  ],
  [
    'https://www.flickr.com/services/feeds/geo/?g=42097308@N00&lang=en-us',
    { key: 'flickr:group-geo', format: 'atom' },
  ],
  [
    'https://api.flickr.com/services/feeds/geo/?g=42097308@N00&format=atom_03',
    { key: 'flickr:group-geo', format: 'atom' },
  ],
  [
    'https://www.flickr.com/services/feeds/geo/?g=42097308@N00&format=rss_200',
    { key: 'flickr:group-geo', format: 'rss' },
  ],
  [
    'https://flickr.com/services/feeds/geo/?g=42097308@N00&format=rss2',
    { key: 'flickr:group-geo', format: 'rss' },
  ],
  [
    'https://www.flickr.com/services/feeds/photos_public.gne?id=87654321@N07&tags=cats',
    { key: 'flickr:photos-tag', format: 'atom' },
  ],
  [
    'https://api.flickr.com/services/feeds/photos_public.gne?id=87654321@N07&tags=cats&format=atom',
    { key: 'flickr:photos-tag', format: 'atom' },
  ],
  [
    'http://api.flickr.com/services/feeds/photos_public.gne?format=rss_200&id=87654321%40N07&tags=cats',
    { key: 'flickr:photos-tag', format: 'rss' },
  ],
  [
    'https://www.flickr.com/services/feeds/photos_public.gne?id=87654321@N07&tags=cats&format=rss_091',
    { key: 'flickr:photos-tag', format: 'rss' },
  ],
  [
    'https://www.flickr.com/services/feeds/photoset.gne?nsid=87654321@N07&set=72157600000000000',
    { key: 'flickr:photoset', format: 'atom' },
  ],
  [
    'https://api.flickr.com/services/feeds/photoset.gne?set=72157600000000000&nsid=87654321@N07&lang=en-us',
    { key: 'flickr:photoset', format: 'atom' },
  ],
  [
    'https://flickr.com/services/feeds/photoset.gne?nsid=87654321@N07&set=72157600000000000&format=atom_1',
    { key: 'flickr:photoset', format: 'atom' },
  ],
  [
    'https://api.flickr.com/services/feeds/photoset.gne?set=72157600000000000&nsid=87654321@N07&format=rss_200',
    { key: 'flickr:photoset', format: 'rss' },
  ],
  [
    'https://www.flickr.com/services/feeds/photoset.gne?nsid=87654321@N07&set=72157600000000000&format=rss2',
    { key: 'flickr:photoset', format: 'rss' },
  ],
  [
    'https://www.flickr.com/services/feeds/photos_friends.gne?user_id=87654321@N07',
    { key: 'flickr:contacts', format: 'atom' },
  ],
  [
    'https://flickr.com/services/feeds/photos_friends.gne?user_id=87654321@N07&format=atom',
    { key: 'flickr:contacts', format: 'atom' },
  ],
  [
    'https://api.flickr.com/services/feeds/photos_friends.gne?user_id=87654321@N07&friends=0&display_all=1&format=rss_200',
    { key: 'flickr:contacts', format: 'rss' },
  ],
  [
    'https://www.flickr.com/services/feeds/photos_friends.gne?user_id=87654321@N07&format=rss',
    { key: 'flickr:contacts', format: 'rss' },
  ],
  [
    'https://www.flickr.com/services/feeds/geo?id=87654321@N07',
    { key: 'flickr:photos-geo', format: 'atom' },
  ],
  [
    'https://flickr.com/services/feeds/geo?id=87654321@N07&format=atom_03',
    { key: 'flickr:photos-geo', format: 'atom' },
  ],
  [
    'https://api.flickr.com/services/feeds/geo?format=rss_200&id=87654321%40N07&lang=en-us',
    { key: 'flickr:photos-geo', format: 'rss' },
  ],
  [
    'https://www.flickr.com/services/feeds/geo?id=87654321@N07&format=rss_092',
    { key: 'flickr:photos-geo', format: 'rss' },
  ],
  [
    'https://www.flickr.com/services/feeds/geo?tags=cats',
    { key: 'flickr:tag-geo', format: 'atom' },
  ],
  [
    'https://www.flickr.com/services/feeds/geo?id=&tags=cats',
    { key: 'flickr:tag-geo', format: 'atom' },
  ],
  [
    'https://flickr.com/services/feeds/geo?tags=cats&format=atom',
    { key: 'flickr:tag-geo', format: 'atom' },
  ],
  [
    'https://www.flickr.com/services/feeds/geo?tags=cats&format=rss_200',
    { key: 'flickr:tag-geo', format: 'rss' },
  ],
  [
    'https://api.flickr.com/services/feeds/geo?tags=cats&format=rss2',
    { key: 'flickr:tag-geo', format: 'rss' },
  ],
  [
    'https://www.flickr.com/services/feeds/photos_public.gne?g=42097308@N00&tags=cats',
    { key: 'flickr:group-photos-tag', format: 'atom' },
  ],
  [
    'https://www.flickr.com/services/feeds/photos_public.gne?tags=cats&g=42097308@N00',
    { key: 'flickr:group-photos-tag', format: 'atom' },
  ],
  [
    'https://api.flickr.com/services/feeds/photos_public.gne?g=42097308@N00&tags=cats&format=atom_1',
    { key: 'flickr:group-photos-tag', format: 'atom' },
  ],
  [
    'https://www.flickr.com/services/feeds/photos_public.gne?g=42097308@N00&tags=cats&format=rss_200',
    { key: 'flickr:group-photos-tag', format: 'rss' },
  ],
  [
    'https://flickr.com/services/feeds/photos_public.gne?g=42097308@N00&tags=cats&format=rss',
    { key: 'flickr:group-photos-tag', format: 'rss' },
  ],
  [
    'https://www.flickr.com/services/feeds/geo?id=87654321@N07&tags=cats',
    { key: 'flickr:photos-tag-geo', format: 'atom' },
  ],
  [
    'https://flickr.com/services/feeds/geo?id=87654321@N07&tags=cats&format=atom',
    { key: 'flickr:photos-tag-geo', format: 'atom' },
  ],
  [
    'https://api.flickr.com/services/feeds/geo?format=rss_200&id=87654321%40N07&tags=cats',
    { key: 'flickr:photos-tag-geo', format: 'rss' },
  ],
  [
    'https://www.flickr.com/services/feeds/geo?id=87654321@N07&tags=cats&format=rss_091',
    { key: 'flickr:photos-tag-geo', format: 'rss' },
  ],
  [
    'https://www.flickr.com/services/feeds/geo/?g=42097308@N00&tags=cats',
    { key: 'flickr:group-tag-geo', format: 'atom' },
  ],
  [
    'https://api.flickr.com/services/feeds/geo/?g=42097308@N00&tags=cats&format=atom_03',
    { key: 'flickr:group-tag-geo', format: 'atom' },
  ],
  [
    'https://www.flickr.com/services/feeds/geo/?g=42097308@N00&tags=cats&format=rss_200',
    { key: 'flickr:group-tag-geo', format: 'rss' },
  ],
  [
    'https://flickr.com/services/feeds/geo/?g=42097308@N00&tags=cats&format=rss2',
    { key: 'flickr:group-tag-geo', format: 'rss' },
  ],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  ['https://flickr.com/services/feeds/forums.gne', { key: 'flickr:forum', format: 'atom' }],
  ['https://www.flickr.com/services/feeds/geo/', { key: 'flickr:recent-geo', format: 'atom' }],
  [
    'https://flickr.com/services/feeds/photos_public.gne?id=87654321@N07&format=rss_200',
    { key: 'flickr:photos', format: 'rss' },
  ],
  [
    'https://api.flickr.com/services/feeds/geo/?tags=cats',
    { key: 'flickr:tag-geo', format: 'atom' },
  ],
]

const feedBuildCases: Array<[FlickrKey, FeedFormat, UrlValues, string]> = [
  ['forum', 'atom', {}, 'https://www.flickr.com/services/feeds/forums.gne'],
  ['forum', 'rss', {}, 'https://www.flickr.com/services/feeds/forums.gne?format=rss_200'],
  ['recent', 'atom', {}, 'https://www.flickr.com/services/feeds/photos_public.gne'],
  ['recent', 'rss', {}, 'https://www.flickr.com/services/feeds/photos_public.gne?format=rss_200'],
  ['recent-geo', 'atom', {}, 'https://www.flickr.com/services/feeds/geo'],
  ['recent-geo', 'rss', {}, 'https://www.flickr.com/services/feeds/geo?format=rss_200'],
  [
    'tag',
    'atom',
    { tags: 'cats' },
    'https://www.flickr.com/services/feeds/photos_public.gne?tags=cats',
  ],
  [
    'tag',
    'rss',
    { tags: 'cats' },
    'https://www.flickr.com/services/feeds/photos_public.gne?tags=cats&format=rss_200',
  ],
  [
    'photos',
    'atom',
    { id: '87654321@N07' },
    'https://www.flickr.com/services/feeds/photos_public.gne?id=87654321@N07',
  ],
  [
    'photos',
    'rss',
    { id: '87654321@N07' },
    'https://www.flickr.com/services/feeds/photos_public.gne?id=87654321@N07&format=rss_200',
  ],
  [
    'faves',
    'atom',
    { id: '87654321@N07' },
    'https://www.flickr.com/services/feeds/photos_faves.gne?id=87654321@N07',
  ],
  [
    'faves',
    'rss',
    { id: '87654321@N07' },
    'https://www.flickr.com/services/feeds/photos_faves.gne?id=87654321@N07&format=rss_200',
  ],
  [
    'group-pool',
    'atom',
    { id: '42097308@N00' },
    'https://www.flickr.com/services/feeds/groups_pool.gne?id=42097308@N00',
  ],
  [
    'group-pool',
    'rss',
    { id: '42097308@N00' },
    'https://www.flickr.com/services/feeds/groups_pool.gne?id=42097308@N00&format=rss_200',
  ],
  [
    'group-discuss',
    'atom',
    { id: '42097308@N00' },
    'https://www.flickr.com/services/feeds/groups_discuss.gne?id=42097308@N00',
  ],
  [
    'group-discuss',
    'rss',
    { id: '42097308@N00' },
    'https://www.flickr.com/services/feeds/groups_discuss.gne?id=42097308@N00&format=rss_200',
  ],
  [
    'group-photos',
    'atom',
    { id: '42097308@N00' },
    'https://www.flickr.com/services/feeds/photos_public.gne?g=42097308@N00',
  ],
  [
    'group-photos',
    'rss',
    { id: '42097308@N00' },
    'https://www.flickr.com/services/feeds/photos_public.gne?g=42097308@N00&format=rss_200',
  ],
  [
    'group-geo',
    'atom',
    { id: '42097308@N00' },
    'https://www.flickr.com/services/feeds/geo/?g=42097308@N00',
  ],
  [
    'group-geo',
    'rss',
    { id: '42097308@N00' },
    'https://www.flickr.com/services/feeds/geo/?g=42097308@N00&format=rss_200',
  ],
  [
    'photos-tag',
    'atom',
    { id: '87654321@N07', tags: 'cats' },
    'https://www.flickr.com/services/feeds/photos_public.gne?id=87654321@N07&tags=cats',
  ],
  [
    'photos-tag',
    'rss',
    { id: '87654321@N07', tags: 'cats' },
    'https://www.flickr.com/services/feeds/photos_public.gne?id=87654321@N07&tags=cats&format=rss_200',
  ],
  [
    'photoset',
    'atom',
    { id: '87654321@N07', set: '72157600000000000' },
    'https://www.flickr.com/services/feeds/photoset.gne?nsid=87654321@N07&set=72157600000000000',
  ],
  [
    'photoset',
    'rss',
    { id: '87654321@N07', set: '72157600000000000' },
    'https://www.flickr.com/services/feeds/photoset.gne?nsid=87654321@N07&set=72157600000000000&format=rss_200',
  ],
  [
    'contacts',
    'atom',
    { id: '87654321@N07' },
    'https://www.flickr.com/services/feeds/photos_friends.gne?user_id=87654321@N07',
  ],
  [
    'contacts',
    'rss',
    { id: '87654321@N07' },
    'https://www.flickr.com/services/feeds/photos_friends.gne?user_id=87654321@N07&format=rss_200',
  ],
  [
    'photos-geo',
    'atom',
    { id: '87654321@N07' },
    'https://www.flickr.com/services/feeds/geo?id=87654321@N07',
  ],
  [
    'photos-geo',
    'rss',
    { id: '87654321@N07' },
    'https://www.flickr.com/services/feeds/geo?id=87654321@N07&format=rss_200',
  ],
  ['tag-geo', 'atom', { tags: 'cats' }, 'https://www.flickr.com/services/feeds/geo?tags=cats'],
  [
    'tag-geo',
    'rss',
    { tags: 'cats' },
    'https://www.flickr.com/services/feeds/geo?tags=cats&format=rss_200',
  ],
  [
    'group-photos-tag',
    'atom',
    { id: '42097308@N00', tags: 'cats' },
    'https://www.flickr.com/services/feeds/photos_public.gne?g=42097308@N00&tags=cats',
  ],
  [
    'group-photos-tag',
    'rss',
    { id: '42097308@N00', tags: 'cats' },
    'https://www.flickr.com/services/feeds/photos_public.gne?g=42097308@N00&tags=cats&format=rss_200',
  ],
  [
    'photos-tag-geo',
    'atom',
    { id: '87654321@N07', tags: 'cats' },
    'https://www.flickr.com/services/feeds/geo?id=87654321@N07&tags=cats',
  ],
  [
    'photos-tag-geo',
    'rss',
    { id: '87654321@N07', tags: 'cats' },
    'https://www.flickr.com/services/feeds/geo?id=87654321@N07&tags=cats&format=rss_200',
  ],
  [
    'group-tag-geo',
    'atom',
    { id: '42097308@N00', tags: 'cats' },
    'https://www.flickr.com/services/feeds/geo/?g=42097308@N00&tags=cats',
  ],
  [
    'group-tag-geo',
    'rss',
    { id: '42097308@N00', tags: 'cats' },
    'https://www.flickr.com/services/feeds/geo/?g=42097308@N00&tags=cats&format=rss_200',
  ],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  [
    'https://api.flickr.com/services/feeds/forums.gne',
    'https://www.flickr.com/services/feeds/forums.gne',
  ],
  [
    'https://www.flickr.com/services/feeds/forums.gne?format=atom',
    'https://www.flickr.com/services/feeds/forums.gne',
  ],
  [
    'https://www.flickr.com/services/feeds/forums.gne?format=atom_03',
    'https://www.flickr.com/services/feeds/forums.gne',
  ],
  [
    'https://www.flickr.com/services/feeds/forums.gne?format=rss',
    'https://www.flickr.com/services/feeds/forums.gne?format=rss_200',
  ],
  [
    'https://api.flickr.com/services/feeds/forums.gne?lang=en-us',
    'https://www.flickr.com/services/feeds/forums.gne?lang=en-us',
  ],
  [
    'https://www.flickr.com/services/feeds/photos_public.gne?format=rss2',
    'https://www.flickr.com/services/feeds/photos_public.gne?format=rss_200',
  ],
  [
    'https://www.flickr.com/services/feeds/geo?format=rss',
    'https://www.flickr.com/services/feeds/geo?format=rss_200',
  ],
  [
    'https://www.flickr.com/services/feeds/photos_public.gne?tags=cats&format=rss',
    'https://www.flickr.com/services/feeds/photos_public.gne?tags=cats&format=rss_200',
  ],
  [
    'https://api.flickr.com/services/feeds/photos_public.gne?id=87654321@N07',
    'https://www.flickr.com/services/feeds/photos_public.gne?id=87654321@N07',
  ],
  [
    'https://api.flickr.com/services/feeds/photos_public.gne?format=atom&id=87654321%40N07&lang=en-us',
    'https://www.flickr.com/services/feeds/photos_public.gne?id=87654321@N07&lang=en-us',
  ],
  [
    'https://www.flickr.com/services/feeds/photos_public.gne?id=87654321@N07&format=rss2',
    'https://www.flickr.com/services/feeds/photos_public.gne?id=87654321@N07&format=rss_200',
  ],
  [
    'https://www.flickr.com/services/feeds/photos_faves.gne?nsid=87654321@N07',
    'https://www.flickr.com/services/feeds/photos_faves.gne?id=87654321@N07',
  ],
  [
    'https://www.flickr.com/services/feeds/photos_faves.gne?nsid=87654321@N07&format=atom',
    'https://www.flickr.com/services/feeds/photos_faves.gne?id=87654321@N07',
  ],
  [
    'https://www.flickr.com/services/feeds/photos_faves.gne?nsid=87654321@N07&format=rss_200',
    'https://www.flickr.com/services/feeds/photos_faves.gne?id=87654321@N07&format=rss_200',
  ],
  [
    'https://www.flickr.com/services/feeds/photos_faves.gne?nsid=87654321@N07&format=rss',
    'https://www.flickr.com/services/feeds/photos_faves.gne?id=87654321@N07&format=rss_200',
  ],
  [
    'https://www.flickr.com/services/feeds/groups_discuss.gne?id=42097308@N00&format=rss_092',
    'https://www.flickr.com/services/feeds/groups_discuss.gne?id=42097308@N00&format=rss_200',
  ],
  [
    'https://api.flickr.com/services/feeds/photoset.gne?set=72157600000000000&nsid=87654321@N07',
    'https://www.flickr.com/services/feeds/photoset.gne?nsid=87654321@N07&set=72157600000000000',
  ],
  [
    'https://api.flickr.com/services/feeds/photos_friends.gne?user_id=87654321@N07',
    'https://www.flickr.com/services/feeds/photos_friends.gne?user_id=87654321@N07',
  ],
  [
    'https://api.flickr.com/services/feeds/geo/?g=42097308@N00',
    'https://www.flickr.com/services/feeds/geo/?g=42097308@N00',
  ],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  [
    'http://flickr.com/services/feeds/forums.gne',
    'https://www.flickr.com/services/feeds/forums.gne',
  ],
]

const pageCases: Array<PageCase> = [
  ['https://flickr.com/photos/tags/cats', 'tag', { tags: 'cats' }],
]

const edgePageCases: Array<PageCase> = [
  ['https://www.flickr.com/Photos/alice', 'photostream', { userId: 'alice' }],
  ['https://www.flickr.com/help/forum/en-us/', 'forum', {}],
  ['https://www.flickr.com/Help/forum/en-us/', 'forum', {}],
  ['https://flickr.com/Photos/tags/cats', 'tag', { tags: 'cats' }],
  ['https://www.flickr.com/photos/tags/rock&roll', 'tag', { tags: 'rock&roll' }],
  ['https://www.flickr.com/photos/tags/c%2B%2B', 'tag', { tags: 'c++' }],
  ['https://www.flickr.com/photos/87654321@N07', 'photostream', { userId: '87654321@N07' }],
  ['https://flickr.com/photos/alice/', 'photostream', { userId: 'alice' }],
  ['https://www.flickr.com/photos/tags/', 'tags', {}],
  ['https://www.flickr.com/photos/tags', 'tags', {}],
  ['https://www.flickr.com/photos/87654321@N07/favorites', 'favorites', { userId: '87654321@N07' }],
  [
    'https://www.flickr.com/photos/87654321@N07/Favorites/page2',
    'favorites',
    { userId: '87654321@N07' },
  ],
  ['https://www.flickr.com/photos/alice/albums', 'albums', { userId: 'alice' }],
  ['https://www.flickr.com/photos/alice/Albums/', 'albums', { userId: 'alice' }],
  [
    'https://www.flickr.com/photos/alice/albums/72177720335744738',
    'album',
    { userId: 'alice', set: '72177720335744738' },
  ],
  [
    'https://www.flickr.com/photos/alice/sets/72177720335744738/',
    'album',
    { userId: 'alice', set: '72177720335744738' },
  ],
  [
    'https://www.flickr.com/photos/87654321@N07/tags/c%2B%2B/',
    'userTag',
    { userId: '87654321@N07', tags: 'c++' },
  ],
  ['https://www.flickr.com/photos/alice/galleries', 'galleries', { userId: 'alice' }],
  ['https://www.flickr.com/photos/alice/53012345678', 'subpage', { userId: 'alice' }],
  ['https://www.flickr.com/photos/alice/sets', 'subpage', { userId: 'alice' }],
  ['https://www.flickr.com/groups/42097308@N00/', 'group', { id: '42097308@N00' }],
  ['https://www.flickr.com/Groups/42097308@N00/members', 'group', { id: '42097308@N00' }],
  ['https://www.flickr.com/groups/42097308@N00/pool/', 'group-pool', { id: '42097308@N00' }],
  ['https://www.flickr.com/groups/42097308@N00/Discuss', 'group-discuss', { id: '42097308@N00' }],
]

const refusedPageValues: Array<string> = [
  'https://www.flickr.com',
  'https://www.flickr.com/explore',
  'https://www.flickr.com/help/forums',
  'https://www.flickr.com/groups/mygroup',
  'https://www.flickr.com/groups/42097308@n00/pool',
  'https://api.flickr.com/photos/alice',
  'https://flickr.com.example.com/photos/alice',
  'not-a-url',
]

const playerCases: Array<PlayerCase> = [
  [
    'https://www.flickr.com/photos/_/54200280448/player/',
    'photo',
    { userId: '_', photoId: '54200280448' },
  ],
  [
    'https://flickr.com/photos/_/54200280448/player/',
    'photo',
    { host: 'flickr.com', userId: '_', photoId: '54200280448', scheme: 'https' },
  ],
  [
    'https://www.flickr.com/photos/20899351@N00/3786844985/in/photolist-6LCz5M/player/',
    'photo',
    {
      host: 'www.flickr.com',
      userId: '20899351@N00',
      photoId: '3786844985',
      context: 'photolist-6LCz5M',
      scheme: 'https',
    },
  ],
  [
    'https://www.flickr.com/photos/flickr/54200280448/player/c9321d3ab9/',
    'photo',
    {
      host: 'www.flickr.com',
      userId: 'flickr',
      photoId: '54200280448',
      secret: 'c9321d3ab9',
      scheme: 'https',
    },
  ],
  ['https://embedr.flickr.com/photos/54396892126', 'photo', { photoId: '54396892126' }],
  [
    'https://www.flickr.com/photos/53116286@N07/sets/72157627116531602',
    'album',
    { host: 'www.flickr.com', userId: '53116286@N07', set: '72157627116531602', scheme: 'https' },
  ],
  [
    'https://www.flickr.com/photos/112691023@N04/albums/72157704164072492/player',
    'album',
    { host: 'www.flickr.com', userId: '112691023@N04', set: '72157704164072492', scheme: 'https' },
  ],
  [
    'http://www.flickr.com/slideShow/index.gne?group_id=&user_id=&set_id=72157613575700166&text=',
    'album',
    { host: 'www.flickr.com', set: '72157613575700166', scheme: 'http' },
  ],
  ['https://embedr.flickr.com/photosets/72157627116531602', 'album', { set: '72157627116531602' }],
  [
    'http://www.flickr.com/slideShow/index.gne?group_id=797770@N21&user_id=&set_id=&text=',
    'group',
    { host: 'www.flickr.com', groupId: '797770@N21', scheme: 'http' },
  ],
  ['https://embedr.flickr.com/groups/1753363@N23', 'group', { groupId: '1753363@N23' }],
  [
    'http://www.flickr.com/slideShow/index.gne?user_id=17367418@N03',
    'photostream',
    { host: 'www.flickr.com', userId: '17367418@N03', scheme: 'http' },
  ],
  [
    'https://embedr.flickr.com/photostreams/17367418@N03',
    'photostream',
    { userId: '17367418@N03' },
  ],
  ['https://www.flickr.com/photos/flickr/player', 'photostream', { userId: 'flickr' }],
]

const edgePlayerCases: Array<PlayerCase> = [
  [
    'https://www.flickr.com/photos/dublx/sets/72157623516208778/show/',
    'album',
    { host: 'www.flickr.com', userId: 'dublx', set: '72157623516208778', scheme: 'https' },
  ],
  [
    'https://www.flickr.com/photos/197910129@N04/albums/72177720334022027/',
    'album',
    { host: 'www.flickr.com', userId: '197910129@N04', set: '72177720334022027', scheme: 'https' },
  ],
  [
    'https://www.flickr.com/groups/1753363@N23/pool/show/',
    'group',
    { host: 'www.flickr.com', groupId: '1753363@N23', scheme: 'https' },
  ],
  [
    'https://www.flickr.com/photos/17367418@N03/show/',
    'photostream',
    { host: 'www.flickr.com', userId: '17367418@N03', scheme: 'https' },
  ],
  [
    'https://www.flickr.com/photos/flickr/show/',
    'photostream',
    { host: 'www.flickr.com', userId: 'flickr', scheme: 'https' },
  ],
]

const refusedPlayerValues: Array<string> = [
  'https://www.flickr.com/photos/_/abc/player/',
  'https://www.flickr.com/groups/streetphotography/pool/show/',
  'https://embedr.flickr.com/groups/streetphotography',
  'https://embedr.flickr.com/photosets/72157613575700166x',
  'https://embedr.flickr.com/photos/2341623661/extra',
  'https://embedr.flickr.com/x/photos/2341623661',
  'https://www.flickr.com/photos/17367418@N03/',
  'https://www.flickr.com/apps/slideshow/show.swf?v=104087',
  'https://www.flickr.com/apps/video/stewart.swf?v=71377',
  'https://www.flickr.com/gp/klizana/817M8cnW6u',
  'https://example.com/photos/_/54200280448/player/',
]

const playerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://flickr.com/photos/_/54200280448/player/',
    'https://www.flickr.com/photos/_/54200280448/player/',
  ],
  [
    'https://www.flickr.com/photos/20899351@N00/3786844985/in/photolist-6LCz5M/player/',
    'https://www.flickr.com/photos/20899351@N00/3786844985/player/',
  ],
  [
    'https://www.flickr.com/photos/flickr/54200280448/player/c9321d3ab9/',
    'https://www.flickr.com/photos/flickr/54200280448/player/',
  ],
  [
    'https://embedr.flickr.com/photos/54396892126?secret=caa73b7c88',
    'https://embedr.flickr.com/photos/54396892126',
  ],
  [
    'https://www.flickr.com/photos/112691023@N04/albums/72157704164072492/player',
    'https://embedr.flickr.com/photosets/72157704164072492',
  ],
  [
    'http://www.flickr.com/slideShow/index.gne?user_id=35408001@N04&set_id=72157639642975434&detail=yes',
    'https://embedr.flickr.com/photosets/72157639642975434',
  ],
  [
    'http://www.flickr.com/slideShow/index.gne?user_id=17367418@N03',
    'https://embedr.flickr.com/photostreams/17367418@N03',
  ],
]

const edgePlayerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://www.flickr.com/photos/53116286@N07/sets/72157627116531602/',
    'https://embedr.flickr.com/photosets/72157627116531602',
  ],
  [
    'https://www.flickr.com/groups/1753363@N23/pool/show/',
    'https://embedr.flickr.com/groups/1753363@N23',
  ],
  [
    'https://www.flickr.com/photos/17367418@N03/show/',
    'https://embedr.flickr.com/photostreams/17367418@N03',
  ],
  ['https://www.flickr.com/photos/flickr/show/', 'https://www.flickr.com/photos/flickr/player'],
]

const nsids: Array<string> = ['12345678@N00', '98765432@N07']

const pathAliases: Array<string> = ['alice', '12345678', '12345678@n00']

describe('isFlickrNsid', () => {
  it.each(nsids)('should return true for %s', (value) => {
    expect(isFlickrNsid(value)).toBe(true)
  })

  it.each(pathAliases)('should return false for %s', (value) => {
    expect(isFlickrNsid(value)).toBe(false)
  })
})

describe('flickr', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(flickr, [value, expected], false)
    })

    it('should return undefined for a format value Flickr does not know', () => {
      const value =
        'https://api.flickr.com/services/feeds/photos_public.gne?id=87654321@N07&format=feed-rss_200'

      expect(flickr.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the JSON format of the forum feed', () => {
      const value = 'https://www.flickr.com/services/feeds/forums.gne?format=json'

      expect(flickr.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a favorites feed without a member', () => {
      const value = 'https://www.flickr.com/services/feeds/photos_faves.gne'

      expect(flickr.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a group pool feed without a group', () => {
      const value = 'https://www.flickr.com/services/feeds/groups_pool.gne'

      expect(flickr.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for an album feed without a set', () => {
      const value = 'https://www.flickr.com/services/feeds/photoset.gne?nsid=87654321@N07'

      expect(flickr.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for an album feed without a member', () => {
      const value = 'https://www.flickr.com/services/feeds/photoset.gne?set=72157600000000000'

      expect(flickr.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a contacts feed naming the member by id', () => {
      const value = 'https://www.flickr.com/services/feeds/photos_friends.gne?id=87654321@N07'

      expect(flickr.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a photostream feed naming the member by path alias', () => {
      const value = 'https://www.flickr.com/services/feeds/photos_public.gne?id=alicephotos'

      expect(flickr.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a group pool feed naming the group by path alias', () => {
      const value = 'https://www.flickr.com/services/feeds/groups_pool.gne?id=catlovers'

      expect(flickr.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path no row holds', () => {
      const value = 'https://www.flickr.com/services/feeds/activity.gne'

      expect(flickr.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a photostream page', () => {
      const value = 'https://www.flickr.com/photos/87654321@N07/'

      expect(flickr.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the forum feed on another flickr.com subdomain', () => {
      const value = 'https://m.flickr.com/services/feeds/forums.gne'

      expect(flickr.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a photostream feed path on another host', () => {
      const value = 'https://example.com/services/feeds/photos_public.gne?id=87654321@N07'

      expect(flickr.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for an invalid URL', () => {
      const value = 'not a url'

      expect(flickr.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a photos feed with its path in another letter case', () => {
      const value = 'https://www.flickr.com/Services/Feeds/Photos_Public.gne?id=87654321@N07'

      expect(flickr.feeds.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expectFeedHint(flickr, [value, expected], true)
      })
    })
  })

  describe('getFeedUrl', () => {
    it.each(feedBuildCases)('should build the %s feed as %s', (key, format, value, expected) => {
      expect(flickr.feeds.getFeedUrl(key, { values: value, format })).toBe(expected)
    })

    it('should build the Atom feed where no format is asked for', () => {
      const expected = 'https://www.flickr.com/services/feeds/forums.gne'

      expect(flickr.feeds.getFeedUrl('forum')).toBe(expected)
    })

    it('should encode a space and an & in a tag', () => {
      const value = { tags: 'black cats&dogs' }
      const expected =
        'https://www.flickr.com/services/feeds/photos_public.gne?tags=black%20cats%26dogs&format=rss_200'

      expect(flickr.feeds.getFeedUrl('tag', { values: value, format: 'rss' })).toBe(expected)
    })

    it('should return undefined for the tag feed without a tag', () => {
      const value = {}

      expect(flickr.feeds.getFeedUrl('tag', { values: value, format: 'atom' })).toBeUndefined()
    })

    it('should return undefined for the album feed without a set', () => {
      const value = { id: '87654321@N07' }

      expect(flickr.feeds.getFeedUrl('photoset', { values: value, format: 'rss' })).toBeUndefined()
    })

    it('should return undefined for the photostream feed of a path alias', () => {
      const value = { id: 'alicephotos' }

      expect(flickr.feeds.getFeedUrl('photos', { values: value, format: 'atom' })).toBeUndefined()
    })
  })

  describe('getFeedEntry', () => {
    it('should return the RSS photostream feed with its hint', () => {
      const value = { id: '87654321@N07' }
      const expected: FeedEntry = {
        uri: 'https://www.flickr.com/services/feeds/photos_public.gne?id=87654321@N07&format=rss_200',
        hint: { key: 'flickr:photos', format: 'rss' },
      }

      expect(flickr.feeds.getFeedEntry('photos', { values: value, format: 'rss' })).toEqual(
        expected,
      )
    })
  })

  describe('getFeedSpellings', () => {
    it('should return the forum feed on the www host alone', () => {
      const expected: FeedEntry = {
        uri: 'https://www.flickr.com/services/feeds/forums.gne',
        hint: { key: 'flickr:forum', format: 'atom' },
      }

      expect(flickr.feeds.getFeedSpellings('forum', { format: 'atom' })).toEqual(expected)
    })

    it('should add the spelling on the host and scheme of a bare-host page over http', () => {
      const value = 'http://flickr.com/photos/87654321@N07/'
      const expected: FeedSpellings = {
        uri: [
          'https://www.flickr.com/services/feeds/forums.gne',
          'http://flickr.com/services/feeds/forums.gne',
        ],
        hint: { key: 'flickr:forum', format: 'atom' },
      }
      const spellings = flickr.feeds.forSite(value)?.getFeedSpellings('forum', { format: 'atom' })

      expect(spellings).toEqual(expected)
    })

    it('should add the spelling on the API host of a feed there', () => {
      const value = 'https://api.flickr.com/services/feeds/forums.gne'
      const expected: FeedSpellings = {
        uri: [
          'https://www.flickr.com/services/feeds/forums.gne?format=rss_200',
          'https://api.flickr.com/services/feeds/forums.gne?format=rss_200',
        ],
        hint: { key: 'flickr:forum', format: 'rss' },
      }
      const spellings = flickr.feeds.forSite(value)?.getFeedSpellings('forum', { format: 'rss' })

      expect(spellings).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainFeedUrl(flickr, [value, expected], false)
    })

    it('should keep the forum feed already on its main URL', () => {
      const value = 'https://www.flickr.com/services/feeds/forums.gne'

      expect(getMainFeedUrl(value, [flickr])).toBe(value)
    })

    it('should keep the RSS forum feed already on its main URL', () => {
      const value = 'https://www.flickr.com/services/feeds/forums.gne?format=rss_200'

      expect(getMainFeedUrl(value, [flickr])).toBe(value)
    })

    it('should keep a photostream feed already on its main URL', () => {
      const value = 'https://www.flickr.com/services/feeds/photos_public.gne?id=87654321@N07'

      expect(getMainFeedUrl(value, [flickr])).toBe(value)
    })

    it('should return undefined for a format value Flickr does not know', () => {
      const value = 'https://www.flickr.com/services/feeds/forums.gne?format=json'

      expect(getMainFeedUrl(value, [flickr])).toBeUndefined()
    })

    it('should return undefined for a photostream page', () => {
      const value = 'https://www.flickr.com/photos/87654321@N07/'

      expect(getMainFeedUrl(value, [flickr])).toBeUndefined()
    })

    it('should return undefined for a photostream feed naming the member by path alias', () => {
      const value = 'https://api.flickr.com/services/feeds/photos_public.gne?id=alicephotos'

      expect(getMainFeedUrl(value, [flickr])).toBeUndefined()
    })

    it('should return undefined for a photostream feed path on another host', () => {
      const value = 'https://example.com/services/feeds/photos_public.gne?id=87654321@N07'

      expect(getMainFeedUrl(value, [flickr])).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should write %s as its main URL', (value, expected) => {
        expectMainFeedUrl(flickr, [value, expected], true)
      })
    })
  })

  describe('pages', () => {
    it('should read a capitalized route word as a lenient match', () => {
      const value = 'https://www.flickr.com/Photos/alice'
      const page = flickr.pages.readUrl(value)

      expect(page?.key).toBe('photostream')
      expect(page?.isLenientMatch).toBe(true)
    })

    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      expectRead(flickr.pages, [value, key, params], false)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(flickr.pages.readUrl(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
        expectRead(flickr.pages, [value, key, params], true)
      })
    })
  })

  describe('embeds', () => {
    it.each(playerCases)('should read %s as the %s player', (value, key, params) => {
      expectRead(flickr.embeds, [value, key, params], false)
    })

    it.each(refusedPlayerValues)('should return undefined for %s', (value) => {
      expect(flickr.embeds.readUrl(value)).toBeUndefined()
    })

    it.each(playerMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(flickr.embeds, [value, expected], false)
    })

    describe('edge spellings', () => {
      it.each(edgePlayerCases)('should read %s as the %s player', (value, key, params) => {
        expectRead(flickr.embeds, [value, key, params], true)
      })

      it.each(edgePlayerMainUrlCases)('should write %s as its main URL', (value, expected) => {
        expectMainUrl(flickr.embeds, [value, expected], true)
      })
    })
  })
})
