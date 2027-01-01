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

// medRxiv answers the full name of this subject with an empty feed.
const shortSubjects: Record<string, string> = {
  endocrinology_including_diabetes_mellitus_and_metabolic_disease: 'endocrinology',
}

// The page of a subject is `/collection/cell-biology`, and its feed answers only to
// `cell_biology`.
const writeFeedSubject = (values: UrlValues): UrlValues => {
  const { subject } = values

  if (!isString(subject)) {
    return values
  }

  const feedSubject = subject.replaceAll('-', '_')

  return { ...values, subject: shortSubjects[feedSubject] ?? feedSubject }
}

export const biorxiv = withFeedBuildHooks(defineFeedUrls('biorxiv', feeds, { hosts, checks }), {
  values: writeFeedSubject,
})
