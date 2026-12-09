---
title: MCP
description: "Connect AI agents to angelbase through the hosted MCP server. Set up ChatGPT, Claude, Cursor, Gemini, Grok, Claude Code, Codex, and VS Code with OAuth or an API key, then let the agent create, edit, deploy, and debug services."
---

angelbase runs a hosted [Model Context Protocol](https://modelcontextprotocol.io/) (MCP) server, so an AI agent can work with your namespaces the same way you do in the console or with [abcli](api-keys.md#install-abcli). Ask it to create a service, change its code, deploy it, or find out why a rollout failed.

The server address is:

```text
https://angelbase.ai.id/mcp
```

It uses the Streamable HTTP transport. There is nothing to install or run on your computer.

## Supported clients

- **Local AI tools.** Every MCP client that supports remote servers over Streamable HTTP works, such as Claude Code, Cursor, Codex, VS Code, Windsurf, and Claude Desktop. Sign in with OAuth, or send an [API key](#connect-with-an-api-key).
- **Cloud agents.** ChatGPT, Claude, Cursor, Gemini, and Grok can connect from their hosted agents with OAuth. ChatGPT is covered step by step [below](#connect-chatgpt).

Browser pages can't call the server directly, so use a desktop or cloud client.

## Choose how to sign in

| | OAuth | API key |
| --- | --- | --- |
| Best for | Everyday use from an AI app or editor | Scripts, CI, and tools that only take a static header |
| You do | Paste the address and approve in the browser | Create a key and send it as a Bearer token |
| Access | The namespaces and level you approve | The key's namespaces and level |
| Revoke | **Profile > Connected Apps** | Revoke the key on its **Secrets** or **Profile** page |

Start with OAuth when your client supports it.

## Connect with OAuth

OAuth is the recommended setup. You approve the connection in the console, and no key is stored in the client.

1. Add an MCP server in your client and paste `https://angelbase.ai.id/mcp` as its URL.
2. When the client opens a browser window, sign in to angelbase.
3. On the consent page, choose the **namespaces** the client can use:
   - **All namespaces** also covers namespaces you join later.
   - Or tick only the namespaces you want to share.
4. Choose the **access level**:
   - **Read** views resources, deployments, and logs. This is selected by default.
   - **Read + Write** also creates resources, makes changes, and deploys.
   - **Read + Write + Delete** also removes resources from your namespaces.
5. Choose **Allow access**. The client is connected.

![angelbase consent page for ChatGPT, with the angel namespace ticked and Read selected](/img/mcp/angelbase-consent.png)

The consent page also shows where the access goes. Apps angelbase has checked, such as ChatGPT, Claude, Cursor, Gemini, and Grok, are marked **Verified app**. Any other app can still connect, but the page marks it **Unverified app**, because its name could be made up. Allow it only if you started the connection yourself and recognise the address shown. A local tool's access goes to an app on your computer.

Start with **Read** when you are trying it out, and raise the level later by connecting again. The client never gets more than your role allows in each namespace. You need an [approved account](get-started/create-account.md#account-approval) to allow access.

### Review or revoke access

Every client you approve appears under **Profile > Connected Apps** (`/app/account`), with its access level, its namespaces, and when it was last used. A client signed in on two computers shows two sessions.

![Connected Apps on the Profile page, listing abcli, ChatGPT, and Cursor with their access levels](/img/mcp/angelbase-connected-apps.png)

- Choose **End session** to sign out one session.
- Choose **Revoke** in the app's menu to disconnect it everywhere. Webhooks and schedules it created stop running too. You can connect it again later.

## Connect with an API key

Use a key when a tool or script can't sign in through a browser, or when you want a fixed, narrow level of access. Send it as a Bearer token on every request:

```text
Authorization: Bearer ac_key_...
```

There are two kinds of key:

- **Namespace API key.** Reaches one namespace, at the access level you choose, and isn't tied to the person who created it. Owners and admins create it on the namespace's **Secrets** page, in **API keys**. See [Namespace API keys](api-keys.md#namespace-api-keys).
- **Personal API key.** Created on your **Profile**, in **API keys**. See [Personal API keys](api-keys.md#personal-api-keys). It reaches the namespaces you belong to, with no more access than your role allows in each. When it reaches several namespaces, the agent adds `--namespace <slug>` to its commands, so tell it which namespace to use.

Treat a key like a password. Keep it in your client's secret store or an environment variable, never in a repository, and give each tool its own key so you can revoke one without disturbing the others.

## Connect ChatGPT

ChatGPT connects to angelbase as a custom MCP server. The steps below use the current ChatGPT plugins page.

1. Open ChatGPT, choose your profile icon at the bottom left, then **Settings** > **Integrations** > **Plugins** > **Browse directory**. You can also choose the **Plugins** icon in the left rail.
2. Choose **Add**, then **Add custom MCP server**.
3. Fill in the form:
   - **Name:** `angelbase`
   - **Connection:** **Server URL**, with `https://angelbase.ai.id/mcp`
   - **Authentication:** `OAuth`
4. Tick **I understand and want to continue**, then choose **Create as a plugin**.

![ChatGPT custom MCP server form with the angelbase address, OAuth, and the confirmation box ticked](/img/mcp/chatgpt-form.png)

ChatGPT warns that custom servers carry risk. Only connect to servers you trust, and choose a **Read** level at first. If you don't see **Add**, your ChatGPT workspace administrator may have turned off custom servers.

5. Choose **Continue to angelbase**. This opens the angelbase consent page in your browser.

![ChatGPT dialog titled angelbase with the Continue to angelbase button](/img/mcp/chatgpt-continue.png)

6. Sign in to angelbase if asked, choose your namespaces and access level, and choose **Allow access**. See [Connect with OAuth](#connect-with-oauth) for what each choice means.
7. Back in ChatGPT, angelbase appears under **Personal** > **Created by you**. Choose **Try in chat** to use it, or **Settings** to change it.

![The angelbase plugin page in ChatGPT, with the Settings and Try in chat buttons](/img/mcp/chatgpt-connected.png)

8. Open a new chat and ask in plain language, for example `List all my services in angelbase`. ChatGPT calls the angelbase tools and answers from your namespaces.

![ChatGPT answering List all my services in angelbase with a table for each service](/img/mcp/chatgpt-example.png)

Disconnect ChatGPT at any time under **Profile > Connected Apps** in angelbase, or by removing the plugin in ChatGPT.

### Claude, Cursor, Gemini, and Grok

These connect the same way: add a custom connector or MCP server in the app's settings, paste `https://angelbase.ai.id/mcp`, choose OAuth if asked, and approve on the angelbase consent page. Gemini and Grok don't ask for a client ID or secret; leave any header fields empty.

## Connect local AI tools

Local tools read a small configuration file or take a command. The examples below use the address `https://angelbase.ai.id/mcp`.

### MCP JSON

Many clients share the same `mcpServers` format, including Cursor (`.cursor/mcp.json` in a project, or `~/.cursor/mcp.json` for every project), Windsurf, and Claude Desktop. With OAuth, the address is all you need. The client opens the browser the first time you use the server.

```json
{
  "mcpServers": {
    "angelbase": {
      "url": "https://angelbase.ai.id/mcp"
    }
  }
}
```

With an API key, add the `Authorization` header:

```json
{
  "mcpServers": {
    "angelbase": {
      "url": "https://angelbase.ai.id/mcp",
      "headers": {
        "Authorization": "Bearer ac_key_your_token_here"
      }
    }
  }
}
```

Replace `ac_key_your_token_here` with your key, and keep the file out of version control. Cursor can also read the key from an environment variable with `"Authorization": "Bearer ${env:ANGELBASE_API_KEY}"`.

### VS Code

VS Code reads `.vscode/mcp.json` for a project, or your user `mcp.json` (run **MCP: Open User Configuration**). It uses `servers`, and each HTTP server needs `"type": "http"`.

With OAuth:

```json
{
  "servers": {
    "angelbase": {
      "type": "http",
      "url": "https://angelbase.ai.id/mcp"
    }
  }
}
```

With an API key, let VS Code ask for it once and store it, instead of writing it in the file:

```json
{
  "inputs": [
    {
      "type": "promptString",
      "id": "angelbase-key",
      "description": "angelbase API key",
      "password": true
    }
  ],
  "servers": {
    "angelbase": {
      "type": "http",
      "url": "https://angelbase.ai.id/mcp",
      "headers": {
        "Authorization": "Bearer ${input:angelbase-key}"
      }
    }
  }
}
```

### Claude Code

With OAuth, add the server, then run `/mcp` inside Claude Code and choose **Authenticate**:

```sh
claude mcp add --scope user --transport http angelbase https://angelbase.ai.id/mcp
```

With an API key:

```sh
claude mcp add --scope user --transport http angelbase https://angelbase.ai.id/mcp \
  --header "Authorization: Bearer $ANGELBASE_API_KEY"
```

### Codex CLI

With OAuth, add the server, then sign in:

```sh
codex mcp add angelbase --url https://angelbase.ai.id/mcp
codex mcp login angelbase
```

With an API key, put the key in an environment variable and give Codex the variable's name, not the key:

```sh
export ANGELBASE_API_KEY="ac_key_..."
codex mcp add angelbase --url https://angelbase.ai.id/mcp --bearer-token-env-var ANGELBASE_API_KEY
```

## Tools

The server gives agents five tools. Most agents choose them on their own, so you only need to describe what you want.

| Tool | What it does | Access |
| --- | --- | --- |
| `load_abcli_skill` | Loads a skill: step-by-step instructions for a common task | Any |
| `discover_abcli_commands` | Looks up commands by noun, exact name, or intent, and returns their arguments, flags, examples, and which tool runs them | Any |
| `run_abcli_read_command` | Runs commands that only read, such as listing services, reading logs, or listing a service's actions | Read |
| `run_abcli_write_command` | Runs commands that create or change something, such as creating, deploying, or setting variables | Read + Write |
| `run_abcli_delete_command` | Runs commands that delete or remove something | Read + Write + Delete |

The run tools take the same commands as `abcli`, as a list of arguments without `abcli` itself, for example `["service", "deploy", "web"]`. Each tool runs only its own kind of command, so clients that show tool hints can run reads without asking, confirm changes, and always ask before deleting. The agent refers to services and other resources by name. A deployment or action that's still running after about 40 seconds comes back as unfinished, with the next command to run, and the agent runs it again until the work ends.

By default the agent assumes you want only the result. It chooses names, regions, tiers, and sizes itself, asks only what only you can decide, and reports plainly: the address, logins, and next steps. Once you use technical terms, such as a tier, volume, network, variable, branch, or command, it tells you what it will use before acting and asks before choices that cost money or are hard to change. Either way, it asks before deleting data you didn't ask to delete.

With Read + Write access, the agent can run commands in your services with `service exec`, for example to list files, check disk space, run a database query, or use WP-CLI. It asks you first before a command that deletes or overwrites data, and it never puts passwords or tokens in a command, because every command is listed on the [Activity](activity.md) feed. Through MCP, a command stops after at most 35 seconds. For anything longer, or that needs a password, the agent asks you to use the [Shell tab](services/service-page.md#shell) or `abcli service shell`.

## Built-in skills

Skills guide the agent through a whole task, so it picks the right runtime and size, uses the right commands, and checks its own work.

| Skill | For |
| --- | --- |
| `github` | Creating or switching a service from a GitHub repository, and checking the namespace's GitHub connection, repositories, branches, or tags |
| `service-create` | Creating a service from a Git repository, the Code editor, or a ready-to-use application, or changing its size, repository, start command, port, or environment variables |
| `service-deploy` | Deploying a service, following the deployment until it succeeds or fails, checking that a web service answers, and finding the cause of a failed build or release |
| `service-investigate` | Finding out why a service is slow, failing, or unhealthy, from its logs, metrics, and deployments, and with your OK, read-only commands inside it |
| `service-operations` | Running a service's actions, such as first-time setup of a ready-to-use application, and running commands in a service |
| `service-source-edit` | Reading, searching, and editing the code of a Code editor service, then deploying the change |

Ready-to-use applications and runtimes have their own skills too, such as `use-runtime-wordpress`, which the agent loads alongside these.

## Example prompts

- "List all my services in angelbase."
- "Create a Bun web service called `hello` that returns Hello from angelbase, and deploy it."
- "Create a web service from my GitHub repository `acme/web` and deploy it."
- "Switch `hello` to the `acme/api` GitHub repository."
- "In the `hello` service, change the greeting and redeploy."
- "The last deployment of `api` failed. Find out why and suggest a fix."
- "Show the sizes and how many copies each service in the `acme` namespace runs."

## Limits

- When a connection reaches several namespaces, the agent adds `--namespace <slug>` to each command. Tell it which namespace to use if it isn't obvious.
- Each tool result returns at most 64 KiB of output and says when it was cut short.
- Commands that read local files need the terminal [abcli](api-keys.md#install-abcli): `env import <file>`, `--source-file`, `domain cert-upload --cert-file` and `--key-file`, and `secret create` or `secret update --private-key-file`. Through MCP the agent passes the content inline instead, for example with `env set`, `--source-code`, `--cert` and `--key`, or `--private-key`. Following logs with `service logs -f` and opening an interactive shell with `service shell` also need the terminal; through MCP the agent reads the recent lines, or runs single commands with `service exec`.
- Actions taken through MCP appear on the namespace [Activity](activity.md) feed, like any other change.
