import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { checks, hosts } from '../pages/sportsregions.js'

// A club on its own domain is known only by its markers, so its feeds are built but not claimed.
const feeds = feedRows([
  {
    key: 'news',
    main: '{scheme}://{club}.sportsregions.fr/rss/news',
  },
  // Removal candidate: a feed of one setting the reader picks.
  {
    key: 'filtered-events',
    main: '{scheme}://{club}.sportsregions.fr/rss/evenement?type_id={typeId}&groupe_id={groupId}',
  },
  // Removal candidate: a feed of one setting the reader picks.
  {
    key: 'filtered-events',
    main: '{scheme}://{club}.sportsregions.fr/rss/evenement?type_id={typeId}',
  },
  {
    key: 'filtered-events',
    main: '{scheme}://{club}.sportsregions.fr/rss/evenement?groupe_id={groupId}',
  },
  {
    key: 'events',
    main: '{scheme}://{club}.sportsregions.fr/rss/evenement',
  },
  { key: 'news', main: '{scheme}://{host}/rss/news', isBuildOnly: true },
  { key: 'events', main: '{scheme}://{host}/rss/evenement', isBuildOnly: true },
  // Removal candidate: a feed of one setting the reader picks.
  {
    key: 'filtered-events',
    main: '{scheme}://{host}/rss/evenement?type_id={typeId}&groupe_id={groupId}',
    isBuildOnly: true,
  },
  // Removal candidate: a feed of one setting the reader picks.
  {
    key: 'filtered-events',
    main: '{scheme}://{host}/rss/evenement?type_id={typeId}',
    isBuildOnly: true,
  },
  {
    key: 'filtered-events',
    main: '{scheme}://{host}/rss/evenement?groupe_id={groupId}',
    isBuildOnly: true,
  },
])

export const sportsregions = defineFeedUrls('sportsregions', feeds, { hosts, checks })
