---
title: Deploy your first service
description: "Walkthrough: deploy a hello-world web service from the console's code editor, check that it is running, change the code, and stop or delete it."
---

This walkthrough deploys a small web service from the built-in code editor, so you don't need a repository yet. You need a [verified account](create-account.md#verify-your-email) and some credit in the namespace.

The **New service** form has five steps for public services: Service, Source, Traffic, Resources, and Compute. Private applications skip Traffic. Each step shows what's still missing next to its **Next** button.

## 1. Name it, pick a region and a runtime

1. Open **Services** in the sidebar and choose **New service**.
2. Under **Service identity**, enter a name. Use 3 to 50 lowercase letters, digits or dashes. The public address appears under the field. Services can't be renamed later.
3. Under the name, choose a **Region** card, the one closest to your visitors. The runtimes on offer and the address depend on it. With one region, it's already selected.
4. Under **Runtime or application**, keep the **Runtime** tab and pick a runtime, such as Go.
5. Leave **Stay Current** on and choose **Next**.

![The first step of Create a service, with the Go runtime selected](/img/get-started/new-service-runtime.png)

## 2. Use the starter code

1. Under **Source**, choose **Code editor**.
2. Keep the starter file. It's a small HTTP server that reads its port from `PORT`.
3. Leave **Build script**, **Compiled binary**, and the start **Command** as the runtime filled them in.
4. Choose **Next**.

![The Source step with the Code editor tab and the Go starter file](/img/get-started/new-service-editor.png)

![The lower part of the Source step with the build script, compiled binary, and start command](/img/get-started/new-service-editor-build.png)

## 3. Set up traffic

Leave **Public HTTP** on so the service gets a public HTTPS address. Turning it off would create a background worker with no inbound traffic.

**Primary port** is already set to `3000` and exposed to the app as `PORT`, which the starter reads. Leave **Additional ports** and **Routes** alone for this walkthrough.

![Traffic step with Public HTTP on, primary port 3000, and Additional ports collapsed](/img/get-started/first-deploy-traffic.png)

Choose **Next**.

## 4. Skip the extras

For this service you don't need storage, a network, or variables. Leave **Persistent storage** on **None** and **Private network** empty. If the runtime lists required variables under **Environment variables**, fill them in. Choose **Next**.

## 5. Choose a size and deploy

1. Pick a **Model**. The smallest tier that fits the runtime is selected, which is enough here.
2. Keep one cell.
3. Check the estimate on the right. It shows the monthly cost for 720 hours of running, and the hourly rate.
4. Choose **Create & deploy**.

## Check that it's running

The console opens the service page. Under **Latest activity** you can follow the deployment as it goes from Queued to Checking out, Rolling out, and Ready. The build output is under **Build log**.

Once the status next to the name says Ready and the **Cells** table shows a running cell, choose **Visit**. The starter answers with a greeting such as `Hello from angelbase!`. The exact text depends on the runtime's starter file.

![Overview of docs-hello, with status Ready, release v1, Editor source, and the Source editor](/img/get-started/first-deploy-overview.png)

If the deployment fails, open its **Build log** first. [Build and run](../services/build-and-run.md) explains what happens during a deploy, and [Troubleshooting](../troubleshooting.md) covers common errors.

## Change the code

The **Source editor** is on the service's **Overview** tab.

1. Edit the response text.
2. Choose **Save & deploy**.

**Save** on its own stores the file for the next deploy but leaves the running service alone. See [Source editor](../services/source-editor.md) for the details.

## Stop or delete it

To stop paying for compute, open **Settings**, set **Running cells** to 0 under **Compute & scale**, and choose **Apply scaling**. Stored source files and build caches are still billed while the service is stopped. Raise the count again to start it.

To remove the service completely, use **Delete service** at the bottom of **Settings** and type the service name to confirm.
