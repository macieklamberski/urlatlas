import { defineEmbedUrls } from '../../utils/embeds.js'
import { embedRows } from '../../utils/rows.js'

// The player answers 301 from a trailing slash and reads `t` as the start position. The id is the
// video's node id on both routes. The older `/embed/{id}` answers 301 to the channel the server
// files the id under, which the URL does not name, and answers 404 under another channel, so it
// keeps its own main URL.
const embeds = embedRows([
  { key: 'video', main: 'https://www.canal-u.tv/chaines/{channel}/embed/{id}{?t}' },
  { key: 'video', main: 'https://www.canal-u.tv/embed/{id}{?t}' },
])

const embedOptions = {
  isQueryKept: false,
  lenient: { textCase: true, trailingSlash: true },
}

export const canalu = defineEmbedUrls(embeds, embedOptions)
