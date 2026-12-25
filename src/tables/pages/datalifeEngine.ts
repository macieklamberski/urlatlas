import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'
import { digitsRegex, htmlFileRegex } from '../../utils/urls.js'

const checks = { pageNumber: digitsRegex, file: htmlFileRegex }

// A category sits at the site root under its own name, as `/news/` or `/news/local/`. A tag, as
// `/tags/spring/`, and a month, as `/2024/05/`, read as one, since their feeds have its shape. A
// site without URL rewriting serves every page from `/index.php`.
const pages = urlRows([
  {
    key: 'user',
    main: '{scheme}://{host}{/base*}/user/{user}/',
    aliases: [
      '{scheme}://{host}{/base*}/user/{user}/rss.xml',
      '{scheme}://{host}{/base*}/user/{user}{/tail*}',
      '{scheme}://{host}{/base*}/index.php?subaction=userinfo&user={user}',
      '{scheme}://{host}{/base*}/index.php?subaction=allnews&user={user}',
      '{scheme}://{host}{/base*}/index.php?mod=rss&subaction=allnews&user={user}',
      '{scheme}://{host}{/base*}/engine/rss.php?subaction=allnews&user={user}',
    ],
  },
  // The query holds the whole path of a category as one value.
  {
    key: 'category',
    main: '{scheme}://{host}{/base*}/index.php?do=cat&category={categoryPath}',
    aliases: [
      '{scheme}://{host}{/base*}/index.php?mod=rss&do=cat&category={categoryPath}',
      '{scheme}://{host}{/base*}/engine/rss.php?do=cat&category={categoryPath}',
    ],
  },
  // A post or a static page, on its own or under its category.
  { key: 'site', main: '{scheme}://{host}{/base*}/{file}' },
  { key: 'site', main: '{scheme}://{host}{/base*}{/section*}/{file}' },
  { key: 'site', main: '{scheme}://{host}{/base*}/page/{pageNumber}/' },
  {
    key: 'site',
    main: '{scheme}://{host}{/base*}/',
    aliases: [
      '{scheme}://{host}{/base*}/rss.xml',
      '{scheme}://{host}{/base*}/index.php?mod=rss',
      '{scheme}://{host}{/base*}/engine/rss.php',
    ],
  },
  { key: 'site', main: '{scheme}://{host}{/base*}/index.php{?do,subaction,newsid,page}' },
  { key: 'category', main: '{scheme}://{host}{/base*}{/category*}/page/{pageNumber}/' },
  {
    key: 'category',
    main: '{scheme}://{host}{/base*}{/category*}/',
    aliases: ['{scheme}://{host}{/base*}{/category*}/rss.xml'],
  },
])

export const datalifeEngine = definePageUrls(pages, {
  checks,
  lenient: { textCase: true, trailingSlash: true },
})
