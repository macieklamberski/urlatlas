import { isString } from 'trousse'
import type { UrlValues } from 'urlmason'
import { defineEmbedUrls, withEmbedMethods } from '../utils/embeds.js'
import { embedRows } from '../utils/rows.js'

// The player plays an item named by its id alone. The old player route answers 301 onto it with
// a player id and key, under which it plays nothing. The retired Flash ticket and script loader
// routes answer 404, while their ids play. A route word in another case answers 404. The old
// player routes carry segments behind the size, as `/0/148db8`, that name no other item, and
// answer the same without the size.
const embeds = embedRows([
  {
    key: 'video',
    main: 'https://player.ina.fr/embed/{id}',
    aliases: [
      '{scheme}://player.ina.fr/player/embed/{id}/{playerId}/{playerKey}/{width}/{height}',
      '{scheme}://player.ina.fr/player/embed/{id}/{playerId}/{playerKey}/{width}/{height}{/tail*}',
      '{scheme}://player.ina.fr/player/embed/{id}/{playerId}/{playerKey}',
      '{scheme}://www.ina.fr/video/embed/{id}/{playerId}/{playerKey}/{width}/{height}',
      '{scheme}://www.ina.fr/video/embed/{id}/{playerId}/{playerKey}/{width}/{height}{/tail*}',
      '{scheme}://www.ina.fr/video/embed/{id}/{playerId}/{playerKey}',
      '{scheme}://www.ina.fr/video/ticket/{id}/{playerId}/{playerKey}',
      '{scheme}://www.ina.fr/player/embed/w/{width}/h/{height}/id_notice/{id}/id_utilisateur/{user}/hash/{hash}',
      '{scheme}://www.ina.fr/video/{id}',
    ],
    page: {
      main: 'https://www.ina.fr/video/{id}',
      aliases: [
        '{scheme}://www.ina.fr/ina-eclaire-actu/video/{id}',
        '{scheme}://www.ina.fr/ina-eclaire-actu/video/{id}/{slug}',
      ],
    },
  },
])

const embedOptions = {
  isQueryKept: false,
  lenient: { trailingSlash: true },
}

const embedTable = defineEmbedUrls(embeds, embedOptions)

// An INA id is letters and digits, as `I04224962` or `CPC82053053`.
const itemIdRegex = /^[a-z]+\d+$/i

// The current page writes the id in lowercase, as `i04224962`, and the player finds the video only
// under the uppercase `I04224962`.
const withUppercaseId = <Match extends { values: UrlValues; isExactMatch: boolean }>(
  match: Match | undefined,
): Match | undefined => {
  const id = match?.values.id

  if (!match || !isString(id) || !itemIdRegex.test(id) || id === id.toUpperCase()) {
    return match
  }

  return { ...match, values: { ...match.values, id: id.toUpperCase() }, isExactMatch: false }
}

const getMainEmbedUrl: typeof embedTable.getMainUrl = (url, options) => {
  const mainUrl = embedTable.getMainUrl(url, options)
  const match = mainUrl ? embedTable.readUrl(mainUrl, options) : undefined
  const id = withUppercaseId(match)?.values.id

  if (!id || id === match?.values.id) {
    return mainUrl
  }

  return embedTable.buildUrl('video', { id }, { encoding: options?.encoding })
}

export const ina = withEmbedMethods(embedTable, {
  readUrl: (url, options) => withUppercaseId(embedTable.readUrl(url, options)),
  readPageUrl: (url, options) => withUppercaseId(embedTable.readPageUrl(url, options)),
  getMainUrl: getMainEmbedUrl,
  getPageUrl: (url, options) => embedTable.getPageUrl(getMainEmbedUrl(url) ?? url, options),
})
