---
title: Accounts, namespaces, and billing
description: "How angelbase billing works: personal and shared namespaces, credit balances, the monthly free allowance, compute and storage charges, what happens below zero, and resource limits."
---

## Personal and shared namespaces

Your personal namespace is created with your account, using your handle. It cannot be renamed or shared by adding members. Use a [shared namespace](get-started/console-tour.md#namespace-switcher) for team projects. If you can't create one, ask your administrator.

In a shared namespace, [Members](members.md) is where you add people and assign roles. Namespace identity, limits, and deletion are under [Settings](settings.md).

Every change also needs an [approved account](get-started/create-account.md#account-approval), whatever the role.

Your [profile](get-started/console-tour.md#profile) holds your name, picture, and time zone. The time zone is used for times in Logs & Monitoring. [Scheduled jobs](scheduled-jobs.md) always use UTC.

## Credits and cost

Each namespace has its own credit balance, also shown on [Settings](settings.md#billing). Compute charges depend on the tier, cell count, and measured time running. Storage charges depend on measured stored data, including retained snapshots and repository data. S3-enabled volumes can have a different storage rate. Use your console's current prices rather than assuming a fixed price from this guide.

If your namespace has a free monthly allowance, charges spend it first. The allowance resets at midnight UTC on the first day of each month. New namespaces receive their first grant at the next reset. The new grant covers outstanding usage debt before adding the remainder to your available balance. Billing shows both the remaining allowance and the non-expiring balance.

Capacity allocation and storage usage are different: a volume's configured size counts toward allocation limits, while storage billing uses measured usage. Usage and balance displays update periodically, so they may lag recent changes.

Creating or increasing paid compute requires enough balance for the one-hour forecast of the resulting running services and current storage. Creating a volume requires a balance above zero. A change that reduces a service's hourly compute price is allowed even when the namespace is short of credits.

When a namespace's combined balance falls below zero, paid cells stop and S3 and the file manager block uploads and downloads. Listing, metadata checks, and deletion remain available. Configured scale and stored data remain. Bringing the balance back to zero or above allows paid cells to resume at their configured count. Free compute tiers can remain running.

On-demand compute is charged for allocated cell time, with a one-minute minimum for each allocated cell, including failed wakes. Sleeping services reserve CPU and memory capacity and incur storage charges. The continuous hourly compute estimate excludes them.

Scaling compute to zero does not erase storage or stop storage charges. Delete unused retained data and resources when you no longer need them.

## Resource limits

Your administrator sets limits per namespace. They can cover CPU, memory, total volume capacity, private networks, repository storage, and build time and disk. The meters on [Settings](settings.md#resource-limits) show allocation against them.

If you can't grow resources, scale down or remove unused resources, or ask your administrator for a higher limit. Stopping compute does not free volume capacity or remove repository storage. Snapshot retention also needs room for the next snapshot before old recovery points can be removed.

## Delete resources

Service and namespace deletion require confirmation. Delete [branch services](services/branches.md) before their parent. Review persistent volumes separately; deleting a service is not a substitute for deciding which data to keep.

To delete a shared namespace, follow [Delete the namespace](settings.md#delete-the-namespace). Personal namespaces cannot be deleted this way.
