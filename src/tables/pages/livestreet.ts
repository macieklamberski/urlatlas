import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'
import { digitsRegex, dotlessRegex } from '../../utils/urls.js'

const checks = { topicId: digitsRegex, blog: dotlessRegex }

// A topic ends in its id, or in a slug after the id, which answers 404 without the slug. A topic
// outside a shared blog names none, and a dotted segment after `/blog/` is a topic, never a blog.
// One site answers `/new/` and another `/index/new/`, each with 404 on the other.
const pages = urlRows([
  { key: 'topic', main: '{scheme}://{host}/blog/{blog}/{topicId}.html' },
  { key: 'topic', main: '{scheme}://{host}/blog/{blog}/{topicId}/{slug}.html' },
  { key: 'topic', main: '{scheme}://{host}/blog/{topicId}.html' },
  { key: 'topic', main: '{scheme}://{host}/blog/{topicId}/{slug}.html' },
  {
    key: 'blog',
    main: '{scheme}://{host}/blog/{blog}{/tail*}',
    aliases: ['{scheme}://{host}/rss/blog/{blog}/'],
  },
  {
    key: 'user',
    main: '{scheme}://{host}/profile/{username}{/tail*}',
    aliases: ['{scheme}://{host}/rss/personal_blog/{username}/'],
  },
  { key: 'user', main: '{scheme}://{host}/my/{username}{/tail*}' },
  {
    key: 'personal-blogs',
    main: '{scheme}://{host}/personal_blog{/tail*}',
    aliases: ['{scheme}://{host}/rss/personal_blog/'],
  },
  {
    key: 'comments',
    main: '{scheme}://{host}/comments{/tail*}',
    aliases: ['{scheme}://{host}/rss/allcomments/'],
  },
  { key: 'new-posts', main: '{scheme}://{host}/index/new{/tail*}' },
  { key: 'new-posts', main: '{scheme}://{host}/new{/tail*}' },
  {
    key: 'tag',
    main: '{scheme}://{host}/tag/{tag}{/tail*}',
    aliases: ['{scheme}://{host}/rss/tag/{tag}/'],
  },
  // The feed of a topic names no blog, and the feed of new posts fits either page of them.
  { key: 'topic', main: '{scheme}://{host}/rss/comments/{topicId}/' },
  { key: 'new-posts', main: '{scheme}://{host}/rss/new/' },
  { key: 'home', main: '{scheme}://{host}{/tail*}' },
])

export const livestreet = definePageUrls(pages, {
  checks,
  lenient: { textCase: true },
})
