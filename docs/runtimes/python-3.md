---
title: Python 3
description: "Deploy Python apps on angelcloud with Python 3.14. The runtime uses a virtual environment under /srv/.venv when you install packages with pip3."
---

The Python 3 runtime is Python 3.14. Use `python3` / `python3.14` and `pip3` / `pip3.14`. `python3` uses `/srv/.venv` when that virtualenv exists, otherwise the runtime's Python. `pip3` creates the virtualenv the first time it is missing, then runs that environment's pip.

## Build and start

The example build script is:

```sh
pip install -r requirements.txt
```

The start command, in both the editor and a typical repository, is `python3 main.py`. The editor starter filename is `main.py`. See [Build and run](../services/build-and-run.md) and the [source editor](../services/source-editor.md).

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

Bind `0.0.0.0`, not localhost, so Traffic can reach the process. Keep credentials in the service's [environment](../services/environment.md). Add a [volume](../storage.md) only if you need files to persist.
