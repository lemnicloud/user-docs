---
title: Scaling
description: "Change an angelbase service's tier and cell count (0 to 20), stop it at 0 cells, see why scaling is refused, and how Stay Current runtime updates work."
---

Scaling is under **Settings > Compute & scale**. **Reset** throws away changes you haven't applied.

## Tiers

The tier sets the resources of each cell. The slider shows the CPU and memory per cell, and the disk and network limits if the tier has any. Network limits don't apply to traffic inside private networks.

Tiers too small for the runtime are unavailable, with a note saying what the runtime needs.

## Cells

**Running cells** is the number of copies to run, from 0 to 20. Web traffic is spread across them. The total CPU and memory are shown under the count, and cost grows with it.

A service with a volume is limited to one cell, because a volume can only be mounted by one cell at a time. To attach a volume to a service with more cells, scale it to one first.

## Stop a service

Set **Running cells** to 0 and apply. The service shows as Stopped and compute charges stop. Its configuration, releases, and volumes stay. Storage, including volumes, the stored repository, and the build cache, is still billed. Set the count back to start it again.

## When scaling is refused

The namespace has limits on total CPU, memory, and storage, set by your administrator. Scaling up fails if the new size doesn't fit. Starting or growing a paid service also needs enough credit to cover one hour of the namespace's total usage after the change. The error message tells you the amount. Check **Settings** in the sidebar for current usage, limits, and balance. See [Credits and cost](../accounts-and-billing.md#credits-and-cost).

If the balance drops below zero, services on paid tiers show the status Below zero.

## Automatic runtime updates

![Automatic deploys card with Stay Current on and an empty Webhooks list](/img/services/stay-current.png)

**Stay Current**, under **Settings > Automatic deploys**, redeploys a service when a newer version of its runtime is available. It rebuilds the code that's currently deployed; it doesn't pull new commits from your branch.

- It's on by default. If the switch is locked, your administrator requires it.
- Only running services are updated. Services that are stopped or scaled to zero are left alone.
- Updates show up on the **Deployments** tab like any other deployment.
- If the build fails on the new runtime, the previous release keeps running. Fix the problem and deploy manually to retry.
