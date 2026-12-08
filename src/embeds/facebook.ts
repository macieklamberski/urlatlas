import { defineNestedEmbedUrls } from '../utils/embeds.js'
import { embedRows, urlRows } from '../utils/rows.js'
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

const checks = {
  // The SDK wrote its Graph API version in front of the plugin's path, as `/v2.5/plugins/` and
  // `/v17.0/plugins/`, and the plugin serves the same post or video under it.
  version: dottedVersionRegex,
  videoId: digitsRegex,
  // A post id is digits, digits behind a `:0`, or a `pfbid` token, and ends at a slash.
  postId: slashlessRegex,
  photoId: digitsRegex,
}

// The video plugin is the player and the post plugin frames a post and a photo. Each names its
// item by the item's page in `href`, and a video keeps where it starts.
const videoPlugin = '{?href,t}'
const postPlugin = '{?href}'

const wrappers = urlRows([
  {
    key: 'video',
    main: `https://www.facebook.com/plugins/video.php${videoPlugin}`,
    aliases: [
      `{scheme}://{host}/plugins/video.php${videoPlugin}`,
      `{scheme}://{host}/{version}/plugins/video.php${videoPlugin}`,
    ],
  },
  {
    key: 'post',
    main: `https://www.facebook.com/plugins/post.php${postPlugin}`,
    aliases: [
      `{scheme}://{host}/plugins/post.php${postPlugin}`,
      `{scheme}://{host}/{version}/plugins/post.php${postPlugin}`,
    ],
  },
  {
    key: 'photo',
    main: `https://www.facebook.com/plugins/post.php${postPlugin}`,
    aliases: [
      `{scheme}://{host}/plugins/post.php${postPlugin}`,
      `{scheme}://{host}/{version}/plugins/post.php${postPlugin}`,
    ],
  },
])

// The video plugin plays a video named by its watch page as it plays it named by its page under
// the publisher. The watch page answers 302 to the publisher's page, and both refuse framing. The
// pre-plugin frame names the video in `video_id`, and the Flash player in the path. A reel's id is
// its video's id, and a plugin plays it named by its reel page. A list segment, as `vb.{n}`, may sit
// between `videos` and the video id. `permalink.php` and `story.php` name a post by its owner's id
// and its own, and the plugin plays it as `/{owner}/posts/{id}`. A photo is named by its `fbid`
// alone: the plugin plays the same photo named by `photo/`, `photo.php` or the page's photos tab.
// An `fb.watch` short link names no id offline, and the video plugin plays it as written, while the
// post plugin answers 400 for it. A build-only row on top writes each item's page on www. The
// page's own address, `/{page}`, is the author's profile.
const embeds = embedRows([
  { key: 'video', main: 'https://www.facebook.com/watch/?v={videoId}', isBuildOnly: true },
  {
    key: 'video',
    main: '{scheme}://{host}/watch/?v={videoId}{&t}',
    aliases: [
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
    main: 'https://fb.watch/{code}/',
    aliases: ['https://fb.watch/{code}'],
    profile: 'https://www.facebook.com/{page}',
  },
  { key: 'post', main: 'https://www.facebook.com/{page}/posts/{postId}', isBuildOnly: true },
  {
    key: 'post',
    main: '{scheme}://{host}/{page}/posts/{postId}/',
    aliases: [
      '{scheme}://{host}/{page}/posts/{postId}',
      '{scheme}://{host}/permalink.php?story_fbid={postId}&id={page}',
      '{scheme}://{host}/story.php?story_fbid={postId}&id={page}',
    ],
    profile: 'https://www.facebook.com/{page}',
  },
  { key: 'photo', main: 'https://www.facebook.com/photo/?fbid={photoId}', isBuildOnly: true },
  {
    key: 'photo',
    main: '{scheme}://{host}/photo/?fbid={photoId}',
    aliases: [
      '{scheme}://{host}/photo?fbid={photoId}',
      '{scheme}://{host}/photo.php?fbid={photoId}{&type}',
      '{scheme}://{host}/{page}/photos/{album}/{photoId}/',
      '{scheme}://{host}/{page}/photos/{photoId}/{?type}',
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

export const facebook = defineNestedEmbedUrls({
  param: 'href',
  wrappers,
  embeds,
  options: embedOptions,
})
