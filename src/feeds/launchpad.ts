import { checks } from '../pages/launchpad.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows } from '../utils/rows.js'

// Launchpad advertises its feeds over http, and the http URLs redirect to https.
const feeds = feedRows([
  {
    key: 'project-announcements',
    main: '{scheme}://feeds.launchpad.net/{project}/announcements.atom',
  },
  { key: 'announcements', main: '{scheme}://feeds.launchpad.net/announcements.atom' },
  {
    key: 'package-bugs',
    main: '{scheme}://feeds.launchpad.net/{distribution}/+source/{sourcePackage}/latest-bugs.atom',
  },
  // The site-wide bugs feed sits where a project named `bugs` would, so it comes first.
  { key: 'bugs', main: '{scheme}://feeds.launchpad.net/bugs/latest-bugs.atom' },
  { key: 'person-bugs', main: '{scheme}://feeds.launchpad.net/~{username}/latest-bugs.atom' },
  { key: 'project-bugs', main: '{scheme}://feeds.launchpad.net/{project}/latest-bugs.atom' },
  { key: 'bug', main: '{scheme}://feeds.launchpad.net/bugs/{bugId}/bug.atom' },
  {
    key: 'branch',
    main: '{scheme}://feeds.launchpad.net/~{owner}/{distribution}/{series}/{sourcePackage}/{branch}/branch.atom',
  },
  {
    key: 'branch',
    main: '{scheme}://feeds.launchpad.net/~{owner}/{project}/{branch}/branch.atom',
  },
  {
    key: 'person-branches',
    main: '{scheme}://feeds.launchpad.net/~{username}/branches.atom',
  },
  { key: 'project-branches', main: '{scheme}://feeds.launchpad.net/{project}/branches.atom' },
  {
    key: 'person-revisions',
    main: '{scheme}://feeds.launchpad.net/~{username}/revisions.atom',
  },
  {
    key: 'project-revisions',
    main: '{scheme}://feeds.launchpad.net/{project}/revisions.atom',
  },
])

export const launchpad = defineFeedUrls('launchpad', feeds, {
  checks,
  defaults: { scheme: 'http' },
})
