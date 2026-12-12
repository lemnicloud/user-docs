---
title: Odoo 20
description: "Run Odoo 20 Community on angelbase from a Git repository, with a PostgreSQL service, a private network, a .odoo volume, and the console's database setup steps."
---

Odoo 20 is the Community edition of the open-source business suite: CRM, sales, accounting, inventory, projects, and more. On angelbase it runs as a runtime, so you deploy your own repository. Custom Odoo addons can live at the repository root.

Odoo needs an external PostgreSQL service. It does not run a database server inside the Odoo service, and it can't create its first database until you connect one.

## Before you create the service

You need:

- A PostgreSQL service in the same region. See [PostgreSQL](../applications/postgresql.md).
- A private network that contains the PostgreSQL service.
- A dedicated PostgreSQL role for Odoo with the `CREATEDB` privilege. Do not use the `postgres` administrator.

Create the role from the PostgreSQL service's **Actions** tab with **Create user**, turn off **Create matching database**, and save the password. Then grant `CREATEDB` in the PostgreSQL service's [Shell](../services/service-page.md#shell):

```sh
psql -U postgres -c 'ALTER ROLE <user> CREATEDB;'
```

Odoo's database manager creates the database itself, so it needs `CREATEDB` and does not need an existing application database. A PostgreSQL service dedicated to this Odoo instance is the simplest isolation boundary.

## Create the Odoo service

1. Choose **New service** and pick the same region as PostgreSQL.
2. Under **Runtime or application**, open the **Runtime** tab and choose **Odoo 20**.

![Create a service with Odoo 20 selected](/img/runtimes/odoo-runtime-picker.png)

3. On **Source**, choose the Git repository that contains your Odoo addons. Leave the repository root as the working directory unless your addons live elsewhere.
4. On **Traffic**, keep the primary port `8069`. Odoo also has a WebSocket listener on port `8072` with a `/websocket` route. Keep both listeners; the route is used by Odoo's long-polling and real-time features.
5. On **Resources**, attach the `.odoo` volume. Odoo keeps its configuration, database connection, filestore, and sessions there. Choose the private network that contains PostgreSQL.

![Resources step showing the PostgreSQL private-network requirement](/img/runtimes/odoo-requirements.png)

6. On **Compute**, choose a tier with at least 1 GiB of memory. Odoo needs more memory than a small database service.
7. Choose **Create & deploy**.

The start command is `angelbase-odoo`. After the first deployment, the console opens **Configuring application** and walks you through the remaining setup. The same actions stay on the service's **Actions** tab.

## Finish setup

The first setup screen is **Deploy**, which waits for the service and its setup actions. If it does not move on, choose **Check again**.

### Connect database

Enter the PostgreSQL service's private hostname, the dedicated role, and its password. The hostname looks like `<postgres-service>.<network>.internal`; use port `5432`.

![Connect database step with the PostgreSQL service, user, and password filled in](/img/runtimes/odoo-connect-database.png)

### Set database manager password

This password protects Odoo's `/web/database/manager` page. Save it. The runtime stores only a password hash.

![Set database manager password step](/img/runtimes/odoo-set-password.png)

### Open the database manager

Choose **Open Odoo database manager**, enter the manager password, and create the database and its first administrator. You can also restore a database backup here. After creation, Odoo redirects to `/odoo`.

![Open Odoo database manager action with the public database manager link](/img/runtimes/odoo-open-manager.png)

![Odoo database manager form with the master password, database name, and administrator fields](/img/runtimes/odoo-database-manager.png)

The runtime does not ask for a database name or Odoo administrator credentials in the console. Those are chosen in Odoo's own database manager.

When the setup steps are done, **You're ready to go** links to the service. The same steps stay on the **Actions** tab, along with **Server settings**, where you can change Odoo's request timeout.

![You're ready to go after the Odoo setup steps](/img/runtimes/odoo-ready.png)

![Top of the Odoo Actions tab with Connect database and Set database manager password](/img/runtimes/odoo-actions.png)

## The `.odoo` volume

The volume is mounted at `/srv/.odoo`. Keep it attached. It contains:

| Path | Contents |
| --- | --- |
| `odoo.conf` | Generated configuration, mode `0600` |
| `.angelbase-odoo.json` | Saved PostgreSQL connection, mode `0600` |
| `filestore/<database>` | Attachments for the database |
| `sessions` | Odoo sessions |

The configuration files contain private credentials. Do not copy them into the repository or a public location.

## Backups

Back up both the database and the `.odoo` volume:

1. In Odoo, open the database manager and download a backup of the database.
2. Snapshot the `.odoo` volume from [Snapshots](../backups.md#snapshots), or schedule snapshots from [Scheduled jobs](../scheduled-jobs.md).
3. Keep the database dump and the volume snapshot together. A restore needs the same database name so the filestore path matches.

A volume snapshot alone is crash-consistent, not a logical database dump. For a clean recovery point, stop writes or use Odoo's maintenance mode before snapshotting.

## Updates

**Stay Current** rebuilds the Odoo template when a new `20.0` build is released. It does not upgrade your database schema. After a runtime update, open Odoo and run the database upgrade when the Odoo version requires it, and test custom addons first.

Odoo's build resolves the current `odoo/odoo` `20.0` commit, so two builds of the same runtime version can contain different upstream commits. Pin custom addons in your repository and test them after a runtime update.
