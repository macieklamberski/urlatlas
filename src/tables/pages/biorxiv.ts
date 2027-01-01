import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'
import { digitsRegex } from '../../utils/urls.js'

export const hosts = {
  exact: [
    'www.biorxiv.org',
    'biorxiv.org',
    'connect.biorxiv.org',
    'www.medrxiv.org',
    'medrxiv.org',
    'connect.medrxiv.org',
  ],
}

export const checks = { collectionId: digitsRegex, channelId: digitsRegex }

// The feed of a subject writes its name with underscores, and a bioRxiv page with hyphens, so a
// subject feed reads as the page of all articles. medRxiv runs on the same software and has no
// channels.
const pages = urlRows([
  { key: 'subject', main: '{scheme}://www.biorxiv.org/collection/{subject}' },
  {
    key: 'collection',
    main: '{scheme}://connect.biorxiv.org/relate/content/{collectionId}',
    aliases: ['{scheme}://connect.biorxiv.org/relate/feed/{collectionId}'],
  },
  {
    key: 'channel',
    main: '{scheme}://connect.biorxiv.org/group/content/{channelId}',
    aliases: ['{scheme}://connect.biorxiv.org/group/feed/{channelId}'],
  },
  {
    key: 'all',
    main: '{scheme}://www.biorxiv.org/content/early/recent',
    aliases: [
      '{scheme}://www.biorxiv.org',
      '{scheme}://connect.biorxiv.org/biorxiv_xml.php?subject={subject}',
    ],
  },
  { key: 'medrxiv-subject', main: '{scheme}://www.medrxiv.org/collection/{subject}' },
  {
    key: 'medrxiv-collection',
    main: '{scheme}://connect.medrxiv.org/relate/content/{collectionId}',
    aliases: ['{scheme}://connect.medrxiv.org/relate/feed/{collectionId}'],
  },
  {
    key: 'medrxiv-all',
    main: '{scheme}://www.medrxiv.org/content/early/recent',
    aliases: [
      '{scheme}://www.medrxiv.org',
      '{scheme}://connect.medrxiv.org/medrxiv_xml.php?subject={subject}',
    ],
  },
])

export const biorxiv = definePageUrls(pages, { hosts, checks, lenient: { trailingSlash: true } })
