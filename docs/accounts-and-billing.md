---
title: Accounts, namespaces, and billing
---

## Personal and shared namespaces

Your personal namespace is created with your account, using your handle. It cannot be renamed or shared by adding members. Use a shared namespace for team projects. If **Create namespace** is unavailable, your platform administrator may have disabled shared namespace creation for your account.

In a shared namespace, open **Members**, choose **Add member**, and enter an existing user's handle and role.

| Role | Access |
| --- | --- |
| Owner | Full resource control, member and owner management, namespace deletion |
| Admin | Resource management, custom domains, and membership except owners |
| Developer | Create, deploy, scale, and configure services and other writable resources |
| Viewer | Read resource metadata, deployment history, logs, and metrics; no changes or secret values |

Viewers cannot browse volume file contents. A shared namespace must retain at least one owner. Email verification and account approval are required for changes, regardless of role.

Your profile's time zone changes supported time displays. Scheduled jobs always use UTC.

## Credits and cost

Each namespace has its own credit balance. Compute charges depend on the tier, cell count, and measured time running. Storage charges depend on measured stored data, including retained snapshots and repository data. S3-enabled volumes can have a different storage rate. Use your console's current prices rather than assuming a fixed price from this guide.

Capacity allocation and storage usage are different: a volume's configured size counts toward allocation limits, while storage billing uses measured usage. Usage and balance displays update periodically, so they may lag recent changes.

Creating or increasing paid compute requires enough balance for the one-hour forecast of the resulting running services and current storage. Creating a volume requires a balance above zero. A change that reduces a service's hourly compute price is allowed even when the namespace is short of credits.

When a namespace's balance falls below zero, paid cells stop and S3 and file-manager requests are refused. Configured scale and stored data remain. A balance of exactly zero does not trigger the automatic stop. Bringing the balance back to zero or above allows paid cells to resume at their configured count; adding enough for continued usage avoids another stop at the next charge. Free compute tiers can remain running.

Scaling compute to zero does not erase storage or stop storage charges. Delete unused retained data and resources when you no longer need them.

## Resource limits

The namespace's resource meters show its allocation and limits. Limits can cover CPU, memory, total volume capacities, private networks, and repository storage. Your administrator sets these limits.

If you cannot grow resources, scale down or remove unused resources, or ask for a higher limit. Stopping compute does not free volume capacity or remove repository storage. Snapshot retention also needs room for the next snapshot before old recovery points can be removed.

## Delete resources

Service and namespace deletion require confirmation. Delete branch services before their parent. Review persistent volumes separately; deleting a service is not a substitute for deciding which data to keep.

To delete a shared namespace, remove its services and volumes first, including snapshots and enabled schedules that block volume deletion. Wait for pending volume destruction to finish. An owner can then delete the namespace in **Settings** by typing its slug. Personal namespaces cannot be deleted this way.
