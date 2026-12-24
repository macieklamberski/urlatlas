import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'
import { digitsRegex, htmlFileRegex, phpFileRegex } from '../../utils/urls.js'

const checks = {
  forumId: digitsRegex,
  threadId: digitsRegex,
  postId: digitsRegex,
  userId: digitsRegex,
  entryId: digitsRegex,
  commentId: digitsRegex,
  id: digitsRegex,
  version: digitsRegex,
}

// A friendly URL names a forum as `?{id}-{title}` or `?{id}`, a plain one as `?f={id}`. vBulletin 4
// prints `clientscript/vbulletin-core.js` under the forum root, and vBulletin 5 and 6 print
// `js/header-rollup.js` there. A page without either names the root by its directory. The feed of a
// forum or a blog reads as that page.
const pages = urlRows([
  {
    key: 'forum',
    main: '{scheme}://{host}{/base*}/forumdisplay.php?f={forumId}',
    aliases: ['{scheme}://{host}{/base*}/external.php?forumids={forumId}'],
  },
  { key: 'forum', main: '{scheme}://{host}{/base*}/forumdisplay.php?{forumId}-{title}' },
  { key: 'forum', main: '{scheme}://{host}{/base*}/forumdisplay.php?{forumId}' },
  // The blog of a member, named by the member's id in the same spellings, or as path info. A
  // friendly URL carries the page of the list in a segment after the title.
  {
    key: 'blog',
    main: '{scheme}://{host}{/base*}/blog.php?u={userId}',
    aliases: [
      '{scheme}://{host}{/base*}/blog.php?userid={userId}',
      '{scheme}://{host}{/base*}/blog_external.php?bloguserid={userId}',
    ],
  },
  {
    key: 'blog',
    main: '{scheme}://{host}{/base*}/blog.php?{userId}-{title}',
    aliases: ['{scheme}://{host}{/base*}/blog.php?{userId}-{title}/{page}'],
  },
  { key: 'blog', main: '{scheme}://{host}{/base*}/blog.php?{userId}' },
  {
    key: 'blog',
    main: '{scheme}://{host}{/base*}/blog.php/{userId}-{title}',
    aliases: ['{scheme}://{host}{/base*}/blog.php/{userId}-{title}/{page}'],
  },
  { key: 'blog', main: '{scheme}://{host}{/base*}/blog.php/{userId}' },
  // An entry of a blog or a comment on one, which names no member.
  { key: 'script', main: '{scheme}://{host}{/base*}/blog.php?b={entryId}' },
  { key: 'script', main: '{scheme}://{host}{/base*}/blog.php?bt={commentId}' },
  {
    key: 'blogs',
    main: '{scheme}://{host}{/base*}/blog.php',
    aliases: ['{scheme}://{host}{/base*}/blog_external.php'],
  },
  { key: 'asset', main: '{scheme}://{host}{/base*}/clientscript/vbulletin-core.js' },
  { key: 'rollup', main: '{scheme}://{host}{/base*}/js/header-rollup.js' },
  { key: 'rollup', main: '{scheme}://{host}{/base*}/js/header-rollup-{version}.js' },
  // A build writes the page it is given. A read tries the feed of the site first.
  { key: 'script', main: '{scheme}://{host}{/base*}/{script}?t={threadId}', isBuildOnly: true },
  { key: 'script', main: '{scheme}://{host}{/base*}/{script}?p={postId}', isBuildOnly: true },
  { key: 'script', main: '{scheme}://{host}{/base*}/{script}?u={userId}', isBuildOnly: true },
  { key: 'script', main: '{scheme}://{host}{/base*}/{script}?{id}-{title}', isBuildOnly: true },
  { key: 'script', main: '{scheme}://{host}{/base*}/{script}?{id}', isBuildOnly: true },
  { key: 'script', main: '{scheme}://{host}{/base*}/{script}', isBuildOnly: true },
  { key: 'script', main: '{scheme}://{host}{/base*}/{page}', isBuildOnly: true },
  {
    key: 'script',
    main: '{scheme}://{host}{/base*}/',
    aliases: ['{scheme}://{host}{/base*}/external.php'],
  },
  // A thread, a post or a member, whose friendly URL starts with its id too.
  {
    key: 'script',
    main: '{scheme}://{host}{/base*}/{script}?t={threadId}',
    aliases: ['{scheme}://{host}{/base*}/{script}?threadid={threadId}'],
    checks: { script: phpFileRegex },
  },
  {
    key: 'script',
    main: '{scheme}://{host}{/base*}/{script}?p={postId}',
    checks: { script: phpFileRegex },
  },
  {
    key: 'script',
    main: '{scheme}://{host}{/base*}/{script}?u={userId}',
    checks: { script: phpFileRegex },
  },
  {
    key: 'script',
    main: '{scheme}://{host}{/base*}/{script}?{id}-{title}',
    checks: { script: phpFileRegex },
  },
  {
    key: 'script',
    main: '{scheme}://{host}{/base*}/{script}?{id}',
    checks: { script: phpFileRegex },
  },
  {
    key: 'script',
    main: '{scheme}://{host}{/base*}/{script}{/tail*}',
    checks: { script: phpFileRegex },
  },
  { key: 'script', main: '{scheme}://{host}{/base*}/{page}', checks: { page: htmlFileRegex } },
])

export const vbulletin = definePageUrls(pages, { checks, lenient: { textCase: true } })

export const vbulletinLegacy = definePageUrls(pages, { checks, lenient: { textCase: true } })
