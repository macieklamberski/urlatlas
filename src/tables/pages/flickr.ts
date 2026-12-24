import { isAnyOf } from 'trousse'
import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

export const hosts = { exact: ['flickr.com', 'www.flickr.com'] }
// The image hosts. They all serve the same files as live.staticflickr.com, photos and member icons.
export const imageHosts = {
  exact: [
    'live.staticflickr.com',
    /^(?:farm|c)\d+\.staticflickr\.com$/,
    /^(?:farm\d+\.)?static\.flickr\.com$/,
  ],
}
// The API host serves every feed the www host serves. Every feed is Atom by default and RSS 2.0
// under `format=rss_200`.
export const feedHosts = [...hosts.exact, 'api.flickr.com']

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

export const checks = { atomFormat: isAtomFormat, rssFormat: isRssFormat, id: isFlickrNsid }

// A member page names the member by NSID or by the path alias the account picked, which the feeds
// do not take, so `userId` is unchecked. A group page names the group the same two ways in `id`.
const pages = urlRows([
  { key: 'forum', main: '{scheme}://flickr.com/help/forum{/tail*}' },
  { key: 'tag', main: '{scheme}://flickr.com/photos/tags/{tags}{/tail*}' },
  // The tag index lists popular tags and names no member.
  { key: 'tags', main: '{scheme}://flickr.com/photos/tags' },
  { key: 'photostream', main: '{scheme}://flickr.com/photos/{userId}' },
  { key: 'favorites', main: '{scheme}://flickr.com/photos/{userId}/favorites{/tail*}' },
  { key: 'albums', main: '{scheme}://flickr.com/photos/{userId}/albums' },
  {
    key: 'album',
    main: '{scheme}://flickr.com/photos/{userId}/albums/{set}{/tail*}',
    aliases: ['{scheme}://flickr.com/photos/{userId}/sets/{set}{/tail*}'],
  },
  { key: 'userTag', main: '{scheme}://flickr.com/photos/{userId}/tags/{tags}{/tail*}' },
  { key: 'galleries', main: '{scheme}://flickr.com/photos/{userId}/galleries' },
  { key: 'subpage', main: '{scheme}://flickr.com/photos/{userId}{/tail*}' },
  // The member's profile. Its subpages, as contacts, list other members, so the row takes no tail.
  { key: 'profile', main: '{scheme}://flickr.com/people/{userId}' },
  { key: 'group-pool', main: '{scheme}://flickr.com/groups/{id}/pool{/tail*}' },
  { key: 'group-discuss', main: '{scheme}://flickr.com/groups/{id}/discuss{/tail*}' },
  { key: 'group', main: '{scheme}://flickr.com/groups/{id}{/tail*}' },
])

export const flickr = definePageUrls(pages, {
  hosts: { exact: feedHosts },
  lenient: { trailingSlash: true, textCase: true },
})
