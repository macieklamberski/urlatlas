import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { digitsRegex } from '../utils/urls.js'

const hosts = { exact: ['launchpad.net', 'bugs.launchpad.net', 'code.launchpad.net'] }

// A bug id is digits.
const checks = { bugId: digitsRegex }

// Launchpad advertises its feeds over http, and the http URLs redirect to https.
const feeds = feedRows([
  {
    key: 'project-announcements',
    main: 'http://feeds.launchpad.net/{project}/announcements.atom',
  },
  { key: 'announcements', main: 'http://feeds.launchpad.net/announcements.atom' },
  {
    key: 'package-bugs',
    main: 'http://feeds.launchpad.net/{distribution}/+source/{sourcePackage}/latest-bugs.atom',
  },
  // The site-wide bugs feed sits where a project named `bugs` would, so it comes first.
  { key: 'bugs', main: 'http://feeds.launchpad.net/bugs/latest-bugs.atom' },
  { key: 'person-bugs', main: 'http://feeds.launchpad.net/~{username}/latest-bugs.atom' },
  { key: 'project-bugs', main: 'http://feeds.launchpad.net/{project}/latest-bugs.atom' },
  { key: 'bug', main: 'http://feeds.launchpad.net/bugs/{bugId}/bug.atom' },
  {
    key: 'branch',
    main: 'http://feeds.launchpad.net/~{owner}/{distribution}/{series}/{sourcePackage}/{branch}/branch.atom',
  },
  {
    key: 'branch',
    main: 'http://feeds.launchpad.net/~{owner}/{project}/{branch}/branch.atom',
  },
  {
    key: 'person-branches',
    main: 'http://feeds.launchpad.net/~{username}/branches.atom',
  },
  { key: 'project-branches', main: 'http://feeds.launchpad.net/{project}/branches.atom' },
  {
    key: 'person-revisions',
    main: 'http://feeds.launchpad.net/~{username}/revisions.atom',
  },
  {
    key: 'project-revisions',
    main: 'http://feeds.launchpad.net/{project}/revisions.atom',
  },
])

const pages = pageRows([])

export const launchpad = {
  hosts,
  feeds: defineFeedUrls('launchpad', feeds, { checks }),
  pages: definePageUrls(pages, { checks }),
} satisfies Platform
