import { urlRows } from '../../utils/rows.js'
import { defineTable } from '../../utils/tables.js'
import { digitsRegex, dotlessRegex } from '../../utils/urls.js'

const hosts = { exact: ['audioboom.com', 'www.audioboom.com'] }

const checks = { postId: digitsRegex, slug: dotlessRegex }

// A post's mp3 sits beside its page, under `posts/` or the retired `boos/`, with or without the
// page's slug. It redirects to a signed file.
const audios = urlRows([
  {
    key: 'post',
    main: '{scheme}://audioboom.com/posts/{postId}.mp3',
    aliases: [
      '{scheme}://{host}/posts/{postId}.mp3',
      '{scheme}://{host}/posts/{postId}-{slug}.mp3',
      '{scheme}://{host}/boos/{postId}.mp3',
      '{scheme}://{host}/boos/{postId}-{slug}.mp3',
    ],
  },
])

const options = {
  hosts,
  checks,
  isQueryKept: false,
}

export const audioboom = defineTable(audios, options)
