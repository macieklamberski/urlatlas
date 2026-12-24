import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'
import { alphanumericOrHyphenRegex } from '../../utils/urls.js'

export const hosts = { tenant: ['newswire.com'] }

// A newsroom lists its items by beat, named in letters, digits and hyphens, and by content type,
// each the last segment of its feed. Any other page is the newsroom's.
const pages = urlRows([
  {
    key: 'beat',
    main: '{scheme}://{newsroom}.{domain}/browse/beat/{beat}',
    checks: { beat: alphanumericOrHyphenRegex },
  },
  { key: 'news', main: '{scheme}://{newsroom}.{domain}/browse/news' },
  { key: 'pr', main: '{scheme}://{newsroom}.{domain}/browse/pr' },
  { key: 'social', main: '{scheme}://{newsroom}.{domain}/browse/social' },
  { key: 'image', main: '{scheme}://{newsroom}.{domain}/browse/image' },
  { key: 'video', main: '{scheme}://{newsroom}.{domain}/browse/video' },
  { key: 'audio', main: '{scheme}://{newsroom}.{domain}/browse/audio' },
  { key: 'event', main: '{scheme}://{newsroom}.{domain}/browse/event' },
  { key: 'newsroom', main: '{scheme}://{newsroom}.{domain}{/tail*}' },
])

export const newswire = definePageUrls(pages, {
  hosts,
  lenient: { trailingSlash: true, textCase: true },
})
