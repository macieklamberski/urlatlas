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
  [platforms.jugem, 'https://alice.jugem.jp/?eid=123'],
  [platforms.jugem, 'https://alice.jugem.jp/?cid=3'],
  [platforms.naverBlog, 'https://blog.naver.com/PostView.naver?blogId=alice&logNo=223000000000'],
  [platforms.publicInbox, 'https://lore.kernel.org/linux-pci/?q=cats'],
  [platforms.redmine, 'https://example.plan.io/issues?query_id=7'],
  [platforms.redmine, 'https://example.plan.io/projects/example/issues?query_id=7'],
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
  [platforms.dokuwiki, 'https://example.com/wiki/?id=manual:start'],
  [platforms.fluxbb, 'https://example.com/viewtopic.php?pid=678'],
  [platforms.fluxbb, 'https://example.com/profile.php?id=9'],
  [platforms.gnuboard, 'https://example.org/bbs/board.php?bo_table=column&wr_id=465'],
  [platforms.joomla, 'https://example.com/index.php?Itemid=103'],
  [platforms.koha, 'https://example.edu/cgi-bin/koha/opac-detail.pl?biblionumber=7'],
  [platforms.koha, 'https://example.edu/cgi-bin/koha/opac-authoritiesdetail.pl?authid=7'],
  [platforms.koha, 'https://example.edu/cgi-bin/koha/opac-search.pl?q=cats&idx=kw'],
  [platforms.mybb, 'https://example.com/showthread.php?tid=345'],
  [platforms.mybb, 'https://example.com/member.php?action=profile&uid=9'],
  [platforms.omeka, 'https://example.org/items/browse?page=2&tags=map'],
  [platforms.opencartJournal, 'https://example.com/index.php?route=product/product&product_id=178'],
  [platforms.opencartJournal, 'https://example.com/index.php?route=product/category&path=20_27'],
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
  [platforms.vbulletin, 'https://example.com/showthread.php?t=345'],
  [platforms.vbulletin, 'https://example.com/showthread.php?p=678'],
  [platforms.vbulletin, 'https://example.com/member.php?u=9'],
  [platforms.vbulletin, 'https://example.com/showthread.php?345-Some-title'],
  [platforms.wordpress, 'https://example.com/?p=12'],
  [platforms.wordpress, 'https://example.com/?page_id=12'],
  [platforms.wordpress, 'https://example.com/?attachment_id=12'],
  [platforms.wordpress, 'https://example.com/?cat=3'],
  [platforms.wordpress, 'https://example.com/blog?p=12'],
  [platforms.yeswiki, 'https://example.org/?PagePrincipale'],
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
    const expected = 'https://example.com/index.php?option=com_kunena&view=category&catid=6'

    expect(platforms.joomla.pages.getMainUrl(value, { isAnyHost: true })).toBe(expected)
  })
})
