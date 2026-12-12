---
title: MariaDB
description: "Run MariaDB 11.8, a MySQL-compatible database, on angelbase: set the root password, create users and databases from the Actions tab, connect over a private network, and back it up."
---

MariaDB 11.8 is an open source relational database and a drop-in replacement for MySQL. Apps, drivers, and tools built for MySQL, such as WordPress, work with it unchanged.

## Create the service

Create it from the **Application** tab when you [create a service](../services/create-service.md). Keep the new volume, which is mounted at `/srv/data`. A service with a volume runs one cell.

## First run

On a fresh volume, MariaDB doesn't start until you set the administrator password. The **Configuring application** wizard opens **Set admin password** after the first deployment; the same action stays on the service's **Actions** tab. It sets or changes the password for the fixed `root` account. Save the password.

![Set admin password after creating a new MariaDB service](/img/applications/mariadb-post-install.png)

If you skip this, the service waits. After the database is running, the same action changes the password without restarting.

## Connect from another service

MariaDB has no public address. Other services reach it over a [private network](../domains-and-networks.md#connect-services-privately), so put both services on the same one. The hostname is `<service>.<network>.internal`. If the database service is `database` on network `backend`:

```text
mysql://root:PASSWORD@database.backend.internal:3306/mysql
```

MariaDB listens on port 3306. Accounts you create from the Actions tab use host `%` (any host).

## Users and databases

MariaDB lets you create users and databases from the service's **Actions** tab. **Set admin password** stays there after first run, for later password changes.

![MariaDB Actions tab with Set admin password, Database users, and Databases](/img/applications/mariadb-actions.png)

- **Create user**: Username, Password, and **Create matching database** (on by default). The user can connect from any host; if you create a matching database, access is limited to that database.

![Create user dialog for MariaDB, with Create matching database checked](/img/applications/mariadb-create-user.png)

- **Change password**: Username and Password.
- **Delete user**: Username. Destructive. Grants for that wildcard-host user are removed; databases and their data are kept.
- **Create database**: Database name, and an optional username to grant access.
- **Delete database**: Database name. This permanently deletes the data. User accounts are kept.

## Run SQL

For anything the Actions tab doesn't cover, such as grants or a quick query, open the service's [Shell](../services/service-page.md#shell) tab and run `mariadb`. It connects as `root` without a password. You can also run SQL from your terminal with `abcli service exec`:

```sh
abcli service exec database -- "mariadb -e 'SHOW DATABASES'"
abcli service exec database -- "mariadb-dump mydb" > mydb.sql
abcli service exec database -- mariadb mydb < mydb.sql
```

Input and output are each limited to 1 MB this way. Use the Shell tab for larger dumps and imports, and for statements that contain a password, since commands run with `abcli service exec` appear on the [Activity](../activity.md) feed.

## Backups

Snapshot the volume from [Snapshots](../backups.md#snapshots), or schedule that from [Scheduled jobs](../scheduled-jobs.md). A snapshot of a running database is crash-consistent, not a logical dump. For a restore you attach the snapshot as a new volume.

## Good to know

MariaDB keeps database privileges after a database is deleted. If you create a database with the same name again, users who had access to the old one can use the new one. Active sessions block deleting a user or a database, so close them first. `SHOW PROCESSLIST` lists them and `KILL <id>` ends one.
