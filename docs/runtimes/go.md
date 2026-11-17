---
title: Go
---

Go is an open source language for networked services. The image is built on FreeBSD 15.1. When that image is built, the setup script reads the current version from `https://go.dev/VERSION?m=text` and installs that FreeBSD amd64 toolchain; the catalog does not pin a minor version.

The runtime sets `CGO_ENABLED=0`. **Compiled binary** is on by default, and the create form prefills the example build script. Each cell needs at least 0.5 vCPU and 512 MB of memory.

## Build and start

The editor starter is `main.go`. The example build script initializes a module if `go.mod` is missing, then writes `./target`:

```sh
[ -f go.mod ] || go mod init example.com/app
go build -trimpath -ldflags="-s -w" -o target .
```

The start command, in both the editor and a typical repository, is `./target`.

See [Build and run](../services/build-and-run.md) for how the build script and start command are applied, and the [source editor](../services/source-editor.md) if you are not using Git.

## Port and environment

The create form suggests port 3000 and the platform sets `PORT` to the service port. The starter listens on `PORT`, or 8080 if `PORT` is unset:

```go
port := os.Getenv("PORT")
if port == "" {
	port = "8080"
}
```

`http.ListenAndServe(":"+port, nil)` binds all interfaces, which is what you want behind Traffic.

| Variable | Value |
| --- | --- |
| `CGO_ENABLED` | `0` |
| `PORT` | Set from the service port |

## Starter

```go
package main

import (
	"fmt"
	"log"
	"net/http"
	"os"
)

func main() {
	port := os.Getenv("PORT")
	if port == "" {
		port = "8080"
	}

	http.HandleFunc("GET /", func(w http.ResponseWriter, r *http.Request) {
		fmt.Fprintln(w, "Hello from angelcloud!")
	})

	log.Printf("Listening on port %s", port)
	log.Fatal(http.ListenAndServe(":"+port, nil))
}
```

If you change the listen port in code, set the service port to the same value so Traffic can reach it. Use [secrets](../secrets.md) for credentials, and [storage](../storage.md) if the process needs a volume.
