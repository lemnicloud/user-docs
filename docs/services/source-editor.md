---
title: Source editor
description: "Edit a single-file angelbase service in the console: Save versus Save & deploy, comparing with the deployed release, browser drafts, and file limits (one file, 512 KB)."
---

Services created from the code editor keep their code in a single file that you edit in the console. The **Source editor** is on the service's **Overview** tab.

![Source editor on docs-hello, with the Bun starter file index.ts loaded](/img/services/source-editor.png)

## Save vs. Save & deploy

| Button | Shortcut | What happens |
| --- | --- | --- |
| **Save** | Ctrl+S / Cmd+S | Stores the file. The next deploy uses it; the running service doesn't change. |
| **Save & deploy** | Ctrl+Enter / Cmd+Enter | Stores the file and starts a deployment right away. |

Every deploy snapshots the file into a new release, so the running service only changes when you deploy. The label above the editor says "Unsaved changes" or "All changes saved".

## Compare with the deployed release

The compare button in the editor's toolbar opens a side-by-side diff between the editor and the file in the currently deployed release. Use it to check what a deploy is about to change.

## Drafts

While you type, the editor keeps a draft in your browser. If you leave with unsaved changes and come back, it offers **Restore draft** or **Discard**. Drafts are local to that browser; they're not saved to the service. The console also warns you before you navigate away from unsaved changes.

## Limits

- One file per service, up to 512 KB.
- The filename can be changed in the **Filename** field. It must start with a letter or digit and use only letters, digits, dots, dashes, and underscores.
- The build script, compiled binary setting, and start command are edited under **Settings > Deployment workflow**, like any other service. See [Build and run](build-and-run.md).
- Editor services don't support [branches](branches.md) or [webhooks](webhooks.md), since there's no Git repository behind them.

Use the fullscreen button (F11) in the toolbar for more room. **Save** and **Save & deploy** are available there too.
