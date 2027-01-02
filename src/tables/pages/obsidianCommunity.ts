import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

export const hosts = { exact: ['community.obsidian.md'] }

const pages = urlRows([
  {
    key: 'plugins',
    main: '{scheme}://community.obsidian.md/plugins',
    aliases: ['{scheme}://community.obsidian.md/plugins/feed.xml'],
  },
  {
    key: 'themes',
    main: '{scheme}://community.obsidian.md/themes',
    aliases: ['{scheme}://community.obsidian.md/themes/feed.xml'],
  },
  {
    key: 'plugin',
    main: '{scheme}://community.obsidian.md/plugins/{plugin}',
    aliases: ['{scheme}://community.obsidian.md/plugins/{plugin}/feed.xml'],
  },
  {
    key: 'theme',
    main: '{scheme}://community.obsidian.md/themes/{theme}',
    aliases: ['{scheme}://community.obsidian.md/themes/{theme}/feed.xml'],
  },
  {
    key: 'user',
    main: '{scheme}://community.obsidian.md/users/{user}',
    aliases: ['{scheme}://community.obsidian.md/users/{user}/feed.xml'],
  },
  {
    key: 'category',
    main: '{scheme}://community.obsidian.md/categories/{category}',
    aliases: ['{scheme}://community.obsidian.md/categories/{category}/feed.xml'],
  },
  {
    key: 'home',
    main: '{scheme}://community.obsidian.md/',
    aliases: ['{scheme}://community.obsidian.md{/tail*}'],
  },
])

// No host answers with `www` in front.
export const obsidianCommunity = definePageUrls(pages, {
  lenient: { trailingSlash: true, hostWww: false },
})
