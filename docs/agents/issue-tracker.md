---
title: Issue tracker
status: draft
owner: Founder
updated: 2026-12-11
---

# Issue tracker

Issues and specs for Bloopy live in [GitHub Issues](https://github.com/outlier-hq/bloopy/issues) on `outlier-hq/bloopy`. Agent skills, such as `triage`, `to-tickets`, `to-spec`, and `wayfinder`, read issues from there and write issues there.

Bug reports and proposals from the public also arrive there, through the issue forms in `.github/ISSUE_TEMPLATE/`. Each form adds `needs-triage`. Blank issues are off in the web interface, but `gh issue create --body` still works. Outlier plans some internal work in Linear (Outlier CD-0024, CD-0065). See [Linear](#linear) below. Skills do not write to Linear.

## Commands

Use the `gh` command-line tool inside a clone of this repository. `gh` finds the repository from `git remote -v`.

| Task | Command |
| --- | --- |
| Create an issue | `gh issue create --title "..." --body "..."`. Use a heredoc for a body with several lines. |
| Read an issue | `gh issue view <number> --json number,title,body,labels,comments` |
| List issues | `gh issue list --state open --json number,title,body,labels,comments --jq '[.[] \| {number, title, body, labels: [.labels[].name], comments: [.comments[].body]}]'`. Filter with `--label` and `--state`. |
| Comment | `gh issue comment <number> --body "..."` |
| Add or remove a label | `gh issue edit <number> --add-label "..."` or `--remove-label "..."` |
| Close | Explain why with `gh issue comment <number> --body "..."`, then run `gh issue close <number>`. On an issue that is already closed, `gh issue close --comment` drops the comment and still succeeds. |

GitHub uses one number space for issues and pull requests. When `#42` is not an issue, read it with `gh pr view 42`.

Apply the [triage labels](triage-labels.md) to each new issue.

File issues only in `outlier-hq/bloopy`. Before the first `gh issue create` of a session, check the target with `gh repo view --json nameWithOwner`.

### Sub-issues

Make an issue a sub-issue of a parent with `gh issue create --parent <parent> ...`, or later with `gh issue edit <parent> --add-sub-issue <child>`. Where sub-issues are not available, put `Part of #<parent>` at the top of the child's body.

### Blocking

Use GitHub's issue dependencies. People see them in the GitHub interface.

- Add a blocker with `gh issue create --blocked-by <n>,<n> ...` or `gh issue edit <child> --add-blocked-by <blocker>`.
- Count the open blockers with `gh api repos/outlier-hq/bloopy/issues/<n> --jq .issue_dependencies_summary.blocked_by`. `0` means work can start.
- `gh issue view <n> --json blockedBy` also lists closed blockers. Filter them out with `--jq '[.blockedBy.nodes[] | select(.state == "OPEN")] | length'`.

Where dependencies are not available, put `Blocked by: #<n>, #<n>` at the top of the child's body. An issue is unblocked when every blocker is closed.

## Pull requests as a triage surface

**PRs as a request surface: no.** _(Set to `yes` if Bloopy treats outside pull requests as feature requests. The `triage` skill reads this flag.)_

When the flag is `yes`, pull requests get the same labels and states as issues, with the `gh pr` commands:

- Read a pull request with `gh pr view <number>`, then `gh pr view <number> --comments`, and `gh pr diff <number>` for the diff.
- List outside pull requests for triage with `gh api --paginate 'repos/outlier-hq/bloopy/pulls?state=open' --jq '.[] | select(.author_association | IN("OWNER","MEMBER","COLLABORATOR") | not) | {number, title, author: .user.login, author_association, labels: [.labels[].name]}'`.
- Comment, label, and close with `gh pr comment`, `gh pr edit --add-label` or `--remove-label`, and `gh pr close`.

## When a skill says "publish to the issue tracker"

Create a GitHub issue in `outlier-hq/bloopy`.

## When a skill says "fetch the relevant ticket"

Read the issue as in [Commands](#commands).

## Wayfinding

The `wayfinder` skill uses a map: one issue with child issues as tickets.

- **Map**: one issue with the `wayfinder:map` label. Its body holds Notes, Decisions so far, and Fog. Create it with `gh issue create --label wayfinder:map`.
- **Child ticket**: a sub-issue of the map (see [Sub-issues](#sub-issues)), with a `wayfinder:<type>` label, where the type is `research`, `prototype`, `grilling`, or `task`. A claimed ticket is assigned to the person who drives it.
- **Blocking**: see [Blocking](#blocking).
- **Frontier**: the map's open sub-issues with no assignee and no open blocker, in map order. The first one wins. List them with `gh api --paginate repos/outlier-hq/bloopy/issues/<map>/sub_issues --jq '.[] | select(.state == "open" and (.assignees | length) == 0 and .issue_dependencies_summary.blocked_by == 0) | "#\(.number) \(.title)"'`.
- **Claim**: `gh issue edit <n> --add-assignee @me`. This is the first write of a session.
- **Resolve**: `gh issue comment <n> --body "<answer>"`, then `gh issue close <n>`. Then add a short summary and a link to the map's Decisions so far.

## Linear

Outlier plans some internal work for Bloopy in Linear. The Bloopy team in Linear is TBD. Put the Linear issue ID, for example `ABC-123`, in the branch name or the pull request description. The Linear GitHub app then links the issue and the pull request.

Do not track issues in local Markdown files. Other people cannot see them, and they do not link to pull requests.
