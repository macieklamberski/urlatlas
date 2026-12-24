import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'
import { digitsRegex } from '../../utils/urls.js'

const productRouteRegex = /^product\/product$/i
const categoryRouteRegex = /^product\/category$/i
const manufacturerRouteRegex = /^product\/manufacturer[/.](?:info|product)$/i
const informationRouteRegex = /^information\/information$/i
const blogPostRouteRegex = /^journal[23]\/blog[/.]post$/i

// A category path joins the ids of its parents, as `20_27`.
const checks = {
  productId: digitsRegex,
  path: /^\d+(?:_\d+)*$/,
  informationId: digitsRegex,
  manufacturerId: digitsRegex,
  postId: digitsRegex,
  blogCategoryId: digitsRegex,
  version: /^journal[23]$/i,
}

// OpenCart prints the store root as `<base href>`, and the store is the folder that link sits in,
// with a last segment that ends in no slash read as a file.
// Without rewritten URLs, the query of `index.php` names a product, a category, a manufacturer, an
// information page, the blog, a category of it or a blog post.
const pages = urlRows([
  {
    key: 'store',
    main: '{scheme}://{host}{/base*}/{file}?route={route}&product_id={productId}',
    checks: { route: productRouteRegex },
  },
  {
    key: 'store',
    main: '{scheme}://{host}{/base*}/{file}?route={route}&path={path}',
    checks: { route: categoryRouteRegex },
  },
  {
    key: 'store',
    main: '{scheme}://{host}{/base*}/{file}?route={route}&manufacturer_id={manufacturerId}',
    checks: { route: manufacturerRouteRegex },
  },
  {
    key: 'store',
    main: '{scheme}://{host}{/base*}/{file}?route={route}&information_id={informationId}',
    checks: { route: informationRouteRegex },
  },
  {
    key: 'store',
    main: '{scheme}://{host}{/base*}/{file}?route={route}&journal_blog_post_id={postId}',
    checks: { route: blogPostRouteRegex },
  },
  // The feed of the blog or of a blog category reads as that page.
  {
    key: 'store',
    main: '{scheme}://{host}{/base*}/{file}?route={version}/blog&journal_blog_category_id={blogCategoryId}',
    aliases: [
      '{scheme}://{host}{/base*}/{file}?route={version}/blog/feed&journal_blog_feed_category_id={blogCategoryId}',
      '{scheme}://{host}{/base*}/{file}?route={version}/blog.feed&journal_blog_feed_category_id={blogCategoryId}',
    ],
  },
  {
    key: 'store',
    main: '{scheme}://{host}{/base*}/{file}?route={version}/blog',
    aliases: [
      '{scheme}://{host}{/base*}/{file}?route={version}/blog/feed',
      '{scheme}://{host}{/base*}/{file}?route={version}/blog.feed',
    ],
  },
  {
    key: 'store',
    main: '{scheme}://{host}{/base*}/?route={route}&product_id={productId}',
    checks: { route: productRouteRegex },
  },
  {
    key: 'store',
    main: '{scheme}://{host}{/base*}/?route={route}&path={path}',
    checks: { route: categoryRouteRegex },
  },
  {
    key: 'store',
    main: '{scheme}://{host}{/base*}/?route={route}&manufacturer_id={manufacturerId}',
    checks: { route: manufacturerRouteRegex },
  },
  {
    key: 'store',
    main: '{scheme}://{host}{/base*}/?route={route}&information_id={informationId}',
    checks: { route: informationRouteRegex },
  },
  {
    key: 'store',
    main: '{scheme}://{host}{/base*}/?route={route}&journal_blog_post_id={postId}',
    checks: { route: blogPostRouteRegex },
  },
  {
    key: 'store',
    main: '{scheme}://{host}{/base*}/?route={version}/blog&journal_blog_category_id={blogCategoryId}',
    aliases: [
      '{scheme}://{host}{/base*}/?route={version}/blog/feed&journal_blog_feed_category_id={blogCategoryId}',
      '{scheme}://{host}{/base*}/?route={version}/blog.feed&journal_blog_feed_category_id={blogCategoryId}',
    ],
  },
  {
    key: 'store',
    main: '{scheme}://{host}{/base*}/?route={version}/blog',
    aliases: [
      '{scheme}://{host}{/base*}/?route={version}/blog/feed',
      '{scheme}://{host}{/base*}/?route={version}/blog.feed',
    ],
  },
  { key: 'store', main: '{scheme}://{host}{/base*}/' },
  { key: 'store', main: '{scheme}://{host}{/base*}/{file}' },
])

export const opencartJournal = definePageUrls(pages, { checks })
