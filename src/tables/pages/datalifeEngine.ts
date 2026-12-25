import type { UrlReadOptions } from 'urlmason'
import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'
import {
  digitsRegex,
  dotlessRegex,
  htmlFileRegex,
  twoDigitsRegex,
  yearRegex,
} from '../../utils/urls.js'
import { readPlusAsSpace } from '../../utils/values.js'

// A site at the root of its domain has an empty base.
const dotlessOrEmptyRegex = /^[^.]*$/

// A segment with a dot in it is a file, as `/sitemap.xml` or `/engine/rss.php`, never a folder or a
// category.
const checks = {
  base: dotlessOrEmptyRegex,
  category: dotlessRegex,
  pageNumber: digitsRegex,
  file: htmlFileRegex,
  year: yearRegex,
  month: twoDigitsRegex,
}

// A category sits at the site root under its own name, as `/news/` or `/news/local/`. Where the
// server rewrites no URL, a page opens only by its query.
const pages = urlRows([
  {
    key: 'user',
    main: '{scheme}://{host}{/base*}/user/{user}/',
    aliases: [
      '{scheme}://{host}{/base*}/user/{user}/rss.xml',
      '{scheme}://{host}{/base*}/user/{user}{/tail*}',
    ],
  },
  {
    key: 'user',
    main: '{scheme}://{host}{/base*}/index.php?subaction=userinfo&user={user}',
    aliases: [
      '{scheme}://{host}{/base*}/?subaction=userinfo&user={user}',
      '{scheme}://{host}{/base*}/index.php?subaction=allnews&user={user}',
      '{scheme}://{host}{/base*}/index.php?mod=rss&subaction=allnews&user={user}',
      '{scheme}://{host}{/base*}/engine/rss.php?subaction=allnews&user={user}',
    ],
  },
  // The query holds the whole path of a category as one value.
  {
    key: 'category',
    main: '{scheme}://{host}{/base*}/index.php?do=cat&category={categoryPath}{&cstart}',
    aliases: [
      '{scheme}://{host}{/base*}/?do=cat&category={categoryPath}{&cstart}',
      '{scheme}://{host}{/base*}/index.php?mod=rss&do=cat&category={categoryPath}',
      '{scheme}://{host}{/base*}/engine/rss.php?do=cat&category={categoryPath}',
    ],
  },
  // A post or a static page, on its own or under its category.
  { key: 'site', main: '{scheme}://{host}{/base*}{/section*}/{file}' },
  { key: 'site', main: '{scheme}://{host}{/base*}/{file}' },
  // The own feed of a tag, of a month and of the newest posts answers with no items, so each page
  // reads as the site. So does every other archive and search page.
  {
    key: 'site',
    main: '{scheme}://{host}{/base*}/tags/{tag}/',
    aliases: ['{scheme}://{host}{/base*}/tags/{tag}{/tail*}'],
  },
  // The posts that share a value of an extra field, as `/xfsearch/{field}/{value}/` or
  // `/xfsearch/{value}/`.
  {
    key: 'site',
    main: '{scheme}://{host}{/base*}/xfsearch{/filter*}/',
    aliases: ['{scheme}://{host}{/base*}/xfsearch{/filter*}/rss.xml'],
  },
  {
    key: 'site',
    main: '{scheme}://{host}{/base*}/{year}/{month}/{day}/',
    aliases: ['{scheme}://{host}{/base*}/{year}/{month}/{day}{/tail*}'],
    checks: { day: twoDigitsRegex },
  },
  {
    key: 'site',
    main: '{scheme}://{host}{/base*}/{year}/{month}/',
    aliases: ['{scheme}://{host}{/base*}/{year}/{month}{/tail*}'],
  },
  // A longer path may be a category under a folder named as a year, so no open tail here.
  {
    key: 'site',
    main: '{scheme}://{host}{/base*}/{year}/',
    aliases: [
      '{scheme}://{host}{/base*}/{year}/rss.xml',
      '{scheme}://{host}{/base*}/{year}/page/{pageNumber}/',
      '{scheme}://{host}{/base*}/{year}/page/{pageNumber}/rss.xml',
    ],
  },
  {
    key: 'site',
    main: '{scheme}://{host}{/base*}/page/{pageNumber}/',
    aliases: ['{scheme}://{host}{/base*}/page/{pageNumber}/rss.xml'],
  },
  {
    key: 'site',
    main: '{scheme}://{host}{/base*}/{?do,subaction,newsid,tag,story,xfname,xf,page,year,month,day,cstart}',
    aliases: [
      '{scheme}://{host}{/base*}/rss.xml',
      '{scheme}://{host}{/base*}/index.php?mod=rss',
      '{scheme}://{host}{/base*}/engine/rss.php',
    ],
  },
  {
    key: 'site',
    main: '{scheme}://{host}{/base*}/index.php{?do,subaction,newsid,tag,story,xfname,xf,page,year,month,day,cstart}',
  },
  // Below the home page, since a build takes the first row its values fill.
  {
    key: 'site',
    main: '{scheme}://{host}{/base*}/lastnews/',
    aliases: ['{scheme}://{host}{/base*}/lastnews{/tail*}'],
  },
  {
    key: 'category',
    main: '{scheme}://{host}{/base*}{/category*}/page/{pageNumber}/',
    aliases: ['{scheme}://{host}{/base*}{/category*}/page/{pageNumber}/rss.xml'],
  },
  {
    key: 'category',
    main: '{scheme}://{host}{/base*}{/category*}/',
    aliases: ['{scheme}://{host}{/base*}{/category*}/rss.xml'],
  },
])

const pageTable = definePageUrls(pages, {
  checks,
  lenient: { textCase: true, trailingSlash: true },
})

// A user path writes a space in the name as `+`, as a query does.
const readPageUrl = (url: string, options?: UrlReadOptions) => {
  return readPlusAsSpace(pageTable.readUrl(url, options), ['user'])
}

export const datalifeEngine = { ...pageTable, readUrl: readPageUrl } as const
