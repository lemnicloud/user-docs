---
title: Go
description: "Build and run Go on angelbase: the default build script, Compiled binary, PORT, CGO_ENABLED=0 and what it rules out, and the starter HTTP server."
---

The Go runtime tracks current Go releases; with [Stay Current](../services/scaling.md#automatic-runtime-updates) on, services are rebuilt when it updates.

The runtime sets `CGO_ENABLED=0`; see [CGO limitations](#cgo-limitations) for what that rules out. **Compiled binary** is on by default.

## Build and start

The editor starter is `main.go`. The build script is filled in for you. It initializes a module if `go.mod` is missing, then writes `./target`:

```sh
[ -f go.mod ] || go mod init example.com/app
go build -trimpath -ldflags="-s -w" -o target .
```

The start command, in both the editor and a typical repository, is `./target`.

See [Build and run](../services/build-and-run.md) for how the build script and start command are applied, and the [source editor](../services/source-editor.md) if you are not using Git.

## Port and environment

The default service port is 3000, and `PORT` is set to it. The [starter](#starter) listens on `PORT`, falling back to 8080 only if it is unset. `http.ListenAndServe(":"+port, nil)` binds all interfaces, which is what you want behind Traffic.

| Variable | Value |
| --- | --- |
| `CGO_ENABLED` | `0` |
| `PORT` | Set from the service port |

## CGO limitations

The runtime sets `CGO_ENABLED=0`, so `go build` never invokes a C compiler. Packages that use cgo will not build. There is also no C compiler available, so setting `CGO_ENABLED=1` on the service is not enough.

In practice that means:

- Cgo wrappers such as `github.com/mattn/go-sqlite3` will not compile. Use a pure-Go alternative, for example `modernc.org/sqlite`.
- You cannot link C libraries into the binary.
- The standard library uses its pure-Go DNS resolver and `os/user` implementations, not libc.

A `go build` with `CGO_ENABLED=0` produces a static FreeBSD amd64 binary, which is what this runtime is meant to run.

If you need cgo, build a statically linked FreeBSD amd64 binary somewhere that has a C compiler, then deploy it with the [None](none.md) runtime, which runs statically linked binaries.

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
		fmt.Fprintln(w, "Hello from angelbase!")
	})

	log.Printf("Listening on port %s", port)
	log.Fatal(http.ListenAndServe(":"+port, nil))
}
```

If you change the listen port in code, set the service port to the same value so Traffic can reach it. Put credentials in the service's [environment](../services/environment.md), and use [storage](../storage.md) if the process needs a volume.
