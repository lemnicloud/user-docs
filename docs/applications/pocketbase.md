---
title: PocketBase
description: "Run the latest PocketBase on angelcloud as a public web service on port 8090, an open source backend in a single binary."
---

PocketBase is an open source backend in a single binary. This application is the latest PocketBase. It is a public web service on port 8090.

Create it from the **Application** tab when you [create a service](../services/create-service.md). Attach a volume at `data`, which is mounted at `/srv/data`. A service with a volume runs one cell.

## What runs

PocketBase listens on port 8090 by default. It creates `/srv/data/pb_data`, `/srv/data/pb_hooks`, and `/srv/data/pb_public` if they are missing, and listens on all interfaces.

The directories are created even without a volume; attach one so data survives a new cell.

## First run

After create, use **Create administrator** on the service's **Actions** tab. Enter an email and password, and save the password.

An existing email is rejected and its password is not changed. This action does not reset an administrator password. After the account exists, open the service's public URL and sign in.

## Connect from another service

The public app is on Traffic at the service address. Other services on the same [private network](../domains-and-networks.md#connect-services-privately) can also use `<service>.<network>.internal:8090`.

## Backups and limits

Snapshot `/srv/data` from [Snapshots](../backups.md#snapshots) if you need a point-in-time copy of `pb_data` (and hooks or public files). Restore uses a new volume from that snapshot.
