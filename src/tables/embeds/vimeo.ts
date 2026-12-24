import { defineEmbedUrls } from '../../utils/embeds.js'
import { embedRows } from '../../utils/rows.js'
import { digitsRegex, hexRegex } from '../../utils/urls.js'

// A start or an end holds no `?` or `&`, which part it from the player settings behind it.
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

// The player keeps the hash and whether it loops, and seeks to the start in the fragment, written
// `t` or `at`. Vimeo ignores a start in the query, which links to a video page still carry, so it
// is read where the fragment has none. A video page, a channel's, a group's or a showcase's frame
// of it, and the Flash player's `moogaloop.swf?clip_id=` name the same video. An album is what
// Vimeo called a showcase before 2018. Links in feeds still carry routes and hosts Vimeo dropped,
// as `/{id}/l:embed_{id}`, `/{id}/description`, `player2.vimeo.com` and `staging.vimeo.com`, and
// videos behind them still play on the player. An event's page and its interaction panel play the
// same livestream as its embed, and `player.vimeo.com/event/{id}` answers 404 while the same id
// plays on the embed. A review link names the video and a hash two segments further down, and the
// player ignores a hash on a public video.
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
  // The player reads its fragment by name and in any order, beside settings such as `title=0`,
  // which a main URL drops.
  {
    key: 'video',
    main: 'https://player.vimeo.com/video/{id}?h={h}{&loop}#{&t,end}',
    aliases: [
      'https://vimeo.com/{id}?h={h}{&loop}#{&t,end}',
      'https://vimeo.com/{user}/review/{id}/{h}{?loop}#{&t,end}',
      'https://vimeo.com/manage/videos/{id}/{h}{?loop}#{&t,end}',
      'https://vimeo.com/showcase/{showcaseId}/video/{id}/{h}{?loop}#{&t,end}',
    ],
    page: { main: 'https://vimeo.com/{id}/{h}' },
  },
  // An empty or repeated start or end, as `#t=`, is refused above and reads as the video alone.
  {
    key: 'video',
    main: 'https://player.vimeo.com/video/{id}?h={h}{&loop}',
    aliases: [
      'https://vimeo.com/{id}?h={h}{&loop}',
      'https://vimeo.com/{user}/review/{id}/{h}{?loop}',
      'https://vimeo.com/manage/videos/{id}/{h}{?loop}',
      'https://vimeo.com/showcase/{showcaseId}/video/{id}/{h}{?loop}',
    ],
    page: { main: 'https://vimeo.com/{id}/{h}' },
  },
  // The `/{id}/{h}` page rows come after these, since they would take `/video/{id}` and `/m/{id}`.
  // The Flash route sits beside `/{id}`, which would take `/moogaloop.swf` first.
  {
    key: 'video',
    main: 'https://player.vimeo.com/video/{id}{?loop}#{&t,end}',
    aliases: [
      'https://player.vimeo.com/video/{id}{?loop}#at={t}',
      'https://vimeo.com/{id}{?loop}#{&t,end}',
      'https://vimeo.com/{id}{?loop}#at={t}',
      'https://vimeo.com/{id}?t={t}{&loop}',
      'https://vimeo.com/{id}?t={queryT}{&loop}#t={t}{&end}',
      'https://vimeo.com/video/{id}{?loop}#{&t,end}',
      'https://vimeo.com/m/{id}{?loop}#{&t,end}',
      'https://vimeo.com/manage/videos/{id}{?loop}#{&t,end}',
      'https://vimeo.com/channels/{channel}/{id}{?loop}#{&t,end}',
      'https://vimeo.com/groups/{group}/videos/{id}{?loop}#{&t,end}',
      'https://vimeo.com/showcase/{showcaseId}/video/{id}{?loop}#{&t,end}',
      'https://vimeo.com/album/{showcaseId}/video/{id}{?loop}#{&t,end}',
      'https://vimeo.com/moogaloop.swf?clip_id={id}{&loop}#{&t,end}',
    ],
    page: { main: 'https://vimeo.com/{id}' },
  },
  {
    key: 'video',
    main: 'https://player.vimeo.com/video/{id}{?loop}',
    aliases: [
      'https://vimeo.com/{id}{?loop}',
      'https://vimeo.com/video/{id}{?loop}',
      'https://vimeo.com/m/{id}{?loop}',
      'https://vimeo.com/manage/videos/{id}{?loop}',
      'https://vimeo.com/channels/{channel}/{id}{?loop}',
      'https://vimeo.com/groups/{group}/videos/{id}{?loop}',
      'https://vimeo.com/showcase/{showcaseId}/video/{id}{?loop}',
      'https://vimeo.com/album/{showcaseId}/video/{id}{?loop}',
      'https://vimeo.com/moogaloop.swf?clip_id={id}{&loop}',
      'https://staging.vimeo.com/moogaloop.swf?clip_id={id}{&loop}',
      'https://player2.vimeo.com/video/{id}{?loop}',
      'https://secure.vimeo.com/{id}{?loop}',
      'https://vimeo.com/embed-redirect/{id}{?loop}',
      'https://vimeo.com/{id}/l:embed_{embedId}',
      'https://vimeo.com/{id}/description',
    ],
    page: { main: 'https://vimeo.com/{id}' },
  },
  {
    key: 'video',
    main: 'https://player.vimeo.com/video/{id}?h={h}{&loop}#{&t,end}',
    aliases: [
      'https://vimeo.com/{id}/{h}{?loop}#{&t,end}',
      'https://vimeo.com/{id}/{h}?t={t}{&loop}',
      'https://vimeo.com/{id}/{h}?t={queryT}{&loop}#t={t}{&end}',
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
  // Real links glue settings on with a second `?`, as `?h=a52724358e?autoplay=1`, which Vimeo reads
  // as part of the hash and refuses.
  lenient: {
    queryLikeFragment: true,
    questionMarkSeparator: true,
    hostWww: true,
    slashRun: true,
    textCase: true,
    trailingSlash: true,
  },
}

export const vimeo = defineEmbedUrls(embeds, embedOptions)
