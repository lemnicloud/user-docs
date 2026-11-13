#!/bin/sh
set -eu

archive=${1:?usage: install.sh ARCHIVE APP}
app=${2:?usage: install.sh ARCHIVE APP}
case "$app" in
    /) echo 'APP must name an application directory.' >&2; exit 1 ;;
    /*) ;;
    *) echo 'APP must be an absolute path.' >&2; exit 1 ;;
esac

www=$app/www
target=$www/docs
mkdir -p "$www"
staged=$(mktemp -d "$www/.docs-new.XXXXXX")
trap 'rm -rf "$staged"' EXIT
trap 'exit 1' HUP INT TERM

# Extract and validate before removing the current site. GNU-format archives
# built locally contain no macOS metadata and can be unpacked by FreeBSD tar.
tar -xzf "$archive" -C "$staged"
test -s "$staged/index.html"
test -d "$staged/assets"
chown -R root:wheel "$staged"
chmod -R a+rX "$staged"
chmod 0755 "$staged"

# No previous release or backup is retained.
rm -rf "$target"
mv "$staged" "$target"
echo "docs installed: $target"
