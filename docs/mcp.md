---
title: MCP
description: "Connect AI agents to angelbase through the hosted MCP server. Sign in with OAuth or use an API key, choose the namespaces and access level, then let the agent create, edit, deploy, and debug services."
---

angelbase runs a hosted [Model Context Protocol](https://modelcontextprotocol.io/) (MCP) server, so an AI agent can work with your namespaces the same way you do in the console or with [abcli](api-keys.md#install-abcli). Ask it to create a service, change its code, deploy it, or find out why a rollout failed.

The server address is:

```text
https://angelbase.ai.id/mcp
```

It uses the Streamable HTTP transport. There is nothing to install or run on your computer.

## Supported clients

- **Local MCP clients.** Any client that supports remote MCP servers over Streamable HTTP, such as Claude Code, Cursor, Codex, or your own scripts. Sign in with OAuth, or send an [API key](#use-an-api-key).
- **Cloud agents.** ChatGPT, Cursor, and Claude can connect from their hosted agents with OAuth.

If a client only supports local servers, check whether it offers a remote or HTTP option first. Browser pages can't call the server directly.

## Connect with OAuth

OAuth is the recommended setup. You approve the connection in the console, and no key is stored in the client.

1. Add an MCP server in your client and paste `https://angelbase.ai.id/mcp` as its URL.
2. When the client opens a browser window, sign in to angelbase.
3. Choose the **namespaces** the client can use: **All namespaces**, which also covers namespaces you join later, or only the ones you pick.
4. Choose the **access level**:
   - **Read** views services, deployments, logs, usage, and activity. This is selected by default.
   - **Read + Write** also creates and changes resources, and deploys.
   - **Read + Write + Delete** also deletes resources.
5. Choose **Allow access**. The client is connected.

The client never gets more access than your role allows in each namespace. You need a verified, [approved account](get-started/create-account.md) to allow access.

{/* Screenshot slot: the consent page with namespaces and access level. */}

### Examples

Claude Code:

```sh
claude mcp add --transport http angelbase https://angelbase.ai.id/mcp
```

Then run `/mcp` in Claude Code and choose **Authenticate**.

Cursor, in `.cursor/mcp.json` or your global MCP settings:

```json
{
  "mcpServers": {
    "angelbase": { "url": "https://angelbase.ai.id/mcp" }
  }
}
```

Codex:

```sh
codex mcp add angelbase --url https://angelbase.ai.id/mcp
codex mcp login angelbase
```

ChatGPT and Claude: add a custom connector in the app's connector settings, paste the server URL, and sign in when asked.

{/* Screenshot slot: adding the connector in a cloud agent. */}

### Manage connected apps

Every client you approve appears under **Profile → Connected Apps**, with its access level, its namespaces, and when it was last used. A client signed in on two computers shows two sessions.

- Choose **End session** to sign out one session.
- Choose **Revoke** in the app's menu to disconnect it everywhere. Webhooks and schedules it created stop running too. You can connect it again later.

{/* Screenshot slot: Profile, Connected Apps. */}

## Use an API key

Clients and scripts that support custom HTTP headers can send a key instead of signing in:

```text
Authorization: Bearer ac_key_...
```

- A **namespace key** from the namespace's **Secrets** page reaches only that namespace. See [API keys](api-keys.md).
- A **user key** from the **API keys** section of your **Profile** reaches the namespaces you belong to, with no more access than your role allows.

Keep the key in your client's secret store or an environment variable, never in a shared config file. For example, in Claude Code:

```sh
claude mcp add --transport http angelbase https://angelbase.ai.id/mcp \
  --header "Authorization: Bearer $ANGELBASE_API_KEY"
```

## Tools

The server gives agents four tools. Most agents choose them on their own; you only need to describe what you want.

| Tool | What it does | Access |
| --- | --- | --- |
| `load_skill` | Loads a skill: step-by-step instructions for a common task | Any |
| `discover_abcli_commands` | Searches the available commands by intent, resource, or exact name, and returns their arguments, examples, and required access | Any |
| `run_abcli_ro_command` | Runs read-only commands, such as listing services or reading logs | Read |
| `run_abcli_command` | Runs any command the connection's access level allows, such as creating, changing, deploying, or deleting | Read and up |

The run tools take the same commands as `abcli`, as a list of arguments without `abcli` itself, for example `["services", "list", "--per-page", "20"]`. Clients that show tool hints can run reads without asking and confirm changes first.

### Skills

Skills guide the agent through a whole task, so it picks the right runtime and size, uses the right commands, and checks its own work.

| Skill | For |
| --- | --- |
| `service-create` | Creating a service from a Git repository, the Code editor, or a ready-to-use application, or changing a service's runtime settings, size, repository, start command, port, or environment variables |
| `service-deploy` | Deploying a service, following the deployment until it succeeds or fails, checking that a web service answers, and finding the cause of a failed build or release |
| `service-source-edit` | Reading, searching, and editing the code of a Code editor service, then deploying the change |

### Example prompts

- "Create a Bun web service called `hello` that returns Hello from angelbase, and deploy it."
- "Deploy `my-app` from its main branch and tell me when it answers."
- "The last deployment of `api` failed. Find out why and suggest a fix."
- "In the `hello` service, change the greeting and redeploy."
- "List my services in the `acme` namespace with their sizes and how many copies each runs."

## Limits

- When a connection reaches several namespaces, the agent adds `--namespace <slug>` to each command. Tell it which namespace to use if it isn't obvious.
- Each tool result returns at most 64 KiB of output and says when it was cut short. Ask for fewer fields or a smaller page if that happens.
- Request bodies are sent inline. Uploading local files or pictures, and reading from stdin, need the terminal [abcli](api-keys.md#install-abcli).
- Actions taken through MCP appear on the namespace [Activity](activity.md) feed, like any other change.
