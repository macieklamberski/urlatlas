import type { UrlReadOptions, UrlWriteOptions } from 'urlmason'
import { defineTable } from 'urlmason'
import { defineEmbedUrls } from '../utils/embeds.js'
import { embedRows, urlRows } from '../utils/rows.js'
import { alphanumericRegex } from '../utils/urls.js'

// The apex answers 301 onto www.
const pageHosts = { exact: ['www.figma.com'] }

// The community catalogue's `community/file/{id}` fills the same three segments as a file, with the
// key `file` for every file there is.
const isFileKind = (kind: string): boolean => {
  return kind !== 'community'
}

// A file key is base62, so a hyphenated slug in its place names no file.
const checks = {
  kind: isFileKind,
  key: alphanumericRegex,
}

// The embed is the file's path on `embed.figma.com`, under its kind, as `design`, `proto`,
// `board` or `deck`. `embed-host` makes the route an embed at all, which without it answers 400,
// and names the site that frames it, `oembed` in Figma's oEmbed answer. The file's page names the
// same file. `node-id` names the frame the embed opens on,
// `page-id` the page that holds it, `starting-point-node-id` the node a prototype's flow starts
// from and `version-id` the version. The host answers 404 from a trailing slash and from its kind
// in capitals.
const embeds = embedRows([
  {
    key: 'file',
    main: 'https://embed.figma.com/{kind}/{key}/{name}?embed-host=share{&node-id,page-id,starting-point-node-id,version-id}',
    aliases: [
      'https://embed.figma.com/{kind}/{key}/{name}?embed-host={embedHost}{&node-id,page-id,starting-point-node-id,version-id}',
      'https://embed.figma.com/{kind}/{key}/{name}{?node-id,page-id,starting-point-node-id,version-id}',
      '{scheme}://{host}/{kind}/{key}/{name}{?node-id,page-id,starting-point-node-id,version-id}',
    ],
    page: 'https://www.figma.com/{kind}/{key}/{name}{?node-id,page-id,starting-point-node-id,version-id}',
  },
])

// An embed keeps no parameter its rows do not name.
const embedOptions = {
  hosts: pageHosts,
  checks,
  isQueryKept: false,
  lenient: { ampersandEntity: true, hostWww: true },
}

// The legacy embed, `www.figma.com/embed`, plays the page URL in `url=`, with whatever query that
// page carries, so it reads as that page.
const legacyEmbeds = urlRows([{ key: 'legacy', main: '{scheme}://{host}/embed{?url}' }])

const legacyOptions = {
  hosts: pageHosts,
  isQueryKept: false,
  lenient: { ampersandEntity: true, hostWww: true },
}

const embedTable = /* @__PURE__ */ defineEmbedUrls(embeds, embedOptions)
const legacyTable = /* @__PURE__ */ defineTable(legacyEmbeds, legacyOptions)

const unwrapLegacyUrl = (url: string): string => {
  return legacyTable.readUrl(url)?.values.url ?? url
}

// A legacy link written loosely, as with `&amp;`, keeps that mark on the page URL's read.
const readEmbedUrl = (url: string, options?: UrlReadOptions) => {
  const legacy = legacyTable.readUrl(url)
  const read = embedTable.readUrl(legacy?.values.url ?? url, options)

  return read && legacy?.isLenientMatch ? { ...read, isLenientMatch: true } : read
}

const getMainEmbedUrl = (url: string, options?: UrlWriteOptions): string | undefined => {
  return embedTable.getMainUrl(unwrapLegacyUrl(url), options)
}

const getEmbedPageUrl = (url: string, options?: UrlReadOptions): string | undefined => {
  return embedTable.getPageUrl(unwrapLegacyUrl(url), options)
}

export const figma = {
  ...embedTable,
  readUrl: readEmbedUrl,
  getMainUrl: getMainEmbedUrl,
  getPageUrl: getEmbedPageUrl,
}
