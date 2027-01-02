import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { hosts } from '../pages/hackerPublicRadio.js'

const checks = { encoding: /^(?:ogg|opus)$/ }

// The Ogg and Opus feeds list the shows of the MP3 feed with other audio files. The Speex feeds
// answer 404, and pages still link them.
const feeds = feedRows([
  {
    key: 'host',
    main: '{scheme}://hackerpublicradio.org/hpr_{encoding}_rss.php?hostid={hostId}',
    aliases: ['{scheme}://{host}/hpr_{encoding}_rss.php?hostid={hostId}'],
  },
  {
    key: 'host',
    main: '{scheme}://hackerpublicradio.org/hpr_mp3_rss.php?hostid={hostId}',
    aliases: [
      '{scheme}://{host}/hpr_mp3_rss.php?hostid={hostId}',
      '{scheme}://{host}/hpr_rss.php?hostid={hostId}',
      '{scheme}://{host}/rss.php?hostid={hostId}',
      '{scheme}://{host}/hpr_spx_rss.php?hostid={hostId}',
    ],
  },
  {
    key: 'series',
    main: '{scheme}://hackerpublicradio.org/hpr_{encoding}_rss.php?series={seriesId}',
    aliases: ['{scheme}://{host}/hpr_{encoding}_rss.php?series={seriesId}'],
  },
  {
    key: 'series',
    main: '{scheme}://hackerpublicradio.org/hpr_mp3_rss.php?series={seriesId}',
    aliases: [
      '{scheme}://{host}/hpr_mp3_rss.php?series={seriesId}',
      '{scheme}://{host}/hpr_rss.php?series={seriesId}',
      '{scheme}://{host}/rss.php?series={seriesId}',
      '{scheme}://{host}/hpr_spx_rss.php?series={seriesId}',
    ],
  },
  {
    key: 'all-episodes',
    main: '{scheme}://hackerpublicradio.org/hpr_total_{encoding}_rss.php',
    aliases: ['{scheme}://{host}/hpr_total_{encoding}_rss.php'],
  },
  {
    key: 'all-episodes',
    main: '{scheme}://hackerpublicradio.org/hpr_total_rss.php',
    aliases: ['{scheme}://{host}/hpr_total_rss.php', '{scheme}://{host}/hpr_total_spx_rss.php'],
  },
  {
    key: 'upcoming-episodes',
    main: '{scheme}://hackerpublicradio.org/rss-future.php',
    aliases: ['{scheme}://{host}/rss-future.php'],
  },
  {
    key: 'comments',
    main: '{scheme}://hackerpublicradio.org/comments.rss',
    aliases: ['{scheme}://{host}/comments.rss', '{scheme}://{host}/comments_rss.php'],
  },
  {
    key: 'episodes',
    main: '{scheme}://hackerpublicradio.org/hpr_{encoding}_rss.php',
    aliases: ['{scheme}://{host}/hpr_{encoding}_rss.php'],
  },
  {
    key: 'episodes',
    main: '{scheme}://hackerpublicradio.org/hpr_mp3_rss.php',
    aliases: [
      '{scheme}://{host}/hpr_mp3_rss.php',
      '{scheme}://{host}/hpr_rss.php',
      '{scheme}://{host}/rss.php',
      '{scheme}://{host}/hpr_spx_rss.php',
    ],
  },
])

export const hackerPublicRadio = defineFeedUrls('hacker-public-radio', feeds, {
  hosts,
  checks,
  isFallThrough: true,
})
