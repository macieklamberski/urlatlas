import { definePageUrls } from '../utils/pages.js'
import { urlRows } from '../utils/rows.js'
import { digitsRegex } from '../utils/urls.js'

export const hosts = { exact: ['launchpad.net', 'bugs.launchpad.net', 'code.launchpad.net'] }

export const checks = { bugId: digitsRegex }

// A segment that opens with `+` is a route, and one that opens with `~` a person, so neither is
// a project or a distribution.
const pillarRegex = /^[^+~].*$/
const nameRegex = /^[^+].*$/

// Launchpad serves its main site, Bugs and Code on separate hosts, and each answers with its own
// feeds for the same person or project, so each host's pages take their own keys. A bug sits
// behind `+bug` up to four segments deep, or behind a first `bugs`, on the main and Bugs hosts.
// Code has no site-wide page, and a Bazaar branch sits three or five segments behind its owner.
const pages = urlRows([
  { key: 'home', main: 'https://launchpad.net' },
  { key: 'bugsHome', main: 'https://bugs.launchpad.net' },
  {
    key: 'bug',
    main: 'https://launchpad.net/bugs/{bugId}{/tail*}',
    aliases: [
      'https://launchpad.net/+bug/{bugId}{/tail*}',
      'https://launchpad.net/{a}/+bug/{bugId}{/tail*}',
      'https://launchpad.net/{a}/{b}/+bug/{bugId}{/tail*}',
      'https://launchpad.net/{a}/{b}/{c}/+bug/{bugId}{/tail*}',
      'https://launchpad.net/{a}/{b}/{c}/{d}/+bug/{bugId}{/tail*}',
      'https://bugs.launchpad.net/bugs/{bugId}{/tail*}',
      'https://bugs.launchpad.net/+bug/{bugId}{/tail*}',
      'https://bugs.launchpad.net/{a}/+bug/{bugId}{/tail*}',
      'https://bugs.launchpad.net/{a}/{b}/+bug/{bugId}{/tail*}',
      'https://bugs.launchpad.net/{a}/{b}/{c}/+bug/{bugId}{/tail*}',
      'https://bugs.launchpad.net/{a}/{b}/{c}/{d}/+bug/{bugId}{/tail*}',
    ],
  },
  { key: 'person', main: 'https://launchpad.net/~{username}' },
  { key: 'bugsPerson', main: 'https://bugs.launchpad.net/~{username}' },
  { key: 'codePerson', main: 'https://code.launchpad.net/~{username}' },
  {
    key: 'branch',
    main: 'https://code.launchpad.net/~{owner}/{distribution}/{series}/{sourcePackage}/{branch}',
    checks: {
      distribution: nameRegex,
      series: nameRegex,
      sourcePackage: nameRegex,
      branch: nameRegex,
    },
  },
  {
    key: 'branch',
    main: 'https://code.launchpad.net/~{owner}/{project}/{branch}',
    checks: { project: nameRegex, branch: nameRegex },
  },
  { key: 'project', main: 'https://launchpad.net/{project}', checks: { project: pillarRegex } },
  {
    key: 'bugsProject',
    main: 'https://bugs.launchpad.net/{project}',
    checks: { project: pillarRegex },
  },
  {
    key: 'codeProject',
    main: 'https://code.launchpad.net/{project}',
    checks: { project: pillarRegex },
  },
  {
    key: 'sourcePackage',
    main: 'https://launchpad.net/{distribution}/+source/{sourcePackage}',
    aliases: ['https://bugs.launchpad.net/{distribution}/+source/{sourcePackage}'],
    checks: { distribution: pillarRegex },
  },
])

export const launchpad = definePageUrls(pages, {
  checks,
  lenient: { textCase: true, trailingSlash: true },
})
