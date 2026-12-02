# Build static documentation, then upload it independently of the console.
HOST    ?= edge.lemniskett.moe
APP     ?= /data/srv/apps/angelcloud-backend.service
ARCHIVE := angelcloud-user-docs.tgz

.PHONY: all build deploy

all: build

build:
	bun install --frozen-lockfile
	bun run build
	bun run check:search
	bun run check:llms
	python3 -c 'import os, tarfile; t = tarfile.open("$(ARCHIVE)", "w:gz", format=tarfile.GNU_FORMAT); [t.add(os.path.join(d, f), arcname=os.path.relpath(os.path.join(d, f), "build")) for d, _, fs in sorted(os.walk("build")) for f in sorted(fs)]; t.close()'

deploy: build
	sh deploy/deploy.sh "$(HOST)" "$(APP)" "$(ARCHIVE)"
