import { describe, expect, it } from 'bun:test'
import * as platforms from '../platforms.js'
import type { Platform } from '../types.js'

type DeclaredPartCase = [platform: Pick<Platform, 'pages'>, url: string]

// Pages that open only by a query parameter, which their row declares.
const hostedCases: Array<DeclaredPartCase> = [
  [
    platforms.applePodcasts,
    'https://podcasts.apple.com/us/podcast/the-daily/id1200361736?i=1000000000',
  ],
  [platforms.colorMeShop, 'https://example.shop-pro.jp/?pid=193633107'],
  [platforms.colorMeShop, 'https://example.shop-pro.jp/?mode=cate&cbid=12&csid=3'],
  [platforms.colorMeShop, 'https://example.shop-pro.jp/?mode=cate&cbid=12'],
  [platforms.colorMeShop, 'https://example.shop-pro.jp/?mode=grp&gid=12'],
  [
    platforms.bloggang,
    'https://www.bloggang.com/viewblog.php?id=alice&date=25-11-2007&group=1&gblog=3',
  ],
  [platforms.dreamwidth, 'https://alice.dreamwidth.org/?tag=books'],
  [platforms.fc2, 'https://alice.blog.fc2.com/?no=12'],
  [platforms.jugem, 'https://alice.jugem.jp/?eid=123'],
  [platforms.jugem, 'https://alice.jugem.jp/?cid=3'],
  [platforms.jugem, 'https://alice.jugem.jp/?month=202001'],
  [platforms.naverBlog, 'https://blog.naver.com/PostView.naver?blogId=alice&logNo=223000000000'],
  [platforms.publicInbox, 'https://lore.kernel.org/linux-pci/?q=cats'],
  [platforms.redmine, 'https://example.plan.io/issues?query_id=7'],
  [platforms.redmine, 'https://example.plan.io/projects/example/issues?query_id=7'],
  [platforms.reddit, 'https://old.reddit.com/r/examplesub/search?q=rust&restrict_sr=on'],
  [
    platforms.tischtennislive,
    'https://example.tischtennislive.de/?L1=Ergebnisse&L2=TTStaffeln&L2P=56789',
  ],
  [
    platforms.webtoons,
    'https://www.webtoons.com/en/fantasy/example/episode-1/viewer?title_no=95&episode_no=1',
  ],
]

// The same on a site that runs its own copy of the software.
const selfHostedCases: Array<DeclaredPartCase> = [
  [platforms.discuz, 'https://example.com/forum.php?mod=forumdisplay&fid=22'],
  [platforms.discuz, 'https://example.com/forum.php?mod=viewthread&tid=345'],
  [platforms.discuz, 'https://example.com/viewthread.php?tid=345'],
  [platforms.discuz, 'https://example.com/forum.php?mod=guide&view=hot'],
  [platforms.discuz, 'https://example.com/forum.php?mod=misc'],
  [platforms.discuz, 'https://example.com/forum.php?mod=redirect&goto=lastpost&tid=345'],
  [platforms.discuz, 'https://example.com/redirect.php?goto=lastpost&tid=345'],
  [platforms.discuz, 'https://example.com/forum.php?mod=topic&topicid=5'],
  [platforms.discuz, 'https://example.com/forum.php?gid=36'],
  [platforms.discuz, 'https://example.com/viewthread.php?fid=22&tid=345'],
  [platforms.discuz, 'https://example.com/home.php?mod=space&uid=3'],
  [platforms.discuz, 'https://example.com/portal.php?mod=list&catid=3'],
  [platforms.discuz, 'https://example.com/portal.php?mod=view&aid=3'],
  [platforms.discuz, 'https://example.com/misc.php?mod=tag&id=7'],
  [platforms.discuz, 'https://example.com/attachment.php?aid=12'],
  [platforms.discuz, 'https://example.com/space.php?id=12'],
  [platforms.discuz, 'https://example.com/plugin.php?id=sign:list&mod=month'],
  [platforms.dokuwiki, 'https://example.com/wiki/?id=manual:start'],
  [platforms.drupal, 'https://example.com/?q=node/12'],
  [platforms.fluxbb, 'https://example.com/viewtopic.php?pid=678'],
  [platforms.fluxbb, 'https://example.com/profile.php?id=9'],
  [platforms.gnuboard, 'https://example.org/bbs/board.php?bo_table=column&wr_id=465'],
  [platforms.joomla, 'https://example.com/index.php?Itemid=103'],
  [platforms.koha, 'https://example.edu/cgi-bin/koha/opac-detail.pl?biblionumber=7'],
  [platforms.koha, 'https://example.edu/cgi-bin/koha/opac-authoritiesdetail.pl?authid=7'],
  [platforms.koha, 'https://example.edu/cgi-bin/koha/opac-search.pl?q=cats&idx=kw'],
  [platforms.koha, 'https://example.edu/cgi-bin/koha/opac-shelves.pl?op=view&shelfnumber=26'],
  [platforms.mybb, 'https://example.com/showthread.php?tid=345'],
  [platforms.mybb, 'https://example.com/showthread.php?pid=678'],
  [platforms.mybb, 'https://example.com/member.php?action=profile&uid=9'],
  [platforms.omeka, 'https://example.org/items/browse?page=2&tags=map'],
  [platforms.opencartJournal, 'https://example.com/index.php?route=product/product&product_id=178'],
  [platforms.opencartJournal, 'https://example.com/index.php?route=product/category&path=20_27'],
  [
    platforms.opencartJournal,
    'https://example.com/index.php?route=product/manufacturer/info&manufacturer_id=8',
  ],
  [platforms.opencartJournal, 'https://example.com/index.php?route=journal3/blog'],
  [
    platforms.opencartJournal,
    'https://example.com/index.php?route=journal3/blog&journal_blog_category_id=3',
  ],
  [
    platforms.opencartJournal,
    'https://example.com/index.php?route=journal2/blog/post&journal_blog_post_id=8',
  ],
  [
    platforms.opencartJournal,
    'https://example.com/index.php?route=information/information&information_id=4',
  ],
  [
    platforms.opencartJournal,
    'https://example.com/index.php?route=journal3/blog/post&journal_blog_post_id=5',
  ],
  [platforms.phpbb, 'https://example.com/viewtopic.php?p=678'],
  [platforms.phpbb, 'https://example.com/memberlist.php?mode=viewprofile&u=9'],
  [platforms.plone, 'https://example.org/search?SearchableText=cats&b_start:int=20'],
  [platforms.pukiwiki, 'https://example.com/wiki/index.php?FrontPage'],
  [platforms.shaarli, 'https://example.org/links/?searchtags=web'],
  [platforms.shaarli, 'https://example.org/links/?searchterm=web'],
  [platforms.shaarli, 'https://example.org/links/?AbC12_'],
  [platforms.smf, 'https://example.com/forum/?topic=5.0'],
  [platforms.smf, 'https://example.com/forum/?action=profile&u=9'],
  [platforms.smf, 'https://example.com/forum/?action=gallery&sa=view&id=2654'],
  [platforms.textpattern, 'https://example.com/?id=12'],
  [platforms.textpattern, 'https://example.com/index.php?id=12'],
  [platforms.textpattern, 'https://example.com/articles?id=12'],
  [platforms.typecho, 'https://example.com/?cid=12'],
  [platforms.typecho, 'https://example.com/index.php?cid=12'],
  [platforms.vbulletin, 'https://example.com/showthread.php?t=345'],
  [platforms.vbulletin, 'https://example.com/showthread.php?p=678'],
  [platforms.vbulletin, 'https://example.com/member.php?u=9'],
  [platforms.vbulletin, 'https://example.com/showthread.php?345-Some-title'],
  [platforms.wordpress, 'https://example.com/?p=12'],
  [platforms.wordpress, 'https://example.com/?page_id=12'],
  [platforms.wordpress, 'https://example.com/?attachment_id=12'],
  [platforms.wordpress, 'https://example.com/?cat=3'],
  [platforms.wordpress, 'https://example.com/?category_name=news'],
  [platforms.wordpress, 'https://example.com/?tag=news'],
  [platforms.wordpress, 'https://example.com/?author=3'],
  [platforms.wordpress, 'https://example.com/?m=20161025'],
  [platforms.wordpress, 'https://example.com/?s=cats'],
  [platforms.wordpress, 'https://example.com/?s=cats&post_type=podcast'],
  [platforms.wordpress, 'https://example.com/?tag=news&post_type=podcast'],
  [platforms.wordpress, 'https://example.com/?post_type=podcast'],
  [platforms.wordpress, 'https://example.com/blog?p=12'],
  [platforms.yeswiki, 'https://example.org/?PagePrincipale'],
]

// A feed or an older link of a page, and the page it opens.
const pageLinkCases: Array<[platform: Pick<Platform, 'pages'>, url: string, page: string]> = [
  [
    platforms.discuz,
    'https://example.com/forum.php?mod=rss&fid=22&auth=0',
    'https://example.com/forum.php?mod=forumdisplay&fid=22',
  ],
  [
    platforms.discuz,
    'https://example.com/home.php?mod=rss&uid=751777',
    'https://example.com/home.php?mod=space&uid=751777',
  ],
  [
    platforms.discuz,
    'https://example.com/portal.php?mod=rss&catid=18',
    'https://example.com/portal.php?mod=list&catid=18',
  ],
  [platforms.discuz, 'https://example.com/bbs/forum.php?mod=rss', 'https://example.com/bbs/'],
  [platforms.discuz, 'https://example.com/portal.php?mod=rss', 'https://example.com/'],
  [platforms.discuzLegacy, 'https://example.com/bbs/rss.php?auth=0', 'https://example.com/bbs/'],
  [
    platforms.discuz,
    'https://example.com/member.php?mod=getpasswd&uid=5&id=aB3xYz',
    'https://example.com/member.php?mod=getpasswd&uid=5',
  ],
  [
    platforms.discuz,
    'https://example.com/forum.php?mod=attachment&aid=MTJ8YWJjMTIzfDE2MDAwMDAwMDB8NQ',
    'https://example.com/forum.php?mod=attachment',
  ],
  [
    platforms.drupal,
    'https://example.com/?q=taxonomy/term/3/feed',
    'https://example.com/?q=taxonomy/term/3',
  ],
  [platforms.drupal, 'https://example.com/?q=en/rss.xml', 'https://example.com/?q=en'],
  [platforms.drupal, 'https://example.com/?q=rss.xml', 'https://example.com/'],
  [platforms.drupal, 'https://example.com/?q=', 'https://example.com/'],
  [platforms.drupal, 'https://example.com/?q=node/12&q=node/13', 'https://example.com/'],
  [
    platforms.fluxbb,
    'https://example.com/extern.php?action=feed&fid=7&type=rss',
    'https://example.com/viewforum.php?id=7',
  ],
  [
    platforms.fluxbb,
    'https://example.com/extern.php?action=feed&tid=11600&type=rss',
    'https://example.com/viewtopic.php?id=11600',
  ],
  [platforms.fluxbb, 'https://example.com/extern.php?action=feed&type=rss', 'https://example.com/'],
  [
    platforms.fluxbb,
    'https://example.com/extern.php?action=feed&fid=1,2&type=rss',
    'https://example.com/',
  ],
  [
    platforms.koha,
    'https://example.edu/cgi-bin/koha/opac-search.pl?q=cats&sort_by=relevance&sort_by=date',
    'https://example.edu/cgi-bin/koha/opac-search.pl?q=cats&sort_by=relevance&sort_by=date',
  ],
  [
    platforms.mybb,
    'https://example.com/syndication.php?fid=61',
    'https://example.com/forumdisplay.php?fid=61',
  ],
  [platforms.mybb, 'https://example.com/syndication.php?type=atom1.0', 'https://example.com/'],
  [
    platforms.naverBlog,
    'https://blog.naver.com/alice?Redirect=Log&logNo=123',
    'https://blog.naver.com/alice/123',
  ],
  [
    platforms.opencartJournal,
    'https://example.com/index.php?route=journal3/blog/feed&journal_blog_feed_category_id=3',
    'https://example.com/index.php?route=journal3/blog&journal_blog_category_id=3',
  ],
  [
    platforms.opencartJournal,
    'https://example.com/index.php?route=journal3/blog.feed',
    'https://example.com/index.php?route=journal3/blog',
  ],
  [
    platforms.phpbb,
    'https://example.com/feed.php?f=226',
    'https://example.com/viewforum.php?f=226',
  ],
  [platforms.phpbb, 'https://example.com/feed.php?t=42', 'https://example.com/viewtopic.php?t=42'],
  [platforms.phpbb, 'https://example.com/feed.php?mode=topics', 'https://example.com/'],
  [
    platforms.pukiwiki,
    'https://example.com/index.php?cmd=read&page=FrontPage',
    'https://example.com/index.php?FrontPage',
  ],
  [
    platforms.vbulletin,
    'https://example.com/external.php?type=RSS2&forumids=58',
    'https://example.com/forumdisplay.php?f=58',
  ],
  [
    platforms.vbulletin,
    'https://example.com/external.php?type=RSS2&forumids=58,59',
    'https://example.com/',
  ],
  [
    platforms.vbulletin,
    'https://example.com/showthread.php?threadid=694192',
    'https://example.com/showthread.php?t=694192',
  ],
  [
    platforms.wordpress,
    'https://example.com/?attachment_id=12/feed/',
    'https://example.com/?attachment_id=12/feed/',
  ],
  [
    platforms.yeswiki,
    'https://example.org/?wiki=PagePrincipale',
    'https://example.org/?PagePrincipale',
  ],
]

// Pages whose own values build them again.
const builtCases: Array<DeclaredPartCase> = [
  [platforms.discuz, 'https://example.com/bbs/'],
  [platforms.discuz, 'https://example.com/index.php?mod=forumdisplay&fid=22'],
  [platforms.discuz, 'https://example.com/viewthread.php?fid=22&tid=345'],
  [platforms.discuz, 'https://example.com/forum.php?mod=viewthread&tid=345'],
  [platforms.discuz, 'https://example.com/portal.php?mod=view&aid=3'],
  [platforms.discuz, 'https://example.com/home.php?mod=space&uid=3'],
  [platforms.discuz, 'https://example.com/thread-5-1-1.html'],
  [platforms.drupal, 'https://example.com/?q=node/12'],
  [platforms.fluxbb, 'https://example.com/viewtopic.php?pid=678'],
  [platforms.fluxbb, 'https://example.com/profile.php?id=9'],
  [platforms.fluxbb, 'https://example.com/index.php'],
  [platforms.fluxbb, 'https://example.com/rules.html'],
  [platforms.mybb, 'https://example.com/member.php?action=profile&uid=9'],
  [platforms.mybb, 'https://example.com/portal.php'],
  [platforms.phpbb, 'https://example.com/memberlist.php?mode=viewprofile&u=9'],
  [platforms.phpbb, 'https://example.com/index.php'],
  [platforms.textpattern, 'https://example.com/articles?id=12'],
  [platforms.vbulletin, 'https://example.com/showthread.php?t=345'],
  [platforms.vbulletin, 'https://example.com/showthread.php?p=678'],
  [platforms.vbulletin, 'https://example.com/member.php?u=9'],
  [platforms.vbulletin, 'https://example.com/showthread.php?345-spring-news'],
  [platforms.vbulletin, 'https://example.com/showthread.php?345'],
  [platforms.vbulletin, 'https://example.com/forum.php'],
  [platforms.vbulletin, 'https://example.com/rules.html'],
]

describe('page tables', () => {
  it.each(hostedCases)('should write only the declared parts of %#', ({ pages }, url) => {
    const value = `${url}&made_up_token=abc123#made_up_token=abc123`

    expect(pages.getMainUrl(value)).toBe(url)
  })

  it.each(selfHostedCases)(
    'should write only the declared parts of %# on any host',
    ({ pages }, url) => {
      const value = `${url}&made_up_token=abc123#made_up_token=abc123`

      expect(pages.getMainUrl(value, { isAnyHost: true })).toBe(url)
    },
  )

  it.each(pageLinkCases)('should write the page a link opens %#', ({ pages }, value, expected) => {
    expect(pages.getMainUrl(value, { isAnyHost: true })).toBe(expected)
  })

  it.each(builtCases)('should build %# from the values of its own read', ({ pages }, value) => {
    const { key, values } = pages.readUrl(value, { isAnyHost: true }) ?? {}

    // The tables of several platforms share no key.
    expect(pages.buildUrl(key as never, values)).toBe(value)
  })

  it('should read a Drupal page with an empty query path as the site', () => {
    const value = 'https://example.com/data/feeds/custom.atom?sort=views&q=&tags=water'
    const page = platforms.drupal.pages.readUrl(value, { isAnyHost: true })

    expect(page?.key).toBe('site')
  })

  const commentUrls = [
    'https://example.atlassian.net/browse/ABC-12?focusedCommentId=345',
    'https://example.atlassian.net/browse/ABC-12#comment-345',
  ]

  it.each(commentUrls)('should keep the comment of the Jira page %s', (value) => {
    expect(platforms.jira.pages.getMainUrl(value, { isAnyHost: true })).toBe(value)
  })

  it('should write the search of a Shaarli tag feed', () => {
    const value = 'https://example.org/links/feed/atom?searchtags=web'
    const expected = 'https://example.org/links/?searchtags=web'

    expect(platforms.shaarli.pages.getMainUrl(value, { isAnyHost: true })).toBe(expected)
  })

  it('should read a Joomla view past a parameter that holds the query of its feed', () => {
    const value =
      'https://example.com/index.php?option=com_kunena&view=category&catid=6&Itemid=814?format=feed'
    const expected =
      'https://example.com/index.php?option=com_kunena&view=category&catid=6&Itemid=814'

    expect(platforms.joomla.pages.getMainUrl(value, { isAnyHost: true })).toBe(expected)
  })
})
