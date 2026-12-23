import { definePageUrls } from '../utils/pages.js'
import { urlRows } from '../utils/rows.js'
import { digitsRegex, htmlFileRegex, phpFileRegex, wordRegex } from '../utils/urls.js'

export const checks = {
  boardId: digitsRegex,
  userId: digitsRegex,
  categoryId: digitsRegex,
  articleId: digitsRegex,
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
  // `forum.php` opens a board only with its `mod`.
  {
    key: 'board',
    main: '{scheme}://{host}{/base*}/{script}?mod={mod}&fid={boardId}',
    checks: { mod: /^forumdisplay$/i },
  },
  { key: 'board', main: '{scheme}://{host}{/base*}/{script}?fid={boardId}' },
  { key: 'board', main: '{scheme}://{host}{/base*}/?fid={boardId}' },
  { key: 'board', main: '{scheme}://{host}{/base*}/forum-{boardId}-{rest}{/tail*}' },
  { key: 'board', main: '{scheme}://{host}{/base*}/archiver/fid-{boardId}.html' },
  { key: 'board', main: '{scheme}://{host}{/base*}/archiver/?fid-{boardId}.html' },
  { key: 'site', main: '{scheme}://{host}{/base*}/archiver{/tail*}' },
  // The script is a PHP file. A rewritten page, as `thread-5-1-1.html`, sits in the install's
  // folder and names no script, and a bare folder, as `/forum`, is the install itself.
  // A thread page names its thread in `tid`.
  {
    key: 'site',
    main: '{scheme}://{host}{/base*}/{script}?mod={mod}&tid={threadId}',
    checks: { script: phpFileRegex, mod: /^viewthread$/i, threadId: digitsRegex },
  },
  {
    key: 'site',
    main: '{scheme}://{host}{/base*}/{script}?tid={threadId}',
    checks: { script: phpFileRegex, threadId: digitsRegex },
  },
  {
    key: 'site',
    main: '{scheme}://{host}{/base*}/forum.php?mod=redirect&goto=findpost&ptid={threadId}&pid={postId}',
    checks: { threadId: digitsRegex, postId: digitsRegex },
  },
  // The feed of a member or of a portal category reads as that page.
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
  { key: 'site', main: '{scheme}://{host}{/base*}/portal.php?mod=view&aid={articleId}' },
  {
    key: 'site',
    main: '{scheme}://{host}{/base*}/{script}?mod={mod}&view={view}',
    checks: { script: phpFileRegex, mod: /^guide$/i, view: wordRegex },
  },
  {
    key: 'site',
    main: '{scheme}://{host}{/base*}/{script}?mod={mod}',
    checks: { script: phpFileRegex, mod: wordRegex },
  },
  { key: 'site', main: '{scheme}://{host}{/base*}/{script}', checks: { script: phpFileRegex } },
  { key: 'site', main: '{scheme}://{host}{/base*}/{page}', checks: { page: htmlFileRegex } },
  { key: 'site', main: '{scheme}://{host}{/base*}/' },
])

export const discuz = definePageUrls(pages, { checks, lenient: { textCase: true } })

export const discuzLegacy = definePageUrls(pages, {
  checks,
  lenient: { textCase: true },
})
