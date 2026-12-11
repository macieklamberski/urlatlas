import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, urlRows } from '../utils/rows.js'
import { digitsRegex, phpFileRegex } from '../utils/urls.js'

// A script such as `spip.php` is a file in the install folder, never a folder of its own.
const isInstallFolder = (base: string): boolean => {
  return !base.split('/').some((segment) => phpFileRegex.test(segment))
}

const checks = { id: digitsRegex, base: isInstallFolder }

// A site of any domain is known only by its headers, so its feeds are built here but not claimed.
// The base holds the folder the site is installed under.
const feeds = feedRows([
  {
    key: 'article-comments',
    main: '{scheme}://{host}{/base*}/spip.php?page=comments-rss&id_article={id}',
  },
  { key: 'section', main: '{scheme}://{host}{/base*}/spip.php?page=backend&id_rubrique={id}' },
  { key: 'keyword', main: '{scheme}://{host}{/base*}/spip.php?page=backend&id_mot={id}' },
  { key: 'author', main: '{scheme}://{host}{/base*}/spip.php?page=backend&id_auteur={id}' },
  { key: 'articles', main: '{scheme}://{host}{/base*}/spip.php?page=backend' },
])

// The `page` URL type writes `spip.php?article12` and the `html` type `article12.html`, and every
// install answers the template form, `spip.php?page=article&id_article=12`. The `<base href>` of a
// page names the install root. A rewritten URL, as `/Some-Title`, names no id and sits in the
// install folder, and so does `spip.php` alone, which serves the home page.
const pages = urlRows([
  { key: 'article', main: '{scheme}://{host}{/base*}/spip.php?page=article&id_article={id}' },
  { key: 'section', main: '{scheme}://{host}{/base*}/spip.php?page=rubrique&id_rubrique={id}' },
  { key: 'keyword', main: '{scheme}://{host}{/base*}/spip.php?page=mot&id_mot={id}' },
  { key: 'author', main: '{scheme}://{host}{/base*}/spip.php?page=auteur&id_auteur={id}' },
  { key: 'article', main: '{scheme}://{host}{/base*}/spip.php?article{id}' },
  { key: 'section', main: '{scheme}://{host}{/base*}/spip.php?rubrique{id}' },
  { key: 'keyword', main: '{scheme}://{host}{/base*}/spip.php?mot{id}' },
  { key: 'author', main: '{scheme}://{host}{/base*}/spip.php?auteur{id}' },
  { key: 'article', main: '{scheme}://{host}{/base*}/article{id}.html' },
  { key: 'section', main: '{scheme}://{host}{/base*}/rubrique{id}.html' },
  { key: 'keyword', main: '{scheme}://{host}{/base*}/mot{id}.html' },
  { key: 'author', main: '{scheme}://{host}{/base*}/auteur{id}.html' },
  { key: 'home', main: '{scheme}://{host}{/base*}/spip.php' },
  { key: 'home', main: '{scheme}://{host}{/base*}/{slug}' },
  { key: 'home', main: '{scheme}://{host}{/base*}' },
])

export const spip = definePlatform({
  feeds: defineFeedUrls('spip', feeds),
  pages: definePageUrls(pages, { checks, lenient: { textCase: true } }),
})
