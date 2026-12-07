import { defineEmbedUrls } from '../utils/embeds.js'
import { embedRows } from '../utils/rows.js'
import { digitsRegex } from '../utils/urls.js'

// A post frame writes its blog key behind `t:`, and `T:` frames another page. The bare key the
// older frame wrote serves the same post, so the key holds no colon and the rows write the `t:`.
const blogKeyRegex = /^[^:]+$/

const checks = { blogKey: blogKeyRegex, postId: digitsRegex }

// The post frame answers with or without its `/v2`, and `/v2/` answers 404.
const embeds = embedRows([
  {
    key: 'post',
    main: 'https://embed.tumblr.com/embed/post/t:{blogKey}/{postId}/v2',
    aliases: [
      'https://embed.tumblr.com/embed/post/t:{blogKey}/{postId}',
      'https://embed.tumblr.com/embed/post/{blogKey}/{postId}',
    ],
  },
])

const embedOptions = {
  checks,
  isQueryKept: false,
}

export const tumblr = defineEmbedUrls(embeds, embedOptions)
