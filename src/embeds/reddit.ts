import { defineEmbedUrls } from '../utils/embeds.js'
import { embedRows } from '../utils/rows.js'

// The player serves on embed.reddit.com, and every other host answers 301 to the post page on
// www.reddit.com or serves it, so a post page reads as the player of the post it names.
const embedHosts = {
  exact: [
    'reddit.com',
    'www.reddit.com',
    'old.reddit.com',
    'new.reddit.com',
    'embed.reddit.com',
    'www.redditmedia.com',
  ],
}

// The player takes the whole permalink, the subreddit or account in front of the post: the post id
// alone answers the not-found shell. A comment's permalink writes `/comment/{commentId}/` in place
// of the title slug, and the player serves both. The player answers only `/user/`, so `/u/` is
// read as its alias. A slug is dropped, and so is every query parameter. A post or a comment links
// its author's profile, `/user/{username}/`.
const embeds = embedRows([
  {
    key: 'comment',
    main: 'https://embed.reddit.com/r/{subreddit}/comments/{postId}/comment/{commentId}/',
    aliases: [
      '{scheme}://{host}/r/{subreddit}/comments/{postId}/comment/{commentId}/',
      '{scheme}://{host}/r/{subreddit}/comments/{postId}/{slug}/{commentId}/',
    ],
    page: { main: 'https://www.reddit.com/r/{subreddit}/comments/{postId}/comment/{commentId}/' },
    profile: { main: 'https://www.reddit.com/user/{username}/' },
  },
  {
    key: 'comment',
    main: 'https://embed.reddit.com/user/{username}/comments/{postId}/comment/{commentId}/',
    aliases: [
      '{scheme}://{host}/user/{username}/comments/{postId}/comment/{commentId}/',
      '{scheme}://{host}/user/{username}/comments/{postId}/{slug}/{commentId}/',
      '{scheme}://{host}/u/{username}/comments/{postId}/comment/{commentId}/',
      '{scheme}://{host}/u/{username}/comments/{postId}/{slug}/{commentId}/',
    ],
    page: { main: 'https://www.reddit.com/user/{username}/comments/{postId}/comment/{commentId}/' },
    profile: { main: 'https://www.reddit.com/user/{username}/' },
  },
  {
    key: 'post',
    main: 'https://embed.reddit.com/r/{subreddit}/comments/{postId}/',
    aliases: [
      '{scheme}://{host}/r/{subreddit}/comments/{postId}/',
      '{scheme}://{host}/r/{subreddit}/comments/{postId}/{slug}/',
    ],
    page: { main: 'https://www.reddit.com/r/{subreddit}/comments/{postId}/' },
    profile: { main: 'https://www.reddit.com/user/{username}/' },
  },
  {
    key: 'post',
    main: 'https://embed.reddit.com/user/{username}/comments/{postId}/',
    aliases: [
      '{scheme}://{host}/user/{username}/comments/{postId}/',
      '{scheme}://{host}/user/{username}/comments/{postId}/{slug}/',
      '{scheme}://{host}/u/{username}/comments/{postId}/',
      '{scheme}://{host}/u/{username}/comments/{postId}/{slug}/',
    ],
    page: { main: 'https://www.reddit.com/user/{username}/comments/{postId}/' },
    profile: { main: 'https://www.reddit.com/user/{username}/' },
  },
  {
    key: 'subreddit',
    main: 'https://embed.reddit.com/r/{subreddit}/',
    aliases: ['{scheme}://{host}/r/{subreddit}/'],
    page: { main: 'https://www.reddit.com/r/{subreddit}/' },
  },
])

const embedOptions = {
  hosts: embedHosts,
  isQueryKept: false,
  lenient: { trailingSlash: true },
}

export const reddit = defineEmbedUrls(embeds, embedOptions)
