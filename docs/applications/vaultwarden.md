---
title: Vaultwarden
---

Vaultwarden is an unofficial Bitwarden-compatible server. It is a public web service on port 8080.

Create it from the **Application** tab when you [create a service](../services/create-service.md). Attach a volume at `data`, which is mounted at `/srv/data`. A service with a volume runs one cell.

**DATABASE_URL** defaults to `sqlite:///srv/data/vaultwarden.db`. A `postgresql://` URL is also accepted. The runtime sets `DATA_FOLDER=/srv/data` and `IP_HEADER=X-Real-IP`. Vaultwarden's [environment template](https://github.com/dani-garcia/vaultwarden/blob/main/.env.template) lists the other variables you can set.

Vaultwarden has no **Actions** tab.
