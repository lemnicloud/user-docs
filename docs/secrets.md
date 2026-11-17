---
title: Secrets
---

The **Secrets** page at `/app/ns/<namespace>/secrets` holds credentials the platform uses on your behalf: Git access for private repositories, and S3 keys for volume access. Values are encrypted and can't be read back after you save them.

These are not the [environment variables](services/environment.md) your service's code reads. A Git or S3 secret never appears in the service's environment.

Namespace writers (owners, admins, and developers) can create, replace, and delete secrets. Viewers can see names and metadata, but not change them.

<!-- screenshot: /app/ns/<ns>/secrets — Secrets page with Git over HTTPS, Git over SSH, and S3 groups; at least one secret listed in a group -->

## Git over HTTPS

Use this for private repositories over HTTPS. Add a **username** and a **password or access token**. Most Git hosts want a personal access token here, not your account password.

<!-- screenshot: /app/ns/<ns>/secrets?kind=git_https — new Git over HTTPS form; username filled, token field visible but empty or blurred -->

When you [create a service](services/create-service.md#private-repositories) from a private HTTPS repository, **New** next to Credentials opens this same flow. Secrets can be reused by other services in the namespace.

## Git over SSH

An SSH key is required for `ssh://` (and scp-like) repository URLs. You can generate a key pair in the console, or paste your own private key.

<!-- screenshot: /app/ns/<ns>/secrets?kind=git_ssh — after generating an SSH key, public key and fingerprint visible, private key not shown -->

If you generate one, copy the public key and add it as a deploy key in the repository's settings on your Git host. The public key and fingerprint stay visible; the private key can't be read back.

## S3

S3 secrets are access keys for apps and tools to reach [volumes](storage.md#use-an-s3-client) in this namespace. This group is shown when S3 is available on the platform.

The namespace endpoint is listed on the page, of the form `https://<namespace>.<storage-domain>`. After you create a key, the access key id and secret are shown once, together with `AWS_ENDPOINT_URL` and `AWS_REGION=auto`. Copy them immediately.

<!-- screenshot: /app/ns/<ns>/secrets?kind=s3 — one-time S3 key reveal dialog; blur the secret access key, leave the endpoint visible -->

Turn S3 access on for a volume before the key can reach its objects. Deleting a key revokes access immediately.

## Replace or delete

Use the menu on a secret to replace its value or delete it. Replacing a Git secret is needed when a token expires or a key is rotated. Services that still point at a deleted Git secret will fail to fetch the repository until you pick a new one on the service.
