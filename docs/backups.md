---
title: Backups
description: "Protect angelbase volume data: take snapshots and restore them into a new volume, or schedule full .tar.zst exports to Google Drive with retention, and recover files from an export."
---

There are two ways to protect a volume: **snapshots**, which stay with the volume so you can restore a copy later, and **exports**, which send a scheduled archive to your Google Drive.

## Snapshots

A snapshot is a recovery point for a volume. Create and manage snapshots from the volume's **Snapshots** tab at `/app/ns/<namespace>/storage/<volume>/snapshots`. You need namespace write access; S3 does not need to be enabled.

![Snapshots tab of angelweb-data, with ready scheduled snapshots and a daily schedule](/img/snapshots/list.png)

### Take a snapshot

1. Open the volume's **Snapshots** tab and create a snapshot, optionally giving it a recognizable name.
2. Wait for it to become ready. A queued request is not yet a completed recovery point.
3. Check its timestamp and status before relying on it for recovery.

![Create snapshot dialog for angelweb-data, with the optional name left blank](/img/snapshots/create.png)

A snapshot captures the stored files. For a database, use the application's backup or quiescing procedure, or stop writes first, when you need an application-consistent recovery point.

Snapshots retain older data as live files change. Their storage usage can grow after creation, even without taking another snapshot. Storage meters distinguish live data from snapshot-retained data, and both count toward storage usage and billing. Manual snapshots are kept until you delete them.

### Restore into a new volume

Restoring creates a **new volume**; it does not overwrite the current one.

1. Choose **Restore** on a ready snapshot.
2. Give the restored volume a new name and capacity. Capacity must be at least the source volume's configured capacity when the snapshot was requested.
3. Wait for the restored volume to become ready and inspect its contents as appropriate.
4. To switch an application to it, stop the service's cells, detach the old volume, and attach the restored volume at the application's expected path. Start the service again and verify its data.
5. Keep the original volume until you have confirmed the recovery succeeded.

![Restore into a new volume dialog, with the name restored-data and capacity 2048 MB](/img/snapshots/restore.png)

The restored volume is independent. A snapshot needed by an unfinished restore cannot be deleted yet. Source volume deletion also requires its snapshots to be removed.

Restores need space for a new volume and a positive credit balance. If the volume's storage is temporarily unavailable, snapshot and restore work waits, and the console shows the volume's status.

### Automatic snapshots {#automatic-snapshots}

<span id="schedule-automatic-snapshots"></span>

To take snapshots on a schedule, use [Scheduled jobs](scheduled-jobs.md). You can start from **Scheduled jobs** in the sidebar, or from this tab with the volume already selected.

## Exports

A volume export is a scheduled copy of a volume, stored in your Google Drive. Each export is a full `.tar.zst` archive (Zstandard-compressed tar), taken from a temporary snapshot so your application can keep running. The temporary snapshot does not appear on the **Snapshots** tab and is removed after the export finishes.

Create a schedule for recurring copies, then use **Run now** on that schedule when you want a copy immediately.

### Connect Google Drive

Open the namespace **Integrations** settings at `/app/ns/<namespace>/settings/integrations`, from **Settings > Integrations**.

Owners, admins, and developers can connect an account. Viewers can see connected accounts and open the Drive folder, but cannot connect or disconnect.

1. Enter a name for the connection and choose **Connect Google Drive**.
2. Allow popups if your browser asks, then sign in to Google and grant access.
3. Google lets angelbase create and manage files it adds to your Drive, not your other Drive files. Credentials are encrypted and never shown.

If **Connect Google Drive** isn't available, ask your administrator to turn on Google Drive connections.

![Integrations settings for the shared namespace angel, with a connected Google Drive account named My Google Drive](/img/backups/integrations-connected.png)

A new connection creates a folder in your Drive named `Angelbase exports`. Each connection gets its own folder. **Open folder** opens that folder in Drive.

**Disconnect** removes the account from the namespace. Existing Drive files are kept. Scheduled exports that still use that account will fail until you choose another connection. An upload already running may finish.

### Create an export schedule

1. Open **Scheduled jobs** and choose **Create a schedule**, or start from a volume's **Snapshots** tab with that volume already selected.
2. For the task, choose **Volume export**. The console describes this as backing up to an external storage account.
3. Select the source volume and a **Google Drive account**. **Manage integrations** opens Integrations in a new tab, so your unsaved schedule stays available.
4. Choose the schedule and how many exports to keep, then review and save.

![Create a schedule Task step, with Volume export selected for docs-mariadb-data and the My Google Drive account](/img/backups/schedule-export-task.png)

Export schedules appear on **Scheduled jobs**. The **Automatic snapshots** list on a volume's **Snapshots** tab shows snapshot schedules only.

All schedules use UTC. Editing, pausing, **Run now**, and overlapping-run behavior work the same as for snapshot schedules. See [Scheduled jobs](scheduled-jobs.md).

### What is in the archive

Files are named with the volume name, a UTC timestamp, and a unique suffix, and end in `.tar.zst`. For example, `data-20261122T113000Z-abcdefghijklmnopqrstuvwx.tar.zst`.

Successful runs in the schedule's history link to the file in Drive as **Open export**, followed by the filename. History keeps the latest 50 runs for 30 days.

![Schedule page for docs-mariadb drive export, with a succeeded run and an Open export link](/img/backups/export-run-history.png)

Storage uses your Drive quota. While an export is running, the temporary snapshot also counts toward namespace storage.

The archive includes regular files, folders, and symbolic links from the volume. ACLs and extended attributes are not included. Database files are crash-consistent and may require recovery; this does not run a database-native dump. Volume encryption is not carried into the archive, so anyone with access to the file in Drive can read its contents.

### Retention and failures

**Keep all** leaves exports in Drive until you remove them yourself. **Keep latest** deletes older exports made by that schedule after a successful backup, and only those. Other files in the folder are left alone. Choose a count from 1 to 10000.

If an upload succeeds but cleanup cannot finish, the run reports that the backup completed but remote retention could not finish. Failed runs ask you to check the storage connection and available space, then run the schedule again. A still-running export prevents overlapping runs of the same schedule. If a run says the volume doesn't support Zstandard exports yet, ask your administrator; snapshots of that volume still work in the meantime.

Deleting the schedule or disconnecting Drive keeps existing exports. Work already running can finish. Before you delete a volume, pause or delete its enabled recovery schedules, including export schedules.

### Recover files

Download the archive from Drive and extract it with a Zstandard-capable tar tool.

![Google Drive folder containing the docs-mariadb-data export archive](/img/backups/drive-folder.png)

Putting the files back is up to you. For example, extract the archive and upload its contents to a volume with an [S3 client](storage.md#use-an-s3-client).
