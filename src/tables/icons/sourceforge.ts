import { isString } from 'trousse'
import type { UrlValues } from 'urlmason'
import { defineIconUrls, withIconBuildHooks } from '../../utils/icons.js'
import { iconRows } from '../../utils/rows.js'

const icons = iconRows([
  // A user without an avatar is redirected to the stock one.
  {
    key: 'image',
    main: '{scheme}://a.fsdn.com/con/images/sandiego/icons/default-avatar.png',
    isPlaceholder: true,
  },
  { key: 'user', main: '{scheme}://a.fsdn.com/allura/u/{user}/user_icon' },
  {
    key: 'user-tool',
    main: '{scheme}://a.fsdn.com/allura/u/{user}/user_icon',
    isBuildOnly: true,
  },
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
  // The owner's feeds show the owner's image.
  { key: 'activity', main: '{scheme}://a.fsdn.com/allura/p/{project}/icon', isBuildOnly: true },
  // A mirror repo keeps its icon under /mirror/, and /p/ answers 404 for it.
  {
    key: 'activity',
    variant: 'mirror',
    main: '{scheme}://a.fsdn.com/allura/mirror/{project}/icon',
    isBuildOnly: true,
  },
  { key: 'project-feed', main: '{scheme}://a.fsdn.com/allura/p/{project}/icon', isBuildOnly: true },
  { key: 'files-folder', main: '{scheme}://a.fsdn.com/allura/p/{project}/icon', isBuildOnly: true },
  { key: 'news', main: '{scheme}://a.fsdn.com/allura/p/{project}/icon', isBuildOnly: true },
  { key: 'discussion', main: '{scheme}://a.fsdn.com/allura/p/{project}/icon', isBuildOnly: true },
  { key: 'bugs', main: '{scheme}://a.fsdn.com/allura/p/{project}/icon', isBuildOnly: true },
  {
    key: 'discussion-forum',
    main: '{scheme}://a.fsdn.com/allura/p/{project}/icon',
    isBuildOnly: true,
  },
])

// The image host answers 404 to a user or project name in another letter case.
const getOwnerValues = (values: UrlValues): UrlValues => {
  const { project, user } = values

  return {
    ...values,
    ...(isString(project) && { project: project.toLowerCase() }),
    ...(isString(user) && { user: user.toLowerCase() }),
  }
}

export const sourceforge = withIconBuildHooks(defineIconUrls(icons), {
  values: getOwnerValues,
})
