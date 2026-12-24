import { defineEmbedUrls } from '../../utils/embeds.js'
import { embedRows } from '../../utils/rows.js'
import { dotlessRegex } from '../../utils/urls.js'

// The host serves files too, and no project slug holds a dot.
const checks = { id: dotlessRegex }

// `embed=1` opens the project's page as the embed view. The retired `/run/{id}` answers 404, and
// the same project plays on `/edit/{id}`. `/github/{owner}/{repo}` opens a GitHub repository the
// same way, with any ref and folder behind it as `tree/{ref}/{folder}`. The page answers 301 from
// www, from a trailing slash and from http, and 404 from its route word in capitals. `file` names
// the file the editor opens on, once per tab, `initialpath` the path the preview loads and
// `startScript` the script it runs.
const embeds = embedRows([
  {
    key: 'project',
    main: 'https://stackblitz.com/edit/{id}?embed=1{&file,initialpath,startScript}',
    aliases: [
      'https://stackblitz.com/edit/{id}{?file,initialpath,startScript}',
      'https://stackblitz.com/run/{id}{?file,initialpath,startScript}',
    ],
    page: { main: 'https://stackblitz.com/edit/{id}' },
  },
  {
    key: 'github',
    main: 'https://stackblitz.com/github/{owner}/{repo}{/path*}?embed=1{&file,initialpath,startScript}',
    aliases: [
      'https://stackblitz.com/github/{owner}/{repo}{/path*}{?file,initialpath,startScript}',
    ],
    page: { main: 'https://stackblitz.com/github/{owner}/{repo}{/path*}' },
  },
  {
    key: 'github',
    main: 'https://stackblitz.com/github/{owner}/{repo}?embed=1{&file,initialpath,startScript}',
    aliases: ['https://stackblitz.com/github/{owner}/{repo}{?file,initialpath,startScript}'],
    page: { main: 'https://stackblitz.com/github/{owner}/{repo}' },
  },
])

const embedOptions = {
  checks,
  isQueryKept: false,
  lenient: { ampersandEntity: true, hostWww: true, textCase: true, trailingSlash: true },
}

export const stackblitz = defineEmbedUrls(embeds, embedOptions)
