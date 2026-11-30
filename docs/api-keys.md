---
title: API keys
description: "Create API keys on your angelbase profile for scripts and CI. Each key belongs to one namespace, is shown only once, and can read or also request deployments."
---

API keys let you call the angelbase API from a script or CI job without signing in to the console. Create and revoke them on **Profile** at `/app/account`, in the **API keys** section. They are not the [S3 credentials](secrets.md#s3) or git clone secrets on a namespace's Secrets page.

You need a verified, [approved account](get-started/create-account.md) to create or use a key. Each key belongs to one namespace and follows your current access there.

## Create a key

1. Open **Profile** from the account menu and choose **New key**.
2. Enter a **Key name**, pick the **Namespace**, and choose a **Permission**:
   - **Read** can view services and deployments in that namespace.
   - **Read + Write** can do the same and request deployments. It requires write access to the namespace.
3. Choose **Create key**.

The full key is shown only once. Copy it immediately and store it as a secret, for example as the `ANGELBASE_API_KEY` environment variable. The list on **Profile** later shows only a short preview. Keys begin with `ac_key_`.

## Use a key

Send the key as a bearer token to `https://angelbase.ai.id`. This lists services in the key's namespace:

```sh
curl -sS "https://angelbase.ai.id/api/collections/services/records?page=1&perPage=100" \
  -H "Authorization: Bearer $ANGELBASE_API_KEY"
```

When listing, only the `page`, `perPage`, and `skipTotal` query parameters are accepted. A Read key can also view that namespace, its releases, usage, activity, latest deployments, and a release's build log:

```
GET /api/namespaces/<namespace-id>/usage
GET /api/namespaces/<namespace-id>/activity
GET /api/namespaces/<namespace-id>/latest-deployments
GET /api/services/<service-id>/releases/<release-id>/build-log
```

With **Read + Write**, request a deployment of a service in the key's namespace. Omit `ref` to use the service's default branch:

```sh
curl -sS -X POST "https://angelbase.ai.id/api/services/<service-id>/deploy" \
  -H "Authorization: Bearer $ANGELBASE_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"ref":"main"}'
```

Use the service ID returned by the list request. Other namespaces, and endpoints that do not accept API keys, are refused. If you use abcli, set `ANGELBASE_API_KEY`; it calls the same API and defaults to `https://angelbase.ai.id`.

Deployments requested with a key show up on the namespace [Activity](activity.md) feed as an API key action under your handle.

## Revoke or rotate

Choose **Revoke** next to the key, then confirm **Revoke key**. The key stops working immediately.

To rotate a key, create a new one, update your script or CI secret, then revoke the old key.

A key does not expire on its own. It also stops working if you change your account password, if you lose access to the namespace, or if an administrator disables your account. If you lose write access but still have read access, a Read + Write key can still read but can no longer request deployments. Create new keys after a password change.

## Keep keys safe

Treat an API key like a password. Don't commit it to a repository, put it in a URL, or use it in a client-side app. Store it in your CI's secret store or a local environment variable. If a key leaks, revoke it and create a new one. Give each job or environment its own key, and use **Read** when the job only needs to inspect.
