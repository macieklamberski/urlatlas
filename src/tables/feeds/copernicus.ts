import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { checks, hosts } from '../pages/copernicus.js'

// The feeds of a journal hold its newest papers, and the feeds of a preprint the comments on it.
// No journal page links its feed.
const feeds = feedRows([
  {
    key: 'journal',
    main: '{scheme}://{host}/xml/rss2_0.xml',
    aliases: [
      '{scheme}://{host}/xml/rss0_91.xml',
      '{scheme}://{host}/articles/xml/rss2_0.xml',
      '{scheme}://{host}/articles/xml/rss0_91.xml',
    ],
    format: 'rss',
  },
  {
    key: 'journal',
    main: '{scheme}://{host}/xml/atom1_0.xml',
    aliases: ['{scheme}://{host}/articles/xml/atom1_0.xml'],
    format: 'atom',
  },
  {
    key: 'journal',
    main: '{scheme}://{host}/xml/rss1_0.xml',
    aliases: ['{scheme}://{host}/articles/xml/rss1_0.xml'],
    format: 'rdf',
  },
  {
    key: 'preprint',
    main: '{scheme}://{journal}.copernicus.org/preprints/{volume}/{firstPage}/{year}/{journal}d-{volume}-{firstPage}-{year}-rss2_0.xml',
    aliases: [
      '{scheme}://{journal}.copernicus.org/preprints/{volume}/{firstPage}/{year}/{journal}d-{volume}-{firstPage}-{year}-rss0_91.xml',
    ],
    format: 'rss',
  },
  {
    key: 'preprint',
    main: '{scheme}://{journal}.copernicus.org/preprints/{volume}/{firstPage}/{year}/{journal}d-{volume}-{firstPage}-{year}-atom1_0.xml',
    format: 'atom',
  },
  {
    key: 'preprint',
    main: '{scheme}://{journal}.copernicus.org/preprints/{volume}/{firstPage}/{year}/{journal}d-{volume}-{firstPage}-{year}-rss1_0.xml',
    format: 'rdf',
  },
  {
    key: 'preprint',
    main: '{scheme}://{host}/preprints/{year}/{preprint}/{preprint}-rss2_0.xml',
    aliases: ['{scheme}://{host}/preprints/{year}/{preprint}/{preprint}-rss0_91.xml'],
    format: 'rss',
  },
  {
    key: 'preprint',
    main: '{scheme}://{host}/preprints/{year}/{preprint}/{preprint}-atom1_0.xml',
    format: 'atom',
  },
  {
    key: 'preprint',
    main: '{scheme}://{host}/preprints/{year}/{preprint}/{preprint}-rss1_0.xml',
    format: 'rdf',
  },
  {
    key: 'preprint',
    main: '{scheme}://{host}/preprints/{preprint}/{preprint}-rss2_0.xml',
    aliases: ['{scheme}://{host}/preprints/{preprint}/{preprint}-rss0_91.xml'],
    format: 'rss',
  },
  {
    key: 'preprint',
    main: '{scheme}://{host}/preprints/{preprint}/{preprint}-atom1_0.xml',
    format: 'atom',
  },
  {
    key: 'preprint',
    main: '{scheme}://{host}/preprints/{preprint}/{preprint}-rss1_0.xml',
    format: 'rdf',
  },
])

export const copernicus = defineFeedUrls('copernicus', feeds, { hosts, checks })
