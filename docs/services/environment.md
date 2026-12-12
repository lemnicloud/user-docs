---
title: Environment and secrets
description: "Set run and build variables for an angelbase service, roll them out and wake a sleeping On-demand service, mark values as write-only secrets, and see the variables the platform sets."
---

A service has two sets of variables:

- Run variables, on the **Environment** tab. They're set in the running service and during builds.
- Build variables, under **Settings > Deployment workflow > Build variables**. They exist only during builds.

## Edit run variables

1. Open the **Environment** tab.
2. Use **Add variable**, or **Paste .env** to import `KEY=value` lines. Comments and blank lines are skipped, and keys that already exist are replaced.
3. Choose **Save and roll**.

Saving creates a new release from the code that's already running and rolls the cells onto it. Nothing is rebuilt, and services without a volume see no downtime. The change shows up on the **Deployments** tab as "Environment variables changed". If the service is [On-demand](scaling.md#on-demand) and sleeping, saving wakes it and starts a cell on the new release. If the service is stopped, the release is saved without starting a cell and the variables apply when you start it.

Keys are uppercase letters, digits, and underscores. Lowercase letters and other characters are converted as you type.

![Environment tab with two plain variables and the variables set by the platform](/img/services/service-environment.png)

## Secrets

Turn on the lock switch next to a value to make it a secret. Secrets are write-only: once saved, nobody can read the value back from the console, and the field shows `•••••••• (unchanged)`.

- To keep a secret, leave its field empty when saving.
- To rotate it, type a new value.
- A saved secret can't be turned back into a plain variable. Remove it and add it again.

Some runtimes and applications require certain variables. These are listed first, can't be removed, and some must be secrets. A few can only be set once, when the service is created. **Variable reference** links to the application's own documentation where it has one.

## Build variables

Use build variables for values only the build needs, such as a token for a private package registry. They're edited in **Settings > Deployment workflow**, and are used from the next build on. Saving them doesn't rebuild what's running.

A build can still copy a value into its output, for example when a frontend bundler inlines environment variables. Don't put secrets in variables that end up in client-side code.

## Set by the platform

These are always present and can't be overridden:

| Variable | Value |
| --- | --- |
| `PORT` | The deployed primary port. Only set when the service has one. |
| `ADDITIONAL_PORT_1` to `ADDITIONAL_PORT_9` | Deployed additional ports for configured slots. Slots remain stable when another port is removed. |
| `ANGEL_SERVICE_ID` | The service's ID. |
| `ANGEL_SERVICE_NAME` | The service's name. |
| `ANGEL_RELEASE_VERSION` | The release number. |
| `ANGEL_GIT_COMMIT` | The commit of the release. |
| `ANGEL_CELL_ID` | The cell's ID. |
| `ANGEL_CELL_SLOT` | The cell's slot number. |
| `ANGEL_TIER` | The name of the service's tier. |
| `ANGEL_CPU` | The CPUs reserved for the cell, such as `0.5` or `2`. |
| `ANGEL_MEMORY` | The memory reserved for the cell, in MiB. |

Builds also get `ANGEL_BUILD_CACHE`, the path of the [build cache](build-and-run.md#build-cache).

You can't define your own variables named `PORT`, `ADDITIONAL_PORT_1` to `ADDITIONAL_PORT_9`, `HOME`, `USER`, `LOGNAME`, `SHELL`, or `PATH`, or any name starting with `ANGEL_`.

## Namespace secrets are something else

The namespace [Secrets](../secrets.md) page holds Git clone credentials, S3 credentials, and API keys. Your application never sees them. For values your code reads, use the variables on this page.
