import { defineTable } from 'urlmason'
import { urlRows } from '../utils/rows.js'
import { digitsRegex } from '../utils/urls.js'

// A blog key in a post frame is written `t:` and the key, and `T:` frames another page. The bare
// key the older frame wrote names the same post, but its player adds the prefix, which no row
// writes.
const blogKeyRegex = /^t:.+$/

const checks = { blogKey: blogKeyRegex, postId: digitsRegex }

// The post frame answers with or without its `/v2`, and `/v2/` answers 404.
const embeds = urlRows([
  {
    key: 'post',
    main: 'https://embed.tumblr.com/embed/post/{blogKey}/{postId}/v2',
    aliases: ['https://embed.tumblr.com/embed/post/{blogKey}/{postId}'],
  },
])

// A frame keeps no parameter.
const embedOptions = {
  checks,
  isQueryKept: false,
}

export const tumblr = /* @__PURE__ */ defineTable(embeds, embedOptions)
