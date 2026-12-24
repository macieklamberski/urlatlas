import { defineEmbedUrls } from '../../utils/embeds.js'
import { embedRows } from '../../utils/rows.js'
import { digitsRegex } from '../../utils/urls.js'

// A dated article's year is digits, so `/interactive/2019/12/19/…` falls through to its own row.
const checks = { year: digitsRegex }

// The oEmbed card holds the URL of a Times article or recipe in `url`, and renders a link card for
// it: headline, summary, lead image. It answers 404 for a URL it has no item for.
const cardUrl = 'https://www.nytimes.com/svc/oembed/html/{?url}'

// The Brightcove-era `bcvideo` player names the video the way the current player does, and the
// current player plays its ids. The card's item rows are the item's own pages, more placeholders
// first, since a build takes the first row its values fill.
const embeds = embedRows([
  {
    key: 'video',
    main: 'https://www.nytimes.com/video/players/offsite/index.html?videoId={id}',
    // `static01.nyt.com` answers 301 onto `www.nytimes.com` on the same path, and
    // `graphics8.nytimes.com` carried the player in older posts.
    aliases: [
      '{scheme}://www.nytimes.com/video/players/offsite/index.html?videoId={id}',
      '{scheme}://graphics8.nytimes.com/video/players/offsite/index.html?videoId={id}',
      '{scheme}://static01.nyt.com/video/players/offsite/index.html?videoId={id}',
      '{scheme}://www.nytimes.com/bcvideo/1.0/iframe/embed.html?videoId={id}',
      '{scheme}://graphics8.nytimes.com/bcvideo/1.0/iframe/embed.html?videoId={id}',
      '{scheme}://static01.nyt.com/bcvideo/1.0/iframe/embed.html?videoId={id}',
    ],
  },
  { key: 'article', main: cardUrl, unwrap: 'url' },
  {
    key: 'article',
    main: 'https://{blog}.blogs.nytimes.com/{year}/{month}/{day}/{slug}/',
    page: { main: 'https://{blog}.blogs.nytimes.com/{year}/{month}/{day}/{slug}/' },
  },
  {
    key: 'article',
    main: 'https://www.nytimes.com/athletic/{articleId}/{year}/{month}/{day}/{slug}/',
    page: { main: 'https://www.nytimes.com/athletic/{articleId}/{year}/{month}/{day}/{slug}/' },
  },
  {
    key: 'article',
    variant: 'dated',
    main: 'https://www.nytimes.com/{year}/{month}/{day}{/section*}/{slug}.html',
    page: { main: 'https://www.nytimes.com/{year}/{month}/{day}{/section*}/{slug}.html' },
  },
  {
    key: 'article',
    variant: 'interactive',
    main: 'https://www.nytimes.com/interactive/{year}/{month}/{day}{/section*}/{slug}.html',
    page: {
      main: 'https://www.nytimes.com/interactive/{year}/{month}/{day}{/section*}/{slug}.html',
    },
  },
  {
    key: 'article',
    variant: 'live',
    main: 'https://www.nytimes.com/live/{year}/{month}/{day}{/section*}/{slug}',
    page: { main: 'https://www.nytimes.com/live/{year}/{month}/{day}{/section*}/{slug}' },
  },
  {
    key: 'article',
    main: 'https://dealbook.nytimes.com/{year}/{month}/{day}/{slug}/',
    page: { main: 'https://dealbook.nytimes.com/{year}/{month}/{day}/{slug}/' },
  },
  {
    key: 'article',
    main: 'https://www.nytimes.com/article/{slug}.html',
    page: { main: 'https://www.nytimes.com/article/{slug}.html' },
  },
  { key: 'recipe', main: cardUrl, unwrap: 'url' },
  {
    key: 'recipe',
    main: 'https://cooking.nytimes.com/recipes/{recipe}',
    page: { main: 'https://cooking.nytimes.com/recipes/{recipe}' },
  },
])

// WordPress adds its `#?secret=` handshake to the card, which the card ignores.
const embedOptions = {
  checks,
  isQueryKept: false,
  isFallThrough: true,
  isFragmentKept: false,
}

export const nytimes = defineEmbedUrls(embeds, embedOptions)
