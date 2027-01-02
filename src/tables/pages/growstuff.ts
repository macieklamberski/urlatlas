import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

export const hosts = { exact: ['www.growstuff.org'] }

const pages = urlRows([
  {
    key: 'member',
    main: '{scheme}://www.growstuff.org/members/{member}',
    aliases: [
      '{scheme}://www.growstuff.org/members/{member}.rss',
      '{scheme}://www.growstuff.org/members/{member}{/tail*}',
      '{scheme}://www.growstuff.org/posts?author={member}',
    ],
  },
  {
    key: 'posts',
    main: '{scheme}://www.growstuff.org/posts',
    aliases: ['{scheme}://www.growstuff.org/posts.rss'],
  },
  {
    key: 'comments',
    main: '{scheme}://www.growstuff.org/comments',
    aliases: ['{scheme}://www.growstuff.org/comments.rss'],
  },
  {
    key: 'crops',
    main: '{scheme}://www.growstuff.org/crops',
    aliases: ['{scheme}://www.growstuff.org/crops.rss'],
  },
  {
    key: 'plantings',
    main: '{scheme}://www.growstuff.org/plantings',
    aliases: ['{scheme}://www.growstuff.org/plantings.rss'],
  },
  {
    key: 'harvests',
    main: '{scheme}://www.growstuff.org/harvests',
    aliases: ['{scheme}://www.growstuff.org/harvests.rss'],
  },
  {
    key: 'seeds',
    main: '{scheme}://www.growstuff.org/seeds',
    aliases: ['{scheme}://www.growstuff.org/seeds.rss'],
  },
  { key: 'home', main: '{scheme}://www.growstuff.org/' },
])

export const growstuff = definePageUrls(pages, { lenient: { trailingSlash: true } })
