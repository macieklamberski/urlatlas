import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'
import { digitsRegex, profileActionRegex } from '../../utils/urls.js'

// A board script or a rewritten page is a file, named with a dot.
const fileRegex = /^.+\.[\s\S]+$/

export const checks = {
  threadId: digitsRegex,
  postId: digitsRegex,
  userId: digitsRegex,
  page: digitsRegex,
}

// Every MyBB script sits in the board's folder, so a page's directory is the folder. A forum page
// names its forum in `fid` or in its search engine friendly name. A thread page names no forum,
// and its breadcrumb links it. The feed of a forum reads as the forum.
const pages = urlRows([
  {
    key: 'forum',
    main: '{scheme}://{host}{/base*}/forumdisplay.php?fid={forumId}',
    aliases: ['{scheme}://{host}{/base*}/syndication.php?fid={forumId}'],
    checks: { forumId: digitsRegex },
  },
  {
    key: 'forum',
    main: '{scheme}://{host}{/base*}/forum-{forumId}.html',
    checks: { forumId: digitsRegex },
  },
  {
    key: 'forum',
    main: '{scheme}://{host}{/base*}/forum-{forumId}-page-{page}.html',
    checks: { forumId: digitsRegex },
  },
  { key: 'thread', main: '{scheme}://{host}{/base*}/showthread.php?tid={threadId}' },
  { key: 'thread', main: '{scheme}://{host}{/base*}/showthread.php?pid={postId}' },
  { key: 'thread', main: '{scheme}://{host}{/base*}/showthread.php' },
  { key: 'thread', main: '{scheme}://{host}{/base*}/thread-{threadId}.html' },
  { key: 'thread', main: '{scheme}://{host}{/base*}/thread-{threadId}-{route}-{page}.html' },
  // A build writes the page it is given. A read tries the feed of the site first.
  {
    key: 'board',
    main: '{scheme}://{host}{/base*}/{script}?action={action}&uid={userId}',
    isBuildOnly: true,
  },
  { key: 'board', main: '{scheme}://{host}{/base*}/{script}', isBuildOnly: true },
  {
    key: 'board',
    main: '{scheme}://{host}{/base*}',
    aliases: ['{scheme}://{host}{/base*}/syndication.php'],
  },
  {
    key: 'board',
    main: '{scheme}://{host}{/base*}/{script}?action={action}&uid={userId}',
    checks: { script: fileRegex, action: profileActionRegex },
  },
  { key: 'board', main: '{scheme}://{host}{/base*}/{script}', checks: { script: fileRegex } },
])

export const mybb = definePageUrls(pages, { checks, lenient: { textCase: true } })
