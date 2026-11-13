---
title: Snapshots and schedules
---

A snapshot is a recovery point for a volume. Create and manage snapshots from the volume's **Snapshots** tab. You need namespace write access; S3 does not need to be enabled.

## Take a snapshot

1. Open the volume's **Snapshots** tab and create a snapshot, optionally giving it a recognizable name.
2. Wait for it to become ready. A queued request is not yet a completed recovery point.
3. Check its timestamp and status before relying on it for recovery.

A snapshot captures the stored files. For a database, use the application's backup or quiescing procedure, or stop writes first, when you need an application-consistent recovery point.

Snapshots retain older data as live files change. Their storage usage can grow after creation, even without taking another snapshot. Storage meters distinguish live data from snapshot-retained data, and both count toward storage usage and billing. Manual snapshots are kept until you delete them.

## Restore into a new volume

Restoring creates a **new volume**; it does not overwrite the current one.

1. Choose **Restore** on a ready snapshot.
2. Give the restored volume a new name and capacity. Capacity must be at least the source volume's configured capacity when the snapshot was requested.
3. Wait for the restored volume to become ready and inspect its contents as appropriate.
4. To switch an application to it, stop the service's cells, detach the old volume, and attach the restored volume at the application's expected path. Start the service again and verify its data.
5. Keep the original volume until you have confirmed the recovery succeeded.

The restored volume is independent. A snapshot needed by an unfinished restore cannot be deleted yet. Source volume deletion also requires its snapshots to be removed.

Restores need space for a new volume and a positive credit balance. Storage work may be unavailable while the volume's host is disconnected; the console reports its status.

## Schedule automatic snapshots

Open **Scheduled jobs** in the namespace sidebar, or start from the volume's **Snapshots** tab.

1. Create a schedule and select the volume snapshot task and target volume.
2. Choose hourly, daily, weekly, or custom cron scheduling.
3. Review the upcoming runs. **All schedules use UTC**, regardless of your profile's display timezone.
4. Choose retention: keep all snapshots, or keep the last specified number of completed snapshots from this schedule.
5. Review and save, then inspect run history after the first occurrence.

For example, `0 2 * * *` runs daily at 02:00 UTC. Cron expressions use five fields: minute, hour, day of month, month, and day of week. Use the upcoming-run preview to confirm the result.

**Run now** works even while paused and does not move the next automatic run. **Pause** stops future automatic runs and retention cleanup. Deleting a schedule removes its history but keeps its snapshots and does not cancel work already queued.

Retention deletes only completed snapshots belonging to that schedule. It leaves manual snapshots and other schedules' snapshots alone. A new snapshot must complete before an older recovery point is removed, so leave enough space for the next capture.

Runs can be running, succeeded, failed, or skipped. A still-running capture prevents overlapping runs of the same schedule. After downtime, missed occurrences are combined into one attempt rather than replayed in a burst. Check failed or skipped runs and maintenance errors on the schedule page.

Scheduled jobs currently automate volume snapshots. They do not run arbitrary application commands on a cron schedule.
