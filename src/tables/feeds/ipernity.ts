import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { checks, hosts } from '../pages/ipernity.js'

// A feed is Atom unless its URL asks for RSS. A page links its feed on the www host without a
// format and on the API host with one.
const feeds = feedRows([
  {
    key: 'photos',
    main: '{scheme}://www.ipernity.com/feed/doc?user_id={user}&format=rss',
    aliases: ['{scheme}://api.ipernity.com/feed/doc?user_id={user}&format=rss'],
    format: 'rss',
  },
  {
    key: 'photos',
    main: '{scheme}://www.ipernity.com/feed/doc?user_id={user}',
    aliases: [
      '{scheme}://www.ipernity.com/feed/doc?user_id={user}&format=atom',
      '{scheme}://api.ipernity.com/feed/doc?user_id={user}',
      '{scheme}://api.ipernity.com/feed/doc?user_id={user}&format=atom',
    ],
    format: 'atom',
  },
  {
    key: 'group',
    main: '{scheme}://www.ipernity.com/feed/doc?group_id={group}&format=rss',
    aliases: ['{scheme}://api.ipernity.com/feed/doc?group_id={group}&format=rss'],
    format: 'rss',
  },
  {
    key: 'group',
    main: '{scheme}://www.ipernity.com/feed/doc?group_id={group}',
    aliases: [
      '{scheme}://www.ipernity.com/feed/doc?group_id={group}&format=atom',
      '{scheme}://api.ipernity.com/feed/doc?group_id={group}',
      '{scheme}://api.ipernity.com/feed/doc?group_id={group}&format=atom',
    ],
    format: 'atom',
  },
  {
    key: 'album',
    main: '{scheme}://www.ipernity.com/feed/doc?album_id={albumId}&format=rss',
    aliases: ['{scheme}://api.ipernity.com/feed/doc?album_id={albumId}&format=rss'],
    format: 'rss',
  },
  {
    key: 'album',
    main: '{scheme}://www.ipernity.com/feed/doc?album_id={albumId}',
    aliases: [
      '{scheme}://www.ipernity.com/feed/doc?album_id={albumId}&format=atom',
      '{scheme}://api.ipernity.com/feed/doc?album_id={albumId}',
      '{scheme}://api.ipernity.com/feed/doc?album_id={albumId}&format=atom',
    ],
    format: 'atom',
  },
  {
    key: 'group-topics',
    main: '{scheme}://www.ipernity.com/feed/topic?group_id={group}&format=rss',
    aliases: ['{scheme}://api.ipernity.com/feed/topic?group_id={group}&format=rss'],
    format: 'rss',
  },
  {
    key: 'group-topics',
    main: '{scheme}://www.ipernity.com/feed/topic?group_id={group}',
    aliases: [
      '{scheme}://www.ipernity.com/feed/topic?group_id={group}&format=atom',
      '{scheme}://api.ipernity.com/feed/topic?group_id={group}',
      '{scheme}://api.ipernity.com/feed/topic?group_id={group}&format=atom',
    ],
    format: 'atom',
  },
  {
    key: 'articles',
    main: '{scheme}://www.ipernity.com/feed/post?user_id={user}&format=rss',
    aliases: ['{scheme}://api.ipernity.com/feed/post?user_id={user}&format=rss'],
    format: 'rss',
  },
  {
    key: 'articles',
    main: '{scheme}://www.ipernity.com/feed/post?user_id={user}',
    aliases: [
      '{scheme}://www.ipernity.com/feed/post?user_id={user}&format=atom',
      '{scheme}://api.ipernity.com/feed/post?user_id={user}',
      '{scheme}://api.ipernity.com/feed/post?user_id={user}&format=atom',
    ],
    format: 'atom',
  },
  {
    key: 'photo-comments',
    main: '{scheme}://www.ipernity.com/feed/comments?doc_id={photoId}&format=rss',
    aliases: ['{scheme}://api.ipernity.com/feed/comments?doc_id={photoId}&format=rss'],
    format: 'rss',
  },
  {
    key: 'photo-comments',
    main: '{scheme}://www.ipernity.com/feed/comments?doc_id={photoId}',
    aliases: [
      '{scheme}://www.ipernity.com/feed/comments?doc_id={photoId}&format=atom',
      '{scheme}://api.ipernity.com/feed/comments?doc_id={photoId}',
      '{scheme}://api.ipernity.com/feed/comments?doc_id={photoId}&format=atom',
    ],
    format: 'atom',
  },
  {
    key: 'article-comments',
    main: '{scheme}://www.ipernity.com/feed/comments?post_id={articleId}&format=rss',
    aliases: ['{scheme}://api.ipernity.com/feed/comments?post_id={articleId}&format=rss'],
    format: 'rss',
  },
  {
    key: 'article-comments',
    main: '{scheme}://www.ipernity.com/feed/comments?post_id={articleId}',
    aliases: [
      '{scheme}://www.ipernity.com/feed/comments?post_id={articleId}&format=atom',
      '{scheme}://api.ipernity.com/feed/comments?post_id={articleId}',
      '{scheme}://api.ipernity.com/feed/comments?post_id={articleId}&format=atom',
    ],
    format: 'atom',
  },
  {
    key: 'topic-comments',
    main: '{scheme}://www.ipernity.com/feed/comments?topic_id={topicId}&format=rss',
    aliases: ['{scheme}://api.ipernity.com/feed/comments?topic_id={topicId}&format=rss'],
    format: 'rss',
  },
  {
    key: 'topic-comments',
    main: '{scheme}://www.ipernity.com/feed/comments?topic_id={topicId}',
    aliases: [
      '{scheme}://www.ipernity.com/feed/comments?topic_id={topicId}&format=atom',
      '{scheme}://api.ipernity.com/feed/comments?topic_id={topicId}',
      '{scheme}://api.ipernity.com/feed/comments?topic_id={topicId}&format=atom',
    ],
    format: 'atom',
  },
  {
    key: 'all-photos',
    main: '{scheme}://www.ipernity.com/feed/doc?format=rss',
    aliases: ['{scheme}://api.ipernity.com/feed/doc?format=rss'],
    format: 'rss',
  },
  {
    key: 'all-photos',
    main: '{scheme}://www.ipernity.com/feed/doc',
    aliases: [
      '{scheme}://www.ipernity.com/feed/doc?format=atom',
      '{scheme}://api.ipernity.com/feed/doc',
      '{scheme}://api.ipernity.com/feed/doc?format=atom',
    ],
    format: 'atom',
  },
  {
    key: 'all-articles',
    main: '{scheme}://www.ipernity.com/feed/post?format=rss',
    aliases: ['{scheme}://api.ipernity.com/feed/post?format=rss'],
    format: 'rss',
  },
  {
    key: 'all-articles',
    main: '{scheme}://www.ipernity.com/feed/post',
    aliases: [
      '{scheme}://www.ipernity.com/feed/post?format=atom',
      '{scheme}://api.ipernity.com/feed/post',
      '{scheme}://api.ipernity.com/feed/post?format=atom',
    ],
    format: 'atom',
  },
])

export const ipernity = defineFeedUrls('ipernity', feeds, { hosts, checks })
