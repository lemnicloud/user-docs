---
title: Pocket ID
---

Pocket ID is an OpenID Connect and OAuth 2.0 provider that lets users sign in with passkeys. It is a public web service on port 1411.

Create it from the **Application** tab when you [create a service](../services/create-service.md). Attach a volume at `data`, which is mounted at `/srv/data`. A service with a volume runs one cell.

You must set **ENCRYPTION_KEY** at creation (at least 16 bytes; `openssl rand -base64 32` is enough). It is stored as a secret and cannot be changed later. **DB_CONNECTION_STRING** defaults to a SQLite file on the volume; a `postgresql://` URL is also accepted.

The runtime sets `TRUST_PROXY=true` and writes uploads under `/srv/data/uploads`. Pocket ID's [environment variables](https://pocket-id.org/docs/configuration/environment-variables) are documented upstream.

Pocket ID has an **Actions** tab that opens the application's own setup page so you can create the first administrator; Actions will be documented separately.
