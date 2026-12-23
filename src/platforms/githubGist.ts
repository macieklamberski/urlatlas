import { githubGist as feeds } from '../feeds/githubGist.js'
import { hosts, githubGist as pages } from '../pages/githubGist.js'
import { definePlatform } from '../utils/platforms.js'

export const githubGist = definePlatform({
  hosts,
  feeds,
  pages,
  // Every Gist feed links the GitHub blog.
  placeholderSites: ['https://github.blog/'],
})
