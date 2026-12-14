# Release and npm token runbook

## How publishing works

The [Release workflow](./workflows/release.yml) runs on pushes to `main`. Changesets creates a
release pull request when there are changesets to version. After that pull request is merged, the
same workflow invokes `yarn publish:all`.

The publish script in the root [package.json](../package.json) builds the workspaces, runs
`changeset version`, and publishes non-private workspaces in dependency order. It passes the
GitHub Actions secret `NPM_TOKEN` to Yarn as `YARN_NPM_AUTH_TOKEN`. Already-published versions are
skipped with `--tolerate-republish`. Only after publishing succeeds does the script create and push
package tags and force-update the `PROD` tag. The workflow triggers the docs deployment if the
Changesets action reports that packages were published.

## Token ownership and rotation

The npm account that owns the token and its expiry date are **not documented**. Confirm them with
the release maintainers; the GitHub secret's last-updated date does not establish when the token
was created or expires.

To rotate the token:

1. Sign in to the authorized npm account and review **Access Tokens**. Check the existing token's
   expiration and the account's access to every package published by this repository.
2. Create a granular access token with package and scope access sufficient to publish the affected
   packages, and **Read and write (publish and stage)** permission for direct publishing. Check the
   npm account and package 2FA requirements and configure the token accordingly. Record the
   expiration in the team's approved reminder or secret-management system, not in this repository.
3. In the repository's GitHub **Settings → Secrets and variables → Actions**, update the
   `NPM_TOKEN` repository secret. Restrict access to the authorized maintainers.
4. Verify the next release or rerun the failed release after following the checks below. Revoke the
   old token once the replacement is verified, if it is still active and no other system uses it.

Never put token values in source control, issues, logs, screenshots, or chat. See npm's
[access token documentation](https://docs.npmjs.com/about-access-tokens) and
[token creation instructions](https://docs.npmjs.com/creating-and-viewing-access-tokens).
npm documents that direct publishing using granular tokens is being deprecated in January 2027;
review its current guidance and consider [trusted publishing](https://docs.npmjs.com/trusted-publishers)
before changing the release process.

## Recovering from a failed release

1. Open the failed run in **Actions → Release** and inspect the failing step and its logs. A
   registry 404 during a publish request is not sufficient on its own to prove token expiry. Check
   the token's expiry, package access and 2FA settings, as well as the registry and any other
   reported errors.
2. Check which package versions were intended for release in the merged release pull request, and
   compare them with npm, for example with `npm view @equinor/mad-auth@<version> version`. A failure
   can leave some packages published and others unpublished. Do not assume the release is atomic or
   try to republish an existing version.
3. Check package tags, the `PROD` tag, and the docs-deploy job separately. Publishing may have
   stopped before the tag and deployment steps. Determine whether later releases or changes to
   `main` have occurred since the failed run.
4. After resolving the cause, rerun the failed job from the run's **Re-run jobs** menu only if
   releasing that run's commit is still appropriate. The publish script force-updates `PROD` and
   pushes tags, so rerunning an older commit can move the tag backwards. Coordinate recovery if
   newer releases have occurred.
5. Inspect the new run, npm package versions, tags and docs deployment. A successful rerun alone
   does not establish that all previously skipped downstream actions occurred.

For example, the [December 14, 2026 run](https://github.com/equinor/mad/actions/runs/49296098465)
failed on a 404 response while publishing `@equinor/mad-auth`. Its logs also report a separate
`pod install` failure because the runner's `.netrc` permissions were `0644` instead of `0600`.
Investigate each error independently; token expiry was not confirmed.
