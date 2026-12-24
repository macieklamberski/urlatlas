import { githubGist as feeds } from '../tables/feeds/githubGist.js'
import { hosts, githubGist as pages } from '../tables/pages/githubGist.js'
import { definePlatform } from '../utils/platforms.js'

export const githubGist = definePlatform({
  hosts,
  feeds,
  pages,
  // Every Gist feed links the GitHub blog.
  placeholderSites: ['https://github.blog/'],
})
