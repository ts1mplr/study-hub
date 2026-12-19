#!/usr/bin/env python3
"""Build script for Study Hub:
- Syncs enabled subject <script> tags into index.html from subjects/manifest.json
- Syncs Service Worker precache list & version hash into sw.js
- Bundles multi-subject offline HTML: dist/Study_Hub_All.html
- Bundles per-semester offline HTML (via --semester): dist/Study_Hub_<SEM>.html
- Bundles standalone per-subject offline HTML: dist/Study_Hub_<CODE>.html
"""
import argparse
import hashlib
import json
import os
import re
import sys

HUB_DIR = os.path.dirname(os.path.abspath(__file__))
MANIFEST_PATH = os.path.join(HUB_DIR, "subjects", "manifest.json")
INDEX_PATH = os.path.join(HUB_DIR, "index.html")
SW_PATH = os.path.join(HUB_DIR, "sw.js")
DIST_DIR = os.path.join(HUB_DIR, "dist")

SUBJECTS_BLOCK_RE = re.compile(
    r"(<!--\s*SUBJECTS:START\s*-->)([\s\S]*?)(<!--\s*SUBJECTS:END\s*-->)"
)
PRECACHE_BLOCK_RE = re.compile(
    r"(//\s*PRECACHE:START)([\s\S]*?)(//\s*PRECACHE:END)"
)

CORE_PRECACHE_FILES = [
    "index.html",
    "manifest.webmanifest",
    "icons/icon.svg",
    "icons/icon-192.png",
    "icons/icon-512.png",
    "vendor/katex/katex.min.css",
    "vendor/katex/katex.min.js",
    "core/css/style.css",
    "core/js/registry.js",
    "core/js/store.js",
    "core/js/grader.js",
    "core/js/math-utils.js",
    "core/js/media-renderer.js",
    "core/js/drawer.js",
    "core/js/exam-engine.js",
    "core/js/supabase-config.js",
    "core/js/cloud-sync.js",
    "shared/signal-kit/svg-renderer.js",
    "core/js/views/hub-view.js",
    "core/js/views/quiz-view.js",
    "core/js/views/flashcard-view.js",
    "core/js/views/theory-view.js",
    "core/js/views/modals-view.js",
    "core/js/app.js",
]


def load_manifest():
    with open(MANIFEST_PATH, "r", encoding="utf-8") as f:
        return json.load(f)


def read_text(rel_path: str) -> str:
    full = os.path.join(HUB_DIR, rel_path.replace("/", os.sep))
    with open(full, "r", encoding="utf-8") as f:
        return f.read()


def make_script_tags(subjects) -> str:
    lines = []
    for subj in subjects:
        for src in subj.get("scripts", []):
            lines.append(f'  <script src="{src}"></script>')
    return "\n" + "\n".join(lines) + "\n  "


def sync_index_html(enabled_subjects):
    with open(INDEX_PATH, "r", encoding="utf-8") as f:
        html = f.read()
    m = SUBJECTS_BLOCK_RE.search(html)
    if not m:
        raise RuntimeError("Missing <!-- SUBJECTS:START --> ... <!-- SUBJECTS:END --> in index.html")
    block = make_script_tags(enabled_subjects)
    updated = html[: m.start(2)] + block + html[m.end(2) :]
    if updated != html:
        with open(INDEX_PATH, "w", encoding="utf-8") as f:
            f.write(updated)
        print(f"Synced index.html with {len(enabled_subjects)} enabled subject(s).")
    else:
        print(f"index.html already in sync ({len(enabled_subjects)} enabled subject(s)).")


def sync_sw_js(enabled_subjects):
    if not os.path.exists(SW_PATH):
        return
    with open(SW_PATH, "r", encoding="utf-8") as f:
        sw = f.read()
    m = PRECACHE_BLOCK_RE.search(sw)
    if not m:
        raise RuntimeError("Missing // PRECACHE:START ... // PRECACHE:END in sw.js")

    rel_files = list(CORE_PRECACHE_FILES)
    for subj in enabled_subjects:
        for src in subj.get("scripts", []):
            if src not in rel_files:
                rel_files.append(src)

    h = hashlib.sha1()
    for rel in rel_files:
        full = os.path.join(HUB_DIR, rel.replace("/", os.sep))
        if os.path.isfile(full):
            h.update(rel.encode("utf-8"))
            with open(full, "rb") as rf:
                h.update(rf.read())
    cache_name = f"study-hub-{h.hexdigest()[:8]}"

    urls = ["./"] + [f"./{r}" for r in rel_files]
    entries = ",\n".join(f'  "{u}"' for u in urls)
    block = f'\nconst CACHE_NAME = "{cache_name}";\nconst PRECACHE_URLS = [\n{entries}\n];\n'
    updated = sw[: m.start(2)] + block + sw[m.end(2) :]
    if updated != sw:
        with open(SW_PATH, "w", encoding="utf-8") as f:
            f.write(updated)
        print(f"Synced sw.js ({len(urls)} URLs, cache={cache_name}).")
    else:
        print(f"sw.js already in sync ({len(urls)} URLs, cache={cache_name}).")


def inline_assets(html: str, include_katex: bool) -> str:
    # Remove PWA external links for single-file offline bundles
    html = re.sub(
        r'\s*<link\s+[^>]*rel=["\'](?:manifest|icon|apple-touch-icon)["\'][^>]*>',
        "",
        html,
        flags=re.IGNORECASE,
    )

    def replace_css(match):
        href = match.group(1)
        if href.startswith(("http://", "https://", "//", "data:")):
            return match.group(0)
        if "katex" in href.lower() and not include_katex:
            return f"<!-- skipped unused {href} -->"
        css = read_text(href)
        return f"<style>\n/* {href} */\n{css}\n</style>"

    html = re.sub(
        r'<link\s+[^>]*rel=["\']stylesheet["\'][^>]*href=["\']([^"\']+)["\'][^>]*>',
        replace_css,
        html,
    )

    def replace_js(match):
        src = match.group(1)
        if src.startswith(("http://", "https://", "//", "data:")):
            return match.group(0)
        if "katex" in src.lower() and not include_katex:
            return f"<!-- skipped unused {src} -->"
        js = read_text(src)
        js = js.replace("</script>", "<\\/script>")
        return f"<script>\n/* {src} */\n{js}\n</script>"

    html = re.sub(
        r'<script\s+[^>]*src=["\']([^"\']+)["\'][^>]*>\s*</script>',
        replace_js,
        html,
    )
    return html


def build_bundle(base_html: str, subjects, boot_cfg: dict, out_name: str):
    os.makedirs(DIST_DIR, exist_ok=True)
    m = SUBJECTS_BLOCK_RE.search(base_html)
    if not m:
        raise RuntimeError("Missing SUBJECTS marker block in index.html")
    subject_tags = make_script_tags(subjects)
    html = base_html[: m.start(2)] + subject_tags + base_html[m.end(2) :]

    boot_json = json.dumps(boot_cfg, ensure_ascii=False)
    html = re.sub(
        r"<script>\s*window\.STUDY_HUB_BOOT\s*=.*?</script>",
        f"<script>window.STUDY_HUB_BOOT = {boot_json};</script>",
        html,
        count=1,
    )

    include_katex = any(s.get("katex", True) for s in subjects)
    bundled = inline_assets(html, include_katex=include_katex)
    out_path = os.path.join(DIST_DIR, out_name)
    with open(out_path, "w", encoding="utf-8") as f:
        f.write(bundled)
    size_kb = os.path.getsize(out_path) / 1024
    print(f"Built {out_path} ({size_kb:.1f} KB | subjects={[s['id'] for s in subjects]} | katex={include_katex})")
    return out_path


def main():
    parser = argparse.ArgumentParser(description="Build offline Study Hub bundles.")
    parser.add_argument("--subject", help="Build standalone bundle for one subject ID only.")
    parser.add_argument("--semester", help="Build bundle for enabled subjects in a semester (e.g. 2026.1 or 20261).")
    parser.add_argument("--all-only", action="store_true", help="Build Study_Hub_All.html only.")
    parser.add_argument("--include-template", action="store_true", help="Include _template subject in Study_Hub_All.html.")
    parser.add_argument("--no-sync", action="store_true", help="Do not modify index.html or sw.js.")
    args = parser.parse_args()

    manifest = load_manifest()
    all_subjects = manifest.get("subjects", [])
    enabled_subjects = [s for s in all_subjects if s.get("enabled", False)]

    if not args.no_sync and not args.subject and not args.semester:
        sync_index_html(enabled_subjects)
        sync_sw_js(enabled_subjects)

    with open(INDEX_PATH, "r", encoding="utf-8") as f:
        base_html = f.read()

    if args.subject:
        target = next((s for s in all_subjects if s["id"] == args.subject), None)
        if not target:
            print(f"Error: subject id '{args.subject}' not found in manifest.json", file=sys.stderr)
            sys.exit(1)
        out_name = target.get("output") or f"Study_Hub_{target['code']}.html"
        build_bundle(
            base_html,
            [target],
            {"mode": "single", "defaultSubject": target["id"]},
            out_name,
        )
        return

    if args.semester:
        norm = re.sub(r"[^0-9a-zA-Z]", "", args.semester).lower()
        matched = [
            s for s in enabled_subjects
            if re.sub(r"[^0-9a-zA-Z]", "", s.get("semester", "")).lower() == norm
        ]
        if not matched:
            print(f"Error: no enabled subjects found for semester '{args.semester}'", file=sys.stderr)
            sys.exit(1)
        out_name = f"Study_Hub_{norm.upper()}.html"
        build_bundle(base_html, matched, {"mode": "hub"}, out_name)
        return

    hub_subjects = list(enabled_subjects)
    if args.include_template:
        for s in all_subjects:
            if s.get("isTemplate") and s not in hub_subjects:
                hub_subjects.append(s)

    build_bundle(base_html, hub_subjects, {"mode": "hub"}, "Study_Hub_All.html")

    if not args.all_only:
        for s in enabled_subjects:
            out_name = s.get("output") or f"Study_Hub_{s['code']}.html"
            build_bundle(
                base_html,
                [s],
                {"mode": "single", "defaultSubject": s["id"]},
                out_name,
            )


if __name__ == "__main__":
    main()
