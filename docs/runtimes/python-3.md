---
title: Python 3
description: "Run Python 3.14 apps on angelbase: pip installs into a /srv/.venv virtual environment during the build, python3 uses it at run time, plus the starter and PORT."
---

The Python 3 runtime is Python 3.14. `pip`, `pip3`, and `pip3.14` are the same command: it creates a virtual environment at `/srv/.venv` the first time it runs, then installs into it. `python`, `python3`, and `python3.14` use that environment when it exists, and the runtime's Python otherwise. Install packages in the build script, because `/srv` is read-only at run time.

## Build and start

The example build script is:

```sh
pip install -r requirements.txt
```

The start command, in both the editor and a typical repository, is `python3 main.py`. The editor starter file is `main.py`. See [Build and run](../services/build-and-run.md) and the [source editor](../services/source-editor.md).

## Port and environment

The default service port is 3000, and `PORT` is set to it. The starter reads `PORT` and falls back to 8080 only if it is unset.

| Variable | Value |
| --- | --- |
| `PYTHONUNBUFFERED` | `1`, so `print` output reaches the logs right away |
| `PATH` | Starts with `/srv/.venv/bin` |

## Starter

```python
import os
from http.server import BaseHTTPRequestHandler, HTTPServer

class Handler(BaseHTTPRequestHandler):
    def do_GET(self):
        if self.path != "/":
            self.send_error(404)
            return

        self.send_response(200)
        self.send_header("Content-Type", "text/plain")
        self.end_headers()
        self.wfile.write(b"Hello from angelbase!")

HTTPServer(("0.0.0.0", int(os.getenv("PORT", 8080))), Handler).serve_forever()
```

Bind `0.0.0.0`, not localhost, so Traffic can reach the process. Keep credentials in the service's [environment](../services/environment.md). Add a [volume](../storage.md) only if you need files to persist.
