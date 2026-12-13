"""Re-render the /for/<slug> plan pages in the new pilot layout.

The layout and content come from the prospecting agent's pilot_plan.html (the
agent's own render_pilot() builds each page from that founder's plan.json).
This script swaps in scripts/plan-template/pilot_plan.html, which is the same
page in the site's premium style, and points the proof video, the proof
screenshots and the pilot button at this site.

    "C:/Users/admin/Desktop/Unmuted Prospecting/.venv/Scripts/python.exe" scripts/render-pilot-pages.py
    ... render-pilot-pages.py acyclic-nn7s        # one page
    ... render-pilot-pages.py --check             # list what would be written

Pilot dates are worked out when the page is rendered, so re-run this each
week to keep "Start on <Monday>" current. Pages without a plan.json (the three
hand-built ones) are skipped and left exactly as they are.
"""
import shutil
import sys
from pathlib import Path

AGENT = Path(r"C:\Users\admin\Desktop\Unmuted Prospecting")
SITE = Path(__file__).resolve().parent.parent
FOR = SITE / "public" / "for"
TEMPLATE_DIR = Path(__file__).resolve().parent / "plan-template"
START_URL = "/start?path=pilot"  # until a pilot checkout link exists (lib/offer.ts LINKS.pilotStart)

sys.path.insert(0, str(AGENT))
import os
os.chdir(AGENT)  # the agent reads its .env relative to its own folder

from jinja2 import Environment, FileSystemLoader, select_autoescape  # noqa: E402
from agent import config, publish  # noqa: E402

publish._env = Environment(
    loader=FileSystemLoader([str(TEMPLATE_DIR), str(publish.TEMPLATES)]),
    autoescape=select_autoescape(["html"]),
)
_get = config.get
config.get = lambda key: (START_URL if key == "PILOT_START_URL" and not _get(key) else _get(key))

PROOF_FROM = "https://www.unmutedstudio.com/for/_proof/"
SWAPS = [
    (PROOF_FROM + "yousef-helal.mp4", "/yousef-helal-testimonial.mp4"),
    (PROOF_FROM + "yousef-helal.jpg", "/yousef-helal-poster.jpg"),
    (PROOF_FROM, "/for/_proof/"),
]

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
    for a, b in SWAPS:
        html = html.replace(a, b)
    if not check:
        out = FOR / slug
        out.mkdir(parents=True, exist_ok=True)
        (out / "index.html").write_text(html, encoding="utf-8")
        for src in (folder / "cards").glob("post-*.*") if (folder / "cards").exists() else []:
            if src.suffix in (".png", ".pdf"):
                shutil.copyfile(src, out / src.name)
    done.append(slug)

print(f"{'would render' if check else 'rendered'} {len(done)} page(s); skipped (no plan.json): {', '.join(skipped) or 'none'}")
