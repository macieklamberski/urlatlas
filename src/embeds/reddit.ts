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

// An s9e frame glues its settings onto the post ID behind a second `#`, where the ID ends.
const hashlessRegex = /^[^#]+$/

const checks = { postId: hashlessRegex }

// The player takes the whole permalink, the subreddit or account in front of the post: the post id
// alone answers the not-found shell. A comment's permalink writes `/comment/{commentId}/` in place
// of the title slug, and the player serves both. The player answers only `/user/`, so `/u/` is
// read as its alias. A slug is dropped, and so is every query parameter. A forum's s9e MediaEmbed
// frame names a subreddit's post in its fragment, with its own settings behind a second `#`.
const embeds = embedRows([
  {
    key: 'comment',
    main: 'https://embed.reddit.com/r/{subreddit}/comments/{postId}/comment/{commentId}/',
    aliases: [
      '{scheme}://{host}/r/{subreddit}/comments/{postId}/comment/{commentId}/',
      '{scheme}://{host}/r/{subreddit}/comments/{postId}/{slug}/{commentId}/',
    ],
    page: 'https://www.reddit.com/r/{subreddit}/comments/{postId}/comment/{commentId}/',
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
    page: 'https://www.reddit.com/user/{username}/comments/{postId}/comment/{commentId}/',
  },
  {
    key: 'post',
    main: 'https://embed.reddit.com/r/{subreddit}/comments/{postId}/',
    aliases: [
      '{scheme}://{host}/r/{subreddit}/comments/{postId}/',
      '{scheme}://{host}/r/{subreddit}/comments/{postId}/{slug}/',
      'https://s9e.github.io/iframe/2/reddit.min.html#{subreddit}/comments/{postId}',
      'https://s9e.github.io/iframe/2/reddit.min.html#{subreddit}/comments/{postId}#{+settings}',
    ],
    page: 'https://www.reddit.com/r/{subreddit}/comments/{postId}/',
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
    page: 'https://www.reddit.com/user/{username}/comments/{postId}/',
  },
  {
    key: 'subreddit',
    main: 'https://embed.reddit.com/r/{subreddit}/',
    aliases: ['{scheme}://{host}/r/{subreddit}/'],
    page: 'https://www.reddit.com/r/{subreddit}/',
  },
])

// An embed keeps no parameter its rows do not name.
const embedOptions = {
  hosts: embedHosts,
  checks,
  isQueryKept: false,
  lenient: { trailingSlash: true },
}

export const reddit = /* @__PURE__ */ defineEmbedUrls(embeds, embedOptions)
