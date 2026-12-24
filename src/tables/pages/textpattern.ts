import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'
import { digitsRegex, dotlessRegex } from '../../utils/urls.js'

// A page is read in the site folder its feed link names. A clean URL names the section first and
// a category under `/category/`, and a messy one names them in `?s=` and `?c=` on any path. An
// author page and a file download belong to the whole site, and a dotted segment is a file.
const pages = urlRows([
  {
    key: 'category',
    main: '{scheme}://{host}{/base*}{/tail*}?c={category}',
    aliases: [
      '{scheme}://{host}{/base*}/rss?category={category}',
      '{scheme}://{host}{/base*}/atom?category={category}',
      '{scheme}://{host}{/base*}/rss/?category={category}',
      '{scheme}://{host}{/base*}/atom/?category={category}',
    ],
  },
  // A build writes the article it is given. A read tries every other `id` row first.
  { key: 'section', main: '{scheme}://{host}{/base*}/{section}?id={id}', isBuildOnly: true },
  {
    key: 'section',
    main: '{scheme}://{host}{/base*}{/tail*}?s={section}',
    aliases: [
      '{scheme}://{host}{/base*}/rss?section={section}',
      '{scheme}://{host}{/base*}/atom?section={section}',
      '{scheme}://{host}{/base*}/rss/?section={section}',
      '{scheme}://{host}{/base*}/atom/?section={section}',
    ],
  },
  {
    key: 'site',
    main: '{scheme}://{host}{/base*}/index.php?id={articleId}',
    checks: { articleId: digitsRegex },
  },
  {
    key: 'site',
    main: '{scheme}://{host}/?id={articleId}',
    checks: { articleId: digitsRegex },
  },
  {
    key: 'site',
    main: '{scheme}://{host}{/base*}',
    aliases: [
      '{scheme}://{host}{/base*}/rss',
      '{scheme}://{host}{/base*}/atom',
      '{scheme}://{host}{/base*}/rss/',
      '{scheme}://{host}{/base*}/atom/',
    ],
  },
  { key: 'category', main: '{scheme}://{host}{/base*}/category/{category}{/tail*}' },
  { key: 'author', main: '{scheme}://{host}{/base*}/author/{author}{/tail*}' },
  { key: 'download', main: '{scheme}://{host}{/base*}/file_download/{id}{/tail*}' },
  {
    key: 'section',
    main: '{scheme}://{host}{/base*}/{section}{/tail*}{?id}',
    checks: { section: dotlessRegex },
  },
  { key: 'site', main: '{scheme}://{host}{/base*}{/tail*}' },
])

export const textpattern = definePageUrls(pages, {
  lenient: { textCase: true },
})
