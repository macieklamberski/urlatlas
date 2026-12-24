import { defineEmbedUrls } from '../../utils/embeds.js'
import { embedRows } from '../../utils/rows.js'

// The video player serves on www, on the apex, which answers 301 to www, and on the draft host.
const embedHosts = { exact: ['blogger.com', 'www.blogger.com', 'draft.blogger.com'] }

// A video uploaded to Blogger plays under its token. The player answers 200 for any token, and
// only a live one carries the video's streams.
const embeds = embedRows([
  {
    key: 'video',
    main: 'https://www.blogger.com/video.g?token={token}',
    aliases: ['{scheme}://{host}/video.g?token={token}'],
  },
])

const embedOptions = {
  hosts: embedHosts,
  isQueryKept: false,
}

export const blogger = defineEmbedUrls(embeds, embedOptions)
