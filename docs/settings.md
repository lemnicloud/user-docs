---
title: Settings
description: "Namespace Settings: credit balance and cost estimate, namespace picture, resource limit meters, Google Drive integrations, and deleting a shared namespace."
---

**Settings** at `/app/ns/<namespace>/settings` shows the namespace's balance, identity, and resource limits. The page has **General** and **Integrations** tabs. Use **Integrations** to connect a Google Drive account for [volume exports](backups.md#connect-google-drive).

![Settings page showing Billing and General for the shared namespace angel](/img/settings/page.png)

## Billing

This section shows the current credit balance and estimated costs at current usage. Usage and balance displays update periodically, so they may lag recent changes.

How credits are charged, what happens at zero or below, and the difference between allocated capacity and measured storage are explained in [Accounts, namespaces, and billing](accounts-and-billing.md#credits-and-cost).

## General

The namespace slug and picture appear in the sidebar and namespace switcher. A personal namespace uses your account picture, which you can change on your [profile](get-started/console-tour.md#profile). On a shared namespace, owners and admins can change the picture with **Change workspace picture**, up to 5 MB.

![Change workspace picture dialog on the Settings page](/img/settings/change-picture.png)

The slug cannot be changed.

## Resource limits

Meters show current allocation against the limits your administrator set for the namespace. What the limits cover, and what to do when you hit one, is in [Resource limits](accounts-and-billing.md#resource-limits).

## Delete the namespace

Only an owner can delete a **shared** namespace. Personal namespaces cannot be deleted from Settings.

Remove its services and volumes first, including snapshots and enabled [schedules](scheduled-jobs.md) that block volume deletion. Wait for pending volume destruction to finish. The console lists what's still left and links to Services and Storage. Then type the namespace slug to confirm.

Deletion removes the namespace, its networks, and everyone's access. It cannot be undone.
