import { defineEmbedUrls } from '../utils/embeds.js'
import { embedRows } from '../utils/rows.js'

// The apex answers 301 to www. `edu.symbaloo.com` serves the same webmix in its own chrome, and
// `cdn01.symbaloo.com` serves files.
const hosts = { exact: ['www.symbaloo.com', 'edu.symbaloo.com'] }

// A published webmix is framed by its slug, which answers in any case, and one shared by link by
// its token. The webmix page `/mix/{slug}` and the share page `/shared/{token}` name the same
// webmix and refuse framing. The route words answer in lowercase only.
const embeds = embedRows([
  {
    key: 'shared',
    main: 'https://www.symbaloo.com/embed/shared/{token}',
    aliases: ['{scheme}://{host}/embed/shared/{token}', '{scheme}://{host}/shared/{token}'],
  },
  {
    key: 'webmix',
    main: 'https://www.symbaloo.com/embed/{slug}',
    aliases: ['{scheme}://{host}/embed/{slug}', '{scheme}://{host}/mix/{slug}'],
    page: 'https://www.symbaloo.com/mix/{slug}',
  },
])

// A webmix keeps no parameter its rows do not name.
const embedOptions = {
  hosts,
  isQueryKept: false,
  lenient: { hostWww: true, textCase: true, trailingSlash: true },
}

export const symbaloo = /* @__PURE__ */ defineEmbedUrls(embeds, embedOptions)
