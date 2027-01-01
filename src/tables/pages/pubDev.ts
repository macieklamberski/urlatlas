import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

// `pub.dartlang.org` is the older host, which serves the same feeds and redirects each page.
export const hosts = { exact: ['pub.dev', 'pub.dartlang.org'] }

const pages = urlRows([
  {
    key: 'package',
    main: '{scheme}://pub.dev/packages/{package}',
    aliases: [
      '{scheme}://{host}/packages/{package}{/tail*}',
      '{scheme}://{host}/documentation/{package}{/tail*}',
      '{scheme}://{host}/api/packages/{package}/feed.atom',
    ],
  },
  {
    key: 'home',
    main: '{scheme}://pub.dev/',
    aliases: ['{scheme}://{host}/', '{scheme}://{host}/packages', '{scheme}://{host}/feed.atom'],
  },
])

export const pubDev = definePageUrls(pages, {
  hosts,
  lenient: { textCase: true, trailingSlash: true },
})
