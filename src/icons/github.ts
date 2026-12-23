import { defineIconUrls } from '../utils/icons.js'
import { iconRows } from '../utils/rows.js'

// Older avatars name a numbered avatar host, as `avatars3.githubusercontent.com`.
const avatarLabelRegex = /^avatars\d*$/

const checks = { label: avatarLabelRegex }

// An organization's discussions page names the organization `org`. By name, the avatar host serves
// a generic image for most organizations, so a name builds on `github.com`.
const icons = iconRows([
  {
    key: 'user',
    main: '{scheme}://avatars.githubusercontent.com/u/{id}',
    aliases: ['{scheme}://{label}.githubusercontent.com/u/{id}'],
    variant: 'id',
  },
  {
    key: 'user',
    main: '{scheme}://github.com/{owner}.png',
    aliases: ['{scheme}://avatars.githubusercontent.com/{owner}'],
    variant: 'name',
  },
  {
    key: 'discussions',
    main: '{scheme}://github.com/{org}.png',
    isBuildOnly: true,
    variant: 'org',
  },
  // A repository's discussions show its owner's avatar.
  {
    key: 'discussions',
    main: '{scheme}://github.com/{owner}.png',
    isBuildOnly: true,
    variant: 'repo',
  },
  // A repository's pages show its owner's avatar.
  {
    key: 'repo',
    main: '{scheme}://github.com/{owner}.png',
    isBuildOnly: true,
  },
  {
    key: 'repo-wiki',
    main: '{scheme}://github.com/{owner}.png',
    isBuildOnly: true,
  },
  {
    key: 'repo-discussions',
    main: '{scheme}://github.com/{owner}.png',
    isBuildOnly: true,
  },
  // The owner's feeds show the owner's image.
  {
    key: 'private-activity',
    main: '{scheme}://github.com/{owner}.png',
    isBuildOnly: true,
  },
  {
    key: 'activity',
    main: '{scheme}://github.com/{owner}.png',
    isBuildOnly: true,
  },
  {
    key: 'releases',
    main: '{scheme}://github.com/{owner}.png',
    isBuildOnly: true,
  },
  {
    key: 'commits',
    main: '{scheme}://github.com/{owner}.png',
    isBuildOnly: true,
  },
  {
    key: 'tags',
    main: '{scheme}://github.com/{owner}.png',
    isBuildOnly: true,
  },
  {
    key: 'wiki',
    main: '{scheme}://github.com/{owner}.png',
    isBuildOnly: true,
  },
  {
    key: 'discussion-category',
    main: '{scheme}://github.com/{org}.png',
    isBuildOnly: true,
    variant: 'org',
  },
  {
    key: 'discussion-category',
    main: '{scheme}://github.com/{owner}.png',
    isBuildOnly: true,
    variant: 'repo',
  },
  {
    key: 'branch-commits',
    main: '{scheme}://github.com/{owner}.png',
    isBuildOnly: true,
  },
  {
    key: 'file-history',
    main: '{scheme}://github.com/{owner}.png',
    isBuildOnly: true,
  },
])

export const github = defineIconUrls(icons, { checks })
