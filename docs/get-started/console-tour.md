---
title: Console tour
description: "Map of the angelbase console: namespace overview, namespace switcher, sidebar sections including Pages, service status meanings, top bar, and Profile (credits, connected apps, and personal API keys)."
---

The console lives at `/app/`. Every page has the same frame: the sidebar on the left, a top bar, and the page itself.

The namespace **Overview** is the front page. It shows what is running, what needs attention, the latest deployments and activity, estimated cost, resource limits, and upcoming scheduled jobs.

![Overview page of a shared namespace, with the sidebar on the left](/img/get-started/console-overview.png)

**Services** is the full list of services, with the same sidebar and top bar.

![Services page of a shared namespace, with the sidebar on the left](/img/get-started/console-services.png)

## Namespace switcher

The box at the top of the sidebar shows the namespace you're in and whether it's personal or shared. Click it to switch to another namespace. **Create namespace** at the bottom of the list makes a new shared namespace, with you as its owner. If **Create namespace** isn't in the list, namespace creation is turned off; ask your administrator to create a shared namespace for your team.

## Sidebar

Everything under **Namespace** in the sidebar belongs to the current namespace.

| Section | What it's for |
| --- | --- |
| Overview | What is running, what needs attention, latest deployments and activity, cost, limits, and upcoming jobs. |
| Services | All services in the namespace, with their status, source, cells, and latest activity. **New service** is here. |
| Pages | Static sites published from public volumes, with their own addresses and custom domains. **New page** is here. See [Pages](../pages.md). |
| Storage | Storage usage, repository and build-cache usage, and volumes. See [Persistent storage and S3](../storage.md). |
| Scheduled jobs | Recurring tasks, such as automatic volume snapshots and Google Drive exports. See [Scheduled jobs](../scheduled-jobs.md). |
| Networks | Private networks that let services talk to each other by name. See [Domains and private networks](../domains-and-networks.md#connect-services-privately). |
| Secrets | Git clone credentials, S3 credentials for volumes, and [API keys](../api-keys.md). See [Secrets](../secrets.md). |
| Activity | Who changed resources, API outcomes, automatic runtime upgrades, and scheduled actions. See [Activity](../activity.md). |
| Members | People with access and their roles. Only shown for shared namespaces. See [Members](../members.md). |
| Settings | Balance, namespace details, integrations, resource limits, and deleting the namespace. See [Settings](../settings.md). |

Below the namespace sections, **Docs** opens these guides and **API** opens the API reference in a new tab.

On the Services page, the counters at the top (**All services**, **Ready**, **Sleeping**, **Deploying**, **Needs attention**, **Inactive**) double as filters. Search and the type filter narrow the list further. Branches are listed under the service they belong to and can be folded away.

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

- The sidebar toggle and breadcrumbs showing where you are, starting with the namespace.
- The credit balance of the current namespace. Hover it to see the hourly spend and how long the balance lasts; click it to open the namespace **Settings**. It turns yellow when the balance runs low and red when it's gone. On **Overview**, the balance is a tile in the page instead of in the top bar.
- The theme switch, which cycles through light, dark and system.
- The account menu, with **Profile**, **Personal namespace** and **Sign out**.

## Profile

![Profile page with name, picture, time zone, and a read-only email and handle](/img/get-started/profile.png)

**Profile** (`/app/account`) holds your account details. The **Account** card has your name, picture, and time zone. Your picture is also used for your personal namespace. Your email and handle are shown but can't be edited here. The time zone is used for the times in **Logs & Monitoring**. The page also has these sections:

- **Credits**: enter a **Redeem code** and choose **Add credits** to add credit to your personal namespace.
- **Connected Apps**: the MCP clients and CLI sessions you approved, with their access. Revoke one here. See [MCP](../mcp.md).
- **API keys**: personal API keys for your own scripts and the CLI, which can reach several of your namespaces. See [API keys](../api-keys.md#personal-api-keys).

Use **Back** at the top of the sidebar to return to the namespace you came from.
