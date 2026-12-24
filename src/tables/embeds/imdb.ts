import { defineEmbedUrls } from '../../utils/embeds.js'
import { embedRows } from '../../utils/rows.js'

// The mobile host answers 302 onto `www` for the same path.
const embedHosts = { exact: ['www.imdb.com', 'm.imdb.com'] }

// The player answers 302 onto its trailing slash. The retired `/videoembed/{id}` and
// `/video/{source}/{id}/imdb/embed` answer 302 onto it, whatever the source word. The video's
// watch page, under a source word or none, names the same video.
const embeds = embedRows([
  {
    key: 'video',
    main: 'https://www.imdb.com/video/embed/{id}/',
    aliases: [
      '{scheme}://{host}/video/embed/{id}/',
      '{scheme}://{host}/videoembed/{id}',
      '{scheme}://{host}/video/{source}/{id}/imdb/embed',
      '{scheme}://{host}/video/{source}/{id}/',
    ],
    page: { main: 'https://www.imdb.com/video/{id}/' },
  },
])

const embedOptions = {
  hosts: embedHosts,
  isQueryKept: false,
  lenient: { hostWww: true, textCase: true, trailingSlash: true },
}

export const imdb = defineEmbedUrls(embeds, embedOptions)
