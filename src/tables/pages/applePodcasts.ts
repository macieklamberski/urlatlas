import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'
import { digitsRegex } from '../../utils/urls.js'

export const hosts = { exact: ['podcasts.apple.com'] }

// A podcast id is digits.
const checks = { id: digitsRegex, episodeId: digitsRegex }

// A podcast page is `/{locale}/podcast/{name}/id{id}`, with the locale and the name optional.
// An episode page names its episode in `i`.
const pages = urlRows([
  {
    key: 'podcast',
    main: '{scheme}://podcasts.apple.com/{locale}/podcast/{name}/id{id}{/tail*}?i={episodeId}',
    aliases: [
      '{scheme}://podcasts.apple.com/{locale}/podcast/id{id}{/tail*}?i={episodeId}',
      '{scheme}://podcasts.apple.com/podcast/{name}/id{id}{/tail*}?i={episodeId}',
      '{scheme}://podcasts.apple.com/podcast/id{id}{/tail*}?i={episodeId}',
    ],
  },
  {
    key: 'podcast',
    main: '{scheme}://podcasts.apple.com/{locale}/podcast/{name}/id{id}{/tail*}',
    aliases: [
      '{scheme}://podcasts.apple.com/{locale}/podcast/id{id}{/tail*}',
      '{scheme}://podcasts.apple.com/podcast/{name}/id{id}{/tail*}',
      '{scheme}://podcasts.apple.com/podcast/id{id}{/tail*}',
    ],
  },
])

export const applePodcasts = definePageUrls(pages, { checks, lenient: { textCase: true } })
