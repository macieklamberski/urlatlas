import { defineNestedEmbedUrls } from '../utils/embeds.js'
import { embedRows, urlRows } from '../utils/rows.js'
import { alphanumericRegex } from '../utils/urls.js'

// The apex answers 301 onto www.
const pageHosts = { exact: ['www.figma.com'] }

// The community catalogue's `community/file/{id}` fills the same three segments as a file, with the
// key `file` for every file there is.
const isFileKind = (kind: string): boolean => {
  return kind !== 'community'
}

// A file key is base62, so a hyphenated slug in its place names no file.
const checks = {
  kind: isFileKind,
  key: alphanumericRegex,
}

// The embed is the file's path on `embed.figma.com`, under its kind, as `design`, `proto`,
// `board` or `deck`. `embed-host` makes the route an embed at all, which without it answers 400,
// and names the site that frames it, `oembed` in Figma's oEmbed answer. The file's page names the
// same file. `node-id` names the frame the embed opens on,
// `page-id` the page that holds it, `starting-point-node-id` the node a prototype's flow starts
// from and `version-id` the version. The host answers 404 from a trailing slash and from its kind
// in capitals.
const embeds = embedRows([
  {
    key: 'file',
    main: 'https://embed.figma.com/{kind}/{key}/{name}?embed-host=share{&node-id,page-id,starting-point-node-id,version-id}',
    aliases: [
      'https://embed.figma.com/{kind}/{key}/{name}?embed-host={embedHost}{&node-id,page-id,starting-point-node-id,version-id}',
      'https://embed.figma.com/{kind}/{key}/{name}{?node-id,page-id,starting-point-node-id,version-id}',
      '{scheme}://{host}/{kind}/{key}/{name}{?node-id,page-id,starting-point-node-id,version-id}',
    ],
    page: 'https://www.figma.com/{kind}/{key}/{name}{?node-id,page-id,starting-point-node-id,version-id}',
  },
])

// The legacy embed, `www.figma.com/embed`, plays the page URL in `url=`, with whatever query that
// page carries, so it reads as that page.
const wrappers = urlRows([{ key: 'legacy', main: 'https://{host}/embed{?url}' }])

const embedOptions = {
  hosts: pageHosts,
  checks,
  isQueryKept: false,
  lenient: { ampersandEntity: true, hostWww: true },
}

export const figma = defineNestedEmbedUrls({
  param: 'url',
  wrappers,
  embeds,
  options: embedOptions,
})
