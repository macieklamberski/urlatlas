import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

export const hosts = { exact: ['365project.org', 'www.365project.org'] }

// A member has a page one segment below the host, so the sections of the site read first.
const pages = urlRows([
  {
    key: 'latest-photos',
    main: '{scheme}://365project.org/browse/latest',
    aliases: ['{scheme}://365project.org/browse/latest/feed'],
  },
  {
    key: 'home',
    main: '{scheme}://365project.org/',
    aliases: [
      '{scheme}://365project.org/account{/tail*}',
      '{scheme}://365project.org/blog{/tail*}',
      '{scheme}://365project.org/browse{/tail*}',
      '{scheme}://365project.org/cameras{/tail*}',
      '{scheme}://365project.org/discuss{/tail*}',
      '{scheme}://365project.org/invite{/tail*}',
      '{scheme}://365project.org/search{/tail*}',
      '{scheme}://365project.org/signin{/tail*}',
      '{scheme}://365project.org/signup{/tail*}',
      '{scheme}://365project.org/store{/tail*}',
      '{scheme}://365project.org/support{/tail*}',
      '{scheme}://365project.org/tags{/tail*}',
    ],
  },
  {
    key: 'member',
    main: '{scheme}://365project.org/{username}',
    aliases: [
      '{scheme}://365project.org/media/flashback/{username}',
      '{scheme}://365project.org/{username}{/tail*}',
    ],
  },
])

export const project365 = definePageUrls(pages, {
  lenient: { trailingSlash: true, valueCase: ['username'] },
})
