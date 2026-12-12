---
title: Secrets
description: "The namespace Secrets page: Git over HTTPS and SSH clone credentials, S3 access keys for volumes, and namespace API keys. Values are encrypted and can't be read back after saving."
---

The **Secrets** page at `/app/ns/<namespace>/secrets` holds Git clone credentials, S3 access keys for volumes, and the namespace's [API keys](api-keys.md). Git and S3 values are encrypted and can't be read back after you save them.

These are not for application or runtime credentials, and they never appear in a service's environment. For values your code reads, use [environment variables](services/environment.md).

Namespace writers (owners, admins, and developers) can create, replace, and delete secrets. Viewers can see names and metadata, but not change them.

![Secrets page with Git over HTTPS, Git over SSH, S3, and API key sections](/img/secrets/list.png)

## Git over HTTPS

Use this for private repositories over HTTPS. Add a **username** and a **password or access token**. Most Git hosts want a personal access token here, not your account password.

![New Git over HTTPS form, with the name GitHub, the username git, and a hidden access token](/img/secrets/git-https-form.png)

When you [create a service](services/create-service.md#private-repositories) from a private HTTPS repository, **New** next to Credentials opens this same flow. Secrets can be reused by other services in the namespace.

## Git over SSH

An SSH key is required for `ssh://` (and scp-like) repository URLs. You can generate a key pair in the console, or paste your own private key.

![New Git over SSH secret, showing the public key and fingerprint](/img/secrets/git-ssh-key.png)

If you generate one, copy the public key and add it as a deploy key in the repository's settings on your Git host. The public key and fingerprint stay visible; the private key can't be read back.

## S3

S3 secrets are access keys for an [S3 client](storage.md#use-an-s3-client) to reach volumes in this namespace. This group appears only when S3 is available.

The namespace's endpoint is listed on the page, of the form `https://<namespace>.<region S3 domain>`, for example `https://<namespace>.s3.angelbase.ai.id` in Singapore. When S3 is available in more than one region, there's one endpoint per region, listed with the region's flag and name. A key works in every region; use the endpoint of the region your volume is in.

After you create a key, the access key id and secret are shown once, together with `AWS_REGION=auto` and, when S3 is available in one region, `AWS_ENDPOINT_URL`. With several regions, set `AWS_ENDPOINT_URL` yourself from the listed endpoints. Copy them immediately.

![S3 key reveal dialog with the access keys blurred and the endpoint visible](/img/secrets/s3-reveal.png)

Turn S3 access on for a volume before the key can reach its objects. Deleting a key revokes access immediately. A namespace can have up to 100 S3 keys.

## API keys

API keys give scripts, CI jobs, and the CLI access to this namespace. Only owners and admins can see and manage them. See [API keys](api-keys.md).

## Replace or delete

Use the menu on a secret to replace its value or delete it. Replacing a Git secret is needed when a token expires or a key is rotated. Services that still point at a deleted Git secret will fail to fetch the repository until you pick a new one on the service.
