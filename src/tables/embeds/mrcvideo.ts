import { defineEmbedUrls } from '../../utils/embeds.js'
import { embedRows } from '../../utils/rows.js'

// The former `mrctv.org` and `www.mrctv.org` answer 301 onto the player with the id kept, and
// `cdn.mrcvideo.org` serves the video files.
const embedHosts = { exact: ['mrcvideo.org', 'mrctv.org', 'www.mrctv.org'] }

// The route word in another case and a trailing slash answer 301 onto the player too.
const embeds = embedRows([
  {
    key: 'video',
    main: 'https://mrcvideo.org/embed/{id}',
    aliases: ['{scheme}://{host}/embed/{id}'],
  },
])

const embedOptions = {
  hosts: embedHosts,
  isQueryKept: false,
  lenient: { hostWww: true, textCase: true, trailingSlash: true },
}

export const mrcvideo = defineEmbedUrls(embeds, embedOptions)
