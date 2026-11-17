---
title: Scheduled jobs
---

**Scheduled jobs** at `/app/ns/<namespace>/cron` runs recurring platform tasks in a namespace. The only task today is a volume snapshot. Jobs do not run arbitrary commands inside a service.

Namespace readers can view schedules and history. Approved owners, admins, and developers can create, edit, pause, resume, run now, and delete them.

<!-- screenshot: /app/ns/<ns>/cron — Scheduled jobs list with at least one volume snapshot schedule, showing next run and enabled state -->

You can also start from a volume's **Snapshots** tab, which opens the same editor with that volume preselected.

## Create a schedule

Open **Scheduled jobs** and choose **New**, or start from **Snapshots** on a volume. The editor is `/app/ns/<namespace>/cron/new`.

It follows four steps: Task, Schedule, Retention, and Review. One section is open at a time; completed sections show a short summary and can be reopened. **Create** is only available on Review.

1. **Task** — choose volume snapshot and the target volume.
2. **Schedule** — hourly, daily, weekly, or a custom cron expression. Review the upcoming runs next to the form.
3. **Retention** — keep all snapshots from this schedule, or keep only the last specified number of completed ones.
4. **Review** — confirm the summary and save, or save as paused.

<!-- screenshot: /app/ns/<ns>/cron/new — Schedule step with a daily time selected and the upcoming-run preview in UTC -->

<!-- screenshot: /app/ns/<ns>/cron/new — Review step with task, schedule, and retention summarized, ready to save -->

**All schedules use UTC**, including time inputs, upcoming runs, and history. Your profile time zone is not applied here.

Custom cron uses five fields: minute, hour, day of month, month, and day of week. Weekdays are 0–6 (Sunday is 0). Named months and weekdays work. Seconds, `@every`, `@reboot`, and inline `TZ=` / `CRON_TZ=` are rejected. Supported macros include `@hourly`, `@daily`, `@weekly`, `@monthly`, and `@yearly` (with midnight/annually aliases). For example, `0 2 * * *` runs daily at 02:00 UTC. Use the upcoming-run preview to confirm the result.

## A schedule's page

Each job has a detail page at `/app/ns/<namespace>/cron/<job>`: status, next run, retention, the target volume, **Run now** / **Pause** / **Resume**, and recent run history. **Edit** opens `/app/ns/<namespace>/cron/<job>/edit` with the same stepped form.

<!-- screenshot: /app/ns/<ns>/cron/<job> — schedule detail; status, next run, retention, Run now and Pause, and at least one run in the history -->

- **Run now** works even while paused and does not move the next automatic run.
- **Pause** stops future automatic runs and retention cleanup.
- Editing recomputes the next run from the save time and makes the saving user the execution account. You can't change the task or target on an existing schedule; create a new one instead.
- Deleting a schedule removes its history but keeps its snapshots and does not cancel work already queued.

## Retention and run states

Retention deletes only completed snapshots that belong to that schedule. Manual snapshots and other schedules' snapshots are left alone. A new snapshot must complete before an older recovery point is removed, so leave enough space for the next capture.

Runs can be running, succeeded, failed, or skipped. A still-running capture prevents overlapping runs of the same schedule. After downtime, missed occurrences are combined into one attempt rather than replayed in a burst. Check failed or skipped runs and maintenance errors on the schedule page.

Taking and restoring snapshots by hand is covered in [Snapshots](snapshots.md).
