---
title: Activity
description: "The Activity feed lists namespace changes and automatic actions for the last 90 days, with filters for action, source, result, and resource."
---

**Activity** at `/app/ns/<namespace>/activity` lists namespace changes and automatic actions. History is kept for 90 days. The feed starts when this feature is enabled; it does not import older deployment history.

![Activity list with several events, and Details expanded on one row](/img/activity/list.png)

Each row shows when it happened, who or what did it, the action, the resource, and the result. Resource names stay on the event if the resource is later deleted. Secret values and file contents are never shown.

## Filters

You can filter by:

- **Action**: the kind of change, such as a deployment request or a snapshot.
- **Source**: `api`, `webhook`, `s3`, `runtime_upgrade`, or `schedule`.
- **Result**: succeeded, accepted, failed, skipped, pending, or unknown (shown as **Outcome unknown**).
- **Resource**: service, namespace, member, secret, domain, route, webhook, network, volume, snapshot, or scheduled job.
- **Actor ID**: a user, schedule, or key id.

Choose **Load more** for older events, and **Refresh** to reload the current view.

![Activity list filtered to succeeded results](/img/activity/filtered.png)

## How to read results

- **Accepted** means the request was queued. Check the service's [Deployments](services/service-page.md#deployments) tab or the target resource for whether it finished.
- **Skipped** describes a scheduled occurrence that did not dispatch. See the [schedule page](scheduled-jobs.md#a-schedules-page) for the run's message.
- **Outcome unknown** means the API could not establish the result of an interrupted file or storage operation. Inspect the resource before retrying.

Expand **Details** for safe change information. Inputs, passwords, and file bodies are not recorded there.
