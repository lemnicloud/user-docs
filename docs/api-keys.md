---
title: API keys
description: "Create angelbase API keys for scripts, CI, the abcli CLI, and MCP clients: namespace keys on Secrets, personal keys on Profile, access levels, rotation, and installing abcli."
---

API keys let a script, CI job, the CLI, or an MCP client work with angelbase without signing in to the console. There are two kinds:

| Kind | Created on | Reaches | Use it for |
| --- | --- | --- | --- |
| Namespace key | The namespace's **Secrets** page | That one namespace | CI and automation that should keep working when people join or leave |
| Personal key | Your **Profile** | All your namespaces, or the ones you choose | Your own scripts and the CLI on your computers |

Both kinds begin with `ac_key_`, are shown only once, and have one of three access levels:

- **Read** views services, deployments, usage, and activity.
- **Read + Write** also creates and changes resources, and deploys.
- **Read + Write + Delete** also deletes resources.

You need an [approved account](get-started/create-account.md#account-approval) to create or change a key. API keys are separate from the [S3 credentials](secrets.md#s3) and Git secrets on the Secrets page.

## Namespace API keys

A namespace key belongs to its namespace, not to the person who created it. Owners and admins create and revoke them on the namespace's **Secrets** page at `/app/ns/<namespace>/secrets`, in the **API keys** section. Other members see that the section exists but not the keys.

![API keys section on the Secrets page, with the ci-deploy key](/img/api-keys/section.png)

### Create a key

1. Open the namespace's **Secrets** page and choose **Add** next to **API keys**.
2. Enter a **Name** and choose the key's **Access**.
3. Choose **Create key**.

![New API key dialog, with the name ci-deploy and Read + Write selected](/img/api-keys/create.png)

The full key is shown only once, on a dialog titled with the key's name. Copy it immediately and store it as a secret.

![ci-deploy is ready dialog, with the key value blurred](/img/api-keys/reveal.png)

The list later shows only a short preview and when each key was last used.

![API keys list on the Secrets page, with ci-deploy, Read + Write, and a shortened preview](/img/api-keys/list.png)

A namespace key for a personal namespace stops working if your administrator disables that account.

## Personal API keys

A personal key belongs to you. In each namespace it reaches, it can do no more than your current role there allows, so it loses access when you leave a namespace or your role is lowered. It stops working while your account is disabled.

1. Open **Profile** from the account menu and find **API keys**.
2. Choose **Add**, then enter a **Name**.
3. Under **Namespaces**, keep **All namespaces** to include every namespace you belong to, including ones you join later, or choose **Only selected namespaces** and pick them.
4. Choose the **Access** level and choose **Create key**.

Copy the key from the dialog; it's shown only once. When a key reaches more than one namespace, tell the CLI which one to use with `--namespace <slug>` or the `ANGELBASE_NAMESPACE` environment variable.

For CI, prefer a namespace key, so the pipeline doesn't depend on one person's account.

## Change, revoke, or rotate

These work the same for both kinds, from the key's menu on **Secrets** or **Profile**.

- **Edit** renames the key or changes its access. The key itself stays the same, and the change applies to its next request.
- **Revoke**, then **Revoke key**, stops the key immediately. Webhooks and schedules created with the key stop running too.

![Revoke ci-deploy confirmation, with Revoke key](/img/api-keys/revoke.png)

To rotate a key, create a new one, update your script or CI secret, then revoke the old key. Keys don't expire on their own.

Actions taken with a key appear on the namespace [Activity](activity.md) feed as an API key under the key's name.

## Use the CLI or MCP

### Install abcli

On Linux, macOS, or FreeBSD, download and run the installer:

```sh
curl -fsSLo abcli-install.sh https://angelbase.ai.id/cli/install.sh
sh abcli-install.sh
```

The installer picks the correct binary, checks its SHA-256 checksum, and installs it in `~/.local/bin`. Run it again to update. On FreeBSD, you can also download the installer with `fetch https://angelbase.ai.id/cli/install.sh`.

On Windows, download the executable for your processor and rename it to `abcli.exe`:

- [Windows amd64](https://angelbase.ai.id/cli/abcli/abcli-windows-amd64.exe)
- [Windows arm64](https://angelbase.ai.id/cli/abcli/abcli-windows-arm64.exe)

Run `abcli update` to replace your installed `abcli` with the latest release. It checks the download's checksum before replacing anything.

### Sign in

Run `abcli login` to sign in with your angelbase account. In the browser, choose the namespaces and access level to give the CLI. The CLI saves and refreshes its session locally, and the session appears under **Profile > Connected Apps**.

To use a key instead, set it in the environment. The CLI then uses that key for every command:

```sh
export ANGELBASE_API_KEY=ac_key_...
abcli service list
```

### Commands and output

Commands read as `abcli <noun> <verb>`, and you refer to everything by the name you gave it:

```sh
abcli service create web --runtime node-24 --tier x1 --repo https://github.com/acme/web
abcli service create web --runtime node-24 --tier x1 --github-repo acme/web
abcli service deploy web
abcli github repositories
abcli github refs acme/web
abcli env set web LOG_LEVEL=debug DATABASE_URL=postgres://... --secret DATABASE_URL
abcli service logs web -f
abcli action run blog site.install --title "My blog" --username admin --email me@example.com
abcli service exec web -- "ls -la /srv"
abcli service shell web
```

`--repo` deploys from a Git URL; `--github-repo` uses the namespace's GitHub App connection, fills the GitHub source fields, and does not need a Git secret. GitHub connections belong to the namespace. `abcli github connections` shows the linked accounts, and `github repositories` and `github refs` list what the App can read. Listing repositories and refs needs a Read + Write key. Connecting GitHub, or installing the App, needs a signed-in user in **Settings → Integrations**, not an API key.

A GitHub service deploys on every push by default. Add `--auto-deploy=false` at create or update to turn that off.

`service deploy` and `action run` show progress until the work finishes. Press Ctrl-C to stop watching; the work keeps going.

`service exec` runs one command in a service and prints its output, then exits with the command's exit status (124 if it timed out). `service shell` opens an interactive shell, like the [Shell tab](services/service-page.md#shell). Both need a Read + Write key or login. See [Shell](services/service-page.md#shell) for details.

`abcli region list` shows the regions you can use. Tier names are unique within a region, so when more than one region has a tier called `x1`, add `--region`, for example `--tier x1 --region sgp1`. `abcli tier list --region sgp1` lists one region's tiers. `network create` and `volume create` (for a volume without `--service`) also take `--region`, which you can leave out when there's only one region.

Run `abcli help` to see every noun, or add `--help` to any command for its flags and examples. `abcli api` sends a raw request for anything without a command; the [API reference](https://angelbase.ai.id/api/) documents the HTTP API.

When your login reaches several namespaces, choose one with `abcli namespace use <slug>`, or add `--namespace <slug>` to a command. `abcli whoami` shows who you're signed in as and the current namespace.

Output is formatted for reading: lists become tables and records become aligned fields. Add `--format json`, `--format yaml`, or `--format toon` for machine-readable output, or set `ANGELBASE_CLI_FORMAT` to change the default.

### Connect an MCP client

AI agents can use angelbase through the hosted MCP server at `https://angelbase.ai.id/mcp`. Sign in with OAuth, or send a key as `Authorization: Bearer <key>`. See [MCP](mcp.md) for client setup, the available tools and skills, and limits.

## Keep keys safe

Treat an API key like a password. Don't commit it to a repository, put it in a URL, or use it in a client-side app. Store it in your CI's secret store or a local environment variable. If a key leaks, revoke it and create a new one. Give each job or environment its own key, and choose the narrowest access it needs.
