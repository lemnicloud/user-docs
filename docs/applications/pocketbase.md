---
title: PocketBase
---

PocketBase is an open source backend in a single binary. It is a public web service. The image is FreeBSD 15.1; when it is built, the setup script installs the latest FreeBSD amd64 build, so the catalog does not pin a PocketBase version. The default port is 8090.

Create it from the **Application** tab when you [create a service](../services/create-service.md). Attach a volume at `data`, which is mounted at `/srv/data`. A service with a volume runs one cell.

## What runs

`angelcloud-pocketbase` requires `PORT` to be set (the create form fills 8090). It creates `/srv/data/pb_data`, `/srv/data/pb_hooks`, and `/srv/data/pb_public` if they are missing, then serves on `0.0.0.0:$PORT`.

The directories are created even without a volume; attach one so data survives a new cell.

## First run

After create, **Create administrator** appears as a post-install step and stays in [Actions](actions.md). Fields are Email and Password (`password_random`). Generate offers a 20-character password; you can type your own. Copy it before creating the account: the form clears it afterwards.

An existing email is rejected and its password is not changed. This action does not reset an administrator password. After the account exists, open the service's public URL and sign in.

## Connect from another service

The public app is on Traffic at the service address. Other services on the same [private network](../domains-and-networks.md#connect-services-privately) can also use `<service>.<network>.internal:8090`.

## Actions

- **Create administrator** (`superuser.create`) — post-install. Required fields: Email, Password. Hidden from no table; it is a top-level card.

There are no other operations in the descriptor.

## Backups and limits

Snapshot `/srv/data` from [Snapshots](../snapshots.md) if you need a point-in-time copy of `pb_data` (and hooks or public files). Restore uses a new volume from that snapshot.
