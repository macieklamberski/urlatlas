import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'

const feeds = feedRows([
  {
    key: 'author',
    main: '{scheme}://djangosnippets.org/feeds/author/{author}.xml',
    aliases: ['{scheme}://djangosnippets.org/feeds/author/{author}'],
  },
  {
    key: 'tag',
    main: '{scheme}://djangosnippets.org/feeds/tag/{tag}.xml',
    aliases: ['{scheme}://djangosnippets.org/feeds/tag/{tag}'],
  },
  {
    key: 'language',
    main: '{scheme}://djangosnippets.org/feeds/language/{language}.xml',
    aliases: ['{scheme}://djangosnippets.org/feeds/language/{language}'],
  },
  {
    key: 'latest',
    main: '{scheme}://djangosnippets.org/feeds/latest.xml',
    aliases: ['{scheme}://djangosnippets.org/feeds/latest'],
  },
])

// The older addresses end in a slash, and each answers 404 with it.
export const djangoSnippets = defineFeedUrls('django-snippets', feeds, {
  lenient: { trailingSlash: true },
})
