import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'

// A server runs on its own domain, so its feeds are built here but not claimed. A component can sit
// in categories, and a translation adds its language, so the path past a project is read whole.
const feeds = feedRows([
  {
    key: 'language',
    main: '{scheme}://{host}/exports/rss/language/{language}/',
    aliases: ['{scheme}://{host}/exports/rss/-/-/{language}/'],
  },
  {
    key: 'project-language',
    main: '{scheme}://{host}/exports/rss/{project}/-/{language}/',
  },
  { key: 'project', main: '{scheme}://{host}/exports/rss/{project}/' },
  { key: 'component', main: '{scheme}://{host}/exports/rss/{project}{/component*}/' },
  { key: 'site', main: '{scheme}://{host}/exports/rss/' },
])

export const weblate = defineFeedUrls('weblate', feeds, { lenient: { trailingSlash: true } })
