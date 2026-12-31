import { isAnyOf, isString, omit } from 'trousse'
import type { UrlReadOptions } from 'urlmason'
import { defineEmbedUrls, withEmbedMethods } from '../../utils/embeds.js'
import { embedRows } from '../../utils/rows.js'
import { dotlessRegex } from '../../utils/urls.js'

// The host serves files too, and no slug holds a dot. `preview` is no slug: the token row reads
// first, and its main URL would read `/embed/preview/{id}` as a pen named `preview`.
const checks = {
  id: (value: string) => dotlessRegex.test(value) && value !== 'preview',
}

// The owner is a username, `team/{name}` for a team's pen, and either behind `editor/` for a pen
// of the 2.0 editor. The player serves a pen under any word there. `embed/preview/` is the
// deferred player of the same pen, and the pen's page names it too. A private pen carries its
// token as a segment behind the slug or as `token`, and the share dialog's `key` opens it.
const embeds = embedRows([
  {
    key: 'pen',
    main: 'https://codepen.io{/owner*}/embed/{id}/{token}{?key}',
    aliases: [
      'https://codepen.io{/owner*}/embed/preview/{id}/{token}{?key}',
      'https://codepen.io{/owner*}/embed/{id}?token={token}{&key}',
      'https://codepen.io{/owner*}/embed/preview/{id}?token={token}{&key}',
      'https://codepen.io{/owner*}/pen/{id}?token={token}{&key}',
    ],
    page: { main: 'https://codepen.io{/owner*}/pen/{id}/{token}{?key}' },
  },
  {
    key: 'pen',
    main: 'https://codepen.io{/owner*}/embed/{id}{?key}',
    aliases: ['https://codepen.io{/owner*}/embed/preview/{id}{?key}'],
    page: { main: 'https://codepen.io{/owner*}/pen/{id}{?key}' },
  },
])

// A URL the token row refuses goes on to the row without one.
const embedOptions = {
  checks,
  isQueryKept: false,
  isFallThrough: true,
  lenient: { ampersandEntity: true, textCase: true, trailingSlash: true },
}

const embedTable = defineEmbedUrls(embeds, embedOptions)

// A `.` or `..` token is a dot segment, which a browser resolves away together with the slug, so a
// build drops it and writes the pen with no token.
const buildEmbedUrl: typeof embedTable.buildUrl = (key, values, options) => {
  const token = values?.token
  const isDotToken = isString(token) && isAnyOf(token, ['.', '..'])

  return embedTable.buildUrl(key, isDotToken ? omit(values ?? {}, ['token']) : values, options)
}

// The page names no `editor/`. A route word in the owner's place, such as `api`, names no owner,
// and the page answers 301 from `anon` onto the real owner. It drops a token segment on the way, so
// a pen with a token or a key and no owner gets no page.
const ownerlessWords = ['anon', 'api', 'pen', 'project']

const getEmbedPageUrl = (url: string, options?: UrlReadOptions): string | undefined => {
  const read = embedTable.readUrl(url, options)

  if (!read) {
    return
  }

  const [first, ...rest] = read.values.owner
  const owner = isAnyOf(first, 'editor') && rest.length > 0 ? rest : read.values.owner
  const isOwnerless = owner.length === 1 && isAnyOf(owner[0], ownerlessWords)

  if (isOwnerless && (read.values.token || read.values.key)) {
    return
  }

  const values = { ...read.values, owner: isOwnerless ? ['anon'] : owner }
  const select = (row: typeof read.row) => row.main === read.row.main
  const pageSource = embedTable.buildUrl(read.key, values, { select })

  return pageSource && embedTable.getPageUrl(pageSource, options)
}

export const codepen = withEmbedMethods(embedTable, {
  buildUrl: buildEmbedUrl,
  getPageUrl: getEmbedPageUrl,
  buildPageUrl: (key, values) => {
    const playerUrl = buildEmbedUrl(key, values)

    return playerUrl && getEmbedPageUrl(playerUrl)
  },
})
