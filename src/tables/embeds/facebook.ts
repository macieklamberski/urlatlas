import { defineEmbedUrls } from '../../utils/embeds.js'
import { embedRows } from '../../utils/rows.js'
import { digitsRegex, dottedVersionRegex, slashlessRegex } from '../../utils/urls.js'

// A post lives on the apex and on www, m, web and business alike.
const embedHosts = {
  exact: [
    'facebook.com',
    'www.facebook.com',
    'm.facebook.com',
    'web.facebook.com',
    'business.facebook.com',
  ],
}

const checks = {
  // The SDK wrote its Graph API version in front of the plugin's path, as `/v2.5/plugins/` and
  // `/v17.0/plugins/`, and the plugin serves the same post or video under it.
  version: dottedVersionRegex,
  videoId: digitsRegex,
  // A post id is digits, digits behind a `:0`, or a `pfbid` token, and ends at a slash.
  postId: slashlessRegex,
  photoId: digitsRegex,
  albumId: digitsRegex,
  // A group's album is `oa.` and a number, and a set of photos picked from an album is `ms.c.` and
  // a packed token.
  setId: /^(?:oa\.\d+|ms\.c\.[\w.~;-]+)$/,
}

// The video plugin is the player and the post plugin frames a post, a photo and an album. Each
// names its item by the item's page in `href`, and a video keeps where it starts.
const videoPlugin = '{?href,t}'
const postPlugin = '{?href}'

// The video plugin plays a video named by its watch page as it plays it named by its page under the
// publisher. The watch page answers 302 to the publisher's page, and both refuse framing. The
// pre-plugin frame names the video in `video_id`, and the Flash player in the path. A reel's id is
// its video's id, and a plugin plays it named by its reel page. A list segment, as `vb.{n}`, may
// sit between `videos` and the video id, and a share token may follow the id. `photo.php` names a
// video by `v` and a photo by `fbid`. `permalink.php` and `story.php` name a post by its owner's
// id and its own, and the plugin plays it as `/{owner}/posts/{id}`. A photo is named by its `fbid`
// alone: the plugin plays the same photo named by `photo/`, `photo.php` or the page's photos tab.
// An album's `set` is `a.` and its id, which older links follow with one or more numbers, and the
// plugin plays the same album without them. It refuses the album named by the page's own album
// pages, and plays it named by its `set`.
// An `fb.watch` short link names no id offline, and the video plugin plays it as written, while the
// post plugin answers 400 for it. The
// page's own address, `/{page}`, is the author's profile.
const embeds = embedRows([
  // The video plugin's `href` holds the video's page URL.
  {
    key: 'video',
    main: `https://www.facebook.com/plugins/video.php${videoPlugin}`,
    aliases: [
      `{scheme}://{host}/plugins/video.php${videoPlugin}`,
      `{scheme}://{host}/{version}/plugins/video.php${videoPlugin}`,
    ],
    unwrap: 'href',
  },
  // The post plugin's `href` holds the page URL of the post, the photo or the album.
  {
    key: 'post',
    main: `https://www.facebook.com/plugins/post.php${postPlugin}`,
    aliases: [
      `{scheme}://{host}/plugins/post.php${postPlugin}`,
      `{scheme}://{host}/{version}/plugins/post.php${postPlugin}`,
    ],
    unwrap: 'href',
  },
  {
    key: 'photo',
    main: `https://www.facebook.com/plugins/post.php${postPlugin}`,
    aliases: [
      `{scheme}://{host}/plugins/post.php${postPlugin}`,
      `{scheme}://{host}/{version}/plugins/post.php${postPlugin}`,
    ],
    unwrap: 'href',
  },
  {
    key: 'album',
    main: `https://www.facebook.com/plugins/post.php${postPlugin}`,
    unwrap: 'href',
  },
  {
    key: 'video',
    main: 'https://www.facebook.com/watch/?v={videoId}{&t}',
    aliases: [
      '{scheme}://{host}/watch/?v={videoId}{&t}',
      '{scheme}://{host}/{page}/videos/{videoId}/',
      '{scheme}://{host}/{page}/videos/{videoId}',
      '{scheme}://{host}/{page}/videos/{list}/{videoId}/',
      '{scheme}://{host}/{page}/videos/{list}/{videoId}',
      '{scheme}://{host}/{page}/videos/{videoId}/{token}/',
      '{scheme}://{host}/{page}/videos/{videoId}/{token}',
      '{scheme}://{host}/video.php?v={videoId}',
      '{scheme}://{host}/photo.php?v={videoId}',
      '{scheme}://{host}/video/embed?video_id={videoId}',
      '{scheme}://{host}/v/{videoId}',
      '{scheme}://{host}/reel/{videoId}/',
      '{scheme}://{host}/reel/{videoId}',
    ],
    page: { main: 'https://www.facebook.com/watch/?v={videoId}' },
    profile: { main: 'https://www.facebook.com/{page}' },
  },
  {
    key: 'video',
    main: 'https://fb.watch/{code}/',
    aliases: ['https://fb.watch/{code}'],
    page: { main: 'https://fb.watch/{code}/' },
    profile: { main: 'https://www.facebook.com/{page}' },
  },
  {
    key: 'post',
    main: 'https://www.facebook.com/{page}/posts/{postId}',
    aliases: [
      '{scheme}://{host}/{page}/posts/{postId}/',
      '{scheme}://{host}/{page}/posts/{postId}',
      '{scheme}://{host}/permalink.php?story_fbid={postId}&id={page}',
      '{scheme}://{host}/story.php?story_fbid={postId}&id={page}',
    ],
    page: { main: 'https://www.facebook.com/{page}/posts/{postId}' },
    profile: { main: 'https://www.facebook.com/{page}' },
  },
  {
    key: 'photo',
    main: 'https://www.facebook.com/photo/?fbid={photoId}',
    aliases: [
      '{scheme}://{host}/photo/?fbid={photoId}',
      '{scheme}://{host}/photo?fbid={photoId}',
      '{scheme}://{host}/photo.php?fbid={photoId}{&type}',
      '{scheme}://{host}/{page}/photos/{album}/{photoId}/',
      '{scheme}://{host}/{page}/photos/{photoId}/{?type}',
      '{scheme}://{host}/{page}/photos/{photoId}',
    ],
    page: { main: 'https://www.facebook.com/photo/?fbid={photoId}' },
    profile: { main: 'https://www.facebook.com/{page}' },
  },
  {
    key: 'album',
    main: 'https://www.facebook.com/media/set/?set=a.{albumId}',
    aliases: [
      '{scheme}://{host}/media/set/?set=a.{albumId}',
      '{scheme}://{host}/media/set/?set=a.{albumId}.{albumTail}',
      '{scheme}://{host}/{page}/photos/?tab=album&album_id={albumId}',
      '{scheme}://{host}/pg/{page}/photos/?tab=album&album_id={albumId}',
      '{scheme}://{host}/{page}/albums/{albumId}/',
    ],
    page: { main: 'https://www.facebook.com/media/set/?set=a.{albumId}' },
  },
  {
    key: 'album',
    main: 'https://www.facebook.com/media/set/?set={setId}',
    aliases: ['{scheme}://{host}/media/set/?set={setId}'],
    page: { main: 'https://www.facebook.com/media/set/?set={setId}' },
  },
])

const embedOptions = {
  hosts: embedHosts,
  checks,
  isQueryKept: false,
  lenient: { ampersandEntity: true, trailingSlash: true },
}

export const facebook = defineEmbedUrls(embeds, embedOptions)
