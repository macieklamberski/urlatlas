import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

export const hosts = { exact: ['craftisian.com', 'cards.craftisian.com'] }

const pages = urlRows([
  {
    key: 'blogs',
    main: '{scheme}://craftisian.com/entries',
    aliases: ['{scheme}://{host}/feed/blogs', '{scheme}://{host}/entries{/tail*}'],
  },
  {
    key: 'projects',
    main: '{scheme}://craftisian.com/projects',
    aliases: ['{scheme}://{host}/feed/projects', '{scheme}://{host}/projects{/tail*}'],
  },
  {
    key: 'topics',
    main: '{scheme}://craftisian.com/forums',
    aliases: [
      '{scheme}://{host}/feed/topics',
      '{scheme}://{host}/forums{/tail*}',
      '{scheme}://{host}/topics{/tail*}',
    ],
  },
  {
    key: 'questions',
    main: '{scheme}://craftisian.com/questions',
    aliases: ['{scheme}://{host}/feed/questions', '{scheme}://{host}/questions{/tail*}'],
  },
  // The feeds Craftisian and its team write have no row, so they read as the home page.
  {
    key: 'home',
    main: '{scheme}://craftisian.com/',
    aliases: ['{scheme}://{host}/', '{scheme}://{host}/feed/{section}'],
  },
  {
    key: 'user',
    main: '{scheme}://craftisian.com/{username}',
    aliases: ['{scheme}://{host}/feed/blogs/{username}', '{scheme}://{host}/{username}{/tail*}'],
  },
])

export const craftisian = definePageUrls(pages, {
  hosts,
  lenient: { valueCase: ['username'], trailingSlash: true },
})
