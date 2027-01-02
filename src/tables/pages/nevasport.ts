import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'
import { phpFileRegex } from '../../utils/urls.js'

export const hosts = { exact: ['www.nevasport.com', 'nevasport.com'] }

// A script such as `login.php` sits beside the blogs, and a blog's name can hold a dot, as
// `blog.nevasport`.
const isBlog = (value: string): boolean => {
  return !phpFileRegex.test(value)
}

const checks = { blog: isBlog }

// The feed of a blog holds its id and no name, so it reads as the list of blogs. A blog page
// without a slash at the end answers 404.
const pages = urlRows([
  {
    key: 'blogs',
    main: '{scheme}://www.nevasport.com/blogs/',
    aliases: [
      '{scheme}://www.nevasport.com/feeds.php?from=blogs',
      '{scheme}://www.nevasport.com/blogs{/tail*}',
    ],
  },
  {
    key: 'member',
    main: '{scheme}://www.nevasport.com/perfil/{username}/',
    aliases: ['{scheme}://www.nevasport.com/perfil/{username}{/tail*}'],
  },
  // A board of Phorum.
  {
    key: 'forum',
    main: '{scheme}://www.nevasport.com/phorum/',
    aliases: ['{scheme}://www.nevasport.com/phorum{/tail*}'],
  },
  {
    key: 'blog',
    main: '{scheme}://www.nevasport.com/{blog}/',
    aliases: ['{scheme}://www.nevasport.com/{blog}{/tail*}'],
  },
  { key: 'home', main: '{scheme}://www.nevasport.com{/tail*}' },
])

export const nevasport = definePageUrls(pages, {
  hosts,
  checks,
  lenient: { trailingSlash: true },
})
