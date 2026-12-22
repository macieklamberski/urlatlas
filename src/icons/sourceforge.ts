import { defineIconUrls } from '../utils/icons.js'
import { iconRows } from '../utils/rows.js'

const icons = iconRows([
  { key: 'project', main: '{scheme}://a.fsdn.com/allura/p/{project}/icon' },
  // A project's files, forums and tools show the project's icon.
  {
    key: 'files',
    main: '{scheme}://a.fsdn.com/allura/p/{project}/icon',
    isBuildOnly: true,
  },
  {
    key: 'forum',
    main: '{scheme}://a.fsdn.com/allura/p/{project}/icon',
    isBuildOnly: true,
  },
  {
    key: 'tool',
    main: '{scheme}://a.fsdn.com/allura/p/{project}/icon',
    isBuildOnly: true,
  },
  {
    key: 'tool-page',
    main: '{scheme}://a.fsdn.com/allura/p/{project}/icon',
    isBuildOnly: true,
  },
])

export const sourceforge = defineIconUrls(icons)
