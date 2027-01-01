import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'
import { digitsRegex, dotlessRegex } from '../../utils/urls.js'

// A topic ends in its id, or in a slug after the id, and one outside a shared blog names no blog.
// A dotted segment after `/blog/` is a topic, never a blog.
const pages = urlRows([
  {
    key: 'topic',
    main: '{scheme}://{host}/blog/{blog}/{topicId}.html',
    aliases: ['{scheme}://{host}/blog/{blog}/{topicId}/{slug}.html'],
  },
  { key: 'topic', main: '{scheme}://{host}/blog/{topicId}.html' },
  { key: 'blog', main: '{scheme}://{host}/blog/{blog}{/tail*}' },
  { key: 'user', main: '{scheme}://{host}/profile/{username}{/tail*}' },
  { key: 'tag', main: '{scheme}://{host}/tag/{tag}{/tail*}' },
  { key: 'home', main: '{scheme}://{host}{/tail*}' },
])

export const livestreet = definePageUrls(pages, {
  checks: { topicId: digitsRegex, blog: dotlessRegex },
  lenient: { textCase: true },
})
