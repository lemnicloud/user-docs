---
title: Console tour
---

The console lives at `/app/`. Every page has the same frame: the sidebar on the left, a top bar, and the page itself.

![Services page of a personal namespace, with the sidebar on the left](/img/get-started/console-services.png)

## Namespace switcher

The box at the top of the sidebar shows the namespace you're in and whether it's personal or shared. Click it to switch to another namespace. **Create namespace** at the bottom of the list makes a new shared namespace, contact us if you need namespace creation for collaboration with other users.

## Sidebar

Everything in the sidebar belongs to the current namespace.

| Section | What it's for |
| --- | --- |
| Services | All services in the namespace, with their status, source, cells and latest activity. **New service** is here. |
| Storage | Storage usage, the repositories and build caches your services use, and volumes. |
| Scheduled jobs | Recurring tasks, such as automatic volume snapshots. |
| Networks | Private networks that let services talk to each other by name. |
| Secrets | Git and S3 credentials the platform uses on your behalf. |
| Activity | Who changed resources, API outcomes, automatic runtime upgrades, and scheduled actions. History is kept for 90 days. |
| Members | People with access and their roles. Only shown for shared namespaces. |
| Settings | Balance, namespace details, resource limits and deleting the namespace. |

On the Services page, the counters at the top (**All services**, **Ready**, **Deploying**, **Needs attention**, **Inactive**) double as filters. Branches are listed under the service they belong to and can be folded away.

### Service status

| Status | Meaning |
| --- | --- |
| Ready | Every configured cell is running. |
| Deploying | A deployment is in progress, or cells are still starting. |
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

**Profile** holds your name, picture and time zone. Your email and handle are shown but can't be edited here. The time zone is used for the times in **Logs & Monitoring**.

Use **Back** at the top of the sidebar to return to the namespace you came from.


## Activity

Open **Activity** for namespace changes and automatic actions. Filter by action,
source, result, resource type, or actor, and choose **Load more** for older events.
Expand **Details** to inspect safe change information. Secret values and file
contents are never shown. Deleted resources keep their recorded names.

**Accepted** means the request was queued; check the service's Deployments tab or
the target resource for execution progress. **Skipped** describes a scheduled
occurrence that did not dispatch. **Outcome unknown** means the API could not
establish the result of an interrupted file or storage operation; inspect the
resource before retrying. The feed keeps 90 days of activity and starts recording
when this feature is enabled, without importing older deployment history.
