#!/usr/bin/env python3
"""Pull the component script out of a prototype file so the tests can load it.

Usage: python3 prototypes/tests/extract.py <path to Main.dc.html or Builder.dc.html>
Writes prototypes/tests/comp.js next to the tests (git-ignored).
"""
import re, sys, pathlib
src = pathlib.Path(sys.argv[1]).read_text()
m = re.search(r'<script type="text/x-dc"[^>]*>(.*?)</script>', src, re.S)
if not m:
    sys.exit("No <script type=\"text/x-dc\"> block found.")
out = pathlib.Path(__file__).with_name('comp.js')
out.write_text(m.group(1))
print(f"Wrote {out}")
