---
title: The service page
description: "Reference for every tab on an angelbase service page: Overview, Sleeping and Waking status, Logs & Monitoring, Deployments, Environment, Shell (which wakes On-demand services), Custom Domains, Traffic, and Settings."
---

Click a service on the **Services** page to open it. The header shows its status and source, and its **Overview** tab starts with **Connectivity**, which shows its type and region. An [On-demand](scaling.md#on-demand) service shows **Sleeping** when no cell is allocated, **Waking** while a cell is starting, and **Ready** once the app is listening. On the right are **Visit**, which opens the public address of a web service, and **Deploy**.

**Deploy** builds and rolls out the latest commit of the configured branch, or the current editor file. For repository services, the arrow next to it lets you deploy a specific branch, tag, or commit once. See [Deploy another ref](build-and-run.md#deploy-another-ref). Deploying a sleeping On-demand service wakes it, and the deployment completes once the new release is running.

## Overview

![Overview tab of a repository service, showing Connectivity, Repository and Compute](/img/services/service-overview.png)

The top row has three cards:

- **Connectivity**: the public address, custom domains, and, if the service is in a private network, its private hostname.
- **Repository**, **Editor source**, or **Application**: where the code comes from, the runtime, the branch or current release, and the start and build commands.
- **Compute**: the model, tier, and cell count, or **On-demand**, with total CPU and memory. **Adjust scale** jumps to Settings.

Below that:

- **Source editor**, for services created from the code editor. See [Source editor](source-editor.md).
- **Branches**, for repository services. See [Branch services](branches.md).
- **Cells**, one row per running copy with its slot, state, release, and start time. If a cell exited, the **Note** column says why. A sleeping On-demand service shows that it has no allocated cells.
- **Latest activity**, the most recent deployment with its events and build log.

## Logs & Monitoring

![Logs & Monitoring tab with the Source filter and the Overview charts](/img/services/service-logs-monitoring.png)

A dashboard with CPU, memory, network, request, and volume charts, HTTP requests, and the service's logs. Use **Source** to filter between application, HTTP, and build logs, and **Search** to filter log lines. Times follow the time zone in your [profile](../get-started/console-tour.md#profile).

Your application's logs are whatever it writes to stdout and stderr.

## Deployments

![Deployments tab with the latest deployment's events expanded](/img/services/service-deployments.png)

The history of deployments, newest first. The latest one shows its events with timestamps, and a **Build log** section if it ran a build. The build log opens by itself when a build fails.

| State | Meaning |
| --- | --- |
| Queued | Waiting to start. |
| Checking out | Fetching the source and running the build. |
| Rolling out | Starting cells on the new release. |
| Ready | Finished. |
| Failed | Stopped with an error. The previous release keeps running. |

Entries labeled "Environment variables changed" come from saving the **Environment** tab. They reuse the running build.

## Environment

![Environment tab with two variables and the Set by the platform panel](/img/services/service-environment.png)

The service's run-time variables and the variables the platform sets for you. See [Environment and secrets](environment.md).

Some applications also have an **Actions** tab, where you manage that app, for example setting a password or creating a user. See the application's page.

## Shell

![Shell tab before connecting, with the Connect button](/img/services/service-shell.png)

Choose **Connect** to open a terminal on a running cell. If the service is [On-demand](scaling.md#on-demand) and sleeping, **Connect** wakes it first and waits for a cell. If the session ends, **Reconnect** starts a new one. The source under `/srv` is read-only. Files on a mounted volume are live data, so be careful what you change there.

A service has one shell session at a time. You can also open it from your own terminal with [abcli](../api-keys.md#install-abcli):

```sh
abcli service shell web
```

To run a single command and get its output, use `abcli service exec`. It runs in `/srv` with the service's variables, and abcli exits with the command's exit status, so it works in scripts:

```sh
abcli service exec web -- ls -la
abcli service exec web -- "php artisan migrate --force"
```

Put the command after `--`. Quote it as one argument to use pipes or `&&`. A command stops after 60 seconds unless you set `--timeout` (up to 600), and output over 1 MB is cut off. Both need the Developer role or above in the namespace, or a Read + Write key. Every command you run this way is listed on the namespace [Activity](../activity.md) feed, so don't put passwords or tokens in it; use the shell for those.

## Custom Domains

![Custom Domains tab with the default address, a subdomain, and a root domain](/img/services/service-domains.png)

Serve a web service on your own domain, with HTTPS. Your default address keeps working. Setting up DNS is covered in [Domains and private networks](../domains-and-networks.md#add-a-custom-domain).

## Traffic

![Traffic tab of my-app, with port 3000, the default route, and Public traffic profiles](/img/services/service-traffic.png)

Available only for public web services, including public packaged applications. Private applications and workers have no Traffic tab.

- **Ports:** edit the primary port (`PORT`), or expand **Additional ports** to configure up to nine stable slots (`ADDITIONAL_PORT_1` to `ADDITIONAL_PORT_9`). Save, then deploy to apply port changes.
- **Routes:** each numbered card shows a path, the service it goes to, and the destination port, plus whether it matches exactly and strips the path. A route can target one of this service's additional ports or another web service's primary port in the same namespace. The **Default route** panel shows where unmatched requests go. Use **Add route** to add one.
- **Public traffic:** optional HTTP protection that runs before requests reach the service. See [Public traffic](public-traffic.md).

Route and Public traffic changes apply without redeploying. See [Ports and service types](build-and-run.md#ports-and-service-types) and [Routes](../domains-and-networks.md#route-a-path-to-another-service).

## Settings

![Settings tab showing Deployment workflow and Compute & scale](/img/services/service-settings.png)

| Section | What it does | More |
| --- | --- | --- |
| Deployment workflow | Repository, branch, build script, build variables, and start command. Applies on the next deploy. | [Build and run](build-and-run.md) |
| Compute & scale | Tier and number of running cells, including **On-demand**. | [Scaling](scaling.md) |
| Automatic deploys | **Stay Current** and webhooks. | [Scaling](scaling.md#automatic-runtime-updates), [Webhooks](webhooks.md) |
| Persistent storage | Attach, detach, and browse volumes. | [Persistent storage and S3](../storage.md) |
| Private network | Join or leave a network. Cells are replaced one at a time. | [Domains and private networks](../domains-and-networks.md#connect-services-privately) |
| Danger zone | **Delete service**. | |

Deleting a service stops every cell and removes its releases, deployments, and environment variables. Volumes are kept, so delete them separately if you no longer need the data. A service with branches can't be deleted until its branches are gone.
