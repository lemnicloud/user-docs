---
title: PocketBase
description: "Run PocketBase, a single-binary backend with a database, auth, and an admin UI, on angelbase: data directories, creating the first administrator, private access, and backups."
---

PocketBase is an open source backend in a single binary. It runs as a public web service on port 8090.

Create it from the **Application** tab when you [create a service](../services/create-service.md). Keep the volume at `data`, which is mounted at `/srv/data`. A service with a volume runs one cell.

## What runs

PocketBase listens on port 8090 by default. It creates `/srv/data/pb_data`, `/srv/data/pb_hooks`, and `/srv/data/pb_public` if they are missing, and listens on all interfaces.

The directories are created even without a volume, but then the data is lost when the cell is replaced.

## First run

After create, use **Create administrator** on the service's **Actions** tab. Enter an email and password, and save the password.

An existing email is rejected and its password is not changed. This action does not reset an administrator password. After the account exists, open the service's public URL and sign in.

## Connect from another service

Browsers and clients use the service's public address. Other services on the same [private network](../domains-and-networks.md#connect-services-privately) can also use `<service>.<network>.internal:8090`.

## Backups

Snapshot the volume from [Snapshots](../backups.md#snapshots) for a point-in-time copy of `pb_data`, `pb_hooks`, and `pb_public`. A restore creates a new volume from the snapshot.
