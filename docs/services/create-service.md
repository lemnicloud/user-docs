---
title: Create a service
description: "Step-by-step reference for the New service form: name and runtime, Git repository or editor source, ports and routes, volumes and networks, variables, compute size, and the On-demand cost estimate."
---

Open **Services** and choose **New service**. Public services go through five steps: Service, Source, Traffic, Resources, and Compute. Private applications skip Traffic, so for them Resources is step 3 and Compute is step 4. The cost estimate and **Create & deploy** appear on the last step, and creating the service starts its first deployment straight away.

You can deploy three kinds of source:

- A Git repository, either chosen from GitHub or pasted as a URL, built with a runtime.
- A single file written in the code editor, built with a runtime.
- A ready-to-use application, which needs no source at all.

## Step 1: Service

**Service identity** is the name: 3 to 50 lowercase letters, digits, or dashes, starting and ending with a letter or digit. The limit leaves room for [branch](branches.md) names, which add a suffix. For a web service it becomes part of the address, `<name>.<namespace>.<region domain>`. You can't rename a service later.

**Region** is where the service runs. Choose it first, from the cards under the name in **Service identity**, each shown with its country's flag. The region decides the runtimes and applications listed, the models and tiers in Compute, the private networks you can join, whether On-demand is offered, and the public address. In Singapore the domain is `in.angelbase.ai.id`, so the address is `<name>.<namespace>.in.angelbase.ai.id`. When only one region is available, it's shown as a single selected card.

Pick the region closest to your visitors. A service with a volume stays in its region, because volumes can't move between regions.

Under **Runtime or application**, choose the **Runtime** tab for your own code or the **Application** tab for packaged software. See [Runtimes](/runtimes/) and [Applications](/applications/).

**Stay Current** redeploys the service when a new version of its runtime is released. It's on by default and may be locked on by your administrator. See [Automatic runtime updates](scaling.md#automatic-runtime-updates).

## Step 2: Source

### From GitHub

Choose the **Repository** tab and select **GitHub** on the left of the source switch. GitHub is connected once in **Settings → Integrations**: connect your account there and install the App on your account or organization. After that, this step only lists the repositories the namespace's connected accounts can read; choose one and continue.

Search the repositories the connected people can read and choose one. **Branch or tag** is empty by default and follows the repository's default branch; type a branch or tag, or pick one of the suggestions, to deploy something else. The service deploys again on every push to that branch unless you turn off **Automatic deploys** on its **Settings** tab. A tag with the same name as the branch doesn't deploy it; a service pinned to a tag deploys only when that tag is pushed.

Private repositories need no credentials: the platform mints a short-lived installation token for each checkout. A namespace writer connects the account in **Settings → Integrations**; readers can't connect or change it.

### From a Git URL

1. Choose the **Repository** tab, select **Git**, and paste the repository URL. Use the **HTTPS** / **SSH** switch to pick the transport; switching rewrites the URL to the other form.
2. Under **Credentials**, choose how angelbase signs in to the repository. Public HTTPS repositories need none.
3. Set **Branch or tag**. It defaults to `master`, so change it if your repository uses `main`.
4. Set **Working directory** if the app lives in a subdirectory, such as `apps/api` in a monorepo. Leave it empty for the repository root.

When you pick a repository, the service name follows the repository name until you edit the name yourself.

Don't put a username, password, or token in the URL. The form rejects it; use credentials instead.

#### Private repositories

Credentials are stored as git clone secrets on the [Secrets](../secrets.md) page and can be reused by other services.

- HTTPS: choose **New** next to **Credentials** and enter a username and access token from your Git host.
- SSH: an SSH key is required. Choose **New key** to generate one, then add the public key it shows as a deploy key in your repository settings.

**Manage secrets** opens the namespace **Secrets** page in a new tab.

![The Source step with the Repository tab, an HTTPS URL and the Credentials field](/img/services/new-service-repository.png)

### From the code editor

Choose the **Code editor** tab to write a single source file in the browser. Each runtime comes with a starter file. The file can be up to 512 KB.

After creation you edit the file on the service's **Overview** tab. See [Source editor](source-editor.md).

### Build and start

These fields apply to both repository and editor sources:

- **Build script** (optional) runs after the source is checked out, for example `npm ci && npm run build`.
- **Compiled binary** (offered by some runtimes) ships a single file to the running service instead of the whole source tree. Set **Binary path** to the file your build produces.
- **Build variables** are variables that exist only during the build.
- **Command** is the start command, run from the working directory. For example `node dist/server.js`.

### From a ready-to-use application

On the **Application** tab, the second step is called **Startup** instead of **Source**. The application brings its own command. Public applications configure their ports in the following Traffic step. Private applications keep their internal port and have no traffic controls. Some applications are private services: they have no public address and are reachable only through a private network, so pick one in the next step.

![The Application tab with MariaDB selected](/img/services/new-service-application.png)

## Step 3: Traffic

![Traffic step with Public HTTP on, a primary port, and the default route](/img/services/new-service-traffic.png)

For your own code and public applications, ports and routes have their own step. Private applications such as PostgreSQL skip it and keep their internal listener.

- **Public HTTP** gives the service a public HTTPS address. Turn it off to create a background worker for queues, bots, or scheduled work.
- **Primary port** is where your app listens, exposed as `PORT`. The form fills in a port: usually `3000` for your own code, or a free port for namespace admins. Keep it or change it. The **Default route** panel shows the public address and the listener that receives unmatched requests.
- **Additional ports** adds up to nine more HTTP listeners, exposed as `ADDITIONAL_PORT_1` through `ADDITIONAL_PORT_9`.
- **Routes** sends a path to one of this service's additional ports or to another web service's primary port. Namespace owners and admins can add them here or later on the **Traffic** tab.

[Ports and service types](build-and-run.md#ports-and-service-types) explains how ports, slots, and workers behave. [Route a path to another service](../domains-and-networks.md#route-a-path-to-another-service) covers route options.

## Step 4: Resources

![Resources step with persistent storage set to None, no networks, and environment variables](/img/services/new-service-resources.png)

**Persistent storage** is optional for your own code and starts as **New volume** for applications, since most of them keep data.

- **New volume**: give it a name and size. You're billed for the data actually written, up to the size. Volumes can grow later but never shrink.
- **Existing volume**: attach a volume that isn't attached to any service. Only volumes on the model you pick in Compute are listed.
- **Mount path**: the volume is mounted at `/srv/<path>`. For your own code this is a directory in the repository, and anything the repository has there is hidden while the volume is mounted. Applications set their own path, and so do some runtimes: workerd keeps its data at `.wrangler`, and the form shows that path instead of letting you change it.

A service with a volume runs at most one cell. You can still choose **On-demand**, which also never runs more than one cell.

**Private network** lets the service reach other services in the network by name, and be reached by them. Only networks in the service's region are listed. See [Domains and private networks](../domains-and-networks.md#connect-services-privately).

Some applications ask for a private network that already contains another service, such as MariaDB. The form shows a warning naming what is missing. Pick a matching network, or choose **Ignore requirements** to continue. That choice applies only to this creation.

**Environment variables** are passed to the build and the running service. If the runtime or application requires variables, they're listed first with a suggested value where there is one, and they can't be removed. A **Variable reference** link points to the application's own documentation when it has one. See [Environment and secrets](environment.md).

## Step 5: Compute

1. Pick a **Model**. Only the models in the region you chose are shown. Models that don't offer the runtime, or have no tier big enough for it, can't be selected.
2. Slide to a tier. The CPU and memory shown are per cell.
3. Set **Cells**, the number of copies to run. For an eligible public web service, the step between **0** and **1** is **On-demand**. See [On-demand](scaling.md#on-demand).

![The Compute step with a model and tier selected and the monthly estimate](/img/services/new-service-compute.png)

The panel on the right is titled **Estimated compute cost**. It shows a monthly figure based on 720 hours (30 days), and the matching hourly rate. For **On-demand**, that estimate assumes the cell runs 25% of the time, so it uses a quarter of one cell's rate. The 25% figure is a planning estimate, not a cap or a promised bill. Actual compute charges follow the time a cell is allocated, with a one-minute minimum, as explained in [Credits and cost](../accounts-and-billing.md#credits-and-cost). Sleeping compute is not billed after that minimum. Storage is billed separately, by the data stored, including while the service is sleeping or stopped. If the namespace doesn't have enough CPU or memory left under its limits, the form tells you how much is left.

Choose **Create & deploy**. The console opens the new service's page, where you can follow the first deployment.

## Where your source is kept

angelbase keeps its own copy of each repository and editor file, plus a build cache per service. Both are listed under **Storage** and count towards the namespace's repository storage. If a stored repository gets into a bad state, **Reset repository** in the service's [Deployment workflow](build-and-run.md#reset-the-stored-repository) downloads it again.
