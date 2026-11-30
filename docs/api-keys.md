---
title: API keys
description: "Create API keys on a namespace's Secrets page for scripts and CI. A key belongs to the namespace, is shown only once, and can read, read and write, or also delete."
---

API keys let a script, CI job, or the CLI work with a namespace without signing in to the console. A key belongs to its namespace, not to the person who created it, so it keeps working when members join or leave.

Owners and admins create and revoke keys on the namespace's **Secrets** page, in the **API keys** section. Other members see that the section exists but not the keys. API keys are separate from the [S3 credentials](secrets.md#s3) and Git secrets on the same page.

See the [API reference](https://angelbase.ai.id/api) for supported endpoints, PocketBase collection fields, and the access each one needs.

## Create a key

1. Open the namespace's **Secrets** page and choose **Add** next to **API keys**.
2. Enter a **Name** and choose the key's **Access**:
   - **Read** views services, deployments, usage, and activity.
   - **Read + Write** also creates and changes resources, and deploys.
   - **Read + Write + Delete** also deletes resources.
3. Choose **Create key**.

The full key is shown only once. Copy it immediately and store it as a secret. Keys begin with `ac_key_`. The list later shows only a short preview and when each key was last used.

No key can create or delete a namespace, change its owners, open a shell, browse or upload volume files, or manage API keys. Those stay in the console.

## Change, revoke, or rotate

Choose **Edit** in a key's menu to rename it or change its access. The key itself stays the same, and the change applies to its next request.

Choose **Revoke** in a key's menu, then confirm **Revoke key**. The key stops working immediately. Webhooks and schedules created with the key stop running too.

To rotate a key, create a new one, update your script or CI secret, then revoke the old key.

A key does not expire on its own. A key for a personal namespace also stops working while that account is disabled.

Actions taken with a key appear on the namespace [Activity](activity.md) feed under the key's name.

## Keep keys safe

Treat an API key like a password. Don't commit it to a repository, put it in a URL, or use it in a client-side app. Store it in your CI's secret store or a local environment variable. If a key leaks, revoke it and create a new one. Give each job or environment its own key, and choose the narrowest access it needs.
