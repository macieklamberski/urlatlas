import { isAnyOf } from 'trousse'
import { defineTable } from 'urlmason'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { digitsRegex } from '../utils/urls.js'

const hosts = { exact: ['flickr.com', 'www.flickr.com'] }
// The API host serves every feed the www host serves. Every feed is Atom by default and RSS 2.0
// under `format=rss_200`.
const feedHosts = [...hosts.exact, 'api.flickr.com']

// The feeds take a member or a group only by NSID, as 12345678@N00, and answer 404 for a path
// alias.
const nsidRegex = /^\d+@N\d+$/

// Exported so a reader of a page's `userId` value can tell an NSID from a path alias.
export const isFlickrNsid = (value: string): boolean => {
  return nsidRegex.test(value)
}

// The other names Flickr answers each format under.
const atomFormats = ['atom', 'atom_1', 'atom_03']
const rssFormats = ['rss', 'rss2', 'rss_091', 'rss_092']

const isAtomFormat = (value: string): boolean => {
  return isAnyOf(value, atomFormats)
}

const isRssFormat = (value: string): boolean => {
  return isAnyOf(value, rssFormats)
}

const checks = { atomFormat: isAtomFormat, rssFormat: isRssFormat, id: isFlickrNsid }

const feeds = feedRows([
  {
    key: 'forum',
    main: 'https://www.flickr.com/services/feeds/forums.gne',
    format: 'atom',
    aliases: [
      '{scheme}://{host}/services/feeds/forums.gne',
      '{scheme}://{host}/services/feeds/forums.gne?format={atomFormat}',
    ],
  },
  {
    key: 'forum',
    main: 'https://www.flickr.com/services/feeds/forums.gne?format=rss_200',
    format: 'rss',
    aliases: [
      '{scheme}://{host}/services/feeds/forums.gne?format=rss_200',
      '{scheme}://{host}/services/feeds/forums.gne?format={rssFormat}',
    ],
  },
  {
    key: 'recent',
    main: 'https://www.flickr.com/services/feeds/photos_public.gne',
    format: 'atom',
    aliases: [
      '{scheme}://{host}/services/feeds/photos_public.gne',
      '{scheme}://{host}/services/feeds/photos_public.gne?format={atomFormat}',
    ],
  },
  {
    key: 'recent',
    main: 'https://www.flickr.com/services/feeds/photos_public.gne?format=rss_200',
    format: 'rss',
    aliases: [
      '{scheme}://{host}/services/feeds/photos_public.gne?format=rss_200',
      '{scheme}://{host}/services/feeds/photos_public.gne?format={rssFormat}',
    ],
  },
  {
    key: 'recent-geo',
    main: 'https://www.flickr.com/services/feeds/geo',
    format: 'atom',
    aliases: [
      '{scheme}://{host}/services/feeds/geo',
      '{scheme}://{host}/services/feeds/geo?format={atomFormat}',
    ],
  },
  {
    key: 'recent-geo',
    main: 'https://www.flickr.com/services/feeds/geo?format=rss_200',
    format: 'rss',
    aliases: [
      '{scheme}://{host}/services/feeds/geo?format=rss_200',
      '{scheme}://{host}/services/feeds/geo?format={rssFormat}',
    ],
  },
  {
    key: 'tag',
    main: 'https://www.flickr.com/services/feeds/photos_public.gne?tags={tags}',
    format: 'atom',
    aliases: [
      '{scheme}://{host}/services/feeds/photos_public.gne?tags={tags}',
      '{scheme}://{host}/services/feeds/photos_public.gne?tags={tags}&format={atomFormat}',
    ],
  },
  {
    key: 'tag',
    main: 'https://www.flickr.com/services/feeds/photos_public.gne?tags={tags}&format=rss_200',
    format: 'rss',
    aliases: [
      '{scheme}://{host}/services/feeds/photos_public.gne?tags={tags}&format=rss_200',
      '{scheme}://{host}/services/feeds/photos_public.gne?tags={tags}&format={rssFormat}',
    ],
  },
  {
    key: 'photos',
    main: 'https://www.flickr.com/services/feeds/photos_public.gne?id={id}',
    format: 'atom',
    aliases: [
      '{scheme}://{host}/services/feeds/photos_public.gne?id={id}',
      '{scheme}://{host}/services/feeds/photos_public.gne?id={id}&format={atomFormat}',
    ],
  },
  {
    key: 'photos',
    main: 'https://www.flickr.com/services/feeds/photos_public.gne?id={id}&format=rss_200',
    format: 'rss',
    aliases: [
      '{scheme}://{host}/services/feeds/photos_public.gne?id={id}&format=rss_200',
      '{scheme}://{host}/services/feeds/photos_public.gne?id={id}&format={rssFormat}',
    ],
  },
  {
    key: 'faves',
    main: 'https://www.flickr.com/services/feeds/photos_faves.gne?id={id}',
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
    main: 'https://www.flickr.com/services/feeds/photos_faves.gne?id={id}&format=rss_200',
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
    main: 'https://www.flickr.com/services/feeds/groups_pool.gne?id={id}',
    format: 'atom',
    aliases: [
      '{scheme}://{host}/services/feeds/groups_pool.gne?id={id}',
      '{scheme}://{host}/services/feeds/groups_pool.gne?id={id}&format={atomFormat}',
    ],
  },
  {
    key: 'group-pool',
    main: 'https://www.flickr.com/services/feeds/groups_pool.gne?id={id}&format=rss_200',
    format: 'rss',
    aliases: [
      '{scheme}://{host}/services/feeds/groups_pool.gne?id={id}&format=rss_200',
      '{scheme}://{host}/services/feeds/groups_pool.gne?id={id}&format={rssFormat}',
    ],
  },
  {
    key: 'group-discuss',
    main: 'https://www.flickr.com/services/feeds/groups_discuss.gne?id={id}',
    format: 'atom',
    aliases: [
      '{scheme}://{host}/services/feeds/groups_discuss.gne?id={id}',
      '{scheme}://{host}/services/feeds/groups_discuss.gne?id={id}&format={atomFormat}',
    ],
  },
  {
    key: 'group-discuss',
    main: 'https://www.flickr.com/services/feeds/groups_discuss.gne?id={id}&format=rss_200',
    format: 'rss',
    aliases: [
      '{scheme}://{host}/services/feeds/groups_discuss.gne?id={id}&format=rss_200',
      '{scheme}://{host}/services/feeds/groups_discuss.gne?id={id}&format={rssFormat}',
    ],
  },
  // The pool photos through the uploads feed, which reads `g` as the group.
  {
    key: 'group-photos',
    main: 'https://www.flickr.com/services/feeds/photos_public.gne?g={id}',
    format: 'atom',
    aliases: [
      '{scheme}://{host}/services/feeds/photos_public.gne?g={id}',
      '{scheme}://{host}/services/feeds/photos_public.gne?g={id}&format={atomFormat}',
    ],
  },
  {
    key: 'group-photos',
    main: 'https://www.flickr.com/services/feeds/photos_public.gne?g={id}&format=rss_200',
    format: 'rss',
    aliases: [
      '{scheme}://{host}/services/feeds/photos_public.gne?g={id}&format=rss_200',
      '{scheme}://{host}/services/feeds/photos_public.gne?g={id}&format={rssFormat}',
    ],
  },
  // The pool photos that carry a location.
  {
    key: 'group-geo',
    main: 'https://www.flickr.com/services/feeds/geo/?g={id}',
    format: 'atom',
    aliases: [
      '{scheme}://{host}/services/feeds/geo/?g={id}',
      '{scheme}://{host}/services/feeds/geo/?g={id}&format={atomFormat}',
    ],
  },
  {
    key: 'group-geo',
    main: 'https://www.flickr.com/services/feeds/geo/?g={id}&format=rss_200',
    format: 'rss',
    aliases: [
      '{scheme}://{host}/services/feeds/geo/?g={id}&format=rss_200',
      '{scheme}://{host}/services/feeds/geo/?g={id}&format={rssFormat}',
    ],
  },
  // Past here the table only claims, but for an album and a photostream narrowed to a tag: the
  // photos of a member's contacts, a group pool narrowed to a tag, and the photos that carry a
  // location by member, by tag, or by member or group pool narrowed to a tag.
  {
    key: 'photos-tag',
    main: 'https://www.flickr.com/services/feeds/photos_public.gne?id={id}&tags={tags}',
    format: 'atom',
    aliases: [
      '{scheme}://{host}/services/feeds/photos_public.gne?id={id}&tags={tags}',
      '{scheme}://{host}/services/feeds/photos_public.gne?id={id}&tags={tags}&format={atomFormat}',
    ],
  },
  {
    key: 'photos-tag',
    main: 'https://www.flickr.com/services/feeds/photos_public.gne?id={id}&tags={tags}&format=rss_200',
    format: 'rss',
    aliases: [
      '{scheme}://{host}/services/feeds/photos_public.gne?id={id}&tags={tags}&format=rss_200',
      '{scheme}://{host}/services/feeds/photos_public.gne?id={id}&tags={tags}&format={rssFormat}',
    ],
  },
  {
    key: 'photoset',
    main: 'https://www.flickr.com/services/feeds/photoset.gne?nsid={id}&set={set}',
    format: 'atom',
    aliases: [
      '{scheme}://{host}/services/feeds/photoset.gne?nsid={id}&set={set}',
      '{scheme}://{host}/services/feeds/photoset.gne?nsid={id}&set={set}&format={atomFormat}',
    ],
  },
  {
    key: 'photoset',
    main: 'https://www.flickr.com/services/feeds/photoset.gne?nsid={id}&set={set}&format=rss_200',
    format: 'rss',
    aliases: [
      '{scheme}://{host}/services/feeds/photoset.gne?nsid={id}&set={set}&format=rss_200',
      '{scheme}://{host}/services/feeds/photoset.gne?nsid={id}&set={set}&format={rssFormat}',
    ],
  },
  {
    key: 'contacts',
    main: 'https://www.flickr.com/services/feeds/photos_friends.gne?user_id={id}',
    format: 'atom',
    aliases: [
      '{scheme}://{host}/services/feeds/photos_friends.gne?user_id={id}',
      '{scheme}://{host}/services/feeds/photos_friends.gne?user_id={id}&format={atomFormat}',
    ],
  },
  {
    key: 'contacts',
    main: 'https://www.flickr.com/services/feeds/photos_friends.gne?user_id={id}&format=rss_200',
    format: 'rss',
    aliases: [
      '{scheme}://{host}/services/feeds/photos_friends.gne?user_id={id}&format=rss_200',
      '{scheme}://{host}/services/feeds/photos_friends.gne?user_id={id}&format={rssFormat}',
    ],
  },
  {
    key: 'photos-geo',
    main: 'https://www.flickr.com/services/feeds/geo?id={id}',
    format: 'atom',
    aliases: [
      '{scheme}://{host}/services/feeds/geo?id={id}',
      '{scheme}://{host}/services/feeds/geo?id={id}&format={atomFormat}',
    ],
  },
  {
    key: 'photos-geo',
    main: 'https://www.flickr.com/services/feeds/geo?id={id}&format=rss_200',
    format: 'rss',
    aliases: [
      '{scheme}://{host}/services/feeds/geo?id={id}&format=rss_200',
      '{scheme}://{host}/services/feeds/geo?id={id}&format={rssFormat}',
    ],
  },
  {
    key: 'tag-geo',
    main: 'https://www.flickr.com/services/feeds/geo?tags={tags}',
    format: 'atom',
    aliases: [
      '{scheme}://{host}/services/feeds/geo?tags={tags}',
      '{scheme}://{host}/services/feeds/geo?tags={tags}&format={atomFormat}',
    ],
  },
  {
    key: 'tag-geo',
    main: 'https://www.flickr.com/services/feeds/geo?tags={tags}&format=rss_200',
    format: 'rss',
    aliases: [
      '{scheme}://{host}/services/feeds/geo?tags={tags}&format=rss_200',
      '{scheme}://{host}/services/feeds/geo?tags={tags}&format={rssFormat}',
    ],
  },
  {
    key: 'group-photos-tag',
    main: 'https://www.flickr.com/services/feeds/photos_public.gne?g={id}&tags={tags}',
    format: 'atom',
    aliases: [
      '{scheme}://{host}/services/feeds/photos_public.gne?g={id}&tags={tags}',
      '{scheme}://{host}/services/feeds/photos_public.gne?g={id}&tags={tags}&format={atomFormat}',
    ],
  },
  {
    key: 'group-photos-tag',
    main: 'https://www.flickr.com/services/feeds/photos_public.gne?g={id}&tags={tags}&format=rss_200',
    format: 'rss',
    aliases: [
      '{scheme}://{host}/services/feeds/photos_public.gne?g={id}&tags={tags}&format=rss_200',
      '{scheme}://{host}/services/feeds/photos_public.gne?g={id}&tags={tags}&format={rssFormat}',
    ],
  },
  {
    key: 'photos-tag-geo',
    main: 'https://www.flickr.com/services/feeds/geo?id={id}&tags={tags}',
    format: 'atom',
    aliases: [
      '{scheme}://{host}/services/feeds/geo?id={id}&tags={tags}',
      '{scheme}://{host}/services/feeds/geo?id={id}&tags={tags}&format={atomFormat}',
    ],
  },
  {
    key: 'photos-tag-geo',
    main: 'https://www.flickr.com/services/feeds/geo?id={id}&tags={tags}&format=rss_200',
    format: 'rss',
    aliases: [
      '{scheme}://{host}/services/feeds/geo?id={id}&tags={tags}&format=rss_200',
      '{scheme}://{host}/services/feeds/geo?id={id}&tags={tags}&format={rssFormat}',
    ],
  },
  {
    key: 'group-tag-geo',
    main: 'https://www.flickr.com/services/feeds/geo/?g={id}&tags={tags}',
    format: 'atom',
    aliases: [
      '{scheme}://{host}/services/feeds/geo/?g={id}&tags={tags}',
      '{scheme}://{host}/services/feeds/geo/?g={id}&tags={tags}&format={atomFormat}',
    ],
  },
  {
    key: 'group-tag-geo',
    main: 'https://www.flickr.com/services/feeds/geo/?g={id}&tags={tags}&format=rss_200',
    format: 'rss',
    aliases: [
      '{scheme}://{host}/services/feeds/geo/?g={id}&tags={tags}&format=rss_200',
      '{scheme}://{host}/services/feeds/geo/?g={id}&tags={tags}&format={rssFormat}',
    ],
  },
])

// A member page names the member by NSID or by the path alias the account picked, which the feeds
// do not take, so `userId` is unchecked. A group page names the group by NSID alone.
const pages = pageRows([
  { key: 'forum', main: 'https://flickr.com/help/forum{/tail*}' },
  { key: 'tag', main: 'https://flickr.com/photos/tags/{tags}{/tail*}' },
  // The tag index lists popular tags and names no member.
  { key: 'tags', main: 'https://flickr.com/photos/tags' },
  { key: 'photostream', main: 'https://flickr.com/photos/{userId}' },
  { key: 'favorites', main: 'https://flickr.com/photos/{userId}/favorites{/tail*}' },
  { key: 'albums', main: 'https://flickr.com/photos/{userId}/albums' },
  {
    key: 'album',
    main: 'https://flickr.com/photos/{userId}/albums/{set}{/tail*}',
    aliases: ['https://flickr.com/photos/{userId}/sets/{set}{/tail*}'],
  },
  { key: 'userTag', main: 'https://flickr.com/photos/{userId}/tags/{tags}{/tail*}' },
  { key: 'galleries', main: 'https://flickr.com/photos/{userId}/galleries' },
  { key: 'subpage', main: 'https://flickr.com/photos/{userId}{/tail*}' },
  { key: 'group-pool', main: 'https://flickr.com/groups/{id}/pool{/tail*}' },
  { key: 'group-discuss', main: 'https://flickr.com/groups/{id}/discuss{/tail*}' },
  { key: 'group', main: 'https://flickr.com/groups/{id}{/tail*}' },
])

// A photo and an album are named by digits, and a group on the player only by NSID.
const embedChecks = { photoId: digitsRegex, set: digitsRegex, groupId: isFlickrNsid }

// Only embedr.flickr.com and the page player at `/player/` answer without `x-frame-options:
// SAMEORIGIN`, so a framed album, pool or stream page plays as the embedr player it names. The
// page player takes a photo under any owner, `_` included, and ignores the context it was opened
// in and the secret behind it. embedr serves a photostream and a group only by NSID, so a stream
// under a path alias plays on the page player. The legacy slideshow frame names its album, group
// or member in the query, and the album wins over the other two.
const embeds = pageRows([
  {
    key: 'photo',
    main: 'https://www.flickr.com/photos/{userId}/{photoId}/player/',
    aliases: [
      '{scheme}://{host}/photos/{userId}/{photoId}/player/',
      '{scheme}://{host}/photos/{userId}/{photoId}/player/{secret}/',
      '{scheme}://{host}/photos/{userId}/{photoId}/in/{context}/player/',
      '{scheme}://{host}/photos/{userId}/{photoId}/in/{context}/player/{secret}/',
    ],
  },
  {
    key: 'photo',
    main: 'https://embedr.flickr.com/photos/{photoId}',
  },
  {
    key: 'album',
    main: 'https://embedr.flickr.com/photosets/{set}',
    aliases: [
      '{scheme}://{host}/photos/{userId}/sets/{set}',
      '{scheme}://{host}/photos/{userId}/sets/{set}/show',
      '{scheme}://{host}/photos/{userId}/albums/{set}',
      '{scheme}://{host}/photos/{userId}/albums/{set}/player',
      '{scheme}://{host}/slideShow/index.gne?set_id={set}',
    ],
  },
  {
    key: 'group',
    main: 'https://embedr.flickr.com/groups/{groupId}',
    aliases: [
      '{scheme}://{host}/groups/{groupId}/pool/show',
      '{scheme}://{host}/slideShow/index.gne?group_id={groupId}',
    ],
  },
  {
    key: 'photostream',
    main: 'https://embedr.flickr.com/photostreams/{userId}',
    aliases: [
      '{scheme}://{host}/photos/{userId}/show',
      '{scheme}://{host}/slideShow/index.gne?user_id={userId}',
    ],
    checks: { userId: isFlickrNsid },
  },
  {
    key: 'photostream',
    main: 'https://www.flickr.com/photos/{userId}/player',
    aliases: [
      '{scheme}://{host}/photos/{userId}/show',
      '{scheme}://{host}/slideShow/index.gne?user_id={userId}',
    ],
  },
])

// A player keeps no parameter its rows do not name. A URL a row's check refuses passes on to the
// rows below it, as a stream under a path alias to the page player.
const embedOptions = {
  hosts,
  checks: embedChecks,
  isQueryKept: false,
  isFallThrough: true,
  lenient: { textCase: true, trailingSlash: true },
}

export const flickr = definePlatform({
  hosts,
  feeds: defineFeedUrls('flickr', feeds, {
    hosts: { exact: feedHosts },
    checks,
    lenient: { trailingSlash: true },
  }),
  pages: definePageUrls(pages, {
    hosts: { exact: feedHosts },
    checks,
    lenient: { trailingSlash: true, textCase: true },
  }),
  embeds: /* @__PURE__ */ defineTable(embeds, embedOptions),
})
