---
title: Build and run
description: "How an angelbase deploy works: source checkout, the build script and cache, build time and disk limits, ports and workers, deploying a sleeping On-demand service, the read-only /srv file system, compiled binaries, and rollbacks."
---

Every deploy goes through the same three stages, which match the numbered parts of **Settings > Deployment workflow**:

1. Source: angelbase fetches the configured branch or tag, or takes the current editor file.
2. Build: your build script runs, if you have one.
3. Run: cells start with your start command and are put behind the load balancer once they're up.

Changes to the workflow take effect on the next deploy. They don't touch what's running.

## Changing the source

For a service without branches, **Settings > Deployment workflow > Source** has the same **GitHub** and **Git** cards as service creation. Pick the new provider and repository, then **Save workflow**. The change resets the checkout and build cache; the running cells keep the current release until you deploy again.

You can't switch the source of a branch, or of a service that has branches — delete the branches first, or create a new service. You also can't switch while a deploy is running. A Git service with branches can still change the credentials its branches share.

## Ports and service types

A web service needs a port. angelbase sets environment variable `PORT` to it, and your app has to listen on that port on all interfaces (`0.0.0.0`), not just `localhost`. Read the value from the environment instead of hard-coding it.

Turn off **Public HTTP** in the creation form's **Traffic** step to create a worker, which has no public address and receives no inbound traffic. Use it for queue consumers, bots, and other background jobs.

When you create a public web service, the form fills in a port: usually `3000` for your own code, a random free port for namespace admins, or the application's own port. You can change it during creation or later under **Traffic > Ports**. Save changes, then deploy to apply them. Existing cells keep their deployed ports until they are replaced.

Expand **Additional ports** to define up to nine more HTTP listeners. Each has a stable slot, a port number, and an optional label. The app receives `ADDITIONAL_PORT_1` through `ADDITIONAL_PORT_9` for configured slots only, and deleting a port never renumbers the remaining slots. Port numbers must be unique within the service and between 1 and 65535. Listen on all interfaces for these ports too.

A port definition does not create a public route automatically. Add routes during creation, or later under **Traffic > Routes**. You can send a path to this service's additional ports, or to another web service's primary port in the same namespace. Remove a route before deleting the additional port it uses. The default `/` destination remains this service's primary port. The primary port determines deployment readiness; an unused additional listener does not block deployment.

Private applications such as PostgreSQL and background workers have no Traffic tab.

## The build script

![Deployment workflow on my-app, with the repository, branch, and build script](/img/services/build-workflow.png)

**Working directory** in the Source step sets which folder inside the repository is built and run. Leave it empty for the repository root. You can change it later under **Settings > Deployment workflow**.

The script runs after checkout, from the working directory, with your environment variables and build variables set. Write it as you would in a shell:

```sh
npm ci
npm run build
```

- If any command fails, the deploy stops and the previous release keeps running.
- Common package managers and compilers (npm, Yarn, pnpm, Bun, pip, uv, Poetry, Cargo, Go, and others) already keep their caches in the build cache, so you don't need to configure them.
- For anything else, `$ANGEL_BUILD_CACHE` points to a directory that survives between builds. Put custom caches there, for example `$ANGEL_BUILD_CACHE/my-tool`.
- Leave the script empty if your app needs no build step.

The output is in the **Build log** on the [Deployments](service-page.md#deployments) tab.

### Build cache

The build cache's size is shown under the build script. **Clear** empties it, and the next build downloads and compiles everything again. A service and its [branches](branches.md) share one cache.

### Build limits

Every build has a time limit and a disk limit. The defaults are 5 minutes and 1 GB. Your administrator can change them for a namespace, so ask your administrator if your builds need more.

The time limit covers only the build command itself. Cloning the repository, setting up the build, and publishing the result don't count.

The disk limit covers files the build writes outside the app directory and the build cache: `/tmp`, `/var/tmp`, and the home directory (`$HOME`). The app's own files under `/srv` and the build cache don't count toward the build disk limit. They count toward the namespace's repository storage instead.

When the build command finishes, anything it left running in the background is stopped. A build can't leave a process behind, so don't start daemons or watchers in the build command.

When a build hits a limit, the deploy fails with one of these messages:

- "The build took longer than 5 minutes." The number follows the namespace's limit. A limit that isn't a whole number of minutes is shown in seconds.
- "The build used more than 1 GB of disk outside /srv and the build cache."
- "Builds aren't allowed in this namespace." Your administrator has turned builds off for the namespace.

## Build output and the file system

The checked-out source, including everything the build produced, is mounted read-only at `/srv` in the running service. The start command runs from the working directory inside it. As a result:

- Install dependencies and generate assets in the build script, not at startup.
- Write data you want to keep to a [volume](../storage.md). Volumes are mounted under `/srv/<mount path>`.
- Use `/tmp` or `/var/tmp` for scratch files. They're gone when the cell is replaced.

## Compiled binary

Runtimes that compile to a single executable offer **Compiled binary**. When it's on, only the file at **Binary path** is shipped to the running service, not the rest of the source. This can make startup faster and storage cheaper.

The path is relative to the working directory. For example, a build that runs `go build -o target .` pairs with **Binary path** `target` and the start command `./target`.

Leave it off if your app needs other files at run time, such as templates, static assets, or shared libraries.

## The start command

The **Run** field (**Command** in the New service form) is the command that starts your service, run from the working directory. Keep the process in the foreground. A command that starts a daemon and exits leaves nothing running.

## Deploy another ref

On repository services, the arrow next to **Deploy** opens **Deploy a branch, tag or commit**. Use it to deploy a one-off ref, for example to roll back to a commit you know works. The service's configured branch doesn't change.

Rolling back code doesn't undo database migrations or restore volume data.

## How cells are replaced

Without a volume, new cells start on the new release before the old ones stop, so there's no downtime. A volume can only be mounted by one cell at a time, so a service with a volume stops its old cell before the new one starts. Expect a short interruption when you deploy a stateful service.

A sleeping [On-demand](scaling.md#on-demand) service is woken by a deploy or a runtime update. The build finishes, the new release becomes current, and a cell starts so the new release is ready to serve. The deployment completes once that cell is running. If the service was stopped or scaled to **0**, the release is activated without starting a cell. In every case a stopped service stays stopped until you start it.

## Reset the stored repository

angelbase keeps its own clone of your repository. If checkouts keep failing because that clone is in a bad state, open the **...** menu on **Deployment workflow** and choose **Reset repository**. The clone is deleted and the current branch is downloaded again. Running cells keep serving their files. For a service with branches, the whole family is reset.

## Change the repository

You can change the repository URL, credentials, and branch under **Source** in the workflow. Two exceptions:

- A service with branches keeps its repository. Its credentials can still change, and the branches use the new ones.
- A branch always builds from its parent's repository with its parent's credentials.
