---
title: PostgreSQL
---

PostgreSQL 18 is a private object-relational database. It has no public address. Other services reach it on a [private network](../domains-and-networks.md#connect-services-privately) at port 5432, for example `database.backend.internal:5432`.

Create it from the **Application** tab when you [create a service](../services/create-service.md). Attach a volume at `data`, which is mounted at `/srv/data`. Cluster files go in `PGDATA`, which defaults to `/srv/data/pgdata`. A service with a volume runs one cell.

## First run

On a fresh volume the process waits and does not open a database listener until you set the administrator password. **Set admin password** appears after create and stays in [Actions](actions.md). It sets or changes the password for the fixed `postgres` role; there is no username field. The password field can generate a 20-character value, or you can type one (8–1024 characters, no NUL or line breaks). Copy it before submitting: the form clears it afterwards.

![Post-install Set admin password step for a new PostgreSQL service](/img/applications/postgres-post-install.png)

The first successful submission initializes the cluster, then starts PostgreSQL. Skipping the action leaves the service waiting. On an already initialized volume, the same action changes the `postgres` password without restarting the database and without asking for the old password.

## Connect from another service

Put both services on the same private network. The hostname is `<service>.<network>.internal`. If the database service is `database` on network `backend`:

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

## Actions

The Actions tab and the [Actions API](actions.md) expose:

![PostgreSQL Actions tab with Set admin password, Database users, and Databases](/img/applications/postgres-actions.png)

- **Set admin password** (`admin.password`) — post-install and later password changes for `postgres`. Required field: Password (`password_random`).
- **Users** table, with row actions:
  - **Create user** (`user.create`) — Username, Password, and optional **Create matching database**.

![Create user dialog for PostgreSQL, with Create matching database checked](/img/applications/postgres-create-user.png)
  - **Change password** (`password.change`) — Username and Password.
  - **Delete user** (`user.delete`) — Username. Destructive. Users who own databases or other objects cannot be deleted.
- **Databases** table:
  - **Create database** (`database.create`) — Database name, optional Owner (an existing user).
  - **Delete database** (`database.delete`) — Database name and a confirmation checkbox that all data will be permanently deleted. Destructive. Close active connections first; the owner user is kept.

## Backups and limits

Snapshot the volume from [Snapshots](../snapshots.md), or schedule that from [Scheduled jobs](../scheduled-jobs.md). A snapshot of a running database is crash-consistent, not a logical dump. For a restore you attach the snapshot as a new volume.

PostgreSQL identifiers cannot be empty, contain NUL or line breaks, or exceed 63 bytes. Active connections or prepared transactions block deletion; the adapter does not terminate sessions for you.
