import { checks, feedHosts } from '../pages/flickr.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows } from '../utils/rows.js'

const feeds = feedRows([
  {
    key: 'forum',
    main: '{scheme}://www.flickr.com/services/feeds/forums.gne',
    format: 'atom',
    aliases: [
      '{scheme}://{host}/services/feeds/forums.gne',
      '{scheme}://{host}/services/feeds/forums.gne?format={atomFormat}',
    ],
  },
  {
    key: 'forum',
    main: '{scheme}://www.flickr.com/services/feeds/forums.gne?format=rss_200',
    format: 'rss',
    aliases: [
      '{scheme}://{host}/services/feeds/forums.gne?format=rss_200',
      '{scheme}://{host}/services/feeds/forums.gne?format={rssFormat}',
    ],
  },
  {
    key: 'faves',
    main: '{scheme}://www.flickr.com/services/feeds/photos_faves.gne?id={id}',
    format: 'atom',
    aliases: [
      '{scheme}://{host}/services/feeds/photos_faves.gne?id={id}',
      '{scheme}://{host}/services/feeds/photos_faves.gne?nsid={id}',
      '{scheme}://{host}/services/feeds/photos_faves.gne?id={id}&format={atomFormat}',
      '{scheme}://{host}/services/feeds/photos_faves.gne?nsid={id}&format={atomFormat}',
    ],
  },
  {
    key: 'faves',
    main: '{scheme}://www.flickr.com/services/feeds/photos_faves.gne?id={id}&format=rss_200',
    format: 'rss',
    aliases: [
      '{scheme}://{host}/services/feeds/photos_faves.gne?id={id}&format=rss_200',
      '{scheme}://{host}/services/feeds/photos_faves.gne?nsid={id}&format=rss_200',
      '{scheme}://{host}/services/feeds/photos_faves.gne?id={id}&format={rssFormat}',
      '{scheme}://{host}/services/feeds/photos_faves.gne?nsid={id}&format={rssFormat}',
    ],
  },
  {
    key: 'group-pool',
    main: '{scheme}://www.flickr.com/services/feeds/groups_pool.gne?id={id}',
    format: 'atom',
    aliases: [
      '{scheme}://{host}/services/feeds/groups_pool.gne?id={id}',
      '{scheme}://{host}/services/feeds/groups_pool.gne?id={id}&format={atomFormat}',
    ],
  },
  {
    key: 'group-pool',
    main: '{scheme}://www.flickr.com/services/feeds/groups_pool.gne?id={id}&format=rss_200',
    format: 'rss',
    aliases: [
      '{scheme}://{host}/services/feeds/groups_pool.gne?id={id}&format=rss_200',
      '{scheme}://{host}/services/feeds/groups_pool.gne?id={id}&format={rssFormat}',
    ],
  },
  {
    key: 'group-discuss',
    main: '{scheme}://www.flickr.com/services/feeds/groups_discuss.gne?id={id}',
    format: 'atom',
    aliases: [
      '{scheme}://{host}/services/feeds/groups_discuss.gne?id={id}',
      '{scheme}://{host}/services/feeds/groups_discuss.gne?id={id}&format={atomFormat}',
    ],
  },
  {
    key: 'group-discuss',
    main: '{scheme}://www.flickr.com/services/feeds/groups_discuss.gne?id={id}&format=rss_200',
    format: 'rss',
    aliases: [
      '{scheme}://{host}/services/feeds/groups_discuss.gne?id={id}&format=rss_200',
      '{scheme}://{host}/services/feeds/groups_discuss.gne?id={id}&format={rssFormat}',
    ],
  },
  // Past here the table only claims, but for an album and a photostream narrowed to a tag: the
  // photos of a member's contacts, a group pool narrowed to a tag, and the photos that carry a
  // location by member, by tag, or by member or group pool narrowed to a tag.
  // Removal candidate: a feed of one setting the reader picks.
  {
    key: 'photos-tag',
    main: '{scheme}://www.flickr.com/services/feeds/photos_public.gne?id={id}&tags={tags}',
    format: 'atom',
    aliases: [
      '{scheme}://{host}/services/feeds/photos_public.gne?id={id}&tags={tags}',
      '{scheme}://{host}/services/feeds/photos_public.gne?id={id}&tags={tags}&format={atomFormat}',
    ],
  },
  // Removal candidate: a feed of one setting the reader picks.
  {
    key: 'photos-tag',
    main: '{scheme}://www.flickr.com/services/feeds/photos_public.gne?id={id}&tags={tags}&format=rss_200',
    format: 'rss',
    aliases: [
      '{scheme}://{host}/services/feeds/photos_public.gne?id={id}&tags={tags}&format=rss_200',
      '{scheme}://{host}/services/feeds/photos_public.gne?id={id}&tags={tags}&format={rssFormat}',
    ],
  },
  {
    key: 'photos',
    main: '{scheme}://www.flickr.com/services/feeds/photos_public.gne?id={id}',
    format: 'atom',
    aliases: [
      '{scheme}://{host}/services/feeds/photos_public.gne?id={id}',
      '{scheme}://{host}/services/feeds/photos_public.gne?id={id}&format={atomFormat}',
    ],
  },
  {
    key: 'photos',
    main: '{scheme}://www.flickr.com/services/feeds/photos_public.gne?id={id}&format=rss_200',
    format: 'rss',
    aliases: [
      '{scheme}://{host}/services/feeds/photos_public.gne?id={id}&format=rss_200',
      '{scheme}://{host}/services/feeds/photos_public.gne?id={id}&format={rssFormat}',
    ],
  },
  {
    key: 'photoset',
    main: '{scheme}://www.flickr.com/services/feeds/photoset.gne?nsid={id}&set={set}',
    format: 'atom',
    aliases: [
      '{scheme}://{host}/services/feeds/photoset.gne?nsid={id}&set={set}',
      '{scheme}://{host}/services/feeds/photoset.gne?nsid={id}&set={set}&format={atomFormat}',
    ],
  },
  {
    key: 'photoset',
    main: '{scheme}://www.flickr.com/services/feeds/photoset.gne?nsid={id}&set={set}&format=rss_200',
    format: 'rss',
    aliases: [
      '{scheme}://{host}/services/feeds/photoset.gne?nsid={id}&set={set}&format=rss_200',
      '{scheme}://{host}/services/feeds/photoset.gne?nsid={id}&set={set}&format={rssFormat}',
    ],
  },
  {
    key: 'contacts',
    main: '{scheme}://www.flickr.com/services/feeds/photos_friends.gne?user_id={id}',
    format: 'atom',
    aliases: [
      '{scheme}://{host}/services/feeds/photos_friends.gne?user_id={id}',
      '{scheme}://{host}/services/feeds/photos_friends.gne?user_id={id}&format={atomFormat}',
    ],
  },
  {
    key: 'contacts',
    main: '{scheme}://www.flickr.com/services/feeds/photos_friends.gne?user_id={id}&format=rss_200',
    format: 'rss',
    aliases: [
      '{scheme}://{host}/services/feeds/photos_friends.gne?user_id={id}&format=rss_200',
      '{scheme}://{host}/services/feeds/photos_friends.gne?user_id={id}&format={rssFormat}',
    ],
  },
  // Removal candidate: a feed of one setting the reader picks.
  {
    key: 'group-photos-tag',
    main: '{scheme}://www.flickr.com/services/feeds/photos_public.gne?g={id}&tags={tags}',
    format: 'atom',
    aliases: [
      '{scheme}://{host}/services/feeds/photos_public.gne?g={id}&tags={tags}',
      '{scheme}://{host}/services/feeds/photos_public.gne?g={id}&tags={tags}&format={atomFormat}',
    ],
  },
  // Removal candidate: a feed of one setting the reader picks.
  {
    key: 'group-photos-tag',
    main: '{scheme}://www.flickr.com/services/feeds/photos_public.gne?g={id}&tags={tags}&format=rss_200',
    format: 'rss',
    aliases: [
      '{scheme}://{host}/services/feeds/photos_public.gne?g={id}&tags={tags}&format=rss_200',
      '{scheme}://{host}/services/feeds/photos_public.gne?g={id}&tags={tags}&format={rssFormat}',
    ],
  },
  // Removal candidate: a feed of one setting the reader picks.
  {
    key: 'tag',
    main: '{scheme}://www.flickr.com/services/feeds/photos_public.gne?tags={tags}',
    format: 'atom',
    aliases: [
      '{scheme}://{host}/services/feeds/photos_public.gne?tags={tags}',
      '{scheme}://{host}/services/feeds/photos_public.gne?tags={tags}&format={atomFormat}',
    ],
  },
  // Removal candidate: a feed of one setting the reader picks.
  {
    key: 'tag',
    main: '{scheme}://www.flickr.com/services/feeds/photos_public.gne?tags={tags}&format=rss_200',
    format: 'rss',
    aliases: [
      '{scheme}://{host}/services/feeds/photos_public.gne?tags={tags}&format=rss_200',
      '{scheme}://{host}/services/feeds/photos_public.gne?tags={tags}&format={rssFormat}',
    ],
  },
  // The pool photos through the uploads feed, which reads `g` as the group.
  {
    key: 'group-photos',
    main: '{scheme}://www.flickr.com/services/feeds/photos_public.gne?g={id}',
    format: 'atom',
    aliases: [
      '{scheme}://{host}/services/feeds/photos_public.gne?g={id}',
      '{scheme}://{host}/services/feeds/photos_public.gne?g={id}&format={atomFormat}',
    ],
  },
  {
    key: 'group-photos',
    main: '{scheme}://www.flickr.com/services/feeds/photos_public.gne?g={id}&format=rss_200',
    format: 'rss',
    aliases: [
      '{scheme}://{host}/services/feeds/photos_public.gne?g={id}&format=rss_200',
      '{scheme}://{host}/services/feeds/photos_public.gne?g={id}&format={rssFormat}',
    ],
  },
  {
    key: 'recent',
    main: '{scheme}://www.flickr.com/services/feeds/photos_public.gne',
    format: 'atom',
    aliases: [
      '{scheme}://{host}/services/feeds/photos_public.gne',
      '{scheme}://{host}/services/feeds/photos_public.gne?format={atomFormat}',
    ],
  },
  {
    key: 'recent',
    main: '{scheme}://www.flickr.com/services/feeds/photos_public.gne?format=rss_200',
    format: 'rss',
    aliases: [
      '{scheme}://{host}/services/feeds/photos_public.gne?format=rss_200',
      '{scheme}://{host}/services/feeds/photos_public.gne?format={rssFormat}',
    ],
  },
  // Removal candidate: a feed of one setting the reader picks.
  {
    key: 'photos-tag-geo',
    main: '{scheme}://www.flickr.com/services/feeds/geo?id={id}&tags={tags}',
    format: 'atom',
    aliases: [
      '{scheme}://{host}/services/feeds/geo?id={id}&tags={tags}',
      '{scheme}://{host}/services/feeds/geo?id={id}&tags={tags}&format={atomFormat}',
    ],
  },
  // Removal candidate: a feed of one setting the reader picks.
  {
    key: 'photos-tag-geo',
    main: '{scheme}://www.flickr.com/services/feeds/geo?id={id}&tags={tags}&format=rss_200',
    format: 'rss',
    aliases: [
      '{scheme}://{host}/services/feeds/geo?id={id}&tags={tags}&format=rss_200',
      '{scheme}://{host}/services/feeds/geo?id={id}&tags={tags}&format={rssFormat}',
    ],
  },
  {
    key: 'photos-geo',
    main: '{scheme}://www.flickr.com/services/feeds/geo?id={id}',
    format: 'atom',
    aliases: [
      '{scheme}://{host}/services/feeds/geo?id={id}',
      '{scheme}://{host}/services/feeds/geo?id={id}&format={atomFormat}',
    ],
  },
  {
    key: 'photos-geo',
    main: '{scheme}://www.flickr.com/services/feeds/geo?id={id}&format=rss_200',
    format: 'rss',
    aliases: [
      '{scheme}://{host}/services/feeds/geo?id={id}&format=rss_200',
      '{scheme}://{host}/services/feeds/geo?id={id}&format={rssFormat}',
    ],
  },
  // Removal candidate: a feed of one setting the reader picks.
  {
    key: 'group-tag-geo',
    main: '{scheme}://www.flickr.com/services/feeds/geo/?g={id}&tags={tags}',
    format: 'atom',
    aliases: [
      '{scheme}://{host}/services/feeds/geo/?g={id}&tags={tags}',
      '{scheme}://{host}/services/feeds/geo/?g={id}&tags={tags}&format={atomFormat}',
    ],
  },
  // Removal candidate: a feed of one setting the reader picks.
  {
    key: 'group-tag-geo',
    main: '{scheme}://www.flickr.com/services/feeds/geo/?g={id}&tags={tags}&format=rss_200',
    format: 'rss',
    aliases: [
      '{scheme}://{host}/services/feeds/geo/?g={id}&tags={tags}&format=rss_200',
      '{scheme}://{host}/services/feeds/geo/?g={id}&tags={tags}&format={rssFormat}',
    ],
  },
  // The pool photos that carry a location.
  {
    key: 'group-geo',
    main: '{scheme}://www.flickr.com/services/feeds/geo/?g={id}',
    format: 'atom',
    aliases: [
      '{scheme}://{host}/services/feeds/geo/?g={id}',
      '{scheme}://{host}/services/feeds/geo/?g={id}&format={atomFormat}',
    ],
  },
  {
    key: 'group-geo',
    main: '{scheme}://www.flickr.com/services/feeds/geo/?g={id}&format=rss_200',
    format: 'rss',
    aliases: [
      '{scheme}://{host}/services/feeds/geo/?g={id}&format=rss_200',
      '{scheme}://{host}/services/feeds/geo/?g={id}&format={rssFormat}',
    ],
  },
  // Removal candidate: a feed of one setting the reader picks.
  {
    key: 'tag-geo',
    main: '{scheme}://www.flickr.com/services/feeds/geo?tags={tags}',
    format: 'atom',
    aliases: [
      '{scheme}://{host}/services/feeds/geo?tags={tags}',
      '{scheme}://{host}/services/feeds/geo?tags={tags}&format={atomFormat}',
    ],
  },
  // Removal candidate: a feed of one setting the reader picks.
  {
    key: 'tag-geo',
    main: '{scheme}://www.flickr.com/services/feeds/geo?tags={tags}&format=rss_200',
    format: 'rss',
    aliases: [
      '{scheme}://{host}/services/feeds/geo?tags={tags}&format=rss_200',
      '{scheme}://{host}/services/feeds/geo?tags={tags}&format={rssFormat}',
    ],
  },
  {
    key: 'recent-geo',
    main: '{scheme}://www.flickr.com/services/feeds/geo',
    format: 'atom',
    aliases: [
      '{scheme}://{host}/services/feeds/geo',
      '{scheme}://{host}/services/feeds/geo?format={atomFormat}',
    ],
  },
  {
    key: 'recent-geo',
    main: '{scheme}://www.flickr.com/services/feeds/geo?format=rss_200',
    format: 'rss',
    aliases: [
      '{scheme}://{host}/services/feeds/geo?format=rss_200',
      '{scheme}://{host}/services/feeds/geo?format={rssFormat}',
    ],
  },
])

export const flickr = defineFeedUrls('flickr', feeds, {
  hosts: { exact: feedHosts },
  checks,
  lenient: { trailingSlash: true },
})
