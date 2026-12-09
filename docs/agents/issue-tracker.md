---
title: Issue tracker
status: draft
owner: Founder
updated: 2026-12-09
---

# Issue tracker

Bloopy uses two issue trackers (Outlier CD-0024, CD-0065):

| Tracker | Contents |
| --- | --- |
| [GitHub Issues](https://github.com/outlier-hq/bloopy/issues) | Bug reports and proposals from the public |
| Linear | Outlier's internal plans and tasks for Bloopy. The Bloopy team in Linear is TBD. |

## GitHub Issues

Use the `gh` command-line tool inside a clone of this repository.

| Task | Command |
| --- | --- |
| Read an issue | `gh issue view <number> --comments` |
| List open issues | `gh issue list --state open --json number,title,labels` |
| Create an issue | `gh issue create --title "..." --body "..."` |
| Comment | `gh issue comment <number> --body "..."` |
| Add or remove a label | `gh issue edit <number> --add-label "..."` or `--remove-label "..."` |
| Close | `gh issue close <number> --comment "..."` |

GitHub uses one number space for issues and pull requests. When `#42` is not an issue, read it with `gh pr view 42`.

Apply the [triage labels](triage-labels.md) to each new issue.

## Linear

Put the Linear issue ID, for example `ABC-123`, in the branch name or the pull request description. The Linear GitHub app then links the issue and the pull request.

Do not track issues in local Markdown files. Other people cannot see them, and they do not link to pull requests.
