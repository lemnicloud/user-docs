---
title: Settings
description: "Namespace Settings: credit balance, cost estimates that exclude On-demand compute, namespace picture, resource limit meters, GitHub and Google Drive integrations, and deleting a shared namespace."
---

**Settings** at `/app/ns/<namespace>/settings` shows the namespace's balance, identity, and resource limits. The page has **General** and **Integrations** tabs. **General** is the default and holds **Billing**, **General**, and **Resource limits**. Use **Integrations** to connect GitHub and Google Drive accounts. A Google Drive account is needed for [volume exports](backups.md#connect-google-drive).

![Settings page showing Billing, General, and resource limits for the shared namespace angel](/img/settings/page.png)

## Billing

This section shows the current credit balance and estimated costs at current usage. Usage and balance displays update periodically, so they may lag recent changes.

**Estimated compute hourly cost** and **Estimated monthly cost** include continuously running cells plus storage. The monthly figure also includes scheduled volume exports. They exclude [On-demand](services/scaling.md#on-demand) compute, because those services are not assumed to run all the time. Runway uses that same continuous rate. Actual On-demand charges still apply when a cell is allocated. The New service form's **Estimated compute cost** is different: it assumes an On-demand cell runs 25% of the time. See [Credits and cost](accounts-and-billing.md#credits-and-cost).

## General

The namespace slug and picture appear in the sidebar and namespace switcher. A personal namespace uses your account picture, which you can change on your [profile](get-started/console-tour.md#profile). On a shared namespace, owners and admins can change the picture with **Change picture**, up to 5 MB.

![Change picture dialog on the Settings page](/img/settings/change-picture.png)

The slug cannot be changed.

## Integrations

The **Integrations** tab connects external accounts to the namespace:

- **GitHub** connects an account and installs the GitHub App, so services can deploy from the account's repositories. See [Create a service from GitHub](services/create-service.md#from-github).
- **Google Drive** connects a Drive account for [volume exports](backups.md#connect-google-drive).

Each connection shows the account name, the schedules that use it, and a menu to open or disconnect it. Owners, admins, and developers can connect accounts. Viewers can see them.

![Integrations tab with connected GitHub and Google Drive accounts](/img/backups/integrations-connected.png)

## Resource limits

Meters show current allocation against the limits your administrator set for the namespace. What the limits cover, and what to do when you hit one, is in [Resource limits](accounts-and-billing.md#resource-limits).

## Delete the namespace

Only an owner can delete a **shared** namespace. Personal namespaces cannot be deleted from Settings.

Remove its services and volumes first, including snapshots and enabled [schedules](scheduled-jobs.md) that block volume deletion. Wait for pending volume destruction to finish. The console lists what's still left and links to Services and Storage. Then type the namespace slug to confirm.

Deletion removes the namespace, its networks, and everyone's access. It cannot be undone.
