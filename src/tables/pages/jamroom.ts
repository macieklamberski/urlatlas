import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

// A profile's blog and forum sit under its name and read as the profile. A site has no page of its
// own for the posts of every forum, so their feed reads as the home page.
const pages = urlRows([
  { key: 'blog', main: '{scheme}://{host}/blog', aliases: ['{scheme}://{host}/feed/blog'] },
  {
    key: 'timeline',
    main: '{scheme}://{host}/timeline',
    aliases: ['{scheme}://{host}/feed/timeline'],
  },
  { key: 'home', main: '{scheme}://{host}/', aliases: ['{scheme}://{host}/feed/forum'] },
  {
    key: 'profile',
    main: '{scheme}://{host}/{profile}',
    aliases: [
      '{scheme}://{host}/feed/blog/{profile}',
      '{scheme}://{host}/feed/timeline/{profile}',
      '{scheme}://{host}/feed/forum/{profile}',
      '{scheme}://{host}/{profile}{/tail*}',
    ],
  },
])

export const jamroom = definePageUrls(pages, { lenient: { trailingSlash: true } })
