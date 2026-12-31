import { describe, expect, it } from 'bun:test'
import { defineEmbedUrls } from './embeds.js'
import { embedRows } from './rows.js'
import { digitsRegex, wordOrHyphenRegex } from './urls.js'

describe('defineEmbedUrls', () => {
  const rows = embedRows([
    {
      key: 'video',
      main: 'https://player.example.com/video/{id}',
      page: { main: 'https://example.com/watch/{id}' },
      profile: { main: 'https://example.com/{user}' },
    },
    { key: 'live', main: 'https://player.example.com/live/{channel}' },
  ])
  const table = defineEmbedUrls(rows)

  it('should read a doubled slash in the path as one', () => {
    const value = 'https://player.example.com/video//abc'
    const expected = 'https://player.example.com/video/abc'

    expect(table.getMainUrl(value)).toBe(expected)
  })

  it('should read a doubled slash on a table with marks of its own', () => {
    const markedTable = defineEmbedUrls(rows, { lenient: { textCase: true } })
    const value = 'https://player.example.com/video//abc'
    const expected = 'https://player.example.com/video/abc'

    expect(markedTable.getMainUrl(value)).toBe(expected)
  })

  it('should read a row page as the row', () => {
    const value = 'https://example.com/watch/abc'

    const read = table.readUrl(value)

    expect(read?.values).toEqual({ id: 'abc' })
  })

  it('should write a row page as the main URL', () => {
    const value = 'https://example.com/watch/abc'
    const expected = 'https://player.example.com/video/abc'

    expect(table.getMainUrl(value)).toBe(expected)
  })

  it('should read a URL a player template reads as that row, not as a page', () => {
    const value = embedRows([
      {
        key: 'video',
        main: 'https://player.example.com/{id}',
        page: { main: 'https://example.com/{id}' },
      },
      {
        key: 'clip',
        main: 'https://player.example.com/clip/{id}',
        aliases: ['{scheme}://{host}/{id}'],
      },
    ])
    const table = defineEmbedUrls(value, { hosts: { exact: ['example.com'] } })
    const read = table.readUrl('https://example.com/abc')

    expect(read?.key).toBe('clip')
  })

  it('should write the main URL of the first row sharing a page whose values fill it', () => {
    const value = embedRows([
      {
        key: 'book',
        main: 'https://player.example.com/{user}/{book}#p={page}',
        page: { main: 'https://example.com/{user}/{book}' },
      },
      {
        key: 'book',
        main: 'https://player.example.com/{user}/{book}',
        page: { main: 'https://example.com/{user}/{book}' },
      },
    ])
    const table = defineEmbedUrls(value)
    const mainUrl = table.getMainUrl('https://example.com/alice/notes')

    expect(mainUrl).toBe('https://player.example.com/alice/notes')
  })

  it('should read a page on any host when the caller asks for any host', () => {
    const value = embedRows([
      {
        key: 'post',
        main: '{scheme}://{host}/embed/{id}',
        page: { main: '{scheme}://{host}/@{user}/{id}' },
      },
    ])
    const table = defineEmbedUrls(value)
    const read = table.readUrl('https://social.example/@alice/123', { isAnyHost: true })

    expect(read?.values).toEqual({ scheme: 'https', host: 'social.example', id: '123' })
  })

  it('should write a page read on any host as the main URL', () => {
    const value = embedRows([
      {
        key: 'post',
        main: 'https://player.example.com/post/{id}',
        page: { main: '{scheme}://{host}/@{user}/{id}' },
      },
    ])
    const table = defineEmbedUrls(value)
    const url = 'https://social.example/@alice/123'
    const expected = 'https://player.example.com/post/123'

    expect(table.getMainUrl(url, { isAnyHost: true })).toBe(expected)
  })

  it('should build the page of a player URL', () => {
    const value = 'https://player.example.com/video/abc'
    const expected = 'https://example.com/watch/abc'

    expect(table.getPageUrl(value)).toBe(expected)
  })

  it('should return undefined for a row with no page', () => {
    expect(table.getPageUrl('https://player.example.com/live/news')).toBeUndefined()
  })

  it('should return undefined for a URL no row reads', () => {
    expect(table.getPageUrl('https://evil.test/video/abc')).toBeUndefined()
  })

  it('should read a row profile as its author', () => {
    const value = 'https://example.com/alice'

    const read = table.readProfileUrl(value)

    expect(read?.values).toEqual({ user: 'alice' })
  })

  it('should read no embed from a row profile', () => {
    expect(table.readUrl('https://example.com/alice')).toBeUndefined()
  })

  it('should read no profile from a player URL', () => {
    expect(table.readProfileUrl('https://player.example.com/video/abc')).toBeUndefined()
  })

  it('should read no profile for a table whose rows name none', () => {
    const value = embedRows([{ key: 'live', main: 'https://player.example.com/live/{channel}' }])

    const profileless = defineEmbedUrls(value)

    expect(profileless.readProfileUrl('https://example.com/alice')).toBeUndefined()
  })

  it('should build no page for a table whose rows name none', () => {
    const value = embedRows([{ key: 'live', main: 'https://player.example.com/live/{channel}' }])

    const pageless = defineEmbedUrls(value)

    expect(pageless.getPageUrl('https://player.example.com/live/news')).toBeUndefined()
  })

  it('should build the page of a key and its values', () => {
    const expected = 'https://example.com/watch/abc'

    expect(table.buildPageUrl('video', { id: 'abc' })).toBe(expected)
  })

  it('should build no page for a key whose row names none', () => {
    expect(table.buildPageUrl('live', { channel: 'news' })).toBeUndefined()
  })

  it('should build no page from values that do not fill it', () => {
    expect(table.buildPageUrl('video', { channel: 'news' })).toBeUndefined()
  })

  it('should build no page for values that fill the player of a row with no page', () => {
    const value = embedRows([
      { key: 'ride', main: 'https://player.example.com/ride/{id}?token={token}' },
      {
        key: 'ride',
        main: 'https://player.example.com/ride/{id}',
        page: { main: 'https://example.com/ride/{id}' },
      },
    ])
    const table = defineEmbedUrls(value)

    expect(table.buildPageUrl('ride', { id: '7', token: 'abc' })).toBeUndefined()
    expect(table.buildPageUrl('ride', { id: '7' })).toBe('https://example.com/ride/7')
  })

  it('should build the page of the row that reads the player', () => {
    const value = embedRows([
      {
        key: 'deck',
        main: 'https://player.example.com/{id}/embed',
        page: { main: 'https://example.com/number/{id}' },
        checks: { id: digitsRegex },
      },
      {
        key: 'deck',
        main: 'https://player.example.com/{id}/embed',
        page: { main: 'https://example.com/word/{id}' },
      },
    ])
    const table = defineEmbedUrls(value)
    const expected = 'https://example.com/word/notes'

    expect(table.buildPageUrl('deck', { id: 'notes' })).toBe(expected)
  })

  it('should build no page from a dot segment, which names another page', () => {
    expect(table.buildPageUrl('video', { id: '..' })).toBeUndefined()
  })

  const encodedDotSegments: Array<string> = ['%2e%2e', '%2E%2E', '.%2e', '%2e.', '%2e']

  it.each(encodedDotSegments)('should build no page from the encoded dot segment %s', (value) => {
    expect(table.buildPageUrl('video', { id: value })).toBeUndefined()
  })

  it('should build no page from a dot segment whose player reads a route word as the id', () => {
    const value = embedRows([
      {
        key: 'post',
        main: 'https://example.com/p/{id}/embed/',
        page: { main: 'https://example.com/p/{id}/' },
      },
    ])
    const postTable = defineEmbedUrls(value)

    expect(postTable.buildPageUrl('post', { id: '%2e' })).toBeUndefined()
  })

  it('should build the page when a dot segment is a value the page never writes', () => {
    const value = embedRows([
      {
        key: 'chart',
        main: 'https://player.example.com/{id}/{version}/',
        page: { main: 'https://example.com/chart/{id}' },
      },
    ])
    const chartTable = defineEmbedUrls(value)
    const expected = 'https://example.com/chart/abc'

    expect(chartTable.buildPageUrl('chart', { id: 'abc', version: '..' })).toBe(expected)
  })

  it('should read a row page whose values fill no main URL', () => {
    const value = embedRows([
      {
        key: 'article',
        main: 'https://player.example.com/{article}/{clip}',
        page: { main: 'https://example.com/{section}/{article}' },
      },
    ])
    const expected = {
      key: 'article',
      values: { section: 'science', article: '123' },
    }

    const pageTable = defineEmbedUrls(value)
    const read = pageTable.readPageUrl('https://example.com/science/123')

    expect(read).toMatchObject(expected)
  })

  it('should read a row page whose values fill a main URL', () => {
    const value = 'https://example.com/watch/abc'
    const expected = {
      key: 'video',
      values: { id: 'abc' },
    }

    expect(table.readPageUrl(value)).toMatchObject(expected)
  })

  describe('with link aliases', () => {
    const aliasRows = embedRows([
      {
        key: 'video',
        main: 'https://player.example.com/{id}',
        page: { main: 'https://example.com/v/{id}', aliases: ['https://example.com/v/{id}.html'] },
        profile: { main: 'https://example.com/{user}', aliases: ['https://example.com/u/{user}'] },
      },
    ])
    const aliasTable = defineEmbedUrls(aliasRows)

    it('should read a page alias', () => {
      const read = aliasTable.readPageUrl('https://example.com/v/abc.html')

      expect(read?.values).toEqual({ id: 'abc' })
    })

    it('should build the main spelling of a page with aliases', () => {
      const expected = 'https://example.com/v/abc'

      expect(aliasTable.getPageUrl('https://player.example.com/abc')).toBe(expected)
    })

    it('should read a profile alias', () => {
      const read = aliasTable.readProfileUrl('https://example.com/u/alice')

      expect(read?.values).toEqual({ user: 'alice' })
    })
  })

  describe('with row checks', () => {
    const checkedRows = embedRows([
      {
        key: 'video',
        main: 'https://player.example.com/{id}',
        aliases: ['https://player.example.com/{user}/{id}/{skin}'],
        checks: { id: digitsRegex, skin: digitsRegex, user: digitsRegex },
        page: {
          main: 'https://example.com/v/{id}',
          aliases: ['https://example.com/{lang}/v/{id}{?t,skin}'],
        },
        profile: { main: 'https://example.com/u/{user}' },
      },
    ])
    const checkedTable = defineEmbedUrls(checkedRows)

    it('should read a page whose value the row check takes', () => {
      const read = checkedTable.readPageUrl('https://example.com/v/123')

      expect(read?.values).toEqual({ id: '123' })
    })

    it('should read no page whose value the row check refuses', () => {
      expect(checkedTable.readPageUrl('https://example.com/v/abc')).toBeUndefined()
    })

    it('should read no page alias whose query value the row check refuses', () => {
      expect(checkedTable.readPageUrl('https://example.com/en/v/123?skin=dark')).toBeUndefined()
    })

    it('should build no page from a passed value the row check refuses', () => {
      const value = embedRows([
        {
          key: 'video',
          main: 'https://player.example.com/{id}',
          aliases: ['https://example.com/{show}/{id}'],
          checks: { show: digitsRegex },
          page: { main: 'https://example.com/{show}/{id}' },
        },
      ])
      const table = defineEmbedUrls(value)
      const url = 'https://player.example.com/123'

      expect(table.getPageUrl(url, { values: { show: 'news' } })).toBeUndefined()
      expect(table.getPageUrl(url, { values: { show: '7' } })).toBe('https://example.com/7/123')
    })

    it('should read no profile whose value the row check refuses', () => {
      expect(checkedTable.readProfileUrl('https://example.com/u/alice')).toBeUndefined()
    })
  })

  describe('with a value read in any letter case', () => {
    const caseRows = embedRows([
      {
        key: 'video',
        main: 'https://player.example.com/{user}/{id}',
        page: { main: 'https://example.com/v/{id}' },
      },
    ])
    const caseTable = defineEmbedUrls(caseRows, { lenient: { valueCase: ['user', 'id'] } })

    it('should write a player value in lowercase', () => {
      const value = 'https://player.example.com/Alice/ABC'

      expect(caseTable.getMainUrl(value)).toBe('https://player.example.com/alice/abc')
    })

    it('should read a value of a page that writes fewer values than its player', () => {
      const read = caseTable.readPageUrl('https://example.com/v/ABC')

      expect(read?.values).toEqual({ id: 'abc' })
    })
  })

  it('should read no page from a player URL', () => {
    expect(table.readPageUrl('https://player.example.com/video/abc')).toBeUndefined()
  })

  describe('a player whose route word a page template takes as a value', () => {
    const value = embedRows([
      {
        key: 'video',
        main: 'https://example.com/v/{id}/embed',
        page: {
          main: 'https://example.com/v/{id}/',
          aliases: ['https://example.com/v/{id}/{slug}/'],
        },
      },
    ])
    const routeTable = defineEmbedUrls(value, { lenient: { textCase: true } })

    it('should read no page from the player', () => {
      expect(routeTable.readPageUrl('https://example.com/v/abc/embed')).toBeUndefined()
    })

    it('should read no page from the player in capitals', () => {
      expect(routeTable.readPageUrl('https://example.com/v/abc/EMBED')).toBeUndefined()
    })

    it('should read the page with its slug', () => {
      const read = routeTable.readPageUrl('https://example.com/v/abc/my-video/')
      const expected = {
        id: 'abc',
        slug: 'my-video',
      }

      expect(read?.values).toMatchObject(expected)
    })
  })

  it('should read a page whose id is spelled as a route word of the player', () => {
    const value = embedRows([
      {
        key: 'video',
        main: 'https://example.com/embed/{id}',
        aliases: ['https://example.com/v/{id}/{slug}'],
        page: { main: 'https://example.com/v/{id}/{slug}' },
      },
    ])
    const table = defineEmbedUrls(value)
    const read = table.readPageUrl('https://example.com/v/embed/my-video')
    const expected = {
      id: 'embed',
      slug: 'my-video',
    }

    expect(read?.values).toEqual(expected)
  })

  it('should read no page for a table whose rows name none', () => {
    const value = embedRows([{ key: 'live', main: 'https://player.example.com/live/{channel}' }])

    const pageless = defineEmbedUrls(value)

    expect(pageless.readPageUrl('https://example.com/watch/abc')).toBeUndefined()
  })

  describe('on another host its table lists', () => {
    const hostRows = embedRows([
      {
        key: 'video',
        main: 'https://player.example.com/video/{id}',
        page: { main: 'https://www.example.com/watch/{id}' },
        profile: { main: 'https://www.example.com/@{user}' },
      },
      {
        key: 'clip',
        main: 'https://player.example.com/clip/{id}',
        page: { main: 'https://clips.example.org/{id}' },
      },
    ])
    const hostTable = defineEmbedUrls(hostRows, {
      hosts: { exact: ['www.example.com', 'm.example.com'] },
    })

    it('should read a page', () => {
      const value = 'https://m.example.com/watch/abc'
      const expected = {
        key: 'video',
        values: { scheme: 'https', host: 'm.example.com', id: 'abc' },
      }

      expect(hostTable.readPageUrl(value)).toMatchObject(expected)
    })

    it('should read a profile', () => {
      const value = 'https://m.example.com/@alice'
      const expected = {
        key: 'video',
        values: { scheme: 'https', host: 'm.example.com', user: 'alice' },
      }

      expect(hostTable.readProfileUrl(value)).toMatchObject(expected)
    })

    it('should read no page whose own host the table does not list', () => {
      expect(hostTable.readPageUrl('https://m.example.com/abc')).toBeUndefined()
    })
  })
})

describe('defineEmbedUrls with a carried URL', () => {
  const rows = embedRows([
    {
      key: 'file',
      main: 'https://player.example.com/?file={file}{&title}',
      aliases: ['https://player.example.com/play?file={file}{&title}'],
      carriedUrl: 'file',
    },
  ])
  const table = defineEmbedUrls(rows, { isQueryKept: false })

  it('should build a URL that reads back the escapes of the carried URL', () => {
    const value = { file: 'https://example.com/a%23b.mp3' }
    const expected = 'https://player.example.com/?file=https://example.com/a%2523b.mp3'

    expect(table.buildUrl('file', value)).toBe(expected)
  })

  it('should build a URL that reads back a plus sign of the carried URL', () => {
    const value = { file: 'https://example.com/a+b.mp3' }
    const expected = 'https://player.example.com/?file=https://example.com/a%2Bb.mp3'

    expect(table.buildUrl('file', value)).toBe(expected)
  })

  it('should build nothing from a carried URL that holds half of an emoji', () => {
    const value = { file: 'https://example.com/a\ud83d.mp3' }

    expect(table.buildUrl('file', value)).toBeUndefined()
  })

  it('should build a carried URL with no escape as given', () => {
    const value = { file: 'https://example.com/a.mp3' }
    const expected = 'https://player.example.com/?file=https://example.com/a.mp3'

    expect(table.buildUrl('file', value)).toBe(expected)
  })

  it('should build every spelling with the escapes of the carried URL', () => {
    const value = { file: 'https://example.com/a%23b.mp3' }
    const expected = [
      'https://player.example.com/?file=https://example.com/a%2523b.mp3',
      'https://player.example.com/play?file=https://example.com/a%2523b.mp3',
    ]

    expect(table.buildUrls('file', value)).toEqual(expected)
  })

  it('should keep the escapes of a value beside the carried URL', () => {
    const value = {
      file: 'https://example.com/a.mp3',
      title: 'a%23b',
    }
    const expected = 'https://player.example.com/?file=https://example.com/a.mp3&title=a%23b'

    expect(table.buildUrl('file', value)).toBe(expected)
  })
})

describe('defineEmbedUrls with wrapper rows', () => {
  const rows = embedRows([
    { key: 'track', main: 'https://player.example.com/{?url,start}', unwrap: 'url' },
    {
      key: 'track',
      main: 'https://example.com/{user}/{track}{?start}',
      aliases: ['{scheme}://{host}/{user}/{track}/{?start}'],
    },
    { key: 'video', main: 'https://video.example.com/{id}' },
    { key: 'video', main: 'https://example.com/player.swf{?url}', unwrap: 'url' },
  ])
  const table = defineEmbedUrls(rows, {
    hosts: { exact: ['example.com', 'www.example.com'] },
    checks: { user: wordOrHyphenRegex },
    isQueryKept: false,
  })

  it('should read the URL in a wrapper with the escapes the URL holds', () => {
    const value = 'https://player.example.com/?url=https%3A//example.com/alice%252Dsmith/song'
    const expected = {
      user: 'alice-smith',
      track: 'song',
    }

    const read = table.readUrl(value)

    expect(read?.values).toEqual(expected)
  })

  it('should type the values of a key holding a wrapper row as its item row gives them', () => {
    const value = 'https://example.com/player.swf?url=https%3A//video.example.com/abc'
    const expected = ['abc']

    const read = table.readUrl(value)
    // The wrapper's template holds no `id`, and it would make the item's `id` optional.
    const ids: Array<string> = read?.key === 'video' ? [read.values.id] : []

    expect(ids).toEqual(expected)
  })

  it('should read the values the wrapper holds beside the URL', () => {
    const value = 'https://player.example.com/?url=https%3A//example.com/alice/song&start=2'
    const expected = {
      start: '2',
      user: 'alice',
      track: 'song',
    }

    const read = table.readUrl(value)

    expect(read?.values).toEqual(expected)
  })

  it('should read a bare URL of the item', () => {
    const value = 'https://example.com/alice/song'
    const expected = {
      user: 'alice',
      track: 'song',
    }

    const read = table.readUrl(value)

    expect(read?.values).toEqual(expected)
  })

  it('should report a read inside a wrapper written unlike its main URL as inexact', () => {
    const value = 'https://player.example.com/?url=https%3A//example.com/alice/song'
    const expected = {
      isAliasMatch: false,
      isExactMatch: false,
    }

    expect(table.readUrl(value)).toMatchObject(expected)
  })

  it('should report a read of the main URL a wrapper builds as exact', () => {
    const value = 'https://player.example.com/?url=https://example.com/alice/song'
    const expected = {
      isAliasMatch: false,
      isExactMatch: true,
    }

    expect(table.readUrl(value)).toMatchObject(expected)
  })

  it('should report a bare URL of an item a wrapper builds as an inexact alias', () => {
    const value = 'https://example.com/alice/song'
    const expected = {
      isAliasMatch: true,
      isExactMatch: false,
    }

    expect(table.readUrl(value)).toMatchObject(expected)
  })

  it('should build the main URL of an item row that needs a name its wrapper writes', () => {
    const rows = embedRows([
      { key: 'track', main: 'https://player.example.com/{?url,token}', unwrap: 'url' },
      {
        key: 'track',
        main: 'https://example.com/{user}/{track}?token={token}',
        aliases: ['{scheme}://{host}/{user}/{track}/{token}'],
      },
      { key: 'track', main: 'https://example.com/{user}/{track}' },
    ])
    const tokened = defineEmbedUrls(rows, { hosts: { exact: ['example.com'] }, isQueryKept: false })
    const value = 'https://example.com/alice/song/s-1'
    const expected = 'https://player.example.com/?url=https://example.com/alice/song&token=s-1'

    expect(tokened.getMainUrl(value)).toBe(expected)
  })

  it('should read through a later wrapper of the same template whose item reads', () => {
    const rows = embedRows([
      { key: 'track', main: 'https://player.example.com/{?url,src}', unwrap: 'url' },
      { key: 'track', main: 'https://player.example.com/{?url,src}', unwrap: 'src' },
      { key: 'track', main: 'https://example.com/{user}/{track}' },
    ])
    const shared = defineEmbedUrls(rows)
    const value =
      'https://player.example.com/?url=https%3A//evil.test/alice/song&src=https%3A//example.com/alice/song'
    const expected = {
      user: 'alice',
      track: 'song',
    }

    const read = shared.readUrl(value)

    expect(read?.values).toMatchObject(expected)
  })

  it('should read a relative URL in a wrapper against its base', () => {
    const rows = embedRows([
      { key: 'track', main: 'https://example.com/{user}/{track}' },
      {
        key: 'track',
        main: 'https://player.example.com/{?path}',
        unwrap: 'path',
        unwrapBase: 'https://example.com',
      },
    ])
    const based = defineEmbedUrls(rows)
    const value = 'https://player.example.com/?path=/alice/song'
    const expected = 'https://example.com/alice/song'

    expect(based.getMainUrl(value)).toBe(expected)
  })

  it('should return undefined for a relative URL in a wrapper with no base', () => {
    const rows = embedRows([
      { key: 'track', main: 'https://player.example.com/{?path}', unwrap: 'path' },
      { key: 'track', main: 'https://example.com/{user}/{track}' },
    ])
    const baseless = defineEmbedUrls(rows)
    const value = 'https://player.example.com/?path=/alice/song'

    expect(baseless.readUrl(value)).toBeUndefined()
  })

  it('should return undefined for a host-relative URL in a wrapper that resolves off its base', () => {
    const rows = embedRows([
      {
        key: 'track',
        main: 'https://player.example.com/{?path}',
        unwrap: 'path',
        unwrapBase: 'https://example.com',
      },
      { key: 'track', main: 'https://example.com/{user}/{track}' },
    ])
    const based = defineEmbedUrls(rows)
    const value = 'https://player.example.com/?path=//evil.test/alice/song'

    expect(based.readUrl(value)).toBeUndefined()
  })

  it('should read a row page on a table with wrapper rows', () => {
    const rows = embedRows([
      { key: 'track', main: 'https://player.example.com/{?url}', unwrap: 'url' },
      {
        key: 'track',
        main: 'https://example.com/{user}/{track}/{token}',
        page: { main: 'https://example.com/{user}/{track}' },
      },
    ])
    const wrapped = defineEmbedUrls(rows)
    const expected = {
      key: 'track',
      values: { user: 'alice', track: 'song' },
    }

    expect(wrapped.readPageUrl('https://example.com/alice/song')).toMatchObject(expected)
  })

  it('should return undefined for a wrapper whose URL no row reads', () => {
    const value = 'https://player.example.com/?url=https%3A//evil.test/alice/song'

    expect(table.readUrl(value)).toBeUndefined()
  })

  it('should write the main URL of a key whose first row is a wrapper inside that wrapper', () => {
    const value = 'https://example.com/alice/song'
    const expected = 'https://player.example.com/?url=https://example.com/alice/song'

    expect(table.getMainUrl(value)).toBe(expected)
  })

  it('should write the main URL of a key whose wrapper follows its rows bare', () => {
    const value = 'https://example.com/player.swf?url=https%3A//video.example.com/abc'
    const expected = 'https://video.example.com/abc'

    expect(table.getMainUrl(value)).toBe(expected)
  })

  it('should keep the fragment of a wrapper on the main URL', () => {
    const value = 'https://player.example.com/?url=https%3A//example.com/alice/song#t=30'
    const expected = 'https://player.example.com/?url=https://example.com/alice/song#t=30'

    expect(table.getMainUrl(value)).toBe(expected)
  })

  it('should drop the fragment of a wrapper on a table that keeps no fragment', () => {
    const value = 'https://player.example.com/?url=https%3A//example.com/alice/song#t=30'
    const expected = 'https://player.example.com/?url=https://example.com/alice/song'
    const fragmentless = defineEmbedUrls(rows, {
      hosts: { exact: ['example.com', 'www.example.com'] },
      checks: { user: wordOrHyphenRegex },
      isQueryKept: false,
      isFragmentKept: false,
    })

    expect(fragmentless.getMainUrl(value)).toBe(expected)
  })

  it('should build a key whose first row is a wrapper inside that wrapper', () => {
    const value = {
      user: 'alice',
      track: 'song',
      start: '2',
    }
    const expected = 'https://player.example.com/?url=https://example.com/alice/song&start=2'

    expect(table.buildUrl('track', value)).toBe(expected)
  })

  it('should build a wrapper that reads back an escaped # of the item', () => {
    const value = {
      user: 'alice',
      track: 'song#2',
    }
    const expected = 'https://player.example.com/?url=https://example.com/alice/song%25232'

    expect(table.buildUrl('track', value)).toBe(expected)
  })

  it('should build the main URL from the row it read with the wrapper values in the wrapper', () => {
    const value =
      'https://player.example.com/?url=https%3A//www.example.com/alice/song/%3Fstart%3D2'
    const expected = 'https://player.example.com/?url=https://example.com/alice/song&start=2'

    const read = table.readUrl(value)
    const builtUrl =
      read &&
      table.buildUrl(read.key, read.values, {
        rawValues: read.rawValues,
        select: (row) => row.main === read.row.main,
      })

    expect(builtUrl).toBe(expected)
  })

  it('should write the main URL a build from the row it read writes', () => {
    const value =
      'https://player.example.com/?url=https%3A//www.example.com/alice/song/%3Fstart%3D2'
    const expected = 'https://player.example.com/?url=https://example.com/alice/song&start=2'

    expect(table.getMainUrl(value)).toBe(expected)
  })

  it('should throw for a wrapper row whose template writes its unwrap name in no query', () => {
    const value = embedRows([
      { key: 'track', main: 'https://player.example.com/{url}', unwrap: 'url' },
      { key: 'track', main: 'https://example.com/{user}/{track}' },
    ])

    const throwing = () => defineEmbedUrls(value)

    expect(throwing).toThrow()
  })

  it('should throw for a wrapper row whose key has no item row', () => {
    const value = embedRows([
      { key: 'track', main: 'https://player.example.com/{?url}', unwrap: 'url' },
      { key: 'video', main: 'https://example.com/{id}' },
    ])

    const throwing = () => defineEmbedUrls(value)

    expect(throwing).toThrow('The track row unwraps url, which no track row without unwrap reads')
  })
})
