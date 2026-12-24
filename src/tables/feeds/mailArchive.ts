import { isString } from 'trousse'
import type { UrlValues } from 'urlmason'
import { defineFeedUrls, withFeedBuildHooks } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { checks, hosts } from '../pages/mailArchive.js'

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

export const mailArchive = withFeedBuildHooks(
  defineFeedUrls('mail-archive', feeds, { hosts, checks }),
  {
    values: decodeAtSign,
  },
)
