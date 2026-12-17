import { isLocaleOrRegion, isString } from 'trousse'
import type { UrlMainOptions } from 'urlmason'
import { defineEmbedUrls, withEmbedMethods } from '../utils/embeds.js'
import { embedRows } from '../utils/rows.js'

// Microsoft Learn took over Channel 9's videos, and `docs.microsoft.com` answers 301 onto
// `learn.microsoft.com` with the path kept.
const hosts = {
  exact: [
    'learn.microsoft.com',
    'docs.microsoft.com',
    'learn-video.azurefd.net',
    'aka.ms',
    'channel9.msdn.com',
  ],
}

const checks = { locale: isLocaleOrRegion }

// Learn's embed dialog writes the `vod/player` frame, which answers 302 onto the one-stream
// page the theme serves. Channel 9 answers 301 from its show, blog and series players onto
// Learn's `/shows/{show}/{episode}/player`, which answers through `aka.ms` onto the same frame.
// An episode's page names the same video, and the older `video-embed.html` page still serves.
const embeds = embedRows([
  {
    key: 'episode',
    main: 'https://learn-video.azurefd.net/vod/player?show={show}&ep={episode}',
    aliases: [
      '{scheme}://{host}/_themes/docs.theme/master/{locale}/_themes/global/video-embed-one-stream.html?show={show}&ep={episode}',
      '{scheme}://{host}/_themes/docs.theme/master/{locale}/_themes/global/video-embed.html?show={show}&ep={episode}',
      'https://aka.ms/docs/player?show={show}&ep={episode}',
      '{scheme}://{host}/{locale}/shows/{show}/{episode}/player',
      '{scheme}://{host}/shows/{show}/{episode}/player',
      '{scheme}://{host}/{locale}/shows/{show}/{episode}',
      '{scheme}://{host}/shows/{show}/{episode}',
      'https://channel9.msdn.com/shows/{show}/{episode}/player',
      'https://channel9.msdn.com/blogs/{show}/{episode}/player',
      'https://channel9.msdn.com/series/{show}/{episode}/player',
      'https://channel9.msdn.com/shows/{show}/{episode}',
      'https://channel9.msdn.com/blogs/{show}/{episode}',
      'https://channel9.msdn.com/series/{show}/{episode}',
    ],
    page: { main: 'https://learn.microsoft.com/shows/{show}/{episode}' },
  },
  // Channel 9 answers 301 from an event session's player onto Learn's
  // `/events/{event}/{edition}/{session}/player`, which answers through `aka.ms` onto the
  // frame with the event and its edition joined by a hyphen.
  {
    key: 'session',
    main: 'https://learn-video.azurefd.net/vod/player?ev={event}-{edition}&session={session}',
    aliases: [
      '{scheme}://{host}/_themes/docs.theme/master/{locale}/_themes/global/video-embed-one-stream.html?ev={event}-{edition}&session={session}',
      'https://aka.ms/docs/player?ev={event}-{edition}&session={session}',
      '{scheme}://{host}/{locale}/events/{event}/{edition}/{session}/player',
      '{scheme}://{host}/events/{event}/{edition}/{session}/player',
      'https://channel9.msdn.com/events/{event}/{edition}/{session}/player',
    ],
  },
])

// An embed keeps no parameter its rows do not name, and keeps the `#time=` start the embed dialog
// writes.
const embedOptions = {
  hosts,
  checks,
  isQueryKept: false,
  lenient: { textCase: true, trailingSlash: true },
}

const embedTable = defineEmbedUrls(embeds, embedOptions)

// Learn joins an event and its edition with a hyphen either may hold, as
// `ev=net-fringe-net-fringe-2016`, and a read of the frame splits them at the last hyphen. A build
// refuses values that read back split elsewhere, so a session is built from the split a read
// gives, which writes the same frame.
const buildEmbedUrl: typeof embedTable.buildUrl = (key, values, options) => {
  const built = embedTable.buildUrl(key, values, options)
  const event = values?.event
  const edition = values?.edition

  if (built || key !== 'session' || !isString(event) || !isString(edition)) {
    return built
  }

  const joined = `${event}-${edition}`
  const splitAt = joined.lastIndexOf('-')
  const readValues = {
    ...values,
    event: joined.slice(0, splitAt),
    edition: joined.slice(splitAt + 1),
  }

  return embedTable.buildUrl(key, readValues, options)
}

const getMainEmbedUrl = (url: string, options?: UrlMainOptions): string | undefined => {
  const mainUrl = embedTable.getMainUrl(url, options)
  const read = mainUrl ? undefined : embedTable.readUrl(url, options)

  return read?.key === 'session' ? buildEmbedUrl(read.key, read.values, options) : mainUrl
}

export const channel9 = withEmbedMethods(embedTable, {
  buildUrl: buildEmbedUrl,
  getMainUrl: getMainEmbedUrl,
})
