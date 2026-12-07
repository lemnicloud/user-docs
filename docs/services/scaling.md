---
title: Scaling
description: "Change an angelbase service's tier and cell count, scale eligible public web services to On-demand, stop a service at 0 cells, and use Stay Current runtime updates."
---

Scaling is under **Settings > Compute & scale**. **Reset** throws away changes you haven't applied.

## Tiers

The tier sets the resources of each cell. The slider shows the CPU and memory per cell, and the disk and network limits if the tier has any. Network limits don't apply to traffic inside private networks.

Tiers too small for the runtime are unavailable, with a note saying what the runtime needs. Only tiers in the service's region are offered, so changing the tier keeps the service at the same address.

## Cells

**Running cells** is the number of copies to run, from 0 to 20. Web traffic is spread across them. The total CPU and memory are shown under the count, and cost grows with it.

A service with a volume is limited to one running cell, because a volume can only be mounted by one cell at a time. To attach a volume to a service with more cells, scale it to one first. You can still choose **On-demand**, which also runs at most one cell.

### On-demand

For an eligible public web service, the step between **0** and **1** is **On-demand**. The same stepper appears as **Cells** when you [create a service](create-service.md#step-5-compute).

- **0** stops the service. Incoming requests do not start a cell.
- **On-demand** reserves one cell of CPU and memory against namespace limits, sleeps when idle, and starts a cell when a request arrives.
- **1** or more keeps that many cells running continuously.

**On-demand** is available for a public web service when its runtime supports it. The **On-demand** step appears in the cell stepper in that case. Workers and private services cannot use it. If the step is missing on a public web service, the runtime does not support On-demand.

The service status is **Sleeping** when no cell is allocated, **Waking** while a cell is starting, and **Ready** once the app is listening. The **Cells** table on Overview says the service has no allocated cells while it is sleeping.

After the last HTTP request or WebSocket finishes, the idle timer starts. The default is five minutes. A public request, a new deployment, choosing **Connect** on the **Shell** tab, or running an application action wakes the service. The first request after sleep is held until the app listens, for up to 60 seconds by default. Both timeouts are platform-wide, and your administrator can change them. If the app takes longer, the edge returns HTTP 503 with a `Retry-After` header.

Sleep discards the cell's temporary files, including scratch space. Volumes, the current release, environment, and domains persist.

Switching a running service from **1** to **On-demand** keeps the current cell and starts the idle timer. Scaling from **On-demand** to **0** stops the service and turns On-demand off; choose **On-demand** again when you want sleep and wake back. Enabling On-demand, like other paid scale-ups, needs enough credit to cover one hour of the cell's full rate after the change. See [When scaling is refused](#when-scaling-is-refused).

Deploys, environment changes, and [Stay Current](#automatic-runtime-updates) wake a sleeping service when they activate a new release, and the deployment finishes once that release is running. The service sleeps again after the usual idle timeout. A sleeping service is not reachable at its [private hostname](../domains-and-networks.md#connect-services-privately) until a public request, a deployment, or the **Shell** tab wakes it.

Compute is billed only while a cell is allocated, with a one-minute minimum per cell, including failed starts. The **Estimated compute cost** on the New service form assumes the cell runs 25% of the time. Namespace **Settings** excludes On-demand from the continuous compute forecast. Storage keeps billing during sleep. See [Credits and cost](../accounts-and-billing.md#credits-and-cost).

## Stop a service

Set **Running cells** to 0 and apply. The service shows as Stopped and compute charges stop. Its configuration, releases, and volumes stay. Storage, including volumes, the stored repository, and the build cache, is still billed. Set the count back to start it again.

## When scaling is refused

The namespace has limits on total CPU, memory, and storage, set by your administrator. Scaling up fails if the new size doesn't fit. Starting or growing a paid service, including enabling On-demand, also needs enough credit to cover one hour of the namespace's total usage after the change. The error message tells you the amount. Check **Settings** in the sidebar for current usage, limits, and balance. See [Credits and cost](../accounts-and-billing.md#credits-and-cost).

If the balance drops below zero, services on paid tiers show the status Below zero. A paid On-demand service will not wake until the balance is back to zero or above.

## Automatic runtime updates

![Automatic deploys card with Stay Current on and an empty Webhooks list](/img/services/stay-current.png)

**Stay Current**, under **Settings > Automatic deploys**, redeploys a service when a newer version of its runtime is available. It rebuilds the code that's currently deployed; it doesn't pull new commits from your branch.

- It's on by default. If the switch is locked, your administrator requires it.
- Only services configured to run are updated. Services that are stopped or scaled to **0** are left alone. A sleeping [On-demand](#on-demand) service is still updated, and activating the new runtime wakes it and starts a cell.
- Updates show up on the **Deployments** tab like any other deployment.
- If the build fails on the new runtime, the previous release keeps running. Fix the problem and deploy manually to retry.
