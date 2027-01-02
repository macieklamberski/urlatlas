import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'

const feeds = feedRows([
  { key: 'project-files', main: '{scheme}://dev.cmsmadesimple.org/projects/{project}.rss' },
  { key: 'latest-files', main: '{scheme}://dev.cmsmadesimple.org/project/latest_files.rss' },
  {
    key: 'latest-projects',
    main: '{scheme}://dev.cmsmadesimple.org/project/latest_registrations.rss',
  },
])

export const cmsMadeSimpleForge = defineFeedUrls('cms-made-simple-forge', feeds, {
  lenient: { valueCase: ['project'] },
  isQueryKept: false,
})
