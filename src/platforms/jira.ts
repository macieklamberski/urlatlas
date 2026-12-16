import { jira as feeds } from '../feeds/jira.js'
import { hosts, jira as pages } from '../pages/jira.js'
import { definePlatform } from '../utils/platforms.js'

export const jira = definePlatform({
  hosts,
  feeds,
  pages,
})
