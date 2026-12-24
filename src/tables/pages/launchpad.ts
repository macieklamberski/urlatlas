import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'
import { digitsRegex } from '../../utils/urls.js'

export const hosts = { exact: ['launchpad.net', 'bugs.launchpad.net', 'code.launchpad.net'] }

export const checks = { bugId: digitsRegex }

// A segment that opens with `+` is a route, and one that opens with `~` a person, so neither is
// a project or a distribution.
const pillarRegex = /^[^+~].*$/
export const nameRegex = /^[^+].*$/

// Launchpad serves its main site, Bugs and Code on separate hosts, and each answers with its own
// feeds for the same person or project, so each host's pages take their own keys. A bug sits
// behind `+bug` up to four segments deep, or behind a first `bugs`, on the main and Bugs hosts.
// Code has no site-wide page, and a Bazaar branch sits three or five segments behind its owner.
const pages = urlRows([
  { key: 'home', main: '{scheme}://launchpad.net' },
  { key: 'bugsHome', main: '{scheme}://bugs.launchpad.net' },
  {
    key: 'bug',
    main: '{scheme}://launchpad.net/bugs/{bugId}{/tail*}',
    aliases: [
      '{scheme}://launchpad.net/+bug/{bugId}{/tail*}',
      '{scheme}://launchpad.net/{a}/+bug/{bugId}{/tail*}',
      '{scheme}://launchpad.net/{a}/{b}/+bug/{bugId}{/tail*}',
      '{scheme}://launchpad.net/{a}/{b}/{c}/+bug/{bugId}{/tail*}',
      '{scheme}://launchpad.net/{a}/{b}/{c}/{d}/+bug/{bugId}{/tail*}',
      '{scheme}://bugs.launchpad.net/bugs/{bugId}{/tail*}',
      '{scheme}://bugs.launchpad.net/+bug/{bugId}{/tail*}',
      '{scheme}://bugs.launchpad.net/{a}/+bug/{bugId}{/tail*}',
      '{scheme}://bugs.launchpad.net/{a}/{b}/+bug/{bugId}{/tail*}',
      '{scheme}://bugs.launchpad.net/{a}/{b}/{c}/+bug/{bugId}{/tail*}',
      '{scheme}://bugs.launchpad.net/{a}/{b}/{c}/{d}/+bug/{bugId}{/tail*}',
    ],
  },
  { key: 'person', main: '{scheme}://launchpad.net/~{username}' },
  { key: 'bugsPerson', main: '{scheme}://bugs.launchpad.net/~{username}' },
  { key: 'codePerson', main: '{scheme}://code.launchpad.net/~{username}' },
  {
    key: 'branch',
    main: '{scheme}://code.launchpad.net/~{owner}/{distribution}/{series}/{sourcePackage}/{branch}',
    checks: {
      distribution: nameRegex,
      series: nameRegex,
      sourcePackage: nameRegex,
      branch: nameRegex,
    },
  },
  {
    key: 'branch',
    main: '{scheme}://code.launchpad.net/~{owner}/{project}/{branch}',
    checks: { project: nameRegex, branch: nameRegex },
  },
  { key: 'project', main: '{scheme}://launchpad.net/{project}', checks: { project: pillarRegex } },
  {
    key: 'bugsProject',
    main: '{scheme}://bugs.launchpad.net/{project}',
    checks: { project: pillarRegex },
  },
  {
    key: 'codeProject',
    main: '{scheme}://code.launchpad.net/{project}',
    checks: { project: pillarRegex },
  },
  {
    key: 'sourcePackage',
    main: '{scheme}://launchpad.net/{distribution}/+source/{sourcePackage}',
    aliases: ['{scheme}://bugs.launchpad.net/{distribution}/+source/{sourcePackage}'],
    checks: { distribution: pillarRegex },
  },
])

export const launchpad = definePageUrls(pages, {
  checks,
  lenient: { textCase: true, trailingSlash: true },
})
