import { isString } from 'trousse'
import type { UrlValues } from 'urlmason'
import { defineFeedUrls, withFeedBuildHooks } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'

const hosts = { exact: ['mail-archive.com', 'www.mail-archive.com'] }

// A list is archived under its posting address, which holds an `@`, written so or as `%40`.
const listRegex = /^.*(?:@|%40).*$/i

const checks = { list: listRegex }

const feeds = feedRows([
  { key: 'list', main: '{scheme}://{host}/{list}/maillist.xml', format: 'rss' },
  { key: 'list', main: '{scheme}://{host}/{list}/maillist.rdf', format: 'rdf' },
])

// A build keeps a value's escapes, so a list given as `%40` is written back with the `@` the site
// links to.
const decodeAtSign = (values: UrlValues): UrlValues => {
  const { list } = values

  return isString(list) ? { ...values, list: list.replaceAll('%40', '@') } : values
}

const pages = pageRows([{ key: 'list', main: '{scheme}://{host}/{list}{/tail*}' }])

export const mailArchiveFeeds = withFeedBuildHooks(
  defineFeedUrls('mail-archive', feeds, { hosts, checks }),
  {
    values: decodeAtSign,
  },
)

export const mailArchivePages = definePageUrls(pages, { hosts, checks })

export const mailArchive = definePlatform({
  hosts,
  feeds: mailArchiveFeeds,
  pages: mailArchivePages,
})
