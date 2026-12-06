---
title: Changing the runtime
description: "Move an angelbase service to another runtime, such as Node.js 24 to Bun, without deleting it, and what stays the same."
---

You can move a service to another runtime without deleting it. Its name, public or private address, custom domains, variables, volumes and history stay.

## Change it

1. Open the service's **Settings** tab.
2. In the **Deployment workflow** card, open the **⋯** menu and choose **Change runtime**.
3. Pick the runtime. The ones you can't use are shown with the reason: applications and runtimes that keep their data on a volume (such as Workerd) aren't offered, the tier may be too small, or On-demand may not be supported there.
4. Check the start command and build command. They usually need to change with the runtime, so the new runtime's examples are shown as hints.
5. Choose **Change and deploy** to deploy now, or **Change only** to save it for your next deploy.

A service that is an application stays that application; its runtime can't change at all. The same goes for runtimes that keep their data on a volume, such as Workerd: a service can't move to one or away from it, so create a new service on it instead.

## When it takes effect

The change is a build setting, so it applies on the next deploy. Until then, the running service keeps its current runtime, and its Overview shows the one it runs and the one waiting for the deploy.

The deploy builds the service from scratch on the new runtime. The build cache still holds the old runtime's files, which usually costs nothing but space; if the first build on the new runtime misbehaves, clear it with **Clear cache** in the same dialog.

## Try it on a branch

[Create a branch](branches.md) of the service first, and change the branch's runtime. A branch copies its parent's runtime when it is created and keeps its own after that, so the parent stays where it is until you change it too. This is the safe way to try a new runtime on a service that matters.
