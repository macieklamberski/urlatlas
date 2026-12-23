import { definePageUrls } from '../utils/pages.js'
import { urlRows } from '../utils/rows.js'
import { digitsRegex, htmlFileRegex, phpFileRegex } from '../utils/urls.js'

export const checks = {
  boardId: digitsRegex,
  userId: digitsRegex,
  categoryId: digitsRegex,
}

// A page sits in the install's folder, the base, beside its script, except the archiver, which
// sits in an `archiver` folder inside it. A board page names the board in a `fid` parameter, in a
// rewritten `forum-{id}-{page}` segment, or on the archiver in the path or in the name of a flag.
// Every other page reads as the site.
const pages = urlRows([
  // The feed of a board, `forum.php?mod=rss&fid=2`, reads as the board.
  {
    key: 'board',
    main: '{scheme}://{host}{/base*}/forum.php?mod=forumdisplay&fid={boardId}',
    aliases: ['{scheme}://{host}{/base*}/forum.php?mod=rss&fid={boardId}'],
  },
  // Discuz! 7 and older serve the feed from `rss.php`.
  {
    key: 'board',
    main: '{scheme}://{host}{/base*}/forumdisplay.php?fid={boardId}',
    aliases: ['{scheme}://{host}{/base*}/rss.php?fid={boardId}'],
  },
  // `forum.php` opens a board only with its `mod`.
  {
    key: 'board',
    main: '{scheme}://{host}{/base*}/{script}?mod={mod}&fid={boardId}',
    checks: { mod: /^forumdisplay$/i },
  },
  { key: 'board', main: '{scheme}://{host}{/base*}/{script}?fid={boardId}{&tid}' },
  { key: 'board', main: '{scheme}://{host}{/base*}/?fid={boardId}' },
  { key: 'board', main: '{scheme}://{host}{/base*}/forum-{boardId}-{rest}{/tail*}' },
  { key: 'board', main: '{scheme}://{host}{/base*}/archiver/fid-{boardId}.html' },
  { key: 'board', main: '{scheme}://{host}{/base*}/archiver/?fid-{boardId}.html' },
  { key: 'site', main: '{scheme}://{host}{/base*}/archiver{/tail*}' },
  // The feed of a member, of a portal category or of the whole site reads as that page.
  {
    key: 'site',
    main: '{scheme}://{host}{/base*}/home.php?mod=space&uid={userId}',
    aliases: ['{scheme}://{host}{/base*}/home.php?mod=rss&uid={userId}'],
  },
  {
    key: 'site',
    main: '{scheme}://{host}{/base*}/portal.php?mod=list&catid={categoryId}',
    aliases: ['{scheme}://{host}{/base*}/portal.php?mod=rss&catid={categoryId}'],
  },
  {
    key: 'site',
    main: '{scheme}://{host}{/base*}/',
    aliases: [
      '{scheme}://{host}{/base*}/forum.php?mod=rss',
      '{scheme}://{host}{/base*}/portal.php?mod=rss',
      '{scheme}://{host}{/base*}/rss.php',
    ],
  },
  // The script is a PHP file. A rewritten page, as `thread-5-1-1.html`, sits in the install's
  // folder and names no script, and a bare folder, as `/forum`, is the install itself.
  // A script opens a page by its `mod` or its `action` and by the ids of what the page shows.
  {
    key: 'site',
    main: '{scheme}://{host}{/base*}/{script}{?mod,action,do,goto,view,gid,fid,tid,ptid,pid,uid,username,catid,aid,topicid,id}',
    checks: { script: phpFileRegex },
  },
  { key: 'site', main: '{scheme}://{host}{/base*}/{page}', checks: { page: htmlFileRegex } },
])

export const discuz = definePageUrls(pages, { checks, lenient: { textCase: true } })

export const discuzLegacy = definePageUrls(pages, {
  checks,
  lenient: { textCase: true },
})
