import { isString } from 'trousse'
import type { UrlRawValues, UrlValues } from 'urlmason'
import { defineEmbedUrls, withEmbedMethods } from '../../utils/embeds.js'
import { embedRows } from '../../utils/rows.js'
import { wordRegex } from '../../utils/urls.js'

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

const mainUrlIdRegex = /(?<=\/embed\/)\w+(?=[?#]|$)/i

// The current page writes the id in lowercase, as `i04224962`, and the player finds the video only
// under the uppercase `I04224962`.
const withUppercaseId = <Values extends UrlValues>(values: Values): Values => {
  if (!isString(values.id) || !wordRegex.test(values.id)) {
    return values
  }

  return { ...values, id: values.id.toUpperCase() }
}

const withUppercaseMatch = <
  Match extends { values: UrlValues; rawValues?: UrlRawValues; isExactMatch: boolean },
>(
  match: Match | undefined,
): Match | undefined => {
  if (!match) {
    return
  }

  const values = withUppercaseId(match.values)

  return {
    ...match,
    values,
    rawValues: match.rawValues && withUppercaseId(match.rawValues),
    isExactMatch: match.isExactMatch && values.id === match.values.id,
  }
}

const getMainEmbedUrl: typeof embedTable.getMainUrl = (url, options) => {
  return embedTable.getMainUrl(url, options)?.replace(mainUrlIdRegex, (id) => id.toUpperCase())
}

export const ina = withEmbedMethods(embedTable, {
  readUrl: (url, options) => withUppercaseMatch(embedTable.readUrl(url, options)),
  readPageUrl: (url, options) => withUppercaseMatch(embedTable.readPageUrl(url, options)),
  buildUrl: (key, values, options) => {
    return embedTable.buildUrl(key, values && withUppercaseId(values), options)
  },
  buildUrls: (key, values, options) => {
    return embedTable.buildUrls(key, values && withUppercaseId(values), options)
  },
  getMainUrl: getMainEmbedUrl,
  getPageUrl: (url, options) => embedTable.getPageUrl(getMainEmbedUrl(url) ?? url, options),
  buildPageUrl: (key, values) => embedTable.buildPageUrl(key, values && withUppercaseId(values)),
})
