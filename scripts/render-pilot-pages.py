"""Re-render the /for/<slug> plan pages.

The prospecting agent renders each page from that founder's plan.json with this
repo's scripts/plan-template/pilot_plan.html (its SITE_REPO_PATH points here), so
this script and the agent's Publish button always produce the same page.

    "C:/Users/admin/Desktop/Unmuted Prospecting/.venv/Scripts/python.exe" scripts/render-pilot-pages.py
    ... render-pilot-pages.py acyclic-nn7s        # one page
    ... render-pilot-pages.py --check             # list what would be written

Start dates on the page update themselves in the visitor's browser, so pages
don't need re-rendering each week. Pages without a plan.json (the three
hand-built ones) are skipped and left exactly as they are. Nothing is committed.
"""
import os
import shutil
import sys
from pathlib import Path

AGENT = Path(r"C:\Users\admin\Desktop\Unmuted Prospecting")
SITE = Path(__file__).resolve().parent.parent
FOR = SITE / "public" / "for"

sys.path.insert(0, str(AGENT))
os.chdir(AGENT)  # the agent reads its .env relative to its own folder

from agent import publish  # noqa: E402

args = [a for a in sys.argv[1:] if not a.startswith("--")]
check = "--check" in sys.argv
slugs = args or sorted(p.name for p in FOR.iterdir() if p.is_dir() and not p.name.startswith("_"))

done, skipped = [], []
for slug in slugs:
    folder = publish.PROSPECTS_DIR / slug
    if not (folder / "plan.json").exists():
        skipped.append(slug)
        continue
    html = publish.render_pilot(slug)
    if not check:
        out = FOR / slug
        out.mkdir(parents=True, exist_ok=True)
        (out / "index.html").write_text(html, encoding="utf-8")
        for src in (folder / "cards").glob("post-*.*") if (folder / "cards").exists() else []:
            if src.suffix in (".png", ".pdf"):
                shutil.copyfile(src, out / src.name)
    done.append(slug)

print(f"{'would render' if check else 'rendered'} {len(done)} page(s); skipped (no plan.json): {', '.join(skipped) or 'none'}")
