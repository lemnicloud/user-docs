---
title: Vaultwarden
---

Vaultwarden is an unofficial Bitwarden-compatible server. It is a public web service. The image is FreeBSD 15.1; when it is built, the setup script installs the latest FreeBSD amd64 build and copies the web vault, so the catalog does not pin a Vaultwarden version. The default port is 8080.

Create it from the **Application** tab when you [create a service](../services/create-service.md). Attach a volume at `data`, which is mounted at `/srv/data`. A service with a volume runs one cell.

Vaultwarden has no [Actions](actions.md). Configuration happens in the application itself after you open the public URL.

## What runs

`angelcloud-vaultwarden` sets `ROCKET_ADDRESS` to `0.0.0.0` and `ROCKET_PORT` from `PORT`. If `PORT` is unset, the port is 8080.

| Variable | Value |
| --- | --- |
| `DATA_FOLDER` | `/srv/data` |
| `DATABASE_URL` | `sqlite:///srv/data/vaultwarden.db` by default; also accepts `postgresql://` |
| `IP_HEADER` | `X-Real-IP` |
| `WEB_VAULT_FOLDER` | `/usr/local/share/web-vault` |
| `PORT` / `ROCKET_PORT` | service port, or 8080 if `PORT` is unset |

`DATABASE_URL` is a required environment field with that SQLite default. The image includes a PostgreSQL client if you point it at a PostgreSQL service instead.

## First run

Deploy with a volume at `data`, then open the service's public URL and complete Vaultwarden's own setup there. There is no post-install Action.

## Connect from another service

Clients use the public URL. Other services on the same [private network](../domains-and-networks.md#connect-services-privately) can use `<service>.<network>.internal:8080`.

## Backups and limits

Snapshot `/srv/data` from [Snapshots](../snapshots.md) to keep the SQLite database and vault files. If you use PostgreSQL, back up that database as well.
