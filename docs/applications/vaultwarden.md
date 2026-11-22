---
title: Vaultwarden
description: "Run Vaultwarden on angelcloud, an unofficial Bitwarden-compatible password manager server, as a public web service on port 8080."
---

Vaultwarden is an unofficial Bitwarden-compatible server. This application is the latest Vaultwarden. It is a public web service on port 8080.

Create it from the **Application** tab when you [create a service](../services/create-service.md). Attach a volume at `data`, which is mounted at `/srv/data`. A service with a volume runs one cell.

Vaultwarden has no **Actions** tab. Configure it in the application itself after you open the public URL.

## What runs

Vaultwarden listens on all interfaces, on port 8080 by default. The service port is passed through as `PORT` and `ROCKET_PORT`.

| Variable | Value |
| --- | --- |
| `DATA_FOLDER` | `/srv/data` |
| `DATABASE_URL` | `sqlite:///srv/data/vaultwarden.db` by default; also accepts `postgresql://` |
| `IP_HEADER` | `X-Real-IP` |
| `WEB_VAULT_FOLDER` | `/usr/local/share/web-vault` |
| `PORT` / `ROCKET_PORT` | service port, or 8080 if `PORT` is unset |

`DATABASE_URL` is a required environment field with that SQLite default. A PostgreSQL client is available if you point it at a PostgreSQL service instead. If the URL includes credentials, turn on the lock switch.

## Environment

Set variables in the service's [environment](../services/environment.md). Turn on the lock switch for sensitive values.

The full list, with comments, is Vaultwarden's [`.env.template`](https://github.com/dani-garcia/vaultwarden/blob/main/.env.template). Most of these settings are overridden if you later change them in the admin interface; those overrides are stored in `DATA_FOLDER/config.json`.

## Useful environment variables

| Variable | Meaning |
| --- | --- |
| `DOMAIN` | Public URL, such as `https://vw.example.com`. Set this so email links point at the correct host. |
| `SIGNUPS_ALLOWED` | `true` by default. Set `false` to stop new registrations. |
| `SIGNUPS_VERIFY` | `false` by default. When `true`, new users must verify their email. Needs SMTP. |
| `SIGNUPS_DOMAINS_WHITELIST` | Comma-separated domains that can still register when `SIGNUPS_ALLOWED` is `false`. |
| `INVITATIONS_ALLOWED` | `true` by default. When `true`, organization admins can invite users even if signups are disabled. |
| `ADMIN_TOKEN` | Token for the admin interface. If unset, the admin panel is disabled. Prefer an Argon2 PHC string. Turn on the lock switch. |
| `SMTP_HOST`, `SMTP_FROM` | Set `SMTP_FROM` and either `SMTP_HOST` or `USE_SENDMAIL` to enable mail. Also set `DOMAIN`. |
| `SMTP_USERNAME`, `SMTP_PASSWORD` | SMTP credentials. If you set `SMTP_USERNAME`, `SMTP_PASSWORD` is required. Turn on the lock switch for the password. |
| `SMTP_SECURITY` | `starttls` (default, port 587), `force_tls` (port 465), or `off` (port 25). |
| `SMTP_PORT` | Override the default port for the chosen `SMTP_SECURITY`. |
| `LOG_LEVEL` | `trace`, `debug`, `info` (default), `warn`, `error`, or `off`. |
| `IP_HEADER_TRUSTED_PROXIES` | Addresses allowed to set `IP_HEADER`. Defaults to `local` (any non-global address). Use `all`, or list IPs and CIDR ranges. |

`IP_HEADER` is already set to `X-Real-IP`.

## First run

Deploy with a volume at `data`, then open the service's public URL and complete Vaultwarden's own setup there. Set `DOMAIN` (and `ADMIN_TOKEN` if you want the admin panel) in the service's environment before or after that.

## Connect from another service

Clients use the public URL. Other services on the same [private network](../domains-and-networks.md#connect-services-privately) can use `<service>.<network>.internal:8080`.

## Backups and limits

Snapshot `/srv/data` from [Snapshots](../backups.md#snapshots) to keep the SQLite database and vault files. If you use PostgreSQL, back up that database as well.
