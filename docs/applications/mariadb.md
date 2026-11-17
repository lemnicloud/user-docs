---
title: MariaDB
---

MariaDB 11.8 is a private relational database. It has no public address. Other services reach it on a [private network](../domains-and-networks.md#connect-services-privately) at port 3306.

Create it from the **Application** tab when you [create a service](../services/create-service.md). Attach a volume at `data`, which is mounted at `/srv/data`. Data files go in `MARIADB_DATADIR`, which defaults to `/srv/data/mysql` and must stay under `/srv/data`. A service with a volume runs one cell.

## First run

On a fresh volume the process waits and does not open TCP until you set the administrator password. **Set admin password** appears after create and stays in [Actions](actions.md). It sets or changes the password for the fixed `root` account; there is no username field. The password field can generate a 20-character value, or you can type one (8–1024 characters, no NUL or line breaks). Copy it before submitting: the form clears it afterwards.

The first successful submission initializes the data directory, then starts MariaDB. Skipping the action leaves the service waiting. On an already initialized volume, the same action changes the `root` password without restarting the database and without asking for the old password. Every existing `root` host account gets that password; `root`@`%` is created when needed.

## Connect from another service

Put both services on the same private network. The hostname is `<service>.<network>.internal`. If the database service is `database` on network `backend`:

```text
mysql://root:PASSWORD@database.backend.internal:3306/mysql
```

MariaDB listens on `0.0.0.0`, on `PORT` or 3306. Accounts created through Actions use host `%` (any host).

| Variable | Default |
| --- | --- |
| `PORT` | `3306` |
| `MARIADB_DATADIR` | `/srv/data/mysql` |

## Actions

The Actions tab and the [Actions API](actions.md) expose:

- **Set admin password** (`admin.password`) — post-install and later password changes for `root`. Required field: Password (`password_random`).
- **Users** table, with row actions:
  - **Create user** (`user.create`) — Username, Password, and **Create matching database** (on by default). The user can connect from any host; if you create a matching database, access is limited to that database.

![Create user dialog for MariaDB, with Create matching database checked](/img/applications/mariadb-create-user.png)
  - **Change password** (`password.change`) — Username and Password.
  - **Delete user** (`user.delete`) — Username. Destructive. Grants for that wildcard-host user are removed; databases and their data are kept.
- **Databases** table:
  - **Create database** (`database.create`) — Database name, and an optional username to grant access.
  - **Delete database** (`database.delete`) — Database name and a confirmation checkbox that all data will be permanently deleted. Destructive. User accounts are kept.

## Backups and limits

Snapshot the volume from [Snapshots](../snapshots.md), or schedule that from [Scheduled jobs](../scheduled-jobs.md). A snapshot of a running database is crash-consistent, not a logical dump. For a restore you attach the snapshot as a new volume.

The adapter does not terminate active sessions. Recreating a deleted user name may restore access for previously granted accounts.
