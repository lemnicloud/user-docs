---
title: PostgreSQL
---

PostgreSQL 18 is an open source relational database known for reliability, standards compliance, and features like JSON, full-text search, and extensions. It's a solid default for most applications.

Create it from the **Application** tab when you [create a service](../services/create-service.md). Attach a volume at `data`, which is mounted at `/srv/data`. Cluster files go in `PGDATA`, which defaults to `/srv/data/pgdata`. A service with a volume runs one cell.

## First run

On a fresh volume, PostgreSQL doesn't start until you set the administrator password. Use **Set admin password** on the service's **Actions** tab. It sets or changes the password for the fixed `postgres` role. Save the password.

![Set admin password step after creating a new PostgreSQL service](/img/applications/postgres-post-install.png)

The first successful submission initializes the cluster, then starts PostgreSQL. Skipping the action leaves the service waiting. On an already initialized volume, the same action changes the `postgres` password without restarting the database and without asking for the old password.

## Connect from another service

PostgreSQL has no public address. Other services reach it over a [private network](../domains-and-networks.md#connect-services-privately), so put both services on the same one. The hostname is `<service>.<network>.internal`. If the database service is `database` on network `backend`:

```text
postgres://postgres:PASSWORD@database.backend.internal:5432/postgres
```

PostgreSQL listens on all TCP interfaces, on `PORT` or 5432, and on a Unix socket in `/tmp/postgres`. New clusters require SCRAM-SHA-256 passwords for TCP. In the service shell, `PGHOST` is `/tmp/postgres`, `PGPORT` follows `PORT`, and `PGUSER` / `PGDATABASE` default to `postgres`. The local socket can authenticate as `postgres` without a password; remote services must use the password you set.

| Variable | Default |
| --- | --- |
| `PORT` | `5432` |
| `PGDATA` | `/srv/data/pgdata` |
| `PGUSER` | `postgres` |
| `PGDATABASE` | `postgres` |

## Users and databases

PostgreSQL lets you create users and databases from the service's **Actions** tab. **Set admin password** stays there after first run, for later password changes.

![PostgreSQL Actions tab with Set admin password, Database users, and Databases](/img/applications/postgres-actions.png)

- **Create user**: Username, Password, and optional **Create matching database**.

![Create user dialog for PostgreSQL, with Create matching database checked](/img/applications/postgres-create-user.png)
  - **Change password**: Username and Password.
  - **Delete user**: Username. Destructive. Users who own databases or other objects cannot be deleted.
- **Databases** table:
  - **Create database**: Database name, optional Owner (an existing user).
  - **Delete database**: Database name. This permanently deletes the data. Close active connections first; the owner user is kept.

## Backups and limits

Snapshot the volume from [Snapshots](../snapshots.md), or schedule that from [Scheduled jobs](../scheduled-jobs.md). A snapshot of a running database is crash-consistent, not a logical dump. For a restore you attach the snapshot as a new volume.

Active connections or prepared transactions block deletion. Close them first.
