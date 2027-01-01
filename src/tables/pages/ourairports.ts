import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'
import { dotlessRegex } from '../../utils/urls.js'

// A region is a code, and a segment with a dot in it is a page of the country, as
// `/countries/CA/comments.html`.
const checks = { region: dotlessRegex }

const pages = urlRows([
  {
    key: 'airport',
    main: 'https://ourairports.com/airports/{airport}/',
    aliases: ['https://ourairports.com/airports/{airport}{/tail*}'],
  },
  {
    key: 'member',
    main: 'https://ourairports.com/members/{member}/',
    aliases: ['https://ourairports.com/members/{member}{/tail*}'],
  },
  {
    key: 'region',
    main: 'https://ourairports.com/countries/{country}/{region}/',
    aliases: ['https://ourairports.com/countries/{country}/{region}{/tail*}'],
  },
  {
    key: 'country',
    main: 'https://ourairports.com/countries/{country}/',
    aliases: ['https://ourairports.com/countries/{country}{/tail*}'],
  },
  {
    key: 'home',
    main: 'https://ourairports.com/',
    aliases: [
      'https://ourairports.com/comments.html',
      'https://ourairports.com/problem-reports.html',
      'https://ourairports.com/world.html',
      'https://ourairports.com/comments.rss',
      'https://ourairports.com/problem-reports.rss',
    ],
  },
])

export const ourairports = definePageUrls(pages, {
  checks,
  lenient: { textCase: true, trailingSlash: true },
})
