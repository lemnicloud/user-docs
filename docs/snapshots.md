---
title: Snapshots
description: "Create volume snapshots in angelcloud as recovery points you can restore later. You need namespace write access; S3 does not have to be enabled."
---

A snapshot is a recovery point for a volume. Create and manage snapshots from the volume's **Snapshots** tab at `/app/ns/<namespace>/storage/<volume>/snapshots`. You need namespace write access; S3 does not need to be enabled.

![Snapshots tab of angelweb-data, with ready scheduled snapshots and a daily schedule](/img/snapshots/list.png)

## Take a snapshot

1. Open the volume's **Snapshots** tab and create a snapshot, optionally giving it a recognizable name.
2. Wait for it to become ready. A queued request is not yet a completed recovery point.
3. Check its timestamp and status before relying on it for recovery.

![Create snapshot dialog for angelweb-data, with the optional name left blank](/img/snapshots/create.png)

A snapshot captures the stored files. For a database, use the application's backup or quiescing procedure, or stop writes first, when you need an application-consistent recovery point.

Snapshots retain older data as live files change. Their storage usage can grow after creation, even without taking another snapshot. Storage meters distinguish live data from snapshot-retained data, and both count toward storage usage and billing. Manual snapshots are kept until you delete them.

## Restore into a new volume

Restoring creates a **new volume**; it does not overwrite the current one.

1. Choose **Restore** on a ready snapshot.
2. Give the restored volume a new name and capacity. Capacity must be at least the source volume's configured capacity when the snapshot was requested.
3. Wait for the restored volume to become ready and inspect its contents as appropriate.
4. To switch an application to it, stop the service's cells, detach the old volume, and attach the restored volume at the application's expected path. Start the service again and verify its data.
5. Keep the original volume until you have confirmed the recovery succeeded.

![Restore into a new volume dialog, with the name restored-data and capacity 2048 MB](/img/snapshots/restore.png)

The restored volume is independent. A snapshot needed by an unfinished restore cannot be deleted yet. Source volume deletion also requires its snapshots to be removed.

Restores need space for a new volume and a positive credit balance. Storage work may be unavailable while the volume's host is disconnected; the console reports its status.

## Automatic snapshots

To take snapshots on a schedule, use [Scheduled jobs](scheduled-jobs.md). You can start from **Scheduled jobs** in the sidebar, or from this tab with the volume already selected.

## Back up to Google Drive

For a copy outside your volume's runner, create a scheduled job and choose
**Volume export**. Connect your Google Drive account in namespace
**Settings → Integrations**, then select it in the schedule. Choose the source
volume, schedule, and how many exports to keep. **Manage integrations** opens in
a new tab so your unsaved schedule stays available. New connections create an
`Angelcloud  exports` folder (two spaces) in your Drive. Existing connections
continue using their original folders. If Google Drive is unavailable,
ask your platform operator to enable account connections.

Each export is a full `.tar.zst` archive (Zstandard-compressed tar) taken from a temporary snapshot, so your
application can keep running. The temporary snapshot is removed after the export
finishes. Successful runs link to the file in Drive. Storage uses your Drive
quota; retention deletes only older exports made by that schedule after a
successful backup. Deleting the schedule or disconnecting Drive keeps existing
exports. Work already running can finish.

Download an archive from Drive to recover files with a Zstandard-capable tar
tool. Existing `.tar.gz` backups can still be extracted using gzip. Automated import is not yet
available; contact your operator to restore an archive into a new volume.
Database files are crash-consistent and may require recovery; this does not run
a database-native dump. ACLs and extended attributes are not included. Native
volume encryption is not carried into the archive; anyone with access to the
file in Drive can read its contents.
