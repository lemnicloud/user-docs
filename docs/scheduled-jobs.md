---
title: Scheduled jobs
description: "Schedule recurring volume snapshots and Google Drive exports in UTC: hourly, daily, weekly, or cron. Retention, Run now, pause, run states, and whose access a schedule runs with."
---

**Scheduled jobs** at `/app/ns/<namespace>/cron` runs recurring platform tasks in a namespace. The tasks today are a volume snapshot and a volume export to Google Drive. Jobs do not run arbitrary commands inside a service.

Every namespace member can view schedules and history. Owners, admins, and developers with an [approved account](get-started/create-account.md#account-approval) can create, edit, pause, resume, run now, and delete them.

![Scheduled jobs list with a daily volume snapshot schedule](/img/scheduled-jobs/list.png)

You can also start from a volume's **Snapshots** tab, which opens the same editor with that volume preselected.

## Create a schedule

Open **Scheduled jobs** and choose **Create a schedule**, or start from **Snapshots** on a volume. The editor is `/app/ns/<namespace>/cron/new`.

It follows four steps: Task, Schedule, Retention, and Review. One section is open at a time; completed sections show a short summary and can be reopened. **Create schedule** is only available on Review.

1. **Task**: choose **Volume snapshot** or **Volume export**, and the target volume. For an export, select a connected **Google Drive account**. Connect accounts under [Settings > Integrations](backups.md#connect-google-drive).
2. **Schedule**: hourly, daily, weekly, or a custom cron expression. Review the upcoming runs next to the form.
3. **Retention**: keep all recovery points from this schedule, or keep only the last specified number of completed ones. Snapshot cleanup happens on the volume. Export cleanup removes older archives from Drive after a successful backup.
4. **Review**: confirm the summary and save, or save as paused.

![Schedule step with Daily at 00:00 UTC and the upcoming-run preview](/img/scheduled-jobs/new-schedule.png)

![Review step for docs-site-data snapshots, set to keep the latest 7, ready to create](/img/scheduled-jobs/new-review.png)

**All schedules use UTC**, including time inputs, upcoming runs, and history. Your profile time zone is not applied here.

Custom cron uses five fields: minute, hour, day of month, month, and day of week. Weekdays are 0 to 6, and Sunday is 0. Named months and weekdays work. Seconds, `@every`, `@reboot`, and inline `TZ=` / `CRON_TZ=` are rejected. Supported macros include `@hourly`, `@daily`, `@weekly`, `@monthly`, and `@yearly` (with `@midnight` and `@annually` aliases). For example, `0 2 * * *` runs daily at 02:00 UTC. Use the upcoming-run preview to confirm the result.

## A schedule's page

Each job has a detail page at `/app/ns/<namespace>/cron/<job>`: status, next run, retention, the target volume, **Run now** / **Pause** / **Resume**, and recent run history. **Edit** opens `/app/ns/<namespace>/cron/<job>/edit` with the same stepped form.

![Schedule page for docs-site-data snapshots, with run history](/img/scheduled-jobs/detail.png)

- **Run now** works even while paused and does not move the next automatic run.
- **Pause** stops future automatic runs and retention cleanup.
- Editing recomputes the next run from the save time. You can't change the task or target on an existing schedule; create a new one instead.
- A schedule runs with the access of whoever saved it last, or of the API key that saved it. If that account is disabled or loses access, or the key is revoked, runs fail until someone with an approved account or an active key saves the schedule again.
- Deleting a schedule removes its history but keeps its snapshots and exported files, and does not cancel work already queued.

## Retention and run states

Retention deletes only completed recovery points that belong to that schedule. Manual snapshots and other schedules' snapshots or exports are left alone. For snapshots, a new capture must complete before an older recovery point is removed, so leave enough space for the next one. For exports, storage uses your Drive quota; see [Exports](backups.md#retention-and-failures).

Runs can be running, succeeded, failed, or skipped. A run is skipped when the previous run is still in progress, or when the volume's storage is temporarily unavailable. After downtime, missed occurrences are combined into one attempt rather than replayed in a burst. Check failed or skipped runs and maintenance errors on the schedule page. Successful exports link to the file in Drive as **Open export**.

Taking and restoring snapshots by hand, and setting up Google Drive exports, are covered in [Backups](backups.md).
