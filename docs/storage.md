---
title: Persistent storage and S3
---

**Storage** at `/app/ns/<namespace>/storage` lists repository copies, build caches, and volumes in the namespace, with usage toward the namespace's storage limits.

<!-- screenshot: /app/ns/<ns>/storage — Storage page; repository/build-cache usage and at least one volume with its usage meter -->

## Create and attach a volume

A volume keeps data across deployments and restarts. Create one from **Storage**, or add one while [creating a service](services/create-service.md#step-4-resources).

<!-- screenshot: /app/ns/<ns>/storage — create volume dialog; name, capacity, and storage model filled -->

1. Choose a name, capacity, and available storage model.
2. Wait for the volume to become ready.
3. Attach it to a service and enter its mount path. A path of `uploads` mounts at `/srv/uploads`. Ready-to-use applications may require a fixed path.
4. Configure the application to write its persistent data there.

Mount paths are relative to `/srv`, even when your application's working directory is deeper in the repository. A mount hides any repository files at the same path; it does not copy them into the volume.

A volume attaches to one service, and an attached volume limits that service to one cell. Attaching or detaching restarts the service. Detaching preserves the volume's files. Volumes also constrain which resources and locations are available for the service.

## Browse and edit files

The **Files** tab is `/app/ns/<namespace>/storage/<volume>/files`.

1. Open the volume's **S3** tab and set access to **Private** or **Public**. Choose **Private** if you only need the file browser.
2. Open **Files** to browse, upload, download, create folders, rename, copy, move, or delete entries.
3. Select a small text file to edit it. Binary files and text files over 2 MiB are download-only.

<!-- screenshot: /app/ns/<ns>/storage/<volume>/files — Files tab with a folder listing and the upload/new controls -->

The file browser requires namespace write access. Viewers cannot inspect file contents. Enabling S3 can change the storage rate; review your console's prices.

Uploads show progress in a tray and continue while you browse other folders. Leaving the file browser cancels active uploads after a prompt. If a file changed since you opened it, reload it before saving over the newer version.

File browser and S3 writes modify the same files the running application uses. Coordinate changes to databases and other live data with the application.

## Use an S3 client

Each S3-enabled volume is a bucket named after the volume. Its endpoint belongs to the namespace; copy it from the console instead of using the service URL.

1. Set the volume's S3 access to **Private** or **Public** on `/app/ns/<namespace>/storage/<volume>/s3`.
2. Create an **S3** credential on the namespace's [Secrets](secrets.md) page. Save the secret access key immediately; it is shown only once.
3. Configure an S3 client with that access key ID, secret access key, and the namespace's endpoint. Use AWS Signature Version 4. A conventional region such as `us-east-1` is accepted.

<!-- screenshot: /app/ns/<ns>/storage/<volume>/s3 — S3 tab with access set to Private and the namespace endpoint visible -->

For the AWS CLI, configure a dedicated profile using `aws configure --profile angelcloud`, then upload a file:

```sh
aws --profile angelcloud --endpoint-url https://YOUR-NAMESPACE.YOUR-STORAGE-DOMAIN \
  s3 cp ./notes.txt s3://YOUR-VOLUME/notes.txt
```

Replace the uppercase placeholders with your namespace's endpoint and volume name. Path-style addressing is supported; use it for bucket names containing underscores.

An S3 key grants read and write access to **all** ready, S3-enabled volumes in its namespace. Create separate namespaces when credentials need separate data boundaries. Delete a key on **Secrets** to revoke it.

| S3 access | Behavior |
| --- | --- |
| Off | No S3 access or console file browser |
| Private | Signed requests required |
| Public | Anyone with an object's URL can read it; listing and writes still need credentials |

Public access is object delivery, not static website hosting. There is no automatic index document or error page. Bucket creation and deletion remain console operations. The API supports common file transfers, multipart uploads, and presigned GET/PUT URLs, but not every AWS S3 feature, such as versioning, ACLs, or lifecycle policies.

## Resize and delete

Use the volume's **Settings** tab at `/app/ns/<namespace>/storage/<volume>/settings` to resize it within your namespace's allowance. Retained [snapshots](snapshots.md) consume space alongside live files, so deleting a live file may not immediately free the expected capacity.

<!-- screenshot: /app/ns/<ns>/storage/<volume>/settings — volume settings; capacity, usage split into live and snapshot data, resize and delete -->

Before deleting a volume, detach it, pause or delete its enabled [snapshot schedules](scheduled-jobs.md), and delete its snapshots. Deletion permanently removes its files. A volume pending deletion may continue to count against the namespace allocation until its data has been removed.
