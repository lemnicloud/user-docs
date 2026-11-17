---
title: Python 3
---

The Python 3 runtime is FreeBSD 15.1 with the `python314` package. Wrappers expose `python3` / `python3.14` and `pip3` / `pip3.14`. `python3` uses `/srv/.venv` when that virtualenv exists, otherwise the runtime's Python. `pip3` creates the virtualenv the first time it is missing, then runs that environment's pip.

## Build and start

The example build script is:

```sh
pip install -r requirements.txt
```

The start command, in both the editor and a typical repository, is `python3 main.py`. The editor starter filename is `main.py`. See [Build and run](../services/build-and-run.md) and the [source editor](../services/source-editor.md).

## Port and environment

The create form suggests port 3000 and sets `PORT`. The starter binds `0.0.0.0` and reads `PORT`, falling back to 8080 if it is unset. The runtime also sets `PYTHONUNBUFFERED=1` and puts `/srv/.venv/bin` first on `PATH`.

| Variable | Value |
| --- | --- |
| `PATH` | `/srv/.venv/bin:/usr/local/python/bin:/usr/local/bin:/usr/bin:/bin` |
| `PYTHONUNBUFFERED` | `1` |
| `PORT` | Set from the service port |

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
        self.wfile.write(b"Hello from angelcloud!")

HTTPServer(("0.0.0.0", int(os.getenv("PORT", 8080))), Handler).serve_forever()
```

Bind `0.0.0.0`, not localhost, so Traffic can reach the process. Keep credentials in [secrets](../secrets.md). Add a [volume](../storage.md) only if you need files to persist.
