import { isString } from 'trousse'
import type { UrlValues } from 'urlmason'
import { defineIconUrls, withIconBuildHooks } from '../../utils/icons.js'
import { iconRows } from '../../utils/rows.js'
import { nameRegex } from '../pages/launchpad.js'

// Each route redirects to the image on launchpadlibrarian.net, and answers 404 for an unknown
// name. The API answers 403 to a browser user agent. Bugs and Code show the same person and
// project as the main site.
const icons = iconRows([
  { key: 'person', main: '{scheme}://api.launchpad.net/devel/~{username}/mugshot' },
  { key: 'bugsPerson', main: '{scheme}://api.launchpad.net/devel/~{username}/mugshot' },
  { key: 'codePerson', main: '{scheme}://api.launchpad.net/devel/~{username}/mugshot' },
  { key: 'project', main: '{scheme}://api.launchpad.net/devel/{project}/logo' },
  { key: 'bugsProject', main: '{scheme}://api.launchpad.net/devel/{project}/logo' },
  { key: 'codeProject', main: '{scheme}://api.launchpad.net/devel/{project}/logo' },
  // A source package, its bugs and a branch show the logo of the distribution or project they
  // belong to.
  {
    key: 'sourcePackage',
    main: '{scheme}://api.launchpad.net/devel/{distribution}/logo',
    isBuildOnly: true,
  },
  {
    key: 'package-bugs',
    main: '{scheme}://api.launchpad.net/devel/{distribution}/logo',
    isBuildOnly: true,
  },
  {
    key: 'branch',
    main: '{scheme}://api.launchpad.net/devel/{distribution}/logo',
    isBuildOnly: true,
  },
  {
    key: 'branch',
    main: '{scheme}://api.launchpad.net/devel/{project}/logo',
    isBuildOnly: true,
    checks: { project: nameRegex },
  },
  // A personal branch sits under `+junk` in place of a project, and shows its owner's image.
  {
    key: 'branch',
    main: '{scheme}://api.launchpad.net/devel/~{owner}/mugshot',
    isBuildOnly: true,
  },
  // The owner's feeds show the owner's image.
  {
    key: 'project-announcements',
    main: '{scheme}://api.launchpad.net/devel/{project}/logo',
    isBuildOnly: true,
  },
  {
    key: 'person-bugs',
    main: '{scheme}://api.launchpad.net/devel/~{username}/mugshot',
    isBuildOnly: true,
  },
  {
    key: 'project-bugs',
    main: '{scheme}://api.launchpad.net/devel/{project}/logo',
    isBuildOnly: true,
  },
  {
    key: 'person-branches',
    main: '{scheme}://api.launchpad.net/devel/~{username}/mugshot',
    isBuildOnly: true,
  },
  {
    key: 'project-branches',
    main: '{scheme}://api.launchpad.net/devel/{project}/logo',
    isBuildOnly: true,
  },
  {
    key: 'person-revisions',
    main: '{scheme}://api.launchpad.net/devel/~{username}/mugshot',
    isBuildOnly: true,
  },
  {
    key: 'project-revisions',
    main: '{scheme}://api.launchpad.net/devel/{project}/logo',
    isBuildOnly: true,
  },
])

// A person's name is lowercase in the API, which answers 404 to another letter case. A project
// keeps its name as written.
const getPersonValues = (values: UrlValues): UrlValues => {
  if (!isString(values.username)) {
    return values
  }

  return { ...values, username: values.username.toLowerCase() }
}

export const launchpad = withIconBuildHooks(defineIconUrls(icons), {
  values: getPersonValues,
})
