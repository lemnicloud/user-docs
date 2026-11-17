---
title: Snapshots
---

A snapshot is a recovery point for a volume. Create and manage snapshots from the volume's **Snapshots** tab at `/app/ns/<namespace>/storage/<volume>/snapshots`. You need namespace write access; S3 does not need to be enabled.

<!-- screenshot: /app/ns/<ns>/storage/<volume>/snapshots — Snapshots tab with at least one ready snapshot and the create control -->

## Take a snapshot

1. Open the volume's **Snapshots** tab and create a snapshot, optionally giving it a recognizable name.
2. Wait for it to become ready. A queued request is not yet a completed recovery point.
3. Check its timestamp and status before relying on it for recovery.

<!-- screenshot: /app/ns/<ns>/storage/<volume>/snapshots — create snapshot dialog with an optional name filled -->

A snapshot captures the stored files. For a database, use the application's backup or quiescing procedure, or stop writes first, when you need an application-consistent recovery point.

Snapshots retain older data as live files change. Their storage usage can grow after creation, even without taking another snapshot. Storage meters distinguish live data from snapshot-retained data, and both count toward storage usage and billing. Manual snapshots are kept until you delete them.

## Restore into a new volume

Restoring creates a **new volume**; it does not overwrite the current one.

1. Choose **Restore** on a ready snapshot.
2. Give the restored volume a new name and capacity. Capacity must be at least the source volume's configured capacity when the snapshot was requested.
3. Wait for the restored volume to become ready and inspect its contents as appropriate.
4. To switch an application to it, stop the service's cells, detach the old volume, and attach the restored volume at the application's expected path. Start the service again and verify its data.
5. Keep the original volume until you have confirmed the recovery succeeded.

<!-- screenshot: /app/ns/<ns>/storage/<volume>/snapshots — restore dialog with a new volume name and capacity at least the source size -->

The restored volume is independent. A snapshot needed by an unfinished restore cannot be deleted yet. Source volume deletion also requires its snapshots to be removed.

Restores need space for a new volume and a positive credit balance. Storage work may be unavailable while the volume's host is disconnected; the console reports its status.

## Automatic snapshots

To take snapshots on a schedule, use [Scheduled jobs](scheduled-jobs.md). You can start from **Scheduled jobs** in the sidebar, or from this tab with the volume already selected.
