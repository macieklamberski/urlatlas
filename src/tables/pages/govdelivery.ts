import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'
import { digitsRegex } from '../../utils/urls.js'

export const hosts = {
  exact: ['public.govdelivery.com', 'content.govdelivery.com', 'service.govdelivery.com'],
}

const codeRegex = /(?<=\/(?:topics|accounts|widgets)\/|\?topic_id=)[^/.]+/gi

// A feed answers to its code in any letter case. The sign-up page knows a topic in capitals only.
export const respellCodes = (url: string): string => {
  return url.replace(codeRegex, (code) => code.toUpperCase())
}

export const checks = { topicNumber: digitsRegex }

// The id of a topic starts with the name of its account.
const pages = urlRows([
  {
    key: 'topic',
    main: '{scheme}://public.govdelivery.com/accounts/{account}/subscriber/new?topic_id={account}_{topicNumber}',
    aliases: [
      '{scheme}://{host}/accounts/{account}/subscriber/new?topic_id={account}_{topicNumber}',
      '{scheme}://{host}/accounts/{account}/subscriber/new?qsp={account}_{topicNumber}',
      '{scheme}://{host}/accounts/{account}/subscriber/topics?qsp={account}_{topicNumber}',
      '{scheme}://{host}/topics/{account}_{topicNumber}/feed.rss',
      '{scheme}://service.govdelivery.com/service/rss/item_updates.rss?code={account}_{topicNumber}',
    ],
  },
  {
    key: 'account',
    main: '{scheme}://public.govdelivery.com/accounts/{account}/subscriber/new',
    aliases: [
      '{scheme}://{host}/accounts/{account}{/tail*}',
      '{scheme}://content.govdelivery.com/bulletins/gd/{account}-{bulletinId}',
    ],
  },
])

const table = definePageUrls(pages, {
  hosts,
  checks,
  lenient: { trailingSlash: true },
})

const buildUrl: typeof table.buildUrl = (key, values, options) => {
  const url = table.buildUrl(key, values, options)

  if (!url) {
    return
  }

  return respellCodes(url)
}

const getMainUrl: typeof table.getMainUrl = (url, options) => {
  const mainUrl = table.getMainUrl(url, options)

  if (!mainUrl) {
    return
  }

  return respellCodes(mainUrl)
}

export const govdelivery = { ...table, buildUrl, getMainUrl } as const
