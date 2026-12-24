import { defineEmbedUrls } from '../../utils/embeds.js'
import { embedRows } from '../../utils/rows.js'
import { digitsRegex } from '../../utils/urls.js'

// `bbc.co.uk` answers 301 from the news and World Service players onto `bbc.com`, and `bbc.com`
// answers 302 from the programmes player onto `bbc.co.uk`.
const embedHosts = { exact: ['bbc.com', 'bbc.co.uk'] }

// The news player names its article by number and answers 404 for a lettered one. The World
// Service player names its article by a lettered id.
const checks = { articleNumber: digitsRegex }

// The pasted news player `/news/av/embed/{pid}/{article}` answers 301 onto the news player, which
// answers 404 when the pid or the article is made up. The World Service player names its article,
// clip and language. The programmes player plays a clip or an episode, and the programme's page
// names the same one. The retired Flash player named the pid in an iPlayer or comedy playlist URL,
// and those pids play on the programmes player, with or without the Flash player's switches behind
// the pid. The route words answer 404 in capitals.
const embeds = embedRows([
  {
    key: 'news',
    main: 'https://www.bbc.com/news/av-embeds/{articleNumber}/vpid/{pid}',
    aliases: [
      '{scheme}://{host}/news/av-embeds/{articleNumber}/vpid/{pid}',
      '{scheme}://{host}/news/av/embed/{pid}/{articleNumber}',
    ],
    // No player URL names the article's section, as `technology`, so a caller passes it. The
    // article answers 404 under another section or none.
    page: { main: 'https://www.bbc.com/news/{section}-{articleNumber}' },
  },
  // `bbc.co.uk` serves the same news article as `bbc.com`, so its page reads as the news player's.
  {
    key: 'news',
    variant: 'ukPage',
    main: 'https://www.bbc.com/news/av-embeds/{articleNumber}/vpid/{pid}',
    page: { main: 'https://www.bbc.co.uk/news/{section}-{articleNumber}' },
    isBuildOnly: true,
  },
  // The news player plays an article's clip by its number, with or without its section, and answers
  // 404 for a made-up one. The clip's page under `/news/av/` refuses framing.
  {
    key: 'newsArticle',
    main: 'https://www.bbc.com/news/av-embeds/{articleNumber}',
    aliases: [
      '{scheme}://{host}/news/av-embeds/{articleNumber}',
      '{scheme}://{host}/news/av-embeds/{section}-{articleNumber}',
      '{scheme}://{host}/news/{section}-{articleNumber}/embed',
      '{scheme}://{host}/news/av/{section}-{articleNumber}',
      '{scheme}://{host}/news/av/{section}-{articleNumber}/{slug}',
    ],
    page: { main: 'https://www.bbc.com/news/av/{section}-{articleNumber}' },
  },
  {
    key: 'worldService',
    main: 'https://www.bbc.com/ws/av-embeds/articles/{article}/{pid}/{language}',
    aliases: ['{scheme}://{host}/ws/av-embeds/articles/{article}/{pid}/{language}'],
  },
  // The World Service player also plays an article's clip by its language, section and number, and
  // `/{language}/{section}-{articleNumber}/embed` answers 301 onto it.
  {
    key: 'worldServiceArticle',
    main: 'https://www.bbc.com/{language}/av-embeds/{section}-{articleNumber}',
    aliases: [
      '{scheme}://{host}/{language}/av-embeds/{section}-{articleNumber}',
      '{scheme}://{host}/{language}/{section}-{articleNumber}/embed',
    ],
    page: { main: 'https://www.bbc.com/{language}/{section}-{articleNumber}' },
  },
  {
    key: 'programme',
    main: 'https://www.bbc.co.uk/programmes/{pid}/player',
    aliases: [
      '{scheme}://{host}/programmes/{pid}/player',
      '{scheme}://{host}/programmes/{pid}',
      '{scheme}://{host}/iplayer/playlist/{pid}',
      '{scheme}://{host}/iplayer/playlist/{pid}{/tail*}',
      '{scheme}://{host}/comedy/forge-assets/extra/playlist/{pid}.xml',
    ],
    page: { main: 'https://www.bbc.co.uk/programmes/{pid}' },
  },
])

const embedOptions = {
  hosts: embedHosts,
  checks,
  isQueryKept: false,
  lenient: { hostWww: true, trailingSlash: true },
}

export const bbc = defineEmbedUrls(embeds, embedOptions)
