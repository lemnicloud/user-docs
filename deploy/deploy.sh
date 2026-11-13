#!/bin/sh
set -eu

host=${1:?usage: deploy.sh HOST APP ARCHIVE}
app=${2:?usage: deploy.sh HOST APP ARCHIVE}
archive=${3:?usage: deploy.sh HOST APP ARCHIVE}

# SSH command arguments pass through the remote shell. Quote paths literally.
quote() {
    printf "'"
    printf '%s' "$1" | sed "s/'/'\\\\''/g"
    printf "'"
}

remote=$(ssh "$host" 'mktemp -d /tmp/angelcloud-user-docs-deploy.XXXXXX')
remote_quoted=$(quote "$remote")
cleanup() {
    ssh "$host" "rm -rf $remote_quoted" || true
}
trap cleanup EXIT
trap 'exit 1' HUP INT TERM

scp -q "$archive" "$host:$remote/docs.tgz"
scp -q deploy/install.sh "$host:$remote/install.sh"
ssh "$host" "sudo sh $remote_quoted/install.sh $remote_quoted/docs.tgz $(quote "$app")"
