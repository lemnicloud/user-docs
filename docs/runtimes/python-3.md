---
title: Python 3
---

The Python 3 runtime provides `python3` and `pip3` wrappers. `python3` uses `/srv/.venv` when that virtualenv exists, otherwise the runtime's Python. `pip3` creates the virtualenv the first time it is missing, then runs that environment's pip.

The runtime sets `PYTHONUNBUFFERED=1` and puts `/srv/.venv/bin` first on `PATH`. A typical start command is `python3 main.py`, which is also the editor starter filename.

Pick **Python 3** on the **Runtime** tab when you [create a service](../services/create-service.md).
