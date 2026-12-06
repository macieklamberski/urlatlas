import type { UrlReadOptions, UrlWriteOptions } from 'urlmason'
import { defineTable } from 'urlmason'
import { defineEmbedUrls } from '../utils/embeds.js'
import { embedRows, urlRows } from '../utils/rows.js'
import { wordRegex } from '../utils/urls.js'

// The mobile host and www answer 301 onto imgur.com. `i.imgur.com` serves files and names a post
// only through its gifv page.
const embedHosts = { exact: ['imgur.com', 'm.imgur.com'] }

// A post id is word characters, which ends it at the hyphen behind a slug and refuses a file name.
const checks = { id: wordRegex }

// The embed script frames a post on `/{id}/embed` and an album on `/a/{id}/embed`. A gallery or tag
// page names an album, behind a slug or not, and `/topic/` answers 301 onto `/t/`. A subreddit
// gallery page answers 301 onto the image, and the retired gifv frame on `i.imgur.com` names the
// image too. The route words answer 301 to the home page in capitals.
const embeds = embedRows([
  {
    key: 'album',
    main: 'https://imgur.com/a/{id}/embed',
    aliases: [
      '{scheme}://{host}/a/{id}/embed',
      '{scheme}://{host}/a/{slug}-{id}',
      '{scheme}://{host}/a/{id}',
      '{scheme}://{host}/gallery/{slug}-{id}',
      '{scheme}://{host}/gallery/{id}',
      '{scheme}://{host}/t/{tag}/{slug}-{id}',
      '{scheme}://{host}/t/{tag}/{id}',
      '{scheme}://{host}/topic/{tag}/{slug}-{id}',
      '{scheme}://{host}/topic/{tag}/{id}',
    ],
    page: 'https://imgur.com/a/{id}',
  },
  {
    key: 'image',
    main: 'https://imgur.com/{id}/embed',
    aliases: [
      '{scheme}://{host}/{id}/embed',
      '{scheme}://{host}/r/{subreddit}/{id}',
      '{scheme}://{host}/{id}',
      '{scheme}://i.imgur.com/{id}.gifv',
    ],
    page: 'https://imgur.com/{id}',
  },
])

// An embed keeps no parameter its rows do not name.
const embedOptions = {
  hosts: embedHosts,
  checks,
  isQueryKept: false,
  isFragmentKept: false,
  lenient: { ampersandEntity: true, hostWww: true, trailingSlash: true },
}

// A forum's s9e helper frame names the post's or the album's page path in its fragment, as
// `a/{id}`, and reads an encoded `a%2F{id}` as the same path. The first row decodes the escape,
// and the second reads a path that holds its slashes as written.
const helperEmbeds = urlRows([
  { key: 'helper', main: 'https://s9e.github.io/iframe/2/imgur.min.html#{path}' },
  { key: 'helper', main: 'https://s9e.github.io/iframe/2/imgur.min.html#{+path}' },
])

const embedTable = /* @__PURE__ */ defineEmbedUrls(embeds, embedOptions)
const helperTable = /* @__PURE__ */ defineTable(helperEmbeds, {})

const unwrapHelperUrl = (url: string): string => {
  const path = helperTable.readUrl(url)?.values.path

  return path ? `https://imgur.com/${path}` : url
}

const readEmbedUrl = (url: string, options?: UrlReadOptions) => {
  return embedTable.readUrl(unwrapHelperUrl(url), options)
}

const getMainEmbedUrl = (url: string, options?: UrlWriteOptions): string | undefined => {
  return embedTable.getMainUrl(unwrapHelperUrl(url), options)
}

const getEmbedPageUrl = (url: string, options?: UrlReadOptions): string | undefined => {
  return embedTable.getPageUrl(unwrapHelperUrl(url), options)
}

export const imgur = {
  ...embedTable,
  readUrl: readEmbedUrl,
  getMainUrl: getMainEmbedUrl,
  getPageUrl: getEmbedPageUrl,
}
