import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'
import { yearRegex } from '../../utils/urls.js'

const checks = { year: yearRegex }

// A segment with a dot in it is a file, as `/blog/rsd.axd`, and one of four digits is a year, as
// `/2014/06/default.aspx`.
const isInstallFolder = (path: string): boolean => {
  return !path.split('/').some((segment) => segment.includes('.') || yearRegex.test(segment))
}

// A blog ends its links in `.aspx` or in nothing. A feed link names a category by its id alone.
const pages = urlRows([
  {
    key: 'category',
    main: '{scheme}://{host}{/base*}/syndication.axd?category={categoryId}',
    aliases: [
      '{scheme}://{host}{/base*}/category/syndication.axd?category={categoryId}',
      '{scheme}://{host}{/base*}/category/feed/syndication.axd?category={categoryId}',
    ],
  },
  {
    key: 'category',
    variant: 'aspx',
    main: '{scheme}://{host}{/base*}/category/{category}.aspx',
    aliases: ['{scheme}://{host}{/base*}/category/feed/{category}.aspx'],
  },
  {
    key: 'category',
    main: '{scheme}://{host}{/base*}/category/{category}',
    aliases: ['{scheme}://{host}{/base*}/category/feed/{category}'],
  },
  { key: 'author', main: '{scheme}://{host}{/base*}/author/{author}.aspx' },
  {
    key: 'author',
    main: '{scheme}://{host}{/base*}/author/{author}',
    aliases: ['{scheme}://{host}{/base*}/syndication.axd?author={author}'],
  },
  {
    key: 'post',
    main: '{scheme}://{host}{/base*}/post.aspx?id={postId}',
    aliases: ['{scheme}://{host}{/base*}/syndication.axd?post={postId}'],
  },
  {
    key: 'post',
    variant: 'aspx',
    main: '{scheme}://{host}{/base*}/post{/post*}.aspx',
    aliases: ['{scheme}://{host}{/base*}/post/feed{/post*}.aspx'],
  },
  {
    key: 'post',
    main: '{scheme}://{host}{/base*}/post{/post*}',
    aliases: ['{scheme}://{host}{/base*}/post/feed{/post*}'],
  },
  {
    key: 'tag',
    main: '{scheme}://{host}{/base*}/?tag=/{tag}',
    aliases: [
      '{scheme}://{host}{/base*}/?tag={tag}',
      '{scheme}://{host}{/base*}/syndication.axd?tag={tag}',
    ],
  },
  // A page the owner wrote and the posts of one year or month, with no feed of their own.
  { key: 'home', main: '{scheme}://{host}{/base*}/page/{page}' },
  { key: 'home', main: '{scheme}://{host}{/base*}/{year}{/tail*}' },
  { key: 'home', main: '{scheme}://{host}{/base*}/calendar{/tail*}' },
  {
    key: 'home',
    main: '{scheme}://{host}{/base*}/',
    aliases: [
      '{scheme}://{host}{/base*}/default.aspx',
      '{scheme}://{host}{/base*}/archive',
      '{scheme}://{host}{/base*}/archive.aspx',
      '{scheme}://{host}{/base*}/contact',
      '{scheme}://{host}{/base*}/contact.aspx',
      '{scheme}://{host}{/base*}/search',
      '{scheme}://{host}{/base*}/search.aspx',
      '{scheme}://{host}{/base*}/syndication.axd',
    ],
    checks: { base: isInstallFolder },
  },
])

export const blogengine = definePageUrls(pages, {
  checks,
  lenient: { textCase: true, trailingSlash: true },
})
