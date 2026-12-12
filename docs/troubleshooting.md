---
title: Troubleshooting
description: "Symptom and fix table for angelbase: failed builds, Git access errors, 503s and On-demand wake timeouts, volumes, S3, pages, snapshots, schedules, domains, private networks, and credits."
---

Start with the service's **Deployments** tab. Open the failed deployment's events and build log. For a service that deployed but does not serve requests, check **Overview** for its cell state, then **Logs & Monitoring** if available.

| Symptom | What to check |
| --- | --- |
| Changes or deployment controls are unavailable | Confirm your email and check your namespace role. If the console says "This account is disabled.", ask your administrator to turn access back on. See [Account approval](get-started/create-account.md#account-approval). |
| Repository not found or authentication failed | Verify the URL, read permission, selected Git credentials, and transport. Add the generated SSH public key at the Git host. |
| No branch or tag by that name | Check the configured ref, including `main` versus `master`, and confirm it still exists upstream. |
| Repository checks unavailable | Try again shortly. If it keeps happening, ask your administrator. |
| Repository host's identity changed | Ask your administrator to verify the host's key change. Replacing the deploy key does not resolve a host identity mismatch. |
| Build fails | Find the first failing command in the build log. Check the working directory, dependency installation, build variables, and runtime compatibility. |
| "The build took longer than 5 minutes." | The number follows the namespace's limit, and a limit that isn't a whole number of minutes is shown in seconds. Reduce work, make use of available build caching, or split the build. Check for commands waiting for interactive input. |
| "The build used more than 1 GB of disk outside /srv and the build cache." | Delete temporary files in the same step that creates them. Point tool caches at the build cache instead of `$HOME` or `/tmp`. Avoid downloading large artifacts you don't keep. |
| "Builds aren't allowed in this namespace." | Your administrator has turned builds off for the namespace. Ask your administrator to turn them on. See [Build limits](services/build-and-run.md#build-limits). |
| Build did not produce the binary | Check the compiled output path relative to the working directory, and ensure it is a regular file rather than a symlink or directory. |
| Public URL returns 503 | Wait for a healthy cell; check the port, start command, binding to `0.0.0.0`, cell count, deployment status, and credit balance. For an [On-demand](services/scaling.md#on-demand) service, a 503 with a `Retry-After` header often means the app did not listen within the wake window (60 seconds by default). Check **Overview** for **Waking** or **Sleeping**, and confirm the start command binds promptly. |
| On-demand is not in the cell stepper | On-demand is only for public web services whose runtime supports it. Workers and private services cannot use it. If the step is missing on a public web service, the runtime does not support On-demand. |
| Shell says it cannot wake, or timed out waiting for a cell | The namespace may be below zero, the service may not be eligible to wake, or the app may be taking too long to listen. Check the balance on [Settings](settings.md#billing) and the start command, then try **Connect** again. |
| "A shell is already open for this service." | A service has one shell at a time, shared by the **Shell** tab and `abcli service shell`. Close the other session, or run single commands with `abcli service exec`, which doesn't wait for the shell. |
| "Too many commands are running in this service." | Up to four `abcli service exec` commands run in a service at once. Wait for one to finish, or lower `--timeout` on long ones. |
| `abcli service exec` exits with 124 | The command was stopped at its timeout (60 seconds by default). Raise `--timeout`, up to 600, or use the **Shell** tab for longer work. |
| Application reports a read-only filesystem | Move dependency installation to the build script. Write persistent data to a mounted volume and temporary files to scratch space. |
| A saved workflow change is not running | Choose **Deploy** after **Save workflow**. Source editor **Save** also requires a later deployment. |
| Page address returns 503 or an unavailable notice | Check the page's status on its **Overview** tab. Connect a public volume in the page's region, turn S3 on for that volume, and make sure the page is enabled. |
| Page serves the wrong site or 404s every path | Check the page's **Root folder** on **Settings**. A page with `/dist` serves files under `/dist`; leave it empty to serve the whole volume. |
| Page's custom domain is not Ready | Confirm the CNAME points at the page address, keep the record DNS-only unless you use CNAME + TXT, and choose **Check DNS** on the **Domains** tab. |
| Volume cannot attach or service cannot scale out | Check that the volume is unattached and compatible with the service's model. A service with a volume supports only one cell. A volume served by a page must be disconnected from the page first. |
| Files tab is unavailable | Enable Private or Public S3 access on that volume, check that it is ready, and use an account with namespace write access. |
| S3 says NoSuchBucket | Check the namespace endpoint, exact volume name, S3 access setting, and volume readiness. Create the volume in the console first. |
| S3 signature fails | Check endpoint, credentials, SigV4 configuration, and the client's clock. Do not mix keys and endpoints from different namespaces. |
| Volume remains full after deleting files | Check retained snapshots. They may still hold the deleted data; remove unneeded snapshots or increase capacity within your limits. |
| Snapshot deletion is blocked | Wait for an unfinished restore to complete, then retry. |
| Scheduled job is skipped | Check whether its previous run is still in progress, or whether the volume's storage is temporarily unavailable. Read the run's message on the [schedule page](scheduled-jobs.md#a-schedules-page). |
| Scheduled job fails with "The schedule's execution account or API key is unavailable" | The account that last saved the schedule is disabled or lost access, or its API key was revoked. Save the schedule again with an approved account or an active key. |
| Snapshot retention reports an error | Check for snapshots used by unfinished restores and ensure there is room for a new capture. Paused [schedules](scheduled-jobs.md#retention-and-run-states) do not run retention. |
| Volume export to Google Drive fails | Check the connected account in [Settings > Integrations](backups.md#connect-google-drive), and that your Drive has space. Read the run's message on the [schedule page](scheduled-jobs.md#a-schedules-page). |
| Domain is not Ready | Confirm the exact DNS target and verification record, wait for DNS propagation, and check HTTPS settings. TXT verification records must remain in place. |
| Private hostname does not resolve | Join both services to the same network and namespace. Check the target service has healthy running cells. A sleeping On-demand service is not reachable over its private hostname until a public request, a deployment, the **Shell** tab, or `abcli service exec` wakes it. |
| Out of credits | Check the affected namespace's balance on [Settings](settings.md#billing). Paid cells stop below zero and resume when the balance is back to zero or above. A paid On-demand service will not wake until the balance recovers. See [Credits and cost](accounts-and-billing.md#credits-and-cost). |

If you need to ask your administrator for help, include the namespace, service or volume name, deployment or schedule time, and exact error message. Remove passwords, tokens, and private keys from copied logs. Do not send secret values to diagnose repository or storage access.
