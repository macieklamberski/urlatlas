import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'

// The site answers on https alone. A country has a feed of its problem reports only: the page of a
// country links `/countries/{country}/comments.rss`, which opens the comments page.
const feeds = feedRows([
  { key: 'comments', main: 'https://ourairports.com/comments.rss' },
  { key: 'airport', main: 'https://ourairports.com/airports/{airport}/comments.rss' },
  { key: 'member', main: 'https://ourairports.com/members/{member}/comments.rss' },
  { key: 'region', main: 'https://ourairports.com/countries/{country}/{region}/comments.rss' },
  { key: 'problem-reports', main: 'https://ourairports.com/problem-reports.rss' },
  {
    key: 'region-problem-reports',
    main: 'https://ourairports.com/countries/{country}/{region}/problem-reports.rss',
  },
  {
    key: 'country-problem-reports',
    main: 'https://ourairports.com/countries/{country}/problem-reports.rss',
  },
])

export const ourairports = defineFeedUrls('ourairports', feeds)
