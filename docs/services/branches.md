---
title: Branch services
description: "Create a branch service that deploys another Git branch of a repository service, with its own address, variables, and volumes. What it copies, how volumes are handled, and how to remove it."
---

A branch service deploys another Git branch of a repository service as a service of its own, for example `my-app-staging` next to `my-app`. It has its own cells, variables, volumes, address, and costs, and stays until you delete it. It's not a temporary preview.

Only services built from a Git repository can have branches, and a branch can't have branches of its own. [Editor services](source-editor.md) and packaged applications have no repository, so they don't have branches.

## Create a branch

1. Open the parent service. The **Branches** card is on its **Overview** tab.
2. Choose **New branch**.
3. Enter the **Name** suffix. The parent's name is the fixed prefix: suffix `staging` on `my-app` gives `my-app-staging`. The full name, prefix included, can be up to 63 characters.
4. Enter the **Git branch** to deploy. It must be a branch or tag other than the parent's, and each Git branch can only be deployed once per family.
5. Under **Compute**, pick a tier. Branches start with one cell.
6. Review **Environment variables**. They're copied from the parent, so this is where you point the branch at its own database and swap out production credentials. A secret left empty keeps the parent's value.
7. If the parent has volumes, decide for each one under **Volumes** (see below).
8. If the parent is in a private network, decide whether to **Join** it. This is off by default.
9. Choose **Create and deploy**.

![The New branch dialog with the name my-app-docs, the branch docs, and Compute filled in](/img/services/branch-dialog.png)

## Volumes

A branch never shares the parent's volumes. It gets new ones, mounted at the same paths. For each volume you choose:

- **Empty data**: start with an empty volume. This is the default.
- **Copy data**: copy the parent's files. The new volume has to be at least as large as the data plus a little room.

Files are copied while the parent keeps running. For a database, that can give you files that don't match each other. Stop the parent first if you need a clean copy.

The branch's volumes are created on the same machines as the parent's, so you can only pick tiers available there.

## Networks

Joining the parent's network lets the branch reach every service on it, including the parent's databases. Leave it off unless the branch really needs that access.

## What a branch inherits

At creation, a branch copies the parent's runtime, build script, compiled binary setting, start command, port, tier, [Public traffic](public-traffic.md) settings, and **Stay Current**. After that, the two are independent: changing the parent's workflow or variables doesn't change the branch.

Not copied: custom domains, routes, and webhooks. Set them up on the branch if you need them.

The repository and Git credentials always come from the parent. While a service has branches, its repository URL can't change. The build cache is shared by the whole family, and **Reset repository** resets it for all of them.

## Find and remove branches

Branches are listed on the parent's **Branches** card and under the parent on the **Services** page. A branch's header says "Branch of" with a link to the parent.

If the Git branch is deleted from the repository, the service shows "Git branch no longer exists".

Delete a branch from its own **Settings** tab. A parent can only be deleted once all its branches are gone.

![Branches card on the Overview tab, listing the my-app-staging branch](/img/services/branches-card.png)
