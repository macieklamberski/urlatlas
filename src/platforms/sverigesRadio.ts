import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { alphanumericOrHyphenRegex, digitsRegex } from '../utils/urls.js'

const hosts = { exact: ['sverigesradio.se', 'www.sverigesradio.se'] }

// An id on api.sr.se is digits, and a word in its place answers 400.
const checks = {
  programId: digitsRegex,
  podId: digitsRegex,
  groupId: digitsRegex,
  areaId: digitsRegex,
  // A slug on public-api.sr.se is letters, digits and hyphens: a file such as robots.txt answers
  // 404.
  slug: alphanumericOrHyphenRegex,
}

// A podcast feed on /api/rss/pod/{id}, with or without /itunes, mostly answers a 301 to the program
// feed on public-api.sr.se, and a few serve a podcast of their own. resolve builds neither.
const feeds = feedRows([
  { key: 'program', main: 'https://api.sr.se/api/rss/program/{programId}' },
  // Removal candidate: a feed of one setting the reader picks.
  // A format id filters the program's articles to one format, and no page links it.
  {
    key: 'program-format',
    main: 'https://api.sr.se/api/rss/program/{programId}?format={format}',
  },
  { key: 'program', main: 'https://public-api.sr.se/rss/{slug}' },
  { key: 'program', main: 'https://api.sr.se/api/rss/pod/{podId}' },
  { key: 'program', main: 'https://api.sr.se/api/rss/pod/itunes/{podId}' },
  // A group of programs, and a region's traffic reports, which no page the handler reads names.
  { key: 'group', main: 'https://api.sr.se/api/rss/group/{groupId}' },
  { key: 'traffic', main: 'https://api.sr.se/api/rss/traffic/{areaId}' },
])

// A legacy page names its program by id alone, on any path. A program page redirects to
// /poddar/{slug}.
const pages = pageRows([
  { key: 'legacy-program', main: '{scheme}://{host}{/tail*}?programid={programId}' },
  { key: 'program', main: '{scheme}://{host}/poddar/{slug}{/tail*}' },
  { key: 'program', main: '{scheme}://{host}/{slug}{/tail*}' },
])

export const sverigesRadioFeeds = defineFeedUrls('sveriges-radio', feeds, { checks })

export const sverigesRadioPages = definePageUrls(pages, { hosts, checks })

export const sverigesRadio = definePlatform({
  hosts,
  feeds: sverigesRadioFeeds,
  pages: sverigesRadioPages,
})
