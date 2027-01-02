import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { hosts } from '../pages/savane.js'

const feeds = feedRows([
  { key: 'news', main: '{scheme}://{host}/news/atom.php?group={project}' },
  { key: 'news', main: '{scheme}://{host}/news/atom.php?group_id={projectId}' },
])

export const savane = defineFeedUrls('savane', feeds, {
  hosts,
  lenient: { valueCase: ['project'] },
  isQueryKept: false,
})
