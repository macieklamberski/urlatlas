import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'
import { yearRegex as fourDigitsRegex } from '../../utils/urls.js'

export const hosts = { exact: ['hackerpublicradio.org', 'hackerpublicradio.com'] }

const threeDigitsRegex = /^[1-9]\d{2}$/
const tensRegex = /^[1-9]\d$/
const oneDigitRegex = /^\d$/

const checks = { episodeNumber: fourDigitsRegex }

// The page of a host or a series writes its id in four digits, and a feed writes it with no zeros.
const pages = urlRows([
  {
    key: 'host',
    main: '{scheme}://hackerpublicradio.org/correspondents/0{hostId}.html',
    aliases: [
      '{scheme}://{host}/correspondents/0{hostId}.html',
      '{scheme}://{host}/{feedFile}.php?hostid={hostId}',
    ],
    checks: { hostId: threeDigitsRegex },
  },
  {
    key: 'host',
    main: '{scheme}://hackerpublicradio.org/correspondents/00{hostId}.html',
    aliases: [
      '{scheme}://{host}/correspondents/00{hostId}.html',
      '{scheme}://{host}/{feedFile}.php?hostid={hostId}',
    ],
    checks: { hostId: tensRegex },
  },
  {
    key: 'host',
    main: '{scheme}://hackerpublicradio.org/correspondents/000{hostId}.html',
    aliases: [
      '{scheme}://{host}/correspondents/000{hostId}.html',
      '{scheme}://{host}/{feedFile}.php?hostid={hostId}',
    ],
    checks: { hostId: oneDigitRegex },
  },
  {
    key: 'series',
    main: '{scheme}://hackerpublicradio.org/series/0{seriesId}.html',
    aliases: [
      '{scheme}://{host}/series/0{seriesId}.html',
      '{scheme}://{host}/series.php?id={seriesId}',
      '{scheme}://{host}/{feedFile}.php?series={seriesId}',
    ],
    checks: { seriesId: threeDigitsRegex },
  },
  {
    key: 'series',
    main: '{scheme}://hackerpublicradio.org/series/00{seriesId}.html',
    aliases: [
      '{scheme}://{host}/series/00{seriesId}.html',
      '{scheme}://{host}/series.php?id={seriesId}',
      '{scheme}://{host}/{feedFile}.php?series={seriesId}',
    ],
    checks: { seriesId: tensRegex },
  },
  {
    key: 'series',
    main: '{scheme}://hackerpublicradio.org/series/000{seriesId}.html',
    aliases: [
      '{scheme}://{host}/series/000{seriesId}.html',
      '{scheme}://{host}/series.php?id={seriesId}',
      '{scheme}://{host}/{feedFile}.php?series={seriesId}',
    ],
    checks: { seriesId: oneDigitRegex },
  },
  {
    key: 'episode',
    main: '{scheme}://hackerpublicradio.org/eps/hpr{episodeNumber}/index.html',
    aliases: [
      '{scheme}://{host}/eps/hpr{episodeNumber}{/tail*}',
      '{scheme}://{host}/eps.php?id={episodeNumber}',
    ],
  },
  {
    key: 'all-episodes',
    main: '{scheme}://hackerpublicradio.org/eps/index.html',
    aliases: [
      '{scheme}://{host}/eps/index.html',
      '{scheme}://{host}/hpr_total_rss.php',
      '{scheme}://{host}/hpr_total_{encoding}_rss.php',
    ],
  },
  {
    key: 'comments',
    main: '{scheme}://hackerpublicradio.org/comments_viewer.html',
    aliases: [
      '{scheme}://{host}/comments_viewer.html',
      '{scheme}://{host}/comments.rss',
      '{scheme}://{host}/comments_rss.php',
    ],
  },
  {
    key: 'home',
    main: '{scheme}://hackerpublicradio.org/',
    aliases: ['{scheme}://{host}{/tail*}'],
  },
])

export const hackerPublicRadio = definePageUrls(pages, { hosts, checks })
