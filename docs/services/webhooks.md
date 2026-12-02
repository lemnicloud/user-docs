---
title: Deploy on push
description: "Deploy an angelbase Git service on every push with a GitHub, GitLab, Gitea, or generic webhook. Setup per Git host, a curl example, which pushes deploy, and delivery history."
---

A webhook redeploys a service whenever its branch is pushed. Webhooks are under **Settings > Automatic deploys > Webhooks** and are available for services built from a Git repository, including branch services. Each service has its own webhooks, so a branch needs its own to deploy on push. [Editor services](source-editor.md) and packaged applications have no repository, so they don't have webhooks.

![Automatic deploys card with Stay Current and an empty Webhooks list](/img/services/webhooks.png)

## Add a webhook

1. Choose **Add webhook**.
2. Pick the provider: **GitHub**, **GitLab**, **Gitea** (also works for its forks), or **Generic**. Optionally give it a **Name**.
3. Choose **Create webhook**.
4. Copy the **Payload URL** and the **Secret**. The secret is shown only this once.
5. Add the webhook at your Git host, following the instructions in the dialog, then choose **I've saved it**.

![Your GitHub webhook is ready dialog, with the secret and webhook ID blurred](/img/services/webhook-dialog.png)

## Set it up at your Git host

| Provider | Where | Settings |
| --- | --- | --- |
| GitHub | Repository Settings > Webhooks | Payload URL, content type `application/json`, the secret, push event only. |
| GitLab | Project Settings > Webhooks | URL, the secret as the secret token, push events. |
| Gitea | Repository Settings > Webhooks, type Gitea | URL, content type `application/json`, the secret, push events. |

GitHub, GitLab, and Gitea webhooks deploy the exact commit that was pushed.

### Generic

A generic webhook works with anything that can send an HTTP request, such as a CI job. Send a `POST` to the payload URL with the secret as a bearer token:

```sh
curl -X POST "$WEBHOOK_URL" \
  -H "Authorization: Bearer $WEBHOOK_SECRET"
```

The request body is ignored. Each request deploys the latest commit on the service's branch. Keep the secret in your CI's secret store and send it in the header, never in the URL.

## Which pushes deploy

Only pushes to the branch configured on the service start a deployment. These are received but ignored:

- events other than pushes
- tag pushes and pushes to other branches
- branch deletions
- a commit that's already deployed, or the same delivery sent twice

## Check deliveries

Click a webhook to expand it. **Recent deliveries** lists what arrived, with the event, branch, commit, and result: Deployed, Ignored, or Not deployed, plus the reason. A delivery your Git host reports as successful may still have been ignored; the reason tells you why. The deployment itself shows up on the **Deployments** tab.

## Rename, rotate, or delete

Use the **...** menu on a webhook:

- **Rename** changes its name.
- **Rotate secret** issues a new secret. The old one stops working immediately, so update it at your Git host right away.
- **Delete** stops deploys through this webhook. Remove it at your Git host too.

You can also change the provider in the expanded view. Only members who can edit services can add or manage webhooks.
