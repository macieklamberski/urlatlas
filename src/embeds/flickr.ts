import { hosts, isFlickrNsid } from '../pages/flickr.js'
import { defineEmbedUrls } from '../utils/embeds.js'
import { embedRows } from '../utils/rows.js'
import { digitsRegex } from '../utils/urls.js'

// A photo, an album and a gallery are named by digits, and a group on the player only by NSID. A
// legacy slideshow names a member's stream only where its album and group are empty, so an album or
// group with text glued on, as `set_id={set}/`, reads as no slideshow rather than the stream.
const emptyRegex = /^$/

const embedHosts = { exact: [...hosts.exact, 'embedr.flickr.com'] }

const checks = {
  photoId: digitsRegex,
  set: digitsRegex,
  galleryId: digitsRegex,
  groupId: isFlickrNsid,
  set_id: emptyRegex,
  group_id: emptyRegex,
}

// Only embedr.flickr.com and the page player at `/player/` answer without `x-frame-options:
// SAMEORIGIN`, so a framed album, pool or stream page plays as the embedr player it names. The
// page player takes a photo under any owner, `_` included, and ignores the context it was opened
// in and the secret behind it. embedr serves a photostream and a group only by NSID, so a stream
// under a path alias plays on the page player. The legacy slideshow frame names its album, group
// or member in the query, and the album wins over the other two. Flickr's embed script frames the
// player of the page its link names: a photo, a group's pool, a member by NSID or a gallery,
// which embedr serves under its curator's id or path alias. embedr answers 404 for a private photo
// without its `secret`, and a guest pass's photo plays with its `gp` code.
const embeds = embedRows([
  {
    key: 'photo',
    main: 'https://www.flickr.com/photos/{userId}/{photoId}/player/',
    aliases: [
      '{scheme}://{host}/photos/{userId}/{photoId}/player/',
      '{scheme}://{host}/photos/{userId}/{photoId}/player/{secret}/',
      '{scheme}://{host}/photos/{userId}/{photoId}/in/{context}/player/',
      '{scheme}://{host}/photos/{userId}/{photoId}/in/{context}/player/{secret}/',
      '{scheme}://{host}/photos/{userId}/{photoId}',
      '{scheme}://{host}/photos/{userId}/{photoId}/in/{context}',
    ],
    page: { main: 'https://www.flickr.com/photos/{userId}/{photoId}/' },
  },
  {
    key: 'photo',
    main: 'https://embedr.flickr.com/photos/{photoId}{?secret,gp}',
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
    page: { main: 'https://www.flickr.com/photos/{userId}/sets/{set}' },
  },
  {
    key: 'group',
    main: 'https://embedr.flickr.com/groups/{groupId}',
    aliases: [
      '{scheme}://{host}/groups/{groupId}/pool/show',
      '{scheme}://{host}/groups/{groupId}/pool',
      '{scheme}://{host}/slideShow/index.gne?group_id={groupId}',
    ],
    page: { main: 'https://www.flickr.com/groups/{groupId}/' },
  },
  {
    key: 'gallery',
    main: 'https://embedr.flickr.com/galleries/{owner}-{galleryId}',
    aliases: ['{scheme}://{host}/photos/{owner}/galleries/{galleryId}'],
    page: { main: 'https://www.flickr.com/photos/{owner}/galleries/{galleryId}' },
  },
  {
    key: 'photostream',
    main: 'https://embedr.flickr.com/photostreams/{userId}',
    aliases: [
      '{scheme}://{host}/photos/{userId}/show',
      '{scheme}://{host}/photos/{userId}',
      '{scheme}://{host}/slideShow/index.gne?user_id={userId}{&set_id,group_id}',
    ],
    checks: { userId: isFlickrNsid },
    page: { main: 'https://www.flickr.com/photos/{userId}/' },
  },
  {
    key: 'photostream',
    main: 'https://www.flickr.com/photos/{userId}/player',
    aliases: [
      '{scheme}://{host}/photos/{userId}/show',
      '{scheme}://{host}/slideShow/index.gne?user_id={userId}{&set_id,group_id}',
    ],
    page: { main: 'https://www.flickr.com/photos/{userId}/' },
  },
])

// A URL a row's check refuses passes on to the rows below it, as a stream under a path alias to the
// page player.
const embedOptions = {
  hosts: embedHosts,
  checks,
  isQueryKept: false,
  isFallThrough: true,
  lenient: { textCase: true, trailingSlash: true },
}

export const flickr = defineEmbedUrls(embeds, embedOptions)
