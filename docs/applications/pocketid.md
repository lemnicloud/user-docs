---
title: Pocket ID
description: "Run Pocket ID on angelcloud to let users sign in with passkeys. It is an OpenID Connect and OAuth 2.0 provider on port 1411."
---

Pocket ID is an OpenID Connect and OAuth 2.0 provider that lets users sign in with passkeys. This application is the latest Pocket ID. It is a public web service on port 1411.

Create it from the **Application** tab when you [create a service](../services/create-service.md). Attach a volume at `data`, which is mounted at `/srv/data`. A service with a volume runs one cell.

## Environment

Set variables in the service's [environment](../services/environment.md). Turn on the lock switch for sensitive values.

You must set `ENCRYPTION_KEY` as a secret. It must be at least 16 bytes. The value is immutable after create. `openssl rand -base64 32` is a typical way to generate one. Or just try randomly mashing your keyboard. `DB_CONNECTION_STRING` defaults to the SQLite file `/srv/data/pocket-id.db` and can be a `postgresql://` or `postgres://` URL instead. If the URL includes credentials, store it as a secret. A PostgreSQL client is available if you use that.

| Variable | Value |
| --- | --- |
| `ENCRYPTION_KEY` | required secret, immutable |
| `DB_CONNECTION_STRING` | `/srv/data/pocket-id.db` by default; SQLite path or a PostgreSQL URL |
| `TRUST_PROXY` | `true` (already set; traffic reaches Pocket ID through the platform proxy) |
| `UPLOAD_PATH` | `/srv/data/uploads` |

`TRUST_PROXY=true` trusts every address for `X-Forwarded-For` and `X-Real-IP`. That is appropriate here because Pocket ID is not reached directly.

Pocket ID listens on port 1411 by default.

The full list is in Pocket ID's [environment variables](https://pocket-id.org/docs/configuration/environment-variables) documentation.

## Useful environment variables

Set `APP_URL` to the public address you open Pocket ID at, such as `https://id.example.com`, with no path. Passkeys are bound to that domain. It has to be set for anything beyond trying Pocket ID on localhost.

| Variable | Meaning |
| --- | --- |
| `APP_URL` | Public address, with no path |
| `INTERNAL_APP_URL` | Base URL of the token, userinfo, introspection, and JWKS endpoints in the discovery document, for apps that reach Pocket ID at a different address than browsers. Defaults to `APP_URL`. |
| `LOG_LEVEL` | `debug`, `info` (default), `warn`, or `error` |

Signups, email, and other Application Configuration settings are stored in the database and edited in Pocket ID's admin UI. To set them as environment variables instead, set `UI_CONFIG_DISABLED=true`. Booleans must be exactly `true` or `false`. A variable set to an empty value counts as set, so leave out the ones you don't use.

| Variable | Meaning |
| --- | --- |
| `ALLOW_USER_SIGNUPS` | `disabled` (default), `withToken` for signup links, or `open` |
| `SMTP_HOST`, `SMTP_PORT` | SMTP server |
| `SMTP_FROM` | Sender address, such as `id@example.com` |
| `SMTP_USER`, `SMTP_PASSWORD` | SMTP credentials. Turn on the lock switch for `SMTP_PASSWORD`. |
| `SMTP_TLS` | `none` (default), `starttls`, or `tls` |
| `EMAIL_VERIFICATION_ENABLED` | `false` by default. When `true`, users get a link to verify their address when they sign up or change it. |

## First run

After create, **Finish setting up Pocket ID** is on the service's **Actions** tab. Open the **Open Pocket ID setup** link to `/setup` on the service's public hostname, and create the first administrator in Pocket ID itself.

## Connect from another service

Use the public URL for browser sign-in. Other services on the same [private network](../domains-and-networks.md#connect-services-privately) can use `<service>.<network>.internal:1411`. If those apps need a different discovery base URL than browsers, set `INTERNAL_APP_URL`.

## Backups and limits

Snapshot `/srv/data` from [Snapshots](../backups.md#snapshots) to keep the SQLite database (or point `DB_CONNECTION_STRING` at a PostgreSQL service you back up separately) and uploads under `UPLOAD_PATH`.
