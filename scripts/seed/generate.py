"""One-time seed: writes team, platform, news, riding and resource content files.
Kept for reference only; after seeding, the files in src/content are the source of truth."""
import json, pathlib, re

ROOT = pathlib.Path(__file__).resolve().parents[2] / "src" / "content"

def slug(s):
    return re.sub(r"[^a-z0-9]+", "-", s.lower()).strip("-")[:70]

def q(s):
    return json.dumps(s, ensure_ascii=False)

team = [
    ("Mike Bernier", "Leader", "leader", 1, "Mike Bernier is the Leader of CentreBC. He lives in Dawson Creek and represented Peace River South in the Legislative Assembly of British Columbia from 2013 to 2024."),
    ("Bianca Myddleton", "President", "table-officer", 10, None),
    ("Jordan Simmons", "Secretary", "table-officer", 20, None),
    ("Mike Wignall", "Director at Large", "director", 30, None),
    ("Anthony Manning", "Director at Large", "director", 31, None),
    ("Duncan Frostick", "Membership Chair", "chair", 40, None),
    ("Sean Kane", "Policy Chair", "chair", 41, None),
    ("Brian Demuy", "Fundraising Chair", "chair", 42, None),
    ("Shelly Frost", "Provincial Chair", "chair", 43, None),
    ("Karin Kirkpatrick", "Founding Leader / Strategic Advisor", "advisor", 50, None),
]
for name, role, group, order, bio in team:
    lines = [f"name: {q(name)}", f"role: {q(role)}", f"group: {group}", f"order: {order}"]
    if bio:
        lines.append(f"bio: {q(bio)}")
    (ROOT / "team" / f"{slug(name)}.yaml").write_text("\n".join(lines) + "\n")

platform = json.loads((pathlib.Path(__file__).parent / "platform.json").read_text())
for i, t in enumerate(platform, 1):
    fm = [f"number: {i}", f"title: {q(t['title'])}", f"summary: {q(t['summary'])}", "commitments:"]
    for c in t["commitments"]:
        fm += [f"  - title: {q(c[0])}", f"    text: {q(c[1])}"]
    (ROOT / "platform" / f"{i:02d}-{slug(t['title'])}.md").write_text("---\n" + "\n".join(fm) + "\n---\n")

news = json.loads((pathlib.Path(__file__).parent / "news.json").read_text())
for n in news:
    title = n["title"].replace("News Release: ", "")
    fm = [f"title: {q(title)}", f"date: {n['date']}", f"category: {n['cat']}", f"summary: {q(n['summary'])}", f"externalUrl: {q(n['url'])}"]
    if n.get("riding"):
        fm.append(f"riding: {n['riding']}")
    (ROOT / "news" / f"{n['date']}-{slug(title)[:50]}.md").write_text("---\n" + "\n".join(fm) + "\n---\n")
