import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { wordOrHyphenRegex } from '../../utils/urls.js'
import { youtubeChannelIdRegex } from '../embeds/youtube.js'
import { isYoutubeFeedPlaylistId } from '../pages/youtube.js'

const feedUrl = '{scheme}://www.youtube.com/feeds/videos.xml'
const playlistUrl = `${feedUrl}?playlist_id={playlistId}`
const mobileFeedUrl = '{scheme}://m.youtube.com/feeds/videos.xml'
const mobilePlaylistUrl = `${mobileFeedUrl}?playlist_id={playlistId}`

// The playlists YouTube derives from a channel, the UC of its ID replaced by the prefix. The bare
// UU list is the channel's uploads, the second spelling of the channel feed.
// See: https://stackoverflow.com/a/77816885.
const uploadsListPrefix = '(?:UU|UULF|UUSH|UULV|UULP|UUPS|UUPV|UUMO|UUMS|UUMV)'

// A channel ID is UC and 22 characters, so an uploads list is its prefix and 22 characters. The
// fixed length tells UULF and a channel ID from UU and a channel ID that starts with LF.
const toUploadsListRegex = /* #__NO_SIDE_EFFECTS__ */ (prefix: string): RegExp => {
  return new RegExp(`^${prefix}[\\w-]{22}$`)
}

const channelUploadsRegex = toUploadsListRegex('UU')

const uploadsListRegex = toUploadsListRegex(uploadsListPrefix)

const isPlainPlaylistId = (value: string): boolean => {
  return !uploadsListRegex.test(value)
}

// The part of a channel ID after its UC is word characters and hyphens.
const feedChecks = {
  channel: wordOrHyphenRegex,
  channelId: youtubeChannelIdRegex,
  playlistId: isYoutubeFeedPlaylistId,
}

// YouTube's own autodiscovery always uses `channel_id`, read as the whole channel ID. The playlists
// derived from a channel are built from the part of its ID after the UC.
const feeds = feedRows([
  { key: 'all', main: `${feedUrl}?channel_id={channelId}` },
  // The legacy `?user=` feed takes old-style usernames only, never an @handle, and returns the same
  // Atom content as `?channel_id=`. A username names no channel ID, so it is a row of its own.
  { key: 'all', main: `${feedUrl}?user={user}` },
  // The channel ID cannot be read from its uploads list by a row, so the list has its own main URL.
  { key: 'all', main: playlistUrl, checks: { playlistId: channelUploadsRegex } },
  { key: 'playlist', main: playlistUrl, checks: { playlistId: isPlainPlaylistId } },
  { key: 'videos', main: playlistUrl, checks: { playlistId: toUploadsListRegex('UULF') } },
  { key: 'shorts', main: playlistUrl, checks: { playlistId: toUploadsListRegex('UUSH') } },
  { key: 'live', main: playlistUrl, checks: { playlistId: toUploadsListRegex('UULV') } },
  { key: 'popular-videos', main: playlistUrl, checks: { playlistId: toUploadsListRegex('UULP') } },
  { key: 'popular-shorts', main: playlistUrl, checks: { playlistId: toUploadsListRegex('UUPS') } },
  { key: 'popular-live', main: playlistUrl, checks: { playlistId: toUploadsListRegex('UUPV') } },
  { key: 'member-videos', main: playlistUrl, checks: { playlistId: toUploadsListRegex('UUMO') } },
  { key: 'member-shorts', main: playlistUrl, checks: { playlistId: toUploadsListRegex('UUMS') } },
  { key: 'member-live', main: playlistUrl, checks: { playlistId: toUploadsListRegex('UUMV') } },
  { key: 'all', main: `${feedUrl}?playlist_id=UU{channel}`, isBuildOnly: true },
  { key: 'videos', main: `${feedUrl}?playlist_id=UULF{channel}`, isBuildOnly: true },
  { key: 'shorts', main: `${feedUrl}?playlist_id=UUSH{channel}`, isBuildOnly: true },
  { key: 'live', main: `${feedUrl}?playlist_id=UULV{channel}`, isBuildOnly: true },
  { key: 'popular-videos', main: `${feedUrl}?playlist_id=UULP{channel}`, isBuildOnly: true },
  { key: 'popular-shorts', main: `${feedUrl}?playlist_id=UUPS{channel}`, isBuildOnly: true },
  { key: 'popular-live', main: `${feedUrl}?playlist_id=UUPV{channel}`, isBuildOnly: true },
  { key: 'member-videos', main: `${feedUrl}?playlist_id=UUMO{channel}`, isBuildOnly: true },
  { key: 'member-shorts', main: `${feedUrl}?playlist_id=UUMS{channel}`, isBuildOnly: true },
  { key: 'member-live', main: `${feedUrl}?playlist_id=UUMV{channel}`, isBuildOnly: true },
  // The mobile host redirects to the same feed on www. A build stops at the rows above, so these
  // only read.
  {
    key: 'all',
    main: `${feedUrl}?channel_id={channelId}`,
    aliases: [`${mobileFeedUrl}?channel_id={channelId}`],
  },
  { key: 'all', main: `${feedUrl}?user={user}`, aliases: [`${mobileFeedUrl}?user={user}`] },
  {
    key: 'all',
    main: playlistUrl,
    aliases: [mobilePlaylistUrl],
    checks: { playlistId: channelUploadsRegex },
  },
  {
    key: 'playlist',
    main: playlistUrl,
    aliases: [mobilePlaylistUrl],
    checks: { playlistId: isPlainPlaylistId },
  },
  {
    key: 'videos',
    main: playlistUrl,
    aliases: [mobilePlaylistUrl],
    checks: { playlistId: toUploadsListRegex('UULF') },
  },
  {
    key: 'shorts',
    main: playlistUrl,
    aliases: [mobilePlaylistUrl],
    checks: { playlistId: toUploadsListRegex('UUSH') },
  },
  {
    key: 'live',
    main: playlistUrl,
    aliases: [mobilePlaylistUrl],
    checks: { playlistId: toUploadsListRegex('UULV') },
  },
  {
    key: 'popular-videos',
    main: playlistUrl,
    aliases: [mobilePlaylistUrl],
    checks: { playlistId: toUploadsListRegex('UULP') },
  },
  {
    key: 'popular-shorts',
    main: playlistUrl,
    aliases: [mobilePlaylistUrl],
    checks: { playlistId: toUploadsListRegex('UUPS') },
  },
  {
    key: 'popular-live',
    main: playlistUrl,
    aliases: [mobilePlaylistUrl],
    checks: { playlistId: toUploadsListRegex('UUPV') },
  },
  {
    key: 'member-videos',
    main: playlistUrl,
    aliases: [mobilePlaylistUrl],
    checks: { playlistId: toUploadsListRegex('UUMO') },
  },
  {
    key: 'member-shorts',
    main: playlistUrl,
    aliases: [mobilePlaylistUrl],
    checks: { playlistId: toUploadsListRegex('UUMS') },
  },
  {
    key: 'member-live',
    main: playlistUrl,
    aliases: [mobilePlaylistUrl],
    checks: { playlistId: toUploadsListRegex('UUMV') },
  },
])

export const youtube = defineFeedUrls('youtube', feeds, { checks: feedChecks })
