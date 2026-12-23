import { checks, hosts } from '../pages/gitlab.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows } from '../utils/rows.js'

// The feeds of every GitLab install. The table claims a feed only on gitlab.com: a self-hosted
// instance is known by its page markup, which a feed URL does not carry. A project path has any
// depth and ends at a `/-/` separator, not always the first: in
// `/{ns}/{project}/-/{x}/-/releases.atom` the project is `{ns}/{project}/-/{x}`.
const feeds = feedRows([
  {
    key: 'branch-commits',
    main: '{scheme}://{host}{/project*}/-/commits/{branch}?format=atom',
    aliases: [
      // `/-/commits/{branch}.atom` serves the bytes `?format=atom` does. Under a file path GitLab
      // reads the suffix as part of the file and redirects to the tree.
      '{scheme}://{host}{/project*}/-/commits/{branch}.atom',
    ],
  },
  // The commits of one file or folder under a branch, another feed under the same key.
  {
    key: 'branch-commits',
    main: '{scheme}://{host}{/project*}/-/commits/{branch}{/file*}?format=atom',
  },
  // A group's issues and merge requests, above the project rows that would read `groups` as a
  // namespace. Fetched on fdroid, inkscape and gitlab-org/security-products on 2026-11-28.
  { key: 'group-issues', main: '{scheme}://{host}/groups{/group*}/-/issues.atom' },
  { key: 'group-merge-requests', main: '{scheme}://{host}/groups{/group*}/-/merge_requests.atom' },
  { key: 'releases', main: '{scheme}://{host}{/project*}/-/releases.atom' },
  { key: 'tags', main: '{scheme}://{host}{/project*}/-/tags?format=atom' },
  { key: 'issues', main: '{scheme}://{host}{/project*}/-/issues.atom' },
  { key: 'merge-requests', main: '{scheme}://{host}{/project*}/-/merge_requests.atom' },
  // The signed-in user's dashboard feeds answer only with their `feed_token`, so they are
  // claimed and never built.
  { key: 'dashboard', main: '{scheme}://{host}/dashboard/projects.atom' },
  { key: 'dashboard-issues', main: '{scheme}://{host}/dashboard/issues.atom' },
  { key: 'dashboard-merge-requests', main: '{scheme}://{host}/dashboard/merge_requests.atom' },
  // A namespace or a project of any depth, after the rows its paths overlap.
  { key: 'activity', main: '{scheme}://{host}{/path*}.atom' },
])

// The filters, order and paging of the issue, merge request, commit, event and project lists. A
// name can hold a list or a map, as `label_name[]=` and `not[author_username]=`. A private feed
// takes a `feed_token`, `rss_token` or `private_token`.
const queryParamsRegex =
  /^(?:scope|state|confidential|search|in|label_name|milestone_title|milestone_id|release_tag|my_reaction_emoji|subscribed|assignee_id|assignee_username|author_id|author_username|closed_by_id|crm_contact_id|crm_organization_id|due_date|weight|epic_id|include_subepics|iteration_id|iteration_title|custom_field|not|or|approved_by_ids|approved_by_usernames|approver_ids|approver_usernames|deployed_after|deployed_before|draft|wip|environment|merge_user_id|merge_user_username|merged_after|merged_before|reviewer_id|reviewer_username|review_state|source_branch|target_branch|format|sort|page|per_page|limit|offset|event_filter|ref_type|path|author|committed_after|committed_before|topic|topic_id|tag|name|archived|non_archived|visibility_level|personal|owned|starred|active|min_access_level|language_name|namespace_path|full_paths|id_after|id_before|last_activity_after|last_activity_before|updated_after|updated_before|with_issues_enabled|with_merge_requests_enabled)(?:\[.*)?$/

export const gitlab = defineFeedUrls('gitlab', feeds, {
  hosts,
  checks,
  queryParams: queryParamsRegex,
})
