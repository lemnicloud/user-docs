---
title: API keys
description: "Create API keys on a namespace's Secrets page for scripts and CI. A key belongs to the namespace, is shown only once, and can read, read and write, or also delete."
---

API keys let a script, CI job, or the CLI work with a namespace without signing in to the console. A key belongs to its namespace, not to the person who created it, so it keeps working when members join or leave.

Owners and admins create and revoke keys on the namespace's **Secrets** page at `/app/ns/<namespace>/secrets`, in the **API keys** section. Other members see that the section exists but not the keys. API keys are separate from the [S3 credentials](secrets.md#s3) and Git secrets on the same page.

You need a verified, [approved account](get-started/create-account.md) to create or change a key.

![API keys section on the Secrets page, with no keys yet](/img/api-keys/section.png)

## Create a key

1. Open the namespace's **Secrets** page and choose **Add** next to **API keys**.
2. Enter a **Name** and choose the key's **Access**:
   - **Read** views services, deployments, usage, and activity.
   - **Read + Write** also creates and changes resources, and deploys.
   - **Read + Write + Delete** also deletes resources.
3. Choose **Create key**.

![New API key dialog, with the name ci-deploy and Read + Write selected](/img/api-keys/create.png)

The full key is shown only once, on a dialog titled with the key's name. Copy it immediately and store it as a secret. Keys begin with `ac_key_`.

![ci-deploy is ready dialog, with the key value blurred](/img/api-keys/reveal.png)

The list later shows only a short preview and when each key was last used.

![API keys list on the Secrets page, with ci-deploy, Read + Write, and a blurred preview](/img/api-keys/list.png)

No key can open a shell, browse volume files, or manage API keys. A key also can't create or delete a namespace, or change its owners.

## Change, revoke, or rotate

Choose **Edit** in a key's menu to rename it or change its access. The key itself stays the same, and the change applies to its next request.

Choose **Revoke** in a key's menu, then confirm **Revoke key**. The key stops working immediately. Webhooks and schedules created with the key stop running too.

![Revoke ci-deploy confirmation, with Revoke key](/img/api-keys/revoke.png)

To rotate a key, create a new one, update your script or CI secret, then revoke the old key.

A key does not expire on its own. A key for a personal namespace also stops working if your administrator disables that account.

Actions taken with a key appear on the namespace [Activity](activity.md) feed as an API key under the key's name.

## Keep keys safe

Treat an API key like a password. Don't commit it to a repository, put it in a URL, or use it in a client-side app. Store it in your CI's secret store or a local environment variable. If a key leaks, revoke it and create a new one. Give each job or environment its own key, and choose the narrowest access it needs.
