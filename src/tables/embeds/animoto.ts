import { defineEmbedUrls } from '../../utils/embeds.js'
import { embedRows } from '../../utils/rows.js'

// Animoto's oEmbed writes the player on `player.animoto.com`, where `f` alone names the video. The
// player plays without `e`, an expiry time, and `options` holds autostart and loop in one value.
// Its S3 bucket serves the same files with the bucket as the first segment of the path. The
// retired hosts `embed.animoto.com` and `static.animoto.com` serve no player, and their ids play
// on the player. The Flash player on `static.animoto.com` named the video in `f` too, as the
// `video_url` of the oEmbed answer still does on CloudFront. The video's page refuses a frame.
const embeds = embedRows([
  {
    key: 'video',
    main: 'https://player.animoto.com/play.html?f={id}',
    aliases: [
      'https://embed.animoto.com/play.html?f={id}',
      'https://s3.amazonaws.com/embed.animoto.com/play.html?f={id}',
      'https://static.animoto.com/swf/w.swf?f={id}',
      'https://d150hyw1dtprld.cloudfront.net/swf/w.swf?f={id}',
    ],
    page: {
      main: 'https://animoto.com/play/{id}',
      aliases: ['https://animoto.com/play/{id}{/tail*}'],
    },
  },
])

const embedOptions = {
  isQueryKept: false,
  isFragmentKept: false,
  lenient: { ampersandEntity: true, hostWww: true, textCase: true, trailingSlash: true },
}

export const animoto = defineEmbedUrls(embeds, embedOptions)
