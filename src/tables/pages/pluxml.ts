import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'
import { digitsRegex } from '../../utils/urls.js'

// A blog that rewrites its URLs writes the query of `index.php` as a path. A page after the first
// ends in its number, as `page2`. The query alone names no folder, so a page reads none from it.
const pages = urlRows([
  {
    key: 'category',
    main: '{scheme}://{host}{/base*}/index.php?categorie{categoryId}/{slug}',
    aliases: [
      '{scheme}://{host}{/base*}/index.php?categorie{categoryId}/{slug}/{page}',
      '{scheme}://{host}{/base*}{/tail*}?categorie{categoryId}/{slug}',
      '{scheme}://{host}{/base*}{/tail*}?categorie{categoryId}/{slug}/{page}',
      '{scheme}://{host}{/base*}/categorie{categoryId}/{slug}{/tail*}',
    ],
  },
  {
    key: 'article',
    main: '{scheme}://{host}{/base*}/index.php?article{articleId}/{slug}',
    aliases: [
      '{scheme}://{host}{/base*}{/tail*}?article{articleId}/{slug}',
      '{scheme}://{host}{/base*}/article{articleId}/{slug}',
    ],
  },
  {
    key: 'tag',
    main: '{scheme}://{host}{/base*}/index.php?tag/{tag}',
    aliases: [
      '{scheme}://{host}{/base*}{/tail*}?tag/{tag}',
      '{scheme}://{host}{/base*}/tag/{tag}{/tail*}',
    ],
  },
  { key: 'home', main: '{scheme}://{host}{/base*}{/tail*}' },
])

export const pluxml = definePageUrls(pages, {
  checks: { articleId: digitsRegex, categoryId: digitsRegex },
  lenient: { textCase: true },
})
