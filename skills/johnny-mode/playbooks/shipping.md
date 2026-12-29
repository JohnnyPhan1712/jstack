# Shipping

Verify only. Use [Autopilot Full](autopilot-full.md) for authorized orchestration.

1. Record the PR, target, current base and head SHAs, actual merge candidate/tree, build environment and reviewer. Compare parent and candidate on the target surface. Require independent review for logic. Simple docs may use self-checks. For sensitive changes add specialist checks, rollback evidence and project approvals. Missing required review blocks.
2. Check requirements, project rules and downstream behavior, including changes to shared callers. Reuse only evidence whose inputs, affected code, build and behavior still match. A stable patch-id is insufficient. Distinguish reproducible build noise. Rerun affected or uncertain checks, especially when base, head, configuration or environment changed.
3. Confirm current CI, approvals, resolved threads, user review of interactions, correct destination and side effects. Return **PASS**, **PASS+NOTES** for nonblocking observations only, or **FAIL** for defects, stale or missing proof. Attach reviewer, revision, run evidence and unresolved risks. Walk bottom up and stop eligibility at the first gap even if higher PRs pass.
4. After a permitted merge re-read actual state, destination and merge commit. Distinguish queued, landed, failed and deployed. Confirm target contains the result before advancing. Recheck each child against the new base. New pushes, retargeting, merge and deployment each need their own authority.
