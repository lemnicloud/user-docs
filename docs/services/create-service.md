---
title: Create a service
description: "Create an angelcloud service from your Git repository, the code editor, or a packaged application. Public services go through source, traffic, resources, and compute."
---

Open **Services** and choose **New service**. Public services follow Service → Source → Traffic → Resources → Compute. Private applications skip Traffic, and the cost estimate and **Create & deploy** button appear on the last one. Creating the service starts its first deployment straight away.

You can deploy three kinds of source:

- A Git repository, built with a runtime.
- A single file written in the code editor, built with a runtime.
- A ready-to-use application, which needs no source at all.

## Step 1: Service

**Service identity** is the name: 3 to 50 lowercase letters, digits or dashes, starting and ending with a letter or digit. For a web service it becomes part of the address, `<name>.<namespace>.in.angelcloud.lemniskett.moe`. You can't rename a service later.

Under **Runtime or application**, choose the **Runtime** tab for your own code or the **Application** tab for packaged software. See [Runtimes](/runtimes/) and [Applications](/applications/).

**Stay Current** redeploys the service when a new version of its runtime is released. It's on by default and may be locked on by your administrator. See [Automatic runtime updates](scaling.md#automatic-runtime-updates).

## Step 2: Source

### From a Git repository

1. Choose the **Repository** tab and paste the repository URL. Use the **HTTPS** / **SSH** switch to pick the transport; switching rewrites the URL to the other form.
2. Under **Credentials**, choose how angelcloud signs in to the repository. Public HTTPS repositories need none.
3. Set **Branch or tag**. It defaults to `master`, so change it if your repository uses `main`.
4. Set **Working directory** if the app lives in a subdirectory, such as `apps/api` in a monorepo. Leave it empty for the repository root.

When you pick a repository, the service name follows the repository name until you edit the name yourself.

Don't put a username, password or token in the URL. The form rejects it; use credentials instead.

#### Private repositories

Credentials are stored as git clone secrets on the [Secrets](../secrets.md) page and can be reused by other services.

- HTTPS: choose **New** next to **Credentials** and enter a username and access token from your Git host.
- SSH: an SSH key is required. Choose **New key** to generate one, then add the public key it shows as a deploy key in your repository settings.

**Manage secrets** opens the namespace **Secrets** page in a new tab.

![The Source step with the Repository tab, an HTTPS URL and the Credentials field](/img/services/new-service-repository.png)

### From the code editor

Choose the **Code editor** tab to write a single source file in the browser. Each runtime that supports this comes with a starter file, and the tab is disabled for runtimes that don't. The file can be up to 512 KB.

After creation you edit the file on the service's **Overview** tab. See [Source editor](source-editor.md).

### Build and start

These fields apply to both repository and editor sources:

- **Build script** (optional) runs after the source is checked out, for example `npm ci && npm run build`.
- **Compiled binary** (offered by some runtimes) ships a single file to the running service instead of the whole source tree. Set **Binary path** to the file your build produces.
- **Build variables** are variables that exist only during the build.
- **Command** is the start command, run from the working directory. For example `node dist/server.js`.

### From a ready-to-use application

On the **Application** tab, the second step is called **Startup** instead of **Source**. The application brings its own command. Public applications configure their ports in the following Traffic step. Private applications keep their internal port and have no traffic controls. Some applications are private services: they have no public address and are reachable only through a private network, so pick one in the next step. 
![The Application tab with PocketBase selected](/img/services/new-service-application.png)

## Step 3: Traffic

![Traffic step with a path route draft for /api to my-app](/img/services/new-service-traffic.png)

For your own code and public applications, ports and routes have their own step, separate from Source. Private applications such as PostgreSQL skip this step and keep their internal listener.

**Public HTTP** gives the service a public HTTPS address. Turn it off to create a background worker for queues, bots, or scheduled work.

**Primary port** is where your app listens, exposed as `PORT`. The Default destination panel shows the public address and the listener that receives unmatched requests.

- **Additional ports** lets you add up to nine HTTP ports, with optional labels. Each slot is exposed as `ADDITIONAL_PORT_1` through `ADDITIONAL_PORT_9`; deleting a port never renumbers the remaining slots. Namespace owners and admins can add **Routes** before the first deploy. Enter a path, choose this service’s additional port (or another web service’s primary port in the namespace), and optionally enable Exact path or Strip path. Routes can also be changed later in the Traffic tab.

The Public HTTP switch chooses whether your own code runs as a web service or worker. [Build and run](build-and-run.md) covers these fields in depth.

When a route targets another service, it uses that service’s primary port. Only this service’s additional ports can be chosen as a destination on this service; primary remains the default for unmatched paths.

## Step 4: Resources

![Resources step with persistent storage set to None, no networks, and environment variables](/img/services/new-service-resources.png)

For private applications, Resources is step 3 and Compute is step 4.

**Persistent storage** is optional for your own code and starts as **New volume** for applications, since most of them keep data.

- **New volume**: give it a name and size. You're billed for the data actually written, up to the size. Volumes can grow later but never shrink.
- **Existing volume**: attach a volume that isn't attached to any service. Only volumes on the model you pick in Compute are listed.
- **Mount path**: the volume is mounted at `/srv/<path>`. For your own code this is a directory in the repository, and anything the repository has there is hidden while the volume is mounted. Applications set their own path.

A service with a volume runs exactly one cell.

**Private network** lets the service reach other services in the network by name, and be reached by them. See [Domains and private networks](../domains-and-networks.md#connect-services-privately).

Some applications ask for a private network that already contains another service, such as MariaDB. The form shows a warning naming what is missing. Pick a matching network, or choose **Ignore requirements** to continue. That choice applies only to this creation.

**Environment variables** are passed to the build and the running service. If the runtime or application requires variables, they're listed first with a suggested value where there is one, and they can't be removed. A **Variable reference** link points to the application's own documentation when it has one. See [Environment and secrets](environment.md).

## Step 5: Compute

1. Pick a **Model**. Models that don't offer the runtime, or have no tier big enough for it, can't be selected.
2. Slide to a tier. The CPU and memory shown are per cell.
3. Set **Cells**, the number of copies to run.

![The Compute step with a model and tier selected and the monthly estimate](/img/services/new-service-compute.png)

The panel on the right shows the estimated compute cost per month (based on 720 hours) and per hour. Storage is billed separately, by the data stored. If the namespace doesn't have enough CPU or memory left under its limits, the form tells you how much is left.

Choose **Create & deploy**. The console opens the new service's page, where you can follow the first deployment.

## Where your source is kept

angelcloud keeps its own copy of each repository and editor file, plus a build cache per service. Both are listed under **Storage** and count towards the namespace's repository storage. If a stored repository gets into a bad state, **Reset repository** in the service's [Deployment workflow](build-and-run.md#reset-the-stored-repository) downloads it again.
