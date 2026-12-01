import { defineFaviconUrls } from '../utils/favicons.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { faviconRows, feedRows, pageRows } from '../utils/rows.js'

const hosts = { exact: ['ameblo.jp', 'www.ameblo.jp'] }

// A blog page links its feed on rssblog.ameba.jp, and ameblo.jp serves the same feeds under the
// same paths.
const feeds = feedRows([
  {
    key: 'posts',
    main: 'https://rssblog.ameba.jp/{username}/rss20.xml',
    format: 'rss',
    aliases: ['{scheme}://{host}/{username}/rss20.xml'],
  },
  {
    key: 'posts',
    main: 'https://rssblog.ameba.jp/{username}/atom.xml',
    format: 'atom',
    aliases: ['{scheme}://{host}/{username}/atom.xml'],
  },
  {
    key: 'posts',
    main: 'https://rssblog.ameba.jp/{username}/rss.html',
    format: 'rdf',
    aliases: ['{scheme}://{host}/{username}/rss.html'],
  },
])

// An embed route names the blog behind the route, as a reblog card and an image page do.
const pages = pageRows([
  { key: 'blog', main: '{scheme}://{host}/s/embed/reblog-card/{username}/entry-{entry}.html' },
  { key: 'blog', main: '{scheme}://{host}/p/embed/{username}/image-{image}.html' },
  { key: 'blog', main: '{scheme}://{host}/{username}{/tail*}' },
])

// The image server crops a profile image to a square of the size `cpd` names.
const favicons = faviconRows([
  {
    key: 'icon',
    main: 'https://stat.profile.ameba.jp/profile_images{/path*}?cpd=200',
    aliases: ['https://stat.profile.ameba.jp/profile_images{/path*}{?cpd}'],
  },
])

export const amebloFeeds = defineFeedUrls('ameblo', feeds, { hosts })

export const amebloPages = definePageUrls(pages, { hosts })

export const amebloFavicons = defineFaviconUrls('ameblo', favicons)

export const ameblo = definePlatform({
  hosts,
  feeds: amebloFeeds,
  pages: amebloPages,
  favicons: amebloFavicons,
})
