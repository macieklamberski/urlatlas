import { definePageUrls } from '../utils/pages.js'
import { urlRows } from '../utils/rows.js'
import { digitsRegex, isInstallFolder } from '../utils/urls.js'

// The template of the site's feed.
const siteFeedRegex = /^backend$/i

const checks = { id: digitsRegex, base: isInstallFolder }

// The `page` URL type writes `spip.php?article12` and the `html` type `article12.html`, and every
// install answers the template form, `spip.php?page=article&id_article=12`. The `<base href>` of a
// page names the install root. A rewritten URL, as `/Some-Title`, names no id and sits in the
// install folder, and so does `spip.php` alone, which serves the home page. Each feed URL reads as
// the page of what it follows.
const pages = urlRows([
  {
    key: 'article',
    main: '{scheme}://{host}{/base*}/spip.php?page=article&id_article={id}',
    aliases: ['{scheme}://{host}{/base*}/spip.php?page=comments-rss&id_article={id}'],
  },
  {
    key: 'section',
    main: '{scheme}://{host}{/base*}/spip.php?page=rubrique&id_rubrique={id}',
    aliases: ['{scheme}://{host}{/base*}/spip.php?page=backend&id_rubrique={id}'],
  },
  {
    key: 'keyword',
    main: '{scheme}://{host}{/base*}/spip.php?page=mot&id_mot={id}',
    aliases: ['{scheme}://{host}{/base*}/spip.php?page=backend&id_mot={id}'],
  },
  {
    key: 'author',
    main: '{scheme}://{host}{/base*}/spip.php?page=auteur&id_auteur={id}',
    aliases: ['{scheme}://{host}{/base*}/spip.php?page=backend&id_auteur={id}'],
  },
  { key: 'article', main: '{scheme}://{host}{/base*}/spip.php?article{id}' },
  { key: 'section', main: '{scheme}://{host}{/base*}/spip.php?rubrique{id}' },
  { key: 'keyword', main: '{scheme}://{host}{/base*}/spip.php?mot{id}' },
  { key: 'author', main: '{scheme}://{host}{/base*}/spip.php?auteur{id}' },
  { key: 'article', main: '{scheme}://{host}{/base*}/article{id}.html' },
  { key: 'section', main: '{scheme}://{host}{/base*}/rubrique{id}.html' },
  { key: 'keyword', main: '{scheme}://{host}{/base*}/mot{id}.html' },
  { key: 'author', main: '{scheme}://{host}{/base*}/auteur{id}.html' },
  { key: 'home', main: '{scheme}://{host}{/base*}/spip.php' },
  // A `page=backend` written out here would refuse every other `page` on the home rows below.
  {
    key: 'home',
    main: '{scheme}://{host}{/base*}/spip.php?page={feed}',
    checks: { feed: siteFeedRegex },
  },
  { key: 'home', main: '{scheme}://{host}{/base*}/{slug}' },
  { key: 'home', main: '{scheme}://{host}{/base*}' },
])

export const spip = definePageUrls(pages, { checks, lenient: { textCase: true } })
