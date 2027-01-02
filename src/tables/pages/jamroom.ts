import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

// A profile's blog and forum sit under its name and read as the profile, as does its feed of any
// module, such as `/feed/youtube/alice`. The site's feed of another module reads as the home page.
const pages = urlRows([
  { key: 'blog', main: '{scheme}://{host}/blog', aliases: ['{scheme}://{host}/feed/blog'] },
  {
    key: 'timeline',
    main: '{scheme}://{host}/timeline',
    aliases: ['{scheme}://{host}/feed/timeline'],
  },
  { key: 'home', main: '{scheme}://{host}/', aliases: ['{scheme}://{host}/feed/{module}'] },
  {
    key: 'profile',
    main: '{scheme}://{host}/{profile}',
    aliases: ['{scheme}://{host}/feed/{module}/{profile}', '{scheme}://{host}/{profile}{/tail*}'],
  },
])

export const jamroom = definePageUrls(pages, { lenient: { trailingSlash: true } })
