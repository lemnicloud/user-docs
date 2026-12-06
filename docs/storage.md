---
title: Persistent storage and S3
description: "Create, attach, resize, and delete angelbase volumes for data that survives deploys, browse files in the console, and reach volumes as S3 buckets with the AWS CLI or any SigV4 client."
---

**Storage** at `/app/ns/<namespace>/storage` lists repository copies, build caches, and volumes in the namespace, with usage toward the namespace's storage limits.

![Storage page with several volumes and no build caches yet](/img/storage/list.png)

## Create and attach a volume

A volume keeps data across deployments and restarts. Create one from **Storage**, or add one while [creating a service](services/create-service.md#step-4-resources).

![Create a volume dialog with the name data and size 1 GB](/img/storage/create-volume.png)

1. Choose a name, a region, capacity, and available storage model. When the volume is created along with a service, it's in the service's region.
2. Wait for the volume to become ready.
3. Attach it to a service and enter its mount path. A path of `uploads` mounts at `/srv/uploads`. Ready-to-use applications may require a fixed path.
4. Configure the application to write its persistent data there.

Mount paths are relative to `/srv`, even when your application's working directory is deeper in the repository. A mount hides any repository files at the same path; it does not copy them into the volume.

A volume attaches to one service, and an attached volume limits that service to one cell. Attaching or detaching restarts the service. Detaching preserves the volume's files. A volume lives in one region and on one storage model, so it can only be attached to services in that region, and the service can only use tiers on that model. A volume can't move to another region.

## Browse and edit files

The **Files** tab is `/app/ns/<namespace>/storage/<volume>/files`.

1. Open the volume's **S3** tab and set access to **Private** or **Public**. Choose **Private** if you only need the file browser.
2. Open **Files** to browse, upload, download, create folders, rename, copy, move, or delete entries.
3. Select a small text file to edit it. Binary files and text files over 2 MiB are download-only.

![Files tab of angelweb-data, with two folders and the upload controls](/img/storage/volume-files.png)

The file browser requires namespace write access. Viewers cannot inspect file contents. Enabling S3 can change the volume's storage rate; the console shows the current prices.

Uploads show progress in a tray and continue while you browse other folders. Leaving the file browser cancels active uploads after a prompt. If a file changed since you opened it, reload it before saving over the newer version.

File browser and S3 writes modify the same files the running application uses. Coordinate changes to databases and other live data with the application.

## Use an S3 client

Each S3-enabled volume is a bucket named after the volume. Its endpoint belongs to the namespace and the volume's region, of the form `https://<namespace>.<region S3 domain>`, for example `https://<namespace>.s3.angelbase.ai.id` in Singapore. Copy it from the volume's **S3** tab instead of using the service URL. If your namespace has volumes in more than one region, use each region's endpoint for the volumes there.

1. Set the volume's S3 access to **Private** or **Public** on `/app/ns/<namespace>/storage/<volume>/s3`.
2. Create an **S3** credential on the namespace's [Secrets](secrets.md) page. Save the secret access key immediately; it is shown only once.
3. Configure an S3 client with that access key ID, secret access key, and the endpoint of the volume's region. Use AWS Signature Version 4 and region `auto`, which the console shows as **S3 region**. This is a setting for the S3 client, not the volume's region. Clients that require a conventional region can use `us-east-1` instead.

![S3 tab of angelweb-data set to Private, with the namespace endpoint](/img/storage/volume-s3.png)

For the AWS CLI, create a profile with `aws configure --profile angelbase`, entering the key ID, the secret, and region `auto`. Then upload a file:

```sh
aws --profile angelbase --endpoint-url https://YOUR-NAMESPACE.s3.angelbase.ai.id \
  s3 cp ./notes.txt s3://YOUR-VOLUME/notes.txt
```

This example uses the Singapore endpoint. Replace the uppercase placeholders with your namespace slug and volume name, and use the endpoint shown on the volume's **S3** tab if your volume is in another region. Path-style addressing is supported; use it for bucket names containing underscores.

An S3 key grants read and write access to **all** ready, S3-enabled volumes in its namespace, in every region. Each volume is reached only through its own region's endpoint. Create separate namespaces when credentials need separate data boundaries. Delete a key on **Secrets** to revoke it. A namespace can have up to 100 S3 keys.

| S3 access | Behavior |
| --- | --- |
| Off | No S3 access or console file browser |
| Private | Signed requests required |
| Public | Anyone with an object's URL can read it; listing and writes still need credentials |

Public access is object delivery, not static website hosting. There is no automatic index document or error page. Bucket creation and deletion remain console operations. The API supports common file transfers, multipart uploads, and presigned GET/PUT URLs, but not every AWS S3 feature, such as versioning, ACLs, or lifecycle policies.

## Resize and delete

Use the volume's **Settings** tab at `/app/ns/<namespace>/storage/<volume>/settings` to resize it within your namespace's allowance. Retained [snapshots](backups.md#snapshots) consume space alongside live files, so deleting a live file may not immediately free the expected capacity.

![Settings tab of angelweb-data, showing used capacity, the attachment, and resize](/img/storage/volume-settings.png)

Before deleting a volume, detach it, pause or delete its enabled [recovery schedules](scheduled-jobs.md), and delete its snapshots. Deletion permanently removes its files. A volume pending deletion may continue to count against the namespace allocation until its data has been removed.
