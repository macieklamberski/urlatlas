import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'
import { digitsRegex } from '../../utils/urls.js'

export const hosts = { exact: ['www.ipernity.com', 'ipernity.com', 'api.ipernity.com'] }

export const checks = {
  albumId: digitsRegex,
  photoId: digitsRegex,
  articleId: digitsRegex,
  topicId: digitsRegex,
}

// A feed names a user or a group by the name in its pages or by its number, and a page opens under
// both.
const pages = urlRows([
  { key: 'album', main: '{scheme}://www.ipernity.com/doc/{user}/album/{albumId}{/tail*}' },
  { key: 'photo', main: '{scheme}://www.ipernity.com/doc/{user}/{photoId}{/tail*}' },
  { key: 'article', main: '{scheme}://www.ipernity.com/blog/{user}/{articleId}{/tail*}' },
  {
    key: 'group',
    main: '{scheme}://www.ipernity.com/group/{group}',
    aliases: [
      '{scheme}://www.ipernity.com/group/{group}{/tail*}',
      '{scheme}://www.ipernity.com/feed/doc?group_id={group}',
      '{scheme}://api.ipernity.com/feed/doc?group_id={group}',
      '{scheme}://www.ipernity.com/feed/topic?group_id={group}',
      '{scheme}://api.ipernity.com/feed/topic?group_id={group}',
    ],
  },
  {
    key: 'blog',
    main: '{scheme}://www.ipernity.com/blog/{user}',
    aliases: [
      '{scheme}://www.ipernity.com/blog/{user}{/tail*}',
      '{scheme}://www.ipernity.com/feed/post?user_id={user}',
      '{scheme}://api.ipernity.com/feed/post?user_id={user}',
    ],
  },
  {
    key: 'user',
    main: '{scheme}://www.ipernity.com/home/{user}',
    aliases: [
      '{scheme}://www.ipernity.com/home/{user}{/tail*}',
      '{scheme}://www.ipernity.com/user/{user}{/tail*}',
      '{scheme}://www.ipernity.com/doc/{user}{/tail*}',
      '{scheme}://www.ipernity.com/feed/doc?user_id={user}',
      '{scheme}://api.ipernity.com/feed/doc?user_id={user}',
    ],
  },
  { key: 'site', main: '{scheme}://www.ipernity.com' },
])

export const ipernity = definePageUrls(pages, {
  hosts,
  checks,
  lenient: { trailingSlash: true },
})
