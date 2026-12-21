#!/bin/sh
set -eu

for locale in en tr de es pt it pl ru ar hi zh ja ko; do
    test -s "out/$locale/index.html"
    test -s "out/$locale/privacy/index.html"
    test -s "out/$locale/terms/index.html"
done
grep -q 'dir="rtl"' out/ar/index.html
grep -qi 'hreflang="ko"' out/en/index.html
test -s out/-/opengraph-image.png
test "$(find out -type f | wc -l)" -ge 10
grep -q 'HACCOO' out/en/index.html

echo "export looks whole: $(find out -type f | wc -l | tr -d ' ') files"
