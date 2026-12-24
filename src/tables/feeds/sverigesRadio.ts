import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { checks } from '../pages/sverigesRadio.js'

// A podcast feed on /api/rss/pod/{id}, with or without /itunes, mostly answers a 301 to the program
// feed on public-api.sr.se, and a few serve a podcast of their own. resolve builds neither.
const feeds = feedRows([
  // Removal candidate: a feed of one setting the reader picks.
  // A format id filters the program's articles to one format, and no page links it.
  {
    key: 'program-format',
    main: '{scheme}://api.sr.se/api/rss/program/{programId}?format={format}',
  },
  { key: 'program', main: '{scheme}://api.sr.se/api/rss/program/{programId}' },
  { key: 'program', main: '{scheme}://public-api.sr.se/rss/{slug}' },
  { key: 'program', main: '{scheme}://api.sr.se/api/rss/pod/{podId}' },
  { key: 'program', main: '{scheme}://api.sr.se/api/rss/pod/itunes/{podId}' },
  // A group of programs, and a region's traffic reports, which no page the handler reads names.
  { key: 'group', main: '{scheme}://api.sr.se/api/rss/group/{groupId}' },
  { key: 'traffic', main: '{scheme}://api.sr.se/api/rss/traffic/{areaId}' },
])

export const sverigesRadio = defineFeedUrls('sveriges-radio', feeds, { checks })
