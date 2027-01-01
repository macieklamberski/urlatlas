import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

const pages = urlRows([
  {
    key: 'author',
    main: '{scheme}://djangosnippets.org/users/{author}/',
    aliases: [
      '{scheme}://djangosnippets.org/feeds/author/{author}.xml',
      '{scheme}://djangosnippets.org/feeds/author/{author}',
    ],
  },
  {
    key: 'tag',
    main: '{scheme}://djangosnippets.org/tags/{tag}/',
    aliases: [
      '{scheme}://djangosnippets.org/feeds/tag/{tag}.xml',
      '{scheme}://djangosnippets.org/feeds/tag/{tag}',
    ],
  },
  {
    key: 'language',
    main: '{scheme}://djangosnippets.org/languages/{language}/',
    aliases: [
      '{scheme}://djangosnippets.org/feeds/language/{language}.xml',
      '{scheme}://djangosnippets.org/feeds/language/{language}',
    ],
  },
  {
    key: 'home',
    main: '{scheme}://djangosnippets.org/',
    aliases: [
      '{scheme}://djangosnippets.org/snippets/',
      '{scheme}://djangosnippets.org/feeds/latest.xml',
      '{scheme}://djangosnippets.org/feeds/latest',
    ],
  },
])

export const djangoSnippets = definePageUrls(pages, {
  lenient: { textCase: true, trailingSlash: true },
})
