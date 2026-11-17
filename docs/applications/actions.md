---
title: Actions
---

Actions are operations an application exposes for setup and administration: setting a database password, creating a user, opening a first-run link, and similar tasks. They are available on application services whose runtime ships a non-empty RPC descriptor. Language runtimes do not have Actions. [Vaultwarden](vaultwarden.md) is an application without Actions.

Each application's page lists the operations for that application. This page covers the Actions tab, how runs appear in Activity, permissions, and the HTTP API.

## The Actions tab

Open a service, then **Actions**, at `/app/ns/<namespace>/services/<service>/actions`.

Visible operations appear as cards. Some cards are forms (text, email, password, generated password, boolean, URL, select, or a service picker such as WordPress's MariaDB field). `type: "message"` cards are links, for example Pocket ID's setup page or the WordPress dashboard; opening a message is not a run and does not write activity.

Operations marked `post_install` also appear right after you create the service, and remain on the Actions tab afterwards. Operations with `read: true` can prefill the form from current values. Password fields are never returned; the API only says whether a password is set.

Hidden operations are not top-level cards. They are table or row actions, such as creating a PostgreSQL user from the Users table.

![PostgreSQL Actions tab with Set admin password, Database users, and Databases](/img/applications/postgres-actions.png)

Destructive operations are labelled in the form. Confirm them before you invoke.

## Runs

Submitting a form starts a run. While it runs, the form shows **Running…**. Status is `queued`, `running`, `succeeded`, `failed`, or `unknown`. Only one Action can be active on a service at a time. Operations currently require a single-cell service. There is no automatic replay. Submitted inputs are not stored on the execution record.

The console has no per-service run history. Accepted requests appear in [Activity](../activity.md) as **Requested application operation**. Finished run records are still kept for 7 days on the server, then pruned; `queued` and `running` runs are not deleted by that cleanup. You can also poll a run through the API.

![Activity list showing Requested application operation events](/img/applications/action-run.png)

## Permissions

Listing operations, reading current values, inspecting application state, and reading tables require a signed-in user who is a **writer** on the namespace (owners, admins, and developers). Invoking an operation also requires an **approved** account. Viewers cannot use Actions.

## HTTP API

All routes are under `/api/services/{id}/...` and require the signed-in PocketBase session in the `Authorization` header. Request bodies are limited to 256 KiB. Describe, inspect, and read calls time out after 30 seconds. Invoke can run for up to 10 minutes.

| Method | Route | Purpose |
| --- | --- | --- |
| `GET` | `/api/services/{id}/operations` | Deployed descriptor, plus `descriptor_hash` and `runtime_version` |
| `POST` | `/api/services/{id}/operations/inspect` | Current application inspection |
| `POST` | `/api/services/{id}/operations/{operation}/read` | Current form values (`read` operations only). Password values are not returned |
| `POST` | `/api/services/{id}/operations/{operation}/invoke` | Start a run. Returns `202` and the run record |
| `GET` | `/api/services/{id}/operation-runs` | Recent runs (up to 20) |
| `GET` | `/api/services/{id}/operation-runs/{run}` | One run, for polling |
| `POST` | `/api/services/{id}/operation-tables/{table}/read` | Table page or a single row |

Invoke body fields:

```json
{
  "values": {},
  "runtime_version": "",
  "descriptor_hash": "",
  "request_key": "set-admin-password-1",
  "context": {
    "table": "",
    "action": "",
    "row_key": "",
    "row_revision": ""
  }
}
```

`runtime_version` and `descriptor_hash` must match the `GET /operations` response, or the request is rejected with 409. `request_key` is required for idempotency: it must start with a letter and can contain letters, digits, `_`, `.`, or `-`, up to 80 characters. Reusing a key with the same actor, operation, and context returns the earlier run; a mismatch is rejected. `context` is required for table and row actions and omitted for top-level cards.

Table reads take `runtime_version`, `descriptor_hash`, and `query`:

```json
{
  "runtime_version": "",
  "descriptor_hash": "",
  "query": { "limit": 50, "cursor": "", "row_key": "" }
}
```

`limit` is 1–100, or omitted for a default of 50. `row_key` fetches one row and cannot be combined with `cursor` or `limit`. A 409 means the descriptor changed; refresh and retry.

### Example

Replace `$ORIGIN` with your console origin, and `$TOKEN` with the signed-in session token. This sets a PostgreSQL administrator password, then polls the run.

```sh
SERVICE_ID=your-service-id

desc=$(curl -sS "$ORIGIN/api/services/$SERVICE_ID/operations" \
  -H "Authorization: $TOKEN")

RUNTIME_VERSION=$(printf '%s' "$desc" | python3 -c 'import json,sys; print(json.load(sys.stdin)["runtime_version"])')
DESCRIPTOR_HASH=$(printf '%s' "$desc" | python3 -c 'import json,sys; print(json.load(sys.stdin)["descriptor_hash"])')

run=$(curl -sS -X POST "$ORIGIN/api/services/$SERVICE_ID/operations/admin.password/invoke" \
  -H "Authorization: $TOKEN" \
  -H "Content-Type: application/json" \
  -d "{
    \"values\": {\"password\": \"...\"},
    \"runtime_version\": \"$RUNTIME_VERSION\",
    \"descriptor_hash\": \"$DESCRIPTOR_HASH\",
    \"request_key\": \"set-admin-password-1\"
  }")

RUN_ID=$(printf '%s' "$run" | python3 -c 'import json,sys; print(json.load(sys.stdin)["id"])')

curl -sS "$ORIGIN/api/services/$SERVICE_ID/operation-runs/$RUN_ID" \
  -H "Authorization: $TOKEN"
```

If another run is already active, invoke returns 409.
