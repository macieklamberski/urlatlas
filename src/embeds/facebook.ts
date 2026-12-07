import { defineEmbedUrls } from '../utils/embeds.js'
import { embedRows } from '../utils/rows.js'
import { digitsRegex, dottedVersionRegex, slashlessRegex } from '../utils/urls.js'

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

// The plugin's `href` names the video's page on any Facebook host.
const pageOriginRegex = /^https?:\/\/(?:(?:www|m|web|business)\.)?facebook\.com$/

const checks = {
  // The SDK wrote its Graph API version in front of the plugin's path, as `/v2.5/plugins/` and
  // `/v17.0/plugins/`, and the plugin serves the same post or video under it.
  version: dottedVersionRegex,
  videoId: digitsRegex,
  // A post id is digits, digits behind a `:0`, or a `pfbid` token, and ends at a slash, which in
  // the plugin's `href` would otherwise read into it.
  postId: slashlessRegex,
  photoId: digitsRegex,
  origin: pageOriginRegex,
}

// The video plugin is the player, and plays a video named by its watch page as it plays it named
// by its page under the publisher. The watch page answers 302 to the publisher's page, and both
// refuse framing. The pre-plugin frame names the video in `video_id`, and the Flash player in the
// path. A reel's id is its video's id, and the video plugin plays it named by its watch page, as
// the post plugin plays it named by its reel page. A video keeps where it starts. The post plugin
// frames a post and a photo, each named by its page. A list segment, as `vb.{n}`, may sit between
// `videos` and the video id. `permalink.php` and `story.php` name a post by its owner's id and its
// own, and the plugin plays it as `/{owner}/posts/{id}`. A photo is named by its `fbid` alone: the
// plugin plays the same photo named by `photo/`, `photo.php` or the page's photos tab. An
// `fb.watch` short link names no id offline, and the video plugin plays it as written, while the
// post plugin answers 400 for it. The page's own address, `/{page}`, is the author's profile.
const embeds = embedRows([
  {
    key: 'video',
    main: 'https://www.facebook.com/plugins/video.php?href=https://www.facebook.com/watch/?v={videoId}{&t}',
    aliases: [
      '{scheme}://{host}/plugins/video.php?href={origin}/watch/?v={videoId}{&t}',
      '{scheme}://{host}/{version}/plugins/video.php?href={origin}/watch/?v={videoId}{&t}',
      '{scheme}://{host}/plugins/video.php?href={origin}/{page}/videos/{videoId}/{&t}',
      '{scheme}://{host}/{version}/plugins/video.php?href={origin}/{page}/videos/{videoId}/{&t}',
      '{scheme}://{host}/plugins/video.php?href={origin}/{page}/videos/{videoId}{&t}',
      '{scheme}://{host}/{version}/plugins/video.php?href={origin}/{page}/videos/{videoId}{&t}',
      '{scheme}://{host}/plugins/video.php?href={origin}/{page}/videos/{list}/{videoId}/{&t}',
      '{scheme}://{host}/{version}/plugins/video.php?href={origin}/{page}/videos/{list}/{videoId}/{&t}',
      '{scheme}://{host}/plugins/video.php?href={origin}/{page}/videos/{list}/{videoId}{&t}',
      '{scheme}://{host}/{version}/plugins/video.php?href={origin}/{page}/videos/{list}/{videoId}{&t}',
      '{scheme}://{host}/plugins/video.php?href={origin}/reel/{videoId}/{&t}',
      '{scheme}://{host}/{version}/plugins/video.php?href={origin}/reel/{videoId}/{&t}',
      '{scheme}://{host}/plugins/video.php?href={origin}/reel/{videoId}{&t}',
      '{scheme}://{host}/{version}/plugins/video.php?href={origin}/reel/{videoId}{&t}',
      '{scheme}://{host}/plugins/post.php?href={origin}/reel/{videoId}/',
      '{scheme}://{host}/{version}/plugins/post.php?href={origin}/reel/{videoId}/',
      '{scheme}://{host}/plugins/post.php?href={origin}/reel/{videoId}',
      '{scheme}://{host}/{version}/plugins/post.php?href={origin}/reel/{videoId}',
      '{scheme}://{host}/watch/?v={videoId}{&t}',
      '{scheme}://{host}/{page}/videos/{videoId}/',
      '{scheme}://{host}/{page}/videos/{videoId}',
      '{scheme}://{host}/{page}/videos/{list}/{videoId}/',
      '{scheme}://{host}/{page}/videos/{list}/{videoId}',
      '{scheme}://{host}/video/embed?video_id={videoId}',
      '{scheme}://{host}/v/{videoId}',
      '{scheme}://{host}/reel/{videoId}/',
      '{scheme}://{host}/reel/{videoId}',
    ],
    profile: 'https://www.facebook.com/{page}',
  },
  {
    key: 'video',
    main: 'https://www.facebook.com/plugins/video.php?href=https://fb.watch/{code}/{&t}',
    aliases: [
      '{scheme}://{host}/plugins/video.php?href=https://fb.watch/{code}/{&t}',
      '{scheme}://{host}/{version}/plugins/video.php?href=https://fb.watch/{code}/{&t}',
      '{scheme}://{host}/plugins/video.php?href=https://fb.watch/{code}{&t}',
      '{scheme}://{host}/{version}/plugins/video.php?href=https://fb.watch/{code}{&t}',
      '{scheme}://{host}/plugins/post.php?href=https://fb.watch/{code}/',
      '{scheme}://{host}/{version}/plugins/post.php?href=https://fb.watch/{code}/',
      '{scheme}://{host}/plugins/post.php?href=https://fb.watch/{code}',
      '{scheme}://{host}/{version}/plugins/post.php?href=https://fb.watch/{code}',
      'https://fb.watch/{code}/',
      'https://fb.watch/{code}',
    ],
    profile: 'https://www.facebook.com/{page}',
  },
  {
    key: 'post',
    main: 'https://www.facebook.com/plugins/post.php?href=https://www.facebook.com/{page}/posts/{postId}',
    aliases: [
      '{scheme}://{host}/plugins/post.php?href={origin}/{page}/posts/{postId}/',
      '{scheme}://{host}/{version}/plugins/post.php?href={origin}/{page}/posts/{postId}/',
      '{scheme}://{host}/plugins/post.php?href={origin}/{page}/posts/{postId}',
      '{scheme}://{host}/{version}/plugins/post.php?href={origin}/{page}/posts/{postId}',
      '{scheme}://{host}/plugins/post.php?href={origin}/permalink.php?story_fbid={postId}%26id={page}',
      '{scheme}://{host}/{version}/plugins/post.php?href={origin}/permalink.php?story_fbid={postId}%26id={page}',
      '{scheme}://{host}/plugins/post.php?href={origin}/story.php?story_fbid={postId}%26id={page}',
      '{scheme}://{host}/{version}/plugins/post.php?href={origin}/story.php?story_fbid={postId}%26id={page}',
      '{scheme}://{host}/{page}/posts/{postId}/',
      '{scheme}://{host}/{page}/posts/{postId}',
      '{scheme}://{host}/permalink.php?story_fbid={postId}&id={page}',
      '{scheme}://{host}/story.php?story_fbid={postId}&id={page}',
    ],
    profile: 'https://www.facebook.com/{page}',
  },
  {
    key: 'photo',
    main: 'https://www.facebook.com/plugins/post.php?href=https://www.facebook.com/photo/?fbid={photoId}',
    aliases: [
      '{scheme}://{host}/plugins/post.php?href={origin}/photo/?fbid={photoId}%26set={set}',
      '{scheme}://{host}/{version}/plugins/post.php?href={origin}/photo/?fbid={photoId}%26set={set}',
      '{scheme}://{host}/plugins/post.php?href={origin}/photo/?fbid={photoId}',
      '{scheme}://{host}/{version}/plugins/post.php?href={origin}/photo/?fbid={photoId}',
      '{scheme}://{host}/plugins/post.php?href={origin}/photo?fbid={photoId}',
      '{scheme}://{host}/{version}/plugins/post.php?href={origin}/photo?fbid={photoId}',
      '{scheme}://{host}/plugins/post.php?href={origin}/photo.php?fbid={photoId}%26type={type}',
      '{scheme}://{host}/{version}/plugins/post.php?href={origin}/photo.php?fbid={photoId}%26type={type}',
      '{scheme}://{host}/plugins/post.php?href={origin}/photo.php?fbid={photoId}',
      '{scheme}://{host}/{version}/plugins/post.php?href={origin}/photo.php?fbid={photoId}',
      '{scheme}://{host}/plugins/post.php?href={origin}/{page}/photos/{album}/{photoId}/',
      '{scheme}://{host}/{version}/plugins/post.php?href={origin}/{page}/photos/{album}/{photoId}/',
      '{scheme}://{host}/plugins/post.php?href={origin}/{page}/photos/{photoId}/?type={type}',
      '{scheme}://{host}/{version}/plugins/post.php?href={origin}/{page}/photos/{photoId}/?type={type}',
      '{scheme}://{host}/plugins/post.php?href={origin}/{page}/photos/{photoId}/',
      '{scheme}://{host}/{version}/plugins/post.php?href={origin}/{page}/photos/{photoId}/',
      '{scheme}://{host}/plugins/post.php?href={origin}/{page}/photos/{photoId}',
      '{scheme}://{host}/{version}/plugins/post.php?href={origin}/{page}/photos/{photoId}',
      '{scheme}://{host}/photo/?fbid={photoId}',
      '{scheme}://{host}/photo?fbid={photoId}',
      '{scheme}://{host}/photo.php?fbid={photoId}',
      '{scheme}://{host}/{page}/photos/{album}/{photoId}/',
      '{scheme}://{host}/{page}/photos/{photoId}/',
      '{scheme}://{host}/{page}/photos/{photoId}',
    ],
    profile: 'https://www.facebook.com/{page}',
  },
])

const embedOptions = {
  hosts: embedHosts,
  checks,
  isQueryKept: false,
  lenient: { ampersandEntity: true, trailingSlash: true },
}

export const facebook = defineEmbedUrls(embeds, embedOptions)
