import { isString } from 'trousse'
import type { UrlValues } from 'urlmason'
import { defineFeedUrls, withFeedBuildHooks } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { checks, hosts } from '../pages/biorxiv.js'

const feeds = feedRows([
  { key: 'all', main: '{scheme}://connect.biorxiv.org/biorxiv_xml.php?subject=all' },
  { key: 'subject', main: '{scheme}://connect.biorxiv.org/biorxiv_xml.php?subject={subject}' },
  { key: 'collection', main: '{scheme}://connect.biorxiv.org/relate/feed/{collectionId}' },
  { key: 'channel', main: '{scheme}://connect.biorxiv.org/group/feed/{channelId}' },
  { key: 'medrxiv-all', main: '{scheme}://connect.medrxiv.org/medrxiv_xml.php?subject=all' },
  {
    key: 'medrxiv-subject',
    main: '{scheme}://connect.medrxiv.org/medrxiv_xml.php?subject={subject}',
  },
  { key: 'medrxiv-collection', main: '{scheme}://connect.medrxiv.org/relate/feed/{collectionId}' },
])

// The page of a subject is `/collection/cell-biology`, and its feed answers only to
// `cell_biology`.
const writeUnderscores = (values: UrlValues): UrlValues => {
  const { subject } = values

  return isString(subject) ? { ...values, subject: subject.replaceAll('-', '_') } : values
}

export const biorxiv = withFeedBuildHooks(defineFeedUrls('biorxiv', feeds, { hosts, checks }), {
  values: writeUnderscores,
})
