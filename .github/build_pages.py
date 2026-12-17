"""Stamp the Pages artifact without changing the checked-in site."""
from hashlib import sha256
from pathlib import Path
import re
import shutil
import sys
import time

source = Path("Final project/Portfolio Website CSI/Portfolio Website")
site = Path(sys.argv[1])
shutil.copytree(source, site)
release = str(time.time_ns() // 1_000_000)


def version(match):
    path = match["path"]
    digest = sha256((site / path).read_bytes()).hexdigest()[:16]
    return match[0].replace(path, f"{path}?v={digest}")


# Rewrite fonts before hashing the stylesheet that references them.
css = site / "Resume.css"
css.write_text(re.sub(r'url\((?P<path>fonts/[\w.-]+)\)', version,
                      css.read_text(encoding="utf8")), encoding="utf8")
page = site / "index.html"
html = re.sub(r'(?:src|href)="(?P<path>[\w./-]+\.(?:css|js|png|svg|jpe?g|webp))"',
              version, page.read_text(encoding="utf8"))
html = html.replace("<head>", f'<head>\n    <meta name="release" content="{release}" />')
page.write_text(html, encoding="utf8")
(site / "release.txt").write_text(release, encoding="ascii")
