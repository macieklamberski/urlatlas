import { defineEmbedUrls } from '../../utils/embeds.js'
import { embedRows } from '../../utils/rows.js'
import { digitsRegex } from '../../utils/urls.js'

// A post frame writes its blog key behind `t:`, and `T:` frames another page. The bare key the
// older frame wrote serves the same post, so the rows write the `t:`. A key holds an uppercase
// letter and a blog's name is lowercase, so a bare name reads as the name it is.
const blogKeyRegex = /^[a-z\d_-]*[A-Z][\w-]*$/

// A blog's name holds no colon.
const colonlessRegex = /^[^:]+$/

const checks = { blogKey: blogKeyRegex, blog: colonlessRegex, postId: digitsRegex }

// The post frame answers with or without its `/v2`, and `/v2/` answers 404. The frame also takes
// the blog's name in place of its key, bare and never behind `t:`. A post page names the blog by
// name, on the blog's own subdomain or under `www.tumblr.com`, and no frame URL names it.
const embeds = embedRows([
  {
    key: 'post',
    main: 'https://embed.tumblr.com/embed/post/t:{blogKey}/{postId}/v2',
    aliases: [
      'https://embed.tumblr.com/embed/post/t:{blogKey}/{postId}',
      'https://embed.tumblr.com/embed/post/{blogKey}/{postId}',
    ],
    page: { main: 'https://www.tumblr.com/{blog}/{postId}' },
  },
  {
    key: 'post',
    main: 'https://embed.tumblr.com/embed/post/{blog}/{postId}/v2',
    aliases: [
      'https://embed.tumblr.com/embed/post/{blog}/{postId}',
      '{scheme}://www.tumblr.com/{blog}/{postId}{/tail*}',
      '{scheme}://{blog}.tumblr.com/post/{postId}{/tail*}',
    ],
    page: { main: 'https://www.tumblr.com/{blog}/{postId}' },
  },
])

const embedOptions = {
  checks,
  isQueryKept: false,
}

export const tumblr = defineEmbedUrls(embeds, embedOptions)
