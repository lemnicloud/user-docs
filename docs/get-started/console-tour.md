---
title: Console tour
description: "Map of the angelbase console: namespace switcher, sidebar sections, service status meanings, top bar, and Profile (credits, connected apps, and personal API keys)."
---

The console lives at `/app/`. Every page has the same frame: the sidebar on the left, a top bar, and the page itself.

![Services page of a personal namespace, with the sidebar on the left](/img/get-started/console-services.png)

## Namespace switcher

The box at the top of the sidebar shows the namespace you're in and whether it's personal or shared. Click it to switch to another namespace. **Create namespace** at the bottom of the list makes a new shared namespace, with you as its owner. If **Create namespace** isn't in the list, namespace creation is turned off; ask your administrator to create a shared namespace for your team.

## Sidebar

Everything in the sidebar belongs to the current namespace.

| Section | What it's for |
| --- | --- |
| Services | All services in the namespace, with their status, source, cells, and latest activity. **New service** is here. |
| Storage | Storage usage, the repositories and build caches your services use, and volumes. See [Persistent storage and S3](../storage.md). |
| Scheduled jobs | Recurring tasks, such as automatic volume snapshots and Google Drive exports. See [Scheduled jobs](../scheduled-jobs.md). |
| Networks | Private networks that let services talk to each other by name. See [Domains and private networks](../domains-and-networks.md#connect-services-privately). |
| Secrets | Git clone credentials, S3 credentials for backups and snapshots storage, and [API keys](../api-keys.md). See [Secrets](../secrets.md). |
| Activity | Who changed resources, API outcomes, automatic runtime upgrades, and scheduled actions. See [Activity](../activity.md). |
| Members | People with access and their roles. Only shown for shared namespaces. See [Members](../members.md). |
| Settings | Balance, namespace details, integrations, resource limits, and deleting the namespace. See [Settings](../settings.md). |

On the Services page, the counters at the top (**All services**, **Ready**, **Sleeping**, **Deploying**, **Needs attention**, **Inactive**) double as filters. Branches are listed under the service they belong to and can be folded away.

### Service status

| Status | Meaning |
| --- | --- |
| Ready | Every configured cell is running. |
| Deploying | A deployment is in progress, or cells are still starting. |
| Sleeping | An [On-demand](../services/scaling.md#on-demand) service is asleep, with no cell running. The next request or deployment wakes it. |
| Waking | An On-demand service is starting a cell to answer a request or run a deployment. |
| Degraded | Some cells are running, but fewer than configured. |
| Failed | The latest deployment failed and the service isn't fully running. |
| Stopped | The service is scaled to zero cells. |
| Not deployed | The service has never been deployed. |
| Below zero | The namespace balance is negative and the service is on a paid tier. |

## Top bar

From left to right:

- The sidebar toggle and breadcrumbs showing where you are.
- The credit balance of the current namespace. Hover it to see the hourly spend and how long the balance lasts; click it to open the namespace **Settings**. It turns yellow when the balance runs low and red when it's gone.
- The theme switch, which cycles through light, dark and system.
- The account menu, with **Profile**, **Personal namespace** and **Sign out**.

## Profile

![Profile page with name, picture, time zone, and a read-only email and handle](/img/get-started/profile.png)

**Profile** (`/app/account`) holds your name, picture, and time zone. Your email and handle are shown but can't be edited here. The time zone is used for the times in **Logs & Monitoring**. The page also has these sections:

- **Credits**: enter a **Redeem code** and choose **Add credits** to add credit to your personal namespace.
- **Connected Apps**: the MCP clients and CLI sessions you approved, with their access. Revoke one here. See [MCP](../mcp.md).
- **API keys**: personal API keys for your own scripts and the CLI, which can reach several of your namespaces. See [API keys](../api-keys.md#personal-api-keys).

Use **Back** at the top of the sidebar to return to the namespace you came from.
