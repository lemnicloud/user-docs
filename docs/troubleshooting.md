---
title: Troubleshooting
description: "Fix failed deploys and services that will not start. Begin with the Deployments tab, then check cell state, logs, credentials, and common error messages."
---

Start with the service's **Deployments** tab. Open the failed deployment's events and build log. For a service that deployed but does not serve requests, check **Overview** for its cell state, then **Logs & Monitoring** if available.

| Symptom | What to check |
| --- | --- |
| Changes or deployment controls are unavailable | Confirm your email, check your namespace role, and ask the administrator if account changes have been disabled. |
| Repository not found or authentication failed | Verify the URL, read permission, selected Git credentials, and transport. Add the generated SSH public key at the Git host. |
| No branch or tag by that name | Check the configured ref, including `main` versus `master`, and confirm it still exists upstream. |
| Repository checks unavailable | Try again shortly. Contact the administrator if no build capacity becomes available. |
| Repository host's identity changed | Ask the administrator to verify the host's key change. Replacing the deploy key does not resolve a host identity mismatch. |
| Build fails | Find the first failing command in the build log. Check the working directory, dependency installation, build variables, and runtime compatibility. |
| Build exceeds its time limit | The message is "The build took longer than 5 minutes." The number follows the namespace's limit. A limit that isn't a whole number of minutes is shown in seconds. Reduce work, make use of available build caching, or split the build. Check for commands waiting for interactive input. |
| The build used more than 1 GB of disk outside /srv and the build cache. | Delete temporary files in the same step that creates them. Point tool caches at the build cache instead of `$HOME` or `/tmp`. Avoid downloading large artifacts you don't keep. |
| Builds aren't allowed in this namespace. | Ask the namespace's administrator. |
| Build did not produce the binary | Check the compiled output path relative to the working directory, and ensure it is a regular file rather than a symlink or directory. |
| Public URL returns 503 | Wait for a healthy cell; check the port, start command, binding to `0.0.0.0`, cell count, deployment status, and credit balance. |
| Application reports a read-only filesystem | Move dependency installation to the build script. Write persistent data to a mounted volume and temporary files to scratch space. |
| A saved workflow change is not running | Choose **Deploy** after **Save workflow**. Source editor **Save** also requires a later deployment. |
| Volume cannot attach or service cannot scale out | Check that the volume is unattached and compatible with the service's model. A service with a volume supports only one cell. |
| Files tab is unavailable | Enable Private or Public S3 access on that volume, check that it is ready, and use an account with namespace write access. |
| S3 says NoSuchBucket | Check the namespace endpoint, exact volume name, S3 access setting, and volume readiness. Create the volume in the console first. |
| S3 signature fails | Check endpoint, credentials, SigV4 configuration, and the client's clock. Do not mix keys and endpoints from different namespaces. |
| Volume remains full after deleting files | Check retained snapshots. They may still hold the deleted data; remove unneeded snapshots or increase capacity within your limits. |
| Snapshot deletion is blocked | Wait for an unfinished restore to complete, then retry. |
| Scheduled job is skipped | Check whether its previous run is still active and whether storage execution is available. Read the run's message on the [schedule page](scheduled-jobs.md#a-schedules-page). |
| Snapshot retention reports an error | Check for snapshots used by unfinished restores and ensure there is room for a new capture. Paused [schedules](scheduled-jobs.md#retention-and-run-states) do not run retention. |
| Volume export to Google Drive fails | Check the connected account in [Settings → Integrations](backups.md#connect-google-drive), and that your Drive has space. Read the run's message on the [schedule page](scheduled-jobs.md#a-schedules-page). |
| Domain is not Ready | Confirm the exact DNS target and verification record, wait for DNS propagation, and check HTTPS settings. TXT verification records must remain in place. |
| Private hostname does not resolve | Join both services to the same network and namespace. Check the target service has healthy running cells. |
| Out of credits | Check the affected namespace's balance. |

When contacting us, include the namespace, service or volume name, deployment or schedule time, and exact error message. Remove passwords, tokens, and private keys from copied logs. Do not send secret values to diagnose repository or storage access.
