import { definePageUrls } from '../utils/pages.js'
import { urlRows } from '../utils/rows.js'
import { digitsRegex } from '../utils/urls.js'

// A category path joins the ids of its parents, as `20_27`.
const checks = {
  productId: digitsRegex,
  path: /^\d+(?:_\d+)*$/,
  informationId: digitsRegex,
  postId: digitsRegex,
}

// OpenCart prints the store root as `<base href>`, and the store is the folder that link sits in,
// with a last segment that ends in no slash read as a file.
// Without rewritten URLs, the query of `index.php` names a product, a category, an information page
// or a blog post.
const pages = urlRows([
  {
    key: 'store',
    main: '{scheme}://{host}{/base*}/{file}?route={route}&product_id={productId}',
    checks: { route: /^product\/product$/i },
  },
  {
    key: 'store',
    main: '{scheme}://{host}{/base*}/?route={route}&product_id={productId}',
    checks: { route: /^product\/product$/i },
  },
  {
    key: 'store',
    main: '{scheme}://{host}{/base*}/{file}?route={route}&path={path}',
    checks: { route: /^product\/category$/i },
  },
  {
    key: 'store',
    main: '{scheme}://{host}{/base*}/?route={route}&path={path}',
    checks: { route: /^product\/category$/i },
  },
  {
    key: 'store',
    main: '{scheme}://{host}{/base*}/{file}?route={route}&information_id={informationId}',
    checks: { route: /^information\/information$/i },
  },
  {
    key: 'store',
    main: '{scheme}://{host}{/base*}/?route={route}&information_id={informationId}',
    checks: { route: /^information\/information$/i },
  },
  {
    key: 'store',
    main: '{scheme}://{host}{/base*}/{file}?route={route}&journal_blog_post_id={postId}',
    checks: { route: /^journal3\/blog\/post$/i },
  },
  {
    key: 'store',
    main: '{scheme}://{host}{/base*}/?route={route}&journal_blog_post_id={postId}',
    checks: { route: /^journal3\/blog\/post$/i },
  },
  { key: 'store', main: '{scheme}://{host}{/base*}/' },
  { key: 'store', main: '{scheme}://{host}{/base*}/{file}' },
])

export const opencartJournal = definePageUrls(pages, { checks })
