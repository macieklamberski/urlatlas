import type { UrlReadOptions, UrlWriteOptions } from 'urlmason'
import { defineTable } from 'urlmason'
import { defineEmbedUrls } from '../utils/embeds.js'
import { embedRows, urlRows } from '../utils/rows.js'

// The apex answers 301 onto `www`.
const embedHosts = { exact: ['www.radioradicale.it'] }

// The first and last playlist item, the speech, and the start and end second, which the player's
// script reads from its query.
const playbackQuery = '{?f,i,p,s,t}'

// The player and the recording's page answer 301 onto the same path with the recording's slug
// after the id, fold the case of the route words and serve the same player with a trailing
// slash. The retired Flash player named the recording through its Flowplayer config,
// `/scheda/embedcfg/{id}/{clip}`.
const embeds = embedRows([
  {
    key: 'recording',
    main: `https://www.radioradicale.it/scheda/{id}/iframe${playbackQuery}`,
    aliases: [
      `{scheme}://{host}/scheda/{id}/iframe${playbackQuery}`,
      `{scheme}://{host}/scheda/{id}/{slug}/iframe${playbackQuery}`,
      '{scheme}://{host}/scheda/embedcfg/{id}/{clip}',
      '{scheme}://{host}/scheda/{id}/{slug}',
      '{scheme}://{host}/scheda/{id}',
    ],
    page: 'https://www.radioradicale.it/scheda/{id}',
  },
])

// An embed keeps no parameter its rows do not name.
const embedOptions = {
  hosts: embedHosts,
  isQueryKept: false,
  lenient: { hostWww: true, textCase: true, trailingSlash: true },
}

// The retired Flash player, `/swf/fp/flowplayer-{version}.swf`, names its Flowplayer config in
// `config=`, so it reads as the recording that config names.
const flashEmbeds = urlRows([
  { key: 'flash', main: 'https://{host}/swf/fp/{player}?config={config}' },
])

const flashOptions = {
  hosts: embedHosts,
  isQueryKept: false,
  lenient: { hostWww: true, textCase: true },
}

const embedTable = /* @__PURE__ */ defineEmbedUrls(embeds, embedOptions)
const flashTable = /* @__PURE__ */ defineTable(flashEmbeds, flashOptions)

const getConfigUrl = (url: string): string => {
  return flashTable.readUrl(url)?.values.config ?? url
}

// A Flash link written loosely, as with `&amp;`, keeps that mark on the config URL's read.
const readEmbedUrl = (url: string, options?: UrlReadOptions) => {
  const flash = flashTable.readUrl(url)
  const read = embedTable.readUrl(flash?.values.config ?? url, options)

  return read && flash?.isLenientMatch ? { ...read, isLenientMatch: true } : read
}

const getMainEmbedUrl = (url: string, options?: UrlWriteOptions): string | undefined => {
  return embedTable.getMainUrl(getConfigUrl(url), options)
}

const getEmbedPageUrl = (url: string, options?: UrlReadOptions): string | undefined => {
  return embedTable.getPageUrl(getConfigUrl(url), options)
}

export const radioradicale = {
  ...embedTable,
  readUrl: readEmbedUrl,
  getMainUrl: getMainEmbedUrl,
  getPageUrl: getEmbedPageUrl,
}
