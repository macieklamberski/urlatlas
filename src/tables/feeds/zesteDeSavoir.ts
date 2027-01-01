import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { digitsRegex } from '../../utils/urls.js'
import { hosts } from '../pages/zesteDeSavoir.js'

const checks = { tagId: digitsRegex, forumId: digitsRegex }

const feeds = feedRows([
  {
    key: 'tag-topics',
    main: '{scheme}://zestedesavoir.com/forums/flux/sujets/rss/?tag={tagId}',
    format: 'rss',
  },
  {
    key: 'tag-topics',
    main: '{scheme}://zestedesavoir.com/forums/flux/sujets/atom/?tag={tagId}',
    format: 'atom',
  },
  {
    key: 'tag-posts',
    main: '{scheme}://zestedesavoir.com/forums/flux/messages/rss/?tag={tagId}',
    format: 'rss',
  },
  {
    key: 'tag-posts',
    main: '{scheme}://zestedesavoir.com/forums/flux/messages/atom/?tag={tagId}',
    format: 'atom',
  },
  {
    key: 'forum-topics',
    main: '{scheme}://zestedesavoir.com/forums/flux/sujets/rss/?forum={forumId}',
    format: 'rss',
  },
  {
    key: 'forum-topics',
    main: '{scheme}://zestedesavoir.com/forums/flux/sujets/atom/?forum={forumId}',
    format: 'atom',
  },
  {
    key: 'forum-posts',
    main: '{scheme}://zestedesavoir.com/forums/flux/messages/rss/?forum={forumId}',
    format: 'rss',
  },
  {
    key: 'forum-posts',
    main: '{scheme}://zestedesavoir.com/forums/flux/messages/atom/?forum={forumId}',
    format: 'atom',
  },
  { key: 'topics', main: '{scheme}://zestedesavoir.com/forums/flux/sujets/rss/', format: 'rss' },
  { key: 'topics', main: '{scheme}://zestedesavoir.com/forums/flux/sujets/atom/', format: 'atom' },
  { key: 'posts', main: '{scheme}://zestedesavoir.com/forums/flux/messages/rss/', format: 'rss' },
  { key: 'posts', main: '{scheme}://zestedesavoir.com/forums/flux/messages/atom/', format: 'atom' },
  { key: 'articles', main: '{scheme}://zestedesavoir.com/articles/flux/rss/', format: 'rss' },
  { key: 'articles', main: '{scheme}://zestedesavoir.com/articles/flux/atom/', format: 'atom' },
  { key: 'tutorials', main: '{scheme}://zestedesavoir.com/tutoriels/flux/rss/', format: 'rss' },
  { key: 'tutorials', main: '{scheme}://zestedesavoir.com/tutoriels/flux/atom/', format: 'atom' },
  { key: 'opinions', main: '{scheme}://zestedesavoir.com/billets/flux/rss/', format: 'rss' },
  { key: 'opinions', main: '{scheme}://zestedesavoir.com/billets/flux/atom/', format: 'atom' },
])

export const zesteDeSavoir = defineFeedUrls('zeste-de-savoir', feeds, {
  hosts,
  checks,
  lenient: { trailingSlash: true },
})
