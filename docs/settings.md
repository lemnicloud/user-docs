---
title: Settings
---

**Settings** at `/app/ns/<namespace>/settings` shows the namespace's balance, identity, and resource limits.

<!-- screenshot: /app/ns/<ns>/settings — Settings page; Billing, General, and Resource limits sections visible -->

## Billing

This section shows the current credit balance and estimated costs at current usage. Usage and balance displays update periodically, so they may lag recent changes.

How credits are charged, what happens at zero or below, and the difference between allocated capacity and measured storage are explained in [Accounts, namespaces, and billing](accounts-and-billing.md#credits-and-cost).

## General

The namespace slug, display name, and picture used in the sidebar and namespace switcher. A personal namespace uses your account picture; change that on your [profile](get-started/console-tour.md#profile). On a shared namespace, owners and admins can change the workspace picture (an image up to 5 MB).

<!-- screenshot: /app/ns/<ns>/settings — General section on a shared namespace, Change picture dialog open -->

The slug cannot be changed.

## Resource limits

Meters show current usage against the limits set by your operator. Limits can cover CPU, memory, total volume capacities, private networks, and repository storage.

If you cannot grow resources, scale down or remove unused resources, or ask for a higher limit. Stopping compute does not free volume capacity or remove repository storage. Snapshot retention also needs room for the next snapshot before old recovery points can be removed.

## Delete the namespace

Only an owner can delete a **shared** namespace. Personal namespaces cannot be deleted from Settings.

Remove its services and volumes first, including snapshots and enabled [schedules](scheduled-jobs.md) that block volume deletion. Wait for pending volume destruction to finish. The console lists what's still left and links to Services and Storage. Then type the namespace slug to confirm.

<!-- screenshot: /app/ns/<ns>/settings — Danger zone Delete namespace confirmation dialog, slug typed in the confirm field -->

Deletion removes the namespace, its networks, and everyone's access. It cannot be undone.
