---
title: Secrets
description: "Store git clone credentials and S3 credentials for backups and snapshots on angelbase. Values are encrypted and cannot be read back after you save them."
---

The **Secrets** page at `/app/ns/<namespace>/secrets` holds git clone credentials, S3 credentials for backups and snapshots storage, and the namespace's [API keys](api-keys.md). Git and S3 values are encrypted and can't be read back after you save them.

These are not for application or runtime credentials, and they never appear in a service's environment. For values your code reads, use [environment variables](services/environment.md).

Namespace writers (owners, admins, and developers) can create, replace, and delete secrets. Viewers can see names and metadata, but not change them.

![Secrets page with empty Git over HTTPS, Git over SSH, and S3 groups](/img/secrets/list.png)

## Git over HTTPS

Use this for private repositories over HTTPS. Add a **username** and a **password or access token**. Most Git hosts want a personal access token here, not your account password.

![New Git over HTTPS form, with the name GitHub and empty credential fields](/img/secrets/git-https-form.png)

When you [create a service](services/create-service.md#private-repositories) from a private HTTPS repository, **New** next to Credentials opens this same flow. Secrets can be reused by other services in the namespace.

## Git over SSH

An SSH key is required for `ssh://` (and scp-like) repository URLs. You can generate a key pair in the console, or paste your own private key.

![New Git over SSH secret, showing the public key and fingerprint](/img/secrets/git-ssh-key.png)

If you generate one, copy the public key and add it as a deploy key in the repository's settings on your Git host. The public key and fingerprint stay visible; the private key can't be read back.

## S3

S3 secrets are access keys for backups and snapshots storage, used with an [S3 client](storage.md#use-an-s3-client) to reach volumes in this namespace. This group is shown when S3 is available on the platform.

The namespace endpoint is listed on the page, of the form `https://<namespace>.<storage-domain>`. After you create a key, the access key id and secret are shown once, together with `AWS_ENDPOINT_URL` and `AWS_REGION=auto`. Copy them immediately.

![S3 key reveal dialog with the access keys blurred and the endpoint visible](/img/secrets/s3-reveal.png)

Turn S3 access on for a volume before the key can reach its objects. Deleting a key revokes access immediately.

## API keys

API keys give scripts, CI jobs, and the CLI access to this namespace. Only owners and admins can see and manage them. See [API keys](api-keys.md).

## Replace or delete

Use the menu on a secret to replace its value or delete it. Replacing a Git secret is needed when a token expires or a key is rotated. Services that still point at a deleted Git secret will fail to fetch the repository until you pick a new one on the service.
