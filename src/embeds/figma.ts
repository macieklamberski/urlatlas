import { defineTable } from 'urlmason'
import { urlRows } from '../utils/rows.js'
import { alphanumericRegex, questionlessRegex } from '../utils/urls.js'

// The apex answers 301 onto www.
const pageHosts = { exact: ['www.figma.com'] }

// The community catalogue's `community/file/{id}` fills the same three segments as a file, with the
// key `file` for every file there is.
const isFileKind = (kind: string): boolean => {
  return kind !== 'community'
}

// The legacy player names the file by its page URL in `url=`, on figma.com with or without `www`.
const fileOriginRegex = /^https?:\/\/(?:www\.)?figma\.com$/
// A node id holds no `%`. One inside an encoded `url=` is escaped twice, `0%253A2`, and reads as
// `0%3A2`.
const nodeIdRegex = /^[^%]+$/

// A file key is base62, so a hyphenated slug in its place names no file. A file's name holds no
// `?`, which in `url=` starts the page URL's own query.
const checks = {
  kind: isFileKind,
  key: alphanumericRegex,
  name: questionlessRegex,
  'node-id': nodeIdRegex,
  fileOrigin: fileOriginRegex,
}

// The player is the file's path on `embed.figma.com`, under its kind, as `design`, `proto`,
// `board` or `deck`. `embed-host` makes the route a player at all, which without it answers 400,
// and names the site that frames it, `oembed` in Figma's oEmbed answer. The file's page names the
// same file. `node-id` names the frame the player opens on,
// `page-id` the page that holds it, `starting-point-node-id` the node a prototype's flow starts
// from and `version-id` the version. The host answers 404 from a trailing slash and from its kind
// in capitals. The legacy player, `www.figma.com/embed`, plays the page URL in `url=`, with the
// query that page carries, as `?node-id=` or the old share link's `?type=design&node-id=`.
const embeds = urlRows([
  {
    key: 'file',
    main: 'https://embed.figma.com/{kind}/{key}/{name}?embed-host=share{&node-id,page-id,starting-point-node-id,version-id}',
    aliases: [
      'https://embed.figma.com/{kind}/{key}/{name}?embed-host={embedHost}{&node-id,page-id,starting-point-node-id,version-id}',
      'https://embed.figma.com/{kind}/{key}/{name}{?node-id,page-id,starting-point-node-id,version-id}',
      '{scheme}://{host}/{kind}/{key}/{name}{?node-id,page-id,starting-point-node-id,version-id}',
      '{scheme}://{host}/embed?embed_host={embedHost}&url={fileOrigin}/{kind}/{key}/{name}?type={type}%26node-id={node-id}',
      '{scheme}://{host}/embed?embed_host={embedHost}&url={fileOrigin}/{kind}/{key}/{name}?node-id={node-id}',
      '{scheme}://{host}/embed?embed_host={embedHost}&url={fileOrigin}/{kind}/{key}/{name}',
    ],
  },
])

// A player keeps no parameter its rows do not name.
const embedOptions = {
  hosts: pageHosts,
  checks,
  isQueryKept: false,
  lenient: { ampersandEntity: true, hostWww: true },
}

export const figma = /* @__PURE__ */ defineTable(embeds, embedOptions)
