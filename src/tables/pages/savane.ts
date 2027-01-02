import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

// Each of the two Savannah hosts redirects to the other for a project that is there.
export const hosts = {
  exact: ['savannah.gnu.org', 'savannah.nongnu.org', 'puszcza.gnu.org.ua'],
}

// The pages of a project's tools, as its news and its bugs, name the project in the query.
const pages = urlRows([
  {
    key: 'project',
    main: '{scheme}://{host}/projects/{project}',
    aliases: [
      '{scheme}://{host}/projects/{project}{/tail*}',
      '{scheme}://{host}/p/{project}',
      '{scheme}://{host}/{tool}/?group={project}',
      '{scheme}://{host}/{tool}/{script}?group={project}',
    ],
  },
  {
    key: 'project',
    main: '{scheme}://{host}/news/?group_id={projectId}',
    aliases: ['{scheme}://{host}/news/atom.php?group_id={projectId}'],
  },
])

export const savane = definePageUrls(pages, { hosts, lenient: { trailingSlash: true } })
