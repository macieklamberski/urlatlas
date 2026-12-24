import { jira as feeds } from '../tables/feeds/jira.js'
import { hosts, jira as pages } from '../tables/pages/jira.js'
import { definePlatform } from '../utils/platforms.js'

export const jira = definePlatform({
  hosts,
  feeds,
  pages,
})
