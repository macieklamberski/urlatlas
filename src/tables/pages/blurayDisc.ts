import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'
import { digitsRegex } from '../../utils/urls.js'

export const hosts = { exact: ['bluray-disc.de'] }

const checks = { userId: digitsRegex }

// The site opens a blog by the id of its user too, which is all the feed holds.
const pages = urlRows([
  {
    key: 'blog',
    main: '{scheme}://bluray-disc.de/blulife/blog/{userId}',
    aliases: [
      '{scheme}://bluray-disc.de/rss.php?type=blog&uid={userId}',
      '{scheme}://bluray-disc.de/blulife/blog/{userId}{/tail*}',
    ],
  },
  {
    key: 'blog',
    main: '{scheme}://bluray-disc.de/blulife/blog/{user}',
    aliases: ['{scheme}://bluray-disc.de/blulife/blog/{user}{/tail*}'],
  },
  {
    key: 'home',
    main: '{scheme}://bluray-disc.de/',
    aliases: ['{scheme}://bluray-disc.de{/tail*}'],
  },
])

export const blurayDisc = definePageUrls(pages, {
  checks,
  lenient: { trailingSlash: true, valueCase: ['user'] },
})
