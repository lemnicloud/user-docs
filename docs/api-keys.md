---
title: API keys
description: "Create API keys on a namespace's Secrets page for scripts and CI. A key belongs to the namespace, is shown only once, and can read, read and write, or also delete."
---

API keys let a script, CI job, or the CLI work with a namespace without signing in to the console. A key belongs to its namespace, not to the person who created it, so it keeps working when members join or leave.

Owners and admins create and revoke keys on the namespace's **Secrets** page at `/app/ns/<namespace>/secrets`, in the **API keys** section. Other members see that the section exists but not the keys. API keys are separate from the [S3 credentials](secrets.md#s3) and Git secrets on the same page.

You need a verified, [approved account](get-started/create-account.md) to create or change a key.

![API keys section on the Secrets page, with no keys yet](/img/api-keys/section.png)

## Create a key

1. Open the namespace's **Secrets** page and choose **Add** next to **API keys**.
2. Enter a **Name** and choose the key's **Access**:
   - **Read** views services, deployments, usage, and activity.
   - **Read + Write** also creates and changes resources, and deploys.
   - **Read + Write + Delete** also deletes resources.
3. Choose **Create key**.

![New API key dialog, with the name ci-deploy and Read + Write selected](/img/api-keys/create.png)

The full key is shown only once, on a dialog titled with the key's name. Copy it immediately and store it as a secret. Keys begin with `ac_key_`.

![ci-deploy is ready dialog, with the key value blurred](/img/api-keys/reveal.png)

The list later shows only a short preview and when each key was last used.

![API keys list on the Secrets page, with ci-deploy, Read + Write, and a blurred preview](/img/api-keys/list.png)

## Change, revoke, or rotate

Choose **Edit** in a key's menu to rename it or change its access. The key itself stays the same, and the change applies to its next request.

Choose **Revoke** in a key's menu, then confirm **Revoke key**. The key stops working immediately. Webhooks and schedules created with the key stop running too.

![Revoke ci-deploy confirmation, with Revoke key](/img/api-keys/revoke.png)

To rotate a key, create a new one, update your script or CI secret, then revoke the old key.

A key does not expire on its own. A key for a personal namespace also stops working if your administrator disables that account.

Actions taken with a key appear on the namespace [Activity](activity.md) feed as an API key under the key's name.

## Use the CLI or MCP

### Install abcli

On Linux, macOS, or FreeBSD, download and run the installer.

```sh
curl -fsSLo abcli-install.sh https://angelbase.ai.id/cli/install.sh
sh abcli-install.sh
```

The installer picks the correct binary, checks its SHA-256 checksum, and installs
it in `~/.local/bin`. Run it again to update. On FreeBSD, you can also download
the installer with `fetch https://angelbase.ai.id/cli/install.sh`.

On Windows, download the executable and rename it to `abcli.exe`.
[Windows amd64](https://angelbase.ai.id/cli/abcli/abcli-windows-amd64.exe) · [Windows arm64](https://angelbase.ai.id/cli/abcli/abcli-windows-arm64.exe)

Run `abcli update` to replace your installed `abcli` with the latest release.
It checks the download's checksum before replacing anything.

Run `abcli login` to sign in with your Angelbase account. In the browser,
choose the namespaces and access level to give the CLI. The CLI saves and
refreshes its session locally. When `ANGELBASE_API_KEY` is set, the CLI uses
that key for the command.

Run `abcli help` to see the resources or `abcli services list --help` to see
arguments and access requirements. [API reference](https://angelbase.ai.id/api/)

Output is formatted for reading: lists become tables and records become
aligned fields. Add `--format json`, `--format yaml`, or `--format toon` for
machine-readable output, or set `ANGELBASE_CLI_FORMAT` to change the default.
`--data` accepts JSON, YAML, or TOON.

### Connect an MCP client

Set the Streamable HTTP URL to `https://angelbase.ai.id/mcp`. Angelbase supports
OAuth for registered clients. If your client asks for an OAuth client ID, enter
the one your Angelbase operator registered for its callback URL. Sign in and
approve the namespaces and access level the client needs. **Read** is enough
to inspect services and deployments. You can revoke the app or one session
under **Profile → Connected Apps**.

Clients that support custom HTTP headers can use `Authorization: Bearer <key>`.
Store the key in your client's secret store or an environment variable.

- `discover_abcli_commands` searches command documentation. Pass `{"query":""}`
  to browse resources, `{"query":"show deployment logs"}` to search by intent,
  or an exact command such as `{"query":"services list"}` for syntax, flags,
  examples, and required access.
- `run_abcli_ro_command` runs GET commands at the Read access level.
- `run_abcli_command` runs commands allowed by the connection's access level.

Pass arguments as an array, for example `["services", "list", "--per-page", "20"]`.
Discovery returns TOON. Structured output from the execution tools also defaults to TOON. Add
`"--format", "json"` to the arguments for JSON, or choose `yaml` or `human`.
For requests with a body, pass it inline using `--data`. Use the terminal CLI
for local file inputs and picture uploads.

## Keep keys safe

Treat an API key like a password. Don't commit it to a repository, put it in a URL, or use it in a client-side app. Store it in your CI's secret store or a local environment variable. If a key leaks, revoke it and create a new one. Give each job or environment its own key, and choose the narrowest access it needs.
