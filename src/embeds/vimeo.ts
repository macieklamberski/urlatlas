import { defineEmbedUrls } from '../utils/embeds.js'
import { embedRows } from '../utils/rows.js'
import { digitsRegex, hexRegex } from '../utils/urls.js'

// A start or an end never holds a `?` or an `&`, so player settings glued onto the fragment, as
// `#t=4m16s?title=0` or `#t=4m16s&title=0`, are read apart from it.
const timeRegex = /^[^?&]+$/

// An unlisted video or event carries a hash beside its id, and the player takes a video's hash
// only as `h=`. A page path names it as a segment after the id.
const checks = {
  id: digitsRegex,
  h: hexRegex,
  t: timeRegex,
  end: timeRegex,
  eventId: digitsRegex,
  showcaseId: digitsRegex,
}

// The player keeps the hash and whether it loops. It seeks to the start offset in the fragment,
// which a main URL keeps. A video page, a channel's, a group's or a showcase's frame of it, and the
// Flash player's `moogaloop.swf?clip_id=` name the same video: the Flash route answers 404 today
// and old posts still carry it. `player2.vimeo.com` has no DNS today and real players still name
// it, and neither has `staging.vimeo.com`, which served the Flash player too. An album is what
// Vimeo called a showcase before 2018, and `/album/{id}` answers 301 to the showcase. An event's
// page and its interaction panel play the same livestream as its embed, and
// `player.vimeo.com/event/{id}` answers 404 while the same id plays on the embed. A review link
// names the video and a hash two segments further down, and the player ignores a hash on a public
// video.
const embeds = embedRows([
  // Vimeo's oEmbed writes a showcase's frame as `/embed2`, which in a reader-sized frame shows a
  // landing page that plays nothing on a click, while `/embed` plays. The retired showcase player
  // `player.vimeo.com/hubnut/album/{id}` answers 404 while the same id plays on `/embed`.
  {
    key: 'showcase',
    main: 'https://vimeo.com/showcase/{showcaseId}/embed',
    aliases: [
      'https://vimeo.com/showcase/{showcaseId}/embed2',
      'https://vimeo.com/album/{showcaseId}/embed',
      'https://vimeo.com/album/{showcaseId}',
      'https://player.vimeo.com/hubnut/album/{showcaseId}',
    ],
    page: { main: 'https://vimeo.com/showcase/{showcaseId}' },
  },
  // A build writes a public event unless it selects the `unlisted` variant, which keeps the hash.
  {
    key: 'event',
    variant: 'public',
    main: 'https://vimeo.com/event/{eventId}/embed',
    aliases: [
      'https://vimeo.com/event/{eventId}/embed/interaction',
      'https://player.vimeo.com/event/{eventId}',
    ],
    page: { main: 'https://vimeo.com/event/{eventId}' },
  },
  // The player pauses at an `end` in the fragment, with or without a start before it.
  {
    key: 'video',
    main: 'https://player.vimeo.com/video/{id}?h={h}{&loop}#t={+t}&end={+end}',
    aliases: [
      'https://player.vimeo.com/video/{id}?t={queryT}&h={h}{&loop}#t={+t}&end={+end}',
      'https://player.vimeo.com/video/{id}?h={h}{&loop}#t={+t}&end={+end}?{+glued}',
      'https://player.vimeo.com/video/{id}?h={h}{&loop}#t={+t}&end={+end}&{+glued}',
      'https://player2.vimeo.com/video/{id}?h={h}{&loop}#t={+t}&end={+end}',
      'https://vimeo.com/{user}/review/{id}/{h}{?loop}#t={+t}&end={+end}',
      'https://vimeo.com/m/{id}?t={queryT}&h={h}{&loop}#t={+t}&end={+end}',
      'https://vimeo.com/manage/videos/{id}?t={queryT}&h={h}{&loop}#t={+t}&end={+end}',
      'https://vimeo.com/m/{id}?h={h}{&loop}#t={+t}&end={+end}',
      'https://vimeo.com/manage/videos/{id}?h={h}{&loop}#t={+t}&end={+end}',
      'https://vimeo.com/m/{id}?h={h}{&loop}#t={+t}&end={+end}&{+glued}',
      'https://vimeo.com/manage/videos/{id}?h={h}{&loop}#t={+t}&end={+end}&{+glued}',
    ],
    page: { main: 'https://vimeo.com/{id}/{h}' },
  },
  {
    key: 'video',
    main: 'https://player.vimeo.com/video/{id}{?loop}#t={+t}&end={+end}',
    aliases: [
      'https://player.vimeo.com/video/{id}?t={queryT}{&loop}#t={+t}&end={+end}',
      'https://player.vimeo.com/video/{id}{?loop}#t={+t}&end={+end}?{+glued}',
      'https://player.vimeo.com/video/{id}{?loop}#t={+t}&end={+end}&{+glued}',
      'https://vimeo.com/{id}?t={queryT}{&loop}#t={+t}&end={+end}',
      'https://vimeo.com/{id}{?loop}#t={+t}&end={+end}',
      'https://vimeo.com/{id}{?loop}#t={+t}&end={+end}&{+glued}',
      'https://vimeo.com/m/{id}?t={queryT}{&loop}#t={+t}&end={+end}',
      'https://vimeo.com/manage/videos/{id}?t={queryT}{&loop}#t={+t}&end={+end}',
      'https://vimeo.com/m/{id}{?loop}#t={+t}&end={+end}',
      'https://vimeo.com/manage/videos/{id}{?loop}#t={+t}&end={+end}',
      'https://vimeo.com/m/{id}{?loop}#t={+t}&end={+end}&{+glued}',
      'https://vimeo.com/manage/videos/{id}{?loop}#t={+t}&end={+end}&{+glued}',
      'https://player2.vimeo.com/video/{id}{?loop}#t={+t}&end={+end}',
      'https://vimeo.com/channels/{channel}/{id}{?loop}#t={+t}&end={+end}',
      'https://vimeo.com/groups/{group}/videos/{id}{?loop}#t={+t}&end={+end}',
      'https://vimeo.com/showcase/{showcaseId}/video/{id}{?loop}#t={+t}&end={+end}',
      'https://vimeo.com/album/{showcaseId}/video/{id}{?loop}#t={+t}&end={+end}',
    ],
    page: { main: 'https://vimeo.com/{id}' },
  },
  {
    key: 'video',
    main: 'https://player.vimeo.com/video/{id}?h={h}{&loop}#end={+end}',
    aliases: [
      'https://player.vimeo.com/video/{id}?h={h}{&loop}#end={+end}?{+glued}',
      'https://player.vimeo.com/video/{id}?h={h}{&loop}#end={+end}&{+glued}',
      'https://player2.vimeo.com/video/{id}?h={h}{&loop}#end={+end}',
      'https://vimeo.com/{user}/review/{id}/{h}{?loop}#end={+end}',
      'https://vimeo.com/m/{id}?h={h}{&loop}#end={+end}',
      'https://vimeo.com/manage/videos/{id}?h={h}{&loop}#end={+end}',
      'https://vimeo.com/m/{id}?h={h}{&loop}#end={+end}&{+glued}',
      'https://vimeo.com/manage/videos/{id}?h={h}{&loop}#end={+end}&{+glued}',
    ],
    page: { main: 'https://vimeo.com/{id}/{h}' },
  },
  {
    key: 'video',
    main: 'https://player.vimeo.com/video/{id}{?loop}#end={+end}',
    aliases: [
      'https://player.vimeo.com/video/{id}{?loop}#end={+end}?{+glued}',
      'https://player.vimeo.com/video/{id}{?loop}#end={+end}&{+glued}',
      'https://vimeo.com/{id}{?loop}#end={+end}',
      'https://vimeo.com/{id}{?loop}#end={+end}&{+glued}',
      'https://vimeo.com/m/{id}{?loop}#end={+end}',
      'https://vimeo.com/manage/videos/{id}{?loop}#end={+end}',
      'https://vimeo.com/m/{id}{?loop}#end={+end}&{+glued}',
      'https://vimeo.com/manage/videos/{id}{?loop}#end={+end}&{+glued}',
      'https://player2.vimeo.com/video/{id}{?loop}#end={+end}',
      'https://vimeo.com/channels/{channel}/{id}{?loop}#end={+end}',
      'https://vimeo.com/groups/{group}/videos/{id}{?loop}#end={+end}',
      'https://vimeo.com/showcase/{showcaseId}/video/{id}{?loop}#end={+end}',
      'https://vimeo.com/album/{showcaseId}/video/{id}{?loop}#end={+end}',
    ],
    page: { main: 'https://vimeo.com/{id}' },
  },
  // A page or a player shared at a position carries it as `t` in the query, which the player
  // ignores, so the main URL moves it into the fragment as written. Where the fragment names a
  // start too, the fragment's is read, since that is the one the player seeks to. An unlisted
  // video's page names its hash after the id, so a player with a hash has rows of its own.
  {
    key: 'video',
    main: 'https://player.vimeo.com/video/{id}?h={h}{&loop}#t={+t}',
    aliases: [
      'https://player.vimeo.com/video/{id}?t={queryT}&h={h}{&loop}#t={+t}',
      'https://player.vimeo.com/video/{id}?h={h}{&loop}#t={+t}?{+glued}',
      'https://player.vimeo.com/video/{id}?h={h}{&loop}#t={+t}&{+glued}',
      'https://player2.vimeo.com/video/{id}?h={h}{&loop}#t={+t}',
      'https://vimeo.com/{user}/review/{id}/{h}{?loop}#t={+t}',
      'https://player.vimeo.com/video/{id}?t={t}&h={h}{&loop}',
      'https://vimeo.com/{id}?t={t}&h={h}{&loop}',
      'https://vimeo.com/m/{id}?t={queryT}&h={h}{&loop}#t={+t}',
      'https://vimeo.com/manage/videos/{id}?t={queryT}&h={h}{&loop}#t={+t}',
      'https://vimeo.com/m/{id}?h={h}{&loop}#t={+t}',
      'https://vimeo.com/manage/videos/{id}?h={h}{&loop}#t={+t}',
      'https://vimeo.com/m/{id}?h={h}{&loop}#t={+t}&{+glued}',
      'https://vimeo.com/manage/videos/{id}?h={h}{&loop}#t={+t}&{+glued}',
      'https://vimeo.com/m/{id}?t={t}&h={h}{&loop}',
      'https://vimeo.com/manage/videos/{id}?t={t}&h={h}{&loop}',
    ],
    page: { main: 'https://vimeo.com/{id}/{h}' },
  },
  {
    key: 'video',
    main: 'https://player.vimeo.com/video/{id}{?loop}#t={+t}',
    aliases: [
      'https://player.vimeo.com/video/{id}?t={queryT}{&loop}#t={+t}',
      'https://player.vimeo.com/video/{id}{?loop}#t={+t}?{+glued}',
      'https://player.vimeo.com/video/{id}{?loop}#t={+t}&{+glued}',
      'https://vimeo.com/{id}?t={queryT}{&loop}#t={+t}',
      'https://vimeo.com/{id}{?loop}#t={+t}',
      'https://vimeo.com/{id}{?loop}#t={+t}&{+glued}',
      'https://player2.vimeo.com/video/{id}{?loop}#t={+t}',
      'https://vimeo.com/channels/{channel}/{id}{?loop}#t={+t}',
      'https://vimeo.com/groups/{group}/videos/{id}{?loop}#t={+t}',
      'https://vimeo.com/showcase/{showcaseId}/video/{id}{?loop}#t={+t}',
      'https://vimeo.com/album/{showcaseId}/video/{id}{?loop}#t={+t}',
      'https://player.vimeo.com/video/{id}?t={t}{&loop}',
      'https://vimeo.com/{id}?t={t}{&loop}',
      'https://vimeo.com/m/{id}?t={queryT}{&loop}#t={+t}',
      'https://vimeo.com/manage/videos/{id}?t={queryT}{&loop}#t={+t}',
      'https://vimeo.com/m/{id}{?loop}#t={+t}',
      'https://vimeo.com/manage/videos/{id}{?loop}#t={+t}',
      'https://vimeo.com/m/{id}{?loop}#t={+t}&{+glued}',
      'https://vimeo.com/manage/videos/{id}{?loop}#t={+t}&{+glued}',
      'https://vimeo.com/m/{id}?t={t}{&loop}',
      'https://vimeo.com/manage/videos/{id}?t={t}{&loop}',
    ],
    page: { main: 'https://vimeo.com/{id}' },
  },
  {
    key: 'video',
    main: 'https://player.vimeo.com/video/{id}?h={h}{&loop}',
    aliases: [
      'https://player2.vimeo.com/video/{id}?h={h}{&loop}',
      'https://vimeo.com/{user}/review/{id}/{h}{?loop}',
      'https://vimeo.com/{id}?h={h}{&loop}',
      'https://vimeo.com/m/{id}?h={h}{&loop}',
      'https://vimeo.com/manage/videos/{id}?h={h}{&loop}',
    ],
    page: { main: 'https://vimeo.com/{id}/{h}' },
  },
  {
    key: 'video',
    main: 'https://player.vimeo.com/video/{id}{?loop}',
    aliases: [
      'https://player2.vimeo.com/video/{id}{?loop}',
      'https://vimeo.com/{id}{?loop}',
      // The old mobile page, which redirects to `/{id}`, and the owner's settings page, which
      // sends anyone else there.
      'https://vimeo.com/m/{id}{?loop}',
      'https://vimeo.com/manage/videos/{id}{?loop}',
      'https://vimeo.com/channels/{channel}/{id}{?loop}',
      'https://vimeo.com/groups/{group}/videos/{id}{?loop}',
      'https://vimeo.com/showcase/{showcaseId}/video/{id}{?loop}',
      'https://vimeo.com/album/{showcaseId}/video/{id}{?loop}',
      'https://vimeo.com/moogaloop.swf?clip_id={id}',
      'https://staging.vimeo.com/moogaloop.swf?clip_id={id}',
    ],
    page: { main: 'https://vimeo.com/{id}' },
  },
  // An unlisted video's page names its hash after the id. Its rows sit below the public rows,
  // whose `vimeo.com/m/{id}` reads the old mobile page that `vimeo.com/{id}/{h}` would refuse.
  {
    key: 'video',
    main: 'https://player.vimeo.com/video/{id}?h={h}{&loop}#t={+t}&end={+end}',
    aliases: [
      'https://vimeo.com/{id}/{h}?t={queryT}{&loop}#t={+t}&end={+end}',
      'https://vimeo.com/{id}/{h}{?loop}#t={+t}&end={+end}',
      'https://vimeo.com/{id}/{h}{?loop}#t={+t}&end={+end}&{+glued}',
    ],
    page: { main: 'https://vimeo.com/{id}/{h}' },
  },
  {
    key: 'video',
    main: 'https://player.vimeo.com/video/{id}?h={h}{&loop}#end={+end}',
    aliases: [
      'https://vimeo.com/{id}/{h}{?loop}#end={+end}',
      'https://vimeo.com/{id}/{h}{?loop}#end={+end}&{+glued}',
    ],
    page: { main: 'https://vimeo.com/{id}/{h}' },
  },
  {
    key: 'video',
    main: 'https://player.vimeo.com/video/{id}?h={h}{&loop}#t={+t}',
    aliases: [
      'https://vimeo.com/{id}/{h}?t={queryT}{&loop}#t={+t}',
      'https://vimeo.com/{id}/{h}{?loop}#t={+t}',
      'https://vimeo.com/{id}/{h}{?loop}#t={+t}&{+glued}',
      'https://vimeo.com/{id}/{h}?t={t}{&loop}',
    ],
    page: { main: 'https://vimeo.com/{id}/{h}' },
  },
  {
    key: 'video',
    main: 'https://player.vimeo.com/video/{id}?h={h}{&loop}',
    aliases: ['https://vimeo.com/{id}/{h}{?loop}'],
    page: { main: 'https://vimeo.com/{id}/{h}' },
  },
  {
    key: 'event',
    variant: 'unlisted',
    main: 'https://vimeo.com/event/{eventId}/embed/{h}',
    aliases: ['https://vimeo.com/event/{eventId}/embed/{h}/interaction'],
    page: { main: 'https://vimeo.com/event/{eventId}/{h}' },
  },
])

const embedOptions = {
  checks,
  isQueryKept: false,
  isFragmentKept: false,
  lenient: { hostWww: true, textCase: true, trailingSlash: true },
}

export const vimeo = defineEmbedUrls(embeds, embedOptions)
