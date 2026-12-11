# Build static documentation, then upload it independently of the console.
# make deploy installs the archive as APP/www/docs on HOST over SSH. HOST and APP have no
# defaults. Pass them on the command line or set them in local.mk (untracked), for example:
#   HOST = deploy@backend.example.com
#   APP  = /srv/apps/angelcloud-backend.service
-include local.mk

ARCHIVE := angelcloud-user-docs.tgz

.PHONY: all build deploy

ifneq ($(filter deploy,$(MAKECMDGOALS)),)
ifeq ($(strip $(HOST)),)
$(error HOST is not set: run make deploy HOST=<ssh host> APP=<backend app dir>, or set both in local.mk)
endif
ifeq ($(strip $(APP)),)
$(error APP is not set: run make deploy HOST=<ssh host> APP=<backend app dir>, or set both in local.mk)
endif
endif

all: build

build:
	bun install --frozen-lockfile
	bun run build
	bun run check:search
	bun run check:llms
	python3 -c 'import os, tarfile; t = tarfile.open("$(ARCHIVE)", "w:gz", format=tarfile.GNU_FORMAT); [t.add(os.path.join(d, f), arcname=os.path.relpath(os.path.join(d, f), "build")) for d, _, fs in sorted(os.walk("build")) for f in sorted(fs)]; t.close()'

deploy: build
	sh deploy/deploy.sh "$(HOST)" "$(APP)" "$(ARCHIVE)"
