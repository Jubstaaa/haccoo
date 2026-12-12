#!/bin/sh
set -eu

test -s out/en/index.html
test -s out/tr/index.html
test -s out/-/opengraph-image.png
test "$(find out -type f | wc -l)" -ge 10
grep -q 'HACCOO' out/en/index.html

echo "export looks whole: $(find out -type f | wc -l | tr -d ' ') files"
