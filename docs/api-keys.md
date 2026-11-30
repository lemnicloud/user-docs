---
title: API keys
description: "Create API keys on your angelbase profile for scripts and CI. Each key belongs to one namespace, is shown only once, and can read, request deployments, or create, update, and delete resources."
---

API keys let you work with angelbase from a script or CI job without signing in to the console. Create and revoke them on **Profile** at `/app/account`, in the **API keys** section. They are not the [S3 credentials](secrets.md#s3) or git clone secrets on a namespace's Secrets page.

You need a verified, [approved account](get-started/create-account.md) to create or use a key. Each key belongs to one namespace and follows your current access there.

See the [API reference](https://angelbase.ai.id/api) for supported endpoints, PocketBase collection fields, and examples.

![API keys section on Profile, with no keys yet](/img/api-keys/section.png)

## Create a key

1. Open **Profile** from the account menu and choose **New key**.
2. Enter a **Key name**, pick the **Namespace**, and choose a **Permission**:
   - **Read** can view services and deployments in that namespace.
   - **Read + Write** can do the same and request deployments.
   - **Manage resources** can also create and update services, networks, volumes, members, secrets, environment variables, domains, routes, webhooks, schedules, and snapshots.
   - **Manage and delete** can also delete those resources.

   Every permission except Read requires write access to the namespace. A key can only do what your role allows. For example, adding or removing members or domains needs the owner or admin role. No key can delete the namespace or browse, upload, or download volume files.
3. Choose **Create key**.

![Create API key dialog, with the name ci-deploy, namespace angel, and Read + Write selected](/img/api-keys/create.png)

The full key is shown only once. Copy it immediately and store it as a secret. The list on **Profile** later shows only a short preview. Keys begin with `ac_key_`.

![Copy your API key dialog, with the key value blurred](/img/api-keys/reveal.png)

## Revoke or rotate

Choose **Revoke** next to the key, then confirm **Revoke key**. The key stops working immediately.

![Revoke API key confirmation for ci-deploy](/img/api-keys/revoke.png)

To rotate a key, create a new one, update your script or CI secret, then revoke the old key.

A key does not expire on its own. It also stops working if you change your account password, if you lose access to the namespace, or if your administrator disables your account. If you lose write access but still have read access, a key with a higher permission can still read but can no longer request deployments or change resources. Create new keys after a password change.

Actions taken with a key appear on the namespace [Activity](activity.md) feed under your handle.

## Keep keys safe

Treat an API key like a password. Don't commit it to a repository, put it in a URL, or use it in a client-side app. Store it in your CI's secret store or a local environment variable. If a key leaks, revoke it and create a new one. Give each job or environment its own key, and choose the narrowest permission the job needs: **Read** to inspect, **Read + Write** to deploy, **Manage resources** only for jobs that change configuration, and **Manage and delete** only for jobs that tear resources down.
