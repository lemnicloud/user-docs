---
title: MariaDB
---

MariaDB is a private relational database. It has no public address; other services reach it on a [private network](../domains-and-networks.md#connect-services-privately) at port 3306.

Create it from the **Application** tab when you [create a service](../services/create-service.md). Attach a volume at `data`, which is mounted at `/srv/data`. A service with a volume runs one cell.

On a fresh volume the database does not start listening until you set the administrator password. MariaDB has an **Actions** tab for that and for managing users and databases; Actions will be documented separately.
