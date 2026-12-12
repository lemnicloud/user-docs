---
slug: /
title: Introduction
description: "What angelbase is and its core concepts: namespaces, services, runtimes, applications, cells, On-demand scale, regions, tiers, releases, volumes, branches, and pages. Start here."
---

angelbase runs your code from a Git repository or from a single file you write in the console. It also runs ready-to-use applications such as PocketBase or PostgreSQL. You choose a runtime, how big each copy is, and how many copies to run. angelbase builds it, starts it, and puts it behind HTTPS on FreeBSD.

These docs assume you know your way around Git, environment variables, builds, and ports. They explain the parts that are specific to angelbase.

## Concepts

### Namespace

A namespace holds services, volumes, networks, secrets, and a credit balance. Signing up creates a personal namespace named after your handle. Shared namespaces have members, so a team can work on the same services. Credits and resource limits are tracked per namespace.

### Service

A service is one thing you deploy. Its type depends on its port:

- A web service has a port and gets a public HTTPS address of the form `<service>.<namespace>.<region domain>`, for example `<service>.<namespace>.in.angelbase.ai.id` in Singapore.
- A worker has no port. It runs in the background and receives no traffic.
- A private service is an application, such as a database, whose port is reachable only inside a [private network](domains-and-networks.md#connect-services-privately).

### Runtime and application

A runtime is the toolchain your own code builds and runs with, for example Go, Node.js, Python, or Odoo. An application is packaged software that brings its own start command. See [Runtimes](/runtimes/) and [Applications](/applications/).

### Cell

A cell is one running copy of a service. Traffic to a web service is balanced across its cells. A service with a volume runs a single cell. Eligible public web services can scale to [On-demand](services/scaling.md#on-demand), which starts a cell when a request arrives and sleeps when idle.

### Region

A region is where a service runs, such as Singapore. You choose it when you create a service, and it decides the domain in the service's address and which models and tiers you can pick. Volumes and private networks belong to a region too, and only services in the same region can use them.

### Tier and model

A tier is the size of each cell: CPU and memory, plus disk and network limits on some tiers. Tiers are grouped into models, which describe the kind of machine they run on, such as general purpose, compute optimized, or high disk throughput. You pay per cell per hour, so two cells cost twice as much as one.

### Release and deployment

Each deploy creates a release, a numbered snapshot of your code and settings (v1, v2, and so on). A deployment checks out the code, builds it, and moves the cells onto the new release. Saving environment variables also creates a release, without rebuilding. See [Build and run](services/build-and-run.md).

### Volume

A volume is persistent storage mounted into a service under `/srv/`. See [Persistent storage and S3](storage.md). Anything a service writes outside a volume is gone after the next deploy or restart.

### Branch

A branch is a second service that deploys another Git branch of a repository-backed service, for example `staging`. It has its own address, variables, data, and cost. See [Branches](services/branches.md).

### Page

A page publishes a public volume as a static website at its own address, with clean URLs, an optional single-page app fallback, a root folder, and custom domains. It has no build step: upload files to the volume and they are live immediately. See [Pages](pages.md).

## Next steps

- [Create an account](get-started/create-account.md)
- [Deploy your first service](get-started/first-deploy.md)
- [Find your way around the console](get-started/console-tour.md)
- [Connect an AI agent through MCP](mcp.md)
