"""Publish the self-contained film portfolio with the existing release check."""
from pathlib import Path
import shutil
import sys
import time

source = Path("film")
site = Path(sys.argv[1])
site.mkdir(parents=True, exist_ok=True)
release = str(time.time_ns() // 1_000_000)
html = (source / "dist/index.html").read_text(encoding="utf8")
html = html.replace("<head>", f'<head><meta name="release" content="{release}" />', 1)
(site / "index.html").write_text(html, encoding="utf8")
(site / "release.txt").write_text(release, encoding="ascii")
for name in ["NOTICE.txt", "Apache-2.0.txt"]:
    shutil.copyfile(source / name, site / name)
shutil.copytree(source / "licenses", site / "licenses", dirs_exist_ok=True)
