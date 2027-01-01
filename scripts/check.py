#!/usr/bin/env python3
"""
Static health audit for the Università di Verona interactive lessons portal.
Run from repo root: python scripts/check.py
Exits with code 0 on pass, 1 if any error is found.
"""
import glob
import os
import re
import sys

errors = []
warnings = []


def read(path):
    with open(path, encoding="utf-8") as fh:
        return fh.read()


def main():
    root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    os.chdir(root)

    html_files = sorted(glob.glob("**/*.html", recursive=True))
    css_files = sorted(glob.glob("assets/css/*.css"))
    lesson_htmls = sorted(glob.glob("corsi/**/*.html", recursive=True))

    # 1. Local fonts & KaTeX & icons
    fonts_css_path = "assets/vendor/fonts/fonts.css"
    if not os.path.exists(fonts_css_path):
        errors.append(f"[FONTS] Missing {fonts_css_path}")
    else:
        fcss = read(fonts_css_path)
        for ff in sorted(set(re.findall(r"url\('([^']+\.woff2)'\)", fcss))):
            p = os.path.join("assets/vendor/fonts", ff)
            if not os.path.exists(p) or os.path.getsize(p) == 0:
                errors.append(f"[FONTS] Missing woff2: {p}")

    kcss_path = "assets/vendor/katex/katex.min.css"
    if not os.path.exists(kcss_path):
        errors.append(f"[KATEX] Missing {kcss_path}")
    else:
        kcss = read(kcss_path)
        for kf in sorted(set(re.findall(r"fonts/(KaTeX_[A-Za-z0-9_-]+\.woff2)", kcss))):
            p = os.path.join("assets/vendor/katex/fonts", kf)
            if not os.path.exists(p) or os.path.getsize(p) == 0:
                errors.append(f"[KATEX] Missing woff2: {p}")
    for ks in ["assets/vendor/katex/katex.min.js", "assets/vendor/katex/contrib/auto-render.min.js"]:
        if not os.path.exists(ks) or os.path.getsize(ks) == 0:
            errors.append(f"[KATEX] Missing script: {ks}")

    for icon in ["assets/img/favicon.svg", "assets/img/apple-touch-icon.png"]:
        if not os.path.exists(icon) or os.path.getsize(icon) == 0:
            errors.append(f"[ICON] Missing {icon}")

    # 2. Catalog sync & counts
    cat_txt = read("assets/js/catalog.js")
    cat_hrefs = re.findall(r'href:\s*"([^"]+)"', cat_txt)
    disk_lessons = [p.replace("\\", "/") for p in lesson_htmls]
    for h in cat_hrefs:
        if not os.path.exists(h):
            errors.append(f"[CATALOG] Broken href: {h}")
    for d in disk_lessons:
        if d not in cat_hrefs:
            errors.append(f"[CATALOG] Unregistered lesson on disk: {d}")

    lesson_blocks = re.findall(
        r'\{\s*id:\s*"([^"]+)",\s*code:\s*"([^"]+)",\s*title:\s*"([^"]+)",\s*href:\s*"([^"]+)"[\s\S]*?sections:\s*(\d+),\s*figures:\s*(\d+)',
        cat_txt,
    )
    for lid, code, _title, href, sec, fig in lesson_blocks:
        if not os.path.exists(href):
            continue
        htxt = read(href)
        blid = re.search(r'data-lesson-id="([^"]+)"', htxt)
        if not blid or blid.group(1) != lid:
            errors.append(f"[CATALOG] {href}: data-lesson-id mismatch ({blid.group(1) if blid else None} != {lid})")
        toc_m = re.search(r'<nav class="toc"[\s\S]*?</nav>', htxt)
        toc_secs = len(re.findall(r'<a href="#sec-', toc_m.group(0))) if toc_m else 0
        figs_n = len(re.findall(r'<span class="fig-n">', htxt))
        frames_n = len(re.findall(r'class="fig-frame"', htxt))
        if toc_secs != int(sec):
            warnings.append(f"[META] {code}: catalog sections={sec} vs TOC #sec-*={toc_secs}")
        if figs_n != int(fig) and frames_n != int(fig):
            warnings.append(f"[META] {code}: catalog figures={fig} vs fig-n={figs_n}, fig-frame={frames_n}")

    idx_txt = read("index.html")
    avail_cnt = len(re.findall(r'status:\s*"available"', cat_txt))
    stat_m = re.search(r'id="stat-lessons">(\d+)<', idx_txt)
    if stat_m and int(stat_m.group(1)) != avail_cnt:
        errors.append(f"[INDEX] #stat-lessons={stat_m.group(1)} != catalog available={avail_cnt}")

    # 3. HTML uniformity, offline check, IDs, links, SVG markers
    global_mk = {"ah-main", "ah-accent", "ah-ok", "ah-risk"}
    for f in html_files:
        txt = read(f)
        base = os.path.dirname(f)
        is_root = f == "index.html"
        is_tpl = f.startswith("_template")

        if "fonts.googleapis.com" in txt or "fonts.gstatic.com" in txt:
            errors.append(f"[OFFLINE] {f}: contains Google Fonts CDN reference")

        for tok in ["app.css", "boot.js", "shell.js", "favicon.svg", "apple-touch-icon.png", 'name="theme-color"', "<noscript>"]:
            if tok not in txt:
                errors.append(f"[SHELL] {f}: missing {tok}")
        if '<header class="topbar">' in txt:
            errors.append(f"[SHELL] {f}: hardcoded <header class=\"topbar\">")
        if 'class="lesson-pager"' in txt:
            errors.append(f"[SHELL] {f}: hardcoded .lesson-pager")
        if 'class="toc-footer"' in txt:
            errors.append(f"[SHELL] {f}: hardcoded .toc-footer")
        if not is_root and "ui-helpers.js" not in txt:
            errors.append(f"[SHELL] {f}: missing ui-helpers.js")
        if not is_root and re.search(r'<marker[^>]*id="ah-(?:main|accent|ok|risk)"', txt):
            errors.append(f"[SVG DEFS] {f}: duplicated standard SVG marker ah-*")

        ids = re.findall(r'\sid="([^"]+)"', txt)
        dups = sorted(set(x for x in ids if ids.count(x) > 1))
        if dups:
            errors.append(f"[HTML ID] {f}: duplicate IDs {dups}")
        for h in re.findall(r'href="#([^"]+)"', txt):
            if h not in ids:
                errors.append(f"[LINK] {f}: broken hash #{h}")
        for ac in re.findall(r'aria-controls="([^"]+)"', txt):
            if ac not in ids:
                errors.append(f"[A11Y] {f}: broken aria-controls={ac}")
        for lf in re.findall(r'<label[^>]*for="([^"]+)"', txt):
            if lf not in ids:
                errors.append(f"[A11Y] {f}: broken label[for]={lf}")

        toc_m = re.search(r'<nav class="toc"[\s\S]*?</nav>', txt)
        if toc_m:
            ol_m = re.search(r"<ol>([\s\S]*?)</ol>", toc_m.group(0))
            tlinks = re.findall(r'href="#([^"]+)"', ol_m.group(1)) if ol_m else []
            pos_m = re.search(r'class="toc-pos">([^<]+)<', toc_m.group(0))
            if pos_m and pos_m.group(1).strip() != f"1 / {len(tlinks)}":
                errors.append(f"[TOC] {f}: toc-pos '{pos_m.group(1).strip()}' != '1 / {len(tlinks)}'")

        if not is_tpl:
            for ref in re.findall(r'(?:href|src)="([^"]+)"', txt):
                if ref.startswith(("http://", "https://", "mailto:", "javascript:", "#")):
                    continue
                target = os.path.normpath(os.path.join(base, ref.split("#")[0].split("?")[0]))
                if not os.path.exists(target):
                    errors.append(f"[BROKEN REF] {f}: {ref} -> {target}")

        local_mk = set(re.findall(r'<marker[^>]*id="([^"]+)"', txt))
        used_mk = set(re.findall(r'marker-(?:end|start)="url\(#([^)]+)\)"', txt))
        miss_mk = sorted(used_mk - global_mk - local_mk)
        if miss_mk:
            errors.append(f"[SVG MARKER] {f}: undefined marker(s) {miss_mk}")

    # 4. Lesson JS checks
    referenced_js = set()
    for f in lesson_htmls:
        htxt = read(f)
        hids = set(re.findall(r'\sid="([^"]+)"', htxt))
        local_mk = set(re.findall(r'<marker[^>]*id="([^"]+)"', htxt)) | global_mk
        for jr in re.findall(r'src="([^"]*assets/js/lessons/[^"]+)"', htxt):
            jp = os.path.normpath(os.path.join(os.path.dirname(f), jr))
            referenced_js.add(jp.replace("\\", "/"))
            if not os.path.exists(jp):
                errors.append(f"[JS] {f}: missing script {jp}")
                continue
            jtxt = read(jp)
            for gid in sorted(set(re.findall(r"getElementById\(['\"]([^'\"]+)['\"]\)", jtxt))):
                if gid not in hids and f'id="{gid}"' not in jtxt and f"id='{gid}'" not in jtxt:
                    errors.append(f"[JS DOM] {jp}: getElementById('{gid}') missing in {os.path.basename(f)}")
            for qid in sorted(set(re.findall(r"querySelector(?:All)?\(['\"][^)'\"]*#([a-zA-Z0-9_-]+)", jtxt))):
                if qid not in hids and f'id="{qid}"' not in jtxt and f"id='{qid}'" not in jtxt:
                    errors.append(f"[JS DOM] {jp}: querySelector('#{qid}') missing in {os.path.basename(f)}")
            js_mk = set(re.findall(r'marker-(?:end|start)="url\(#([a-zA-Z0-9_-]+)\)"', jtxt))
            js_def = set(re.findall(r'<marker[^>]*id="([^"]+)"', jtxt))
            miss_mk = sorted(js_mk - local_mk - js_def)
            if miss_mk:
                errors.append(f"[JS SVG] {jp}: undefined marker(s) {miss_mk}")

    disk_lesson_js = sorted(p.replace("\\", "/") for p in glob.glob("assets/js/lessons/**/*.js", recursive=True))
    for orphan in disk_lesson_js:
        if orphan not in referenced_js:
            errors.append(f"[JS ORPHAN] Unreferenced lesson script: {orphan}")

    # 5. CSS braces, local url() assets, and undefined custom properties
    js_all = sorted(glob.glob("assets/js/**/*.js", recursive=True))
    defined_vars = set()
    for f in css_files + html_files:
        defined_vars.update(re.findall(r"(--[a-zA-Z0-9_-]+)\s*:", read(f)))
    for f in js_all:
        if "vendor" in f:
            continue
        defined_vars.update(re.findall(r"setProperty\(\s*['\"](--[a-zA-Z0-9_-]+)['\"]", read(f)))

    for f in css_files + [fonts_css_path]:
        if not os.path.exists(f):
            continue
        txt = read(f)
        if txt.count("{") != txt.count("}"):
            errors.append(f"[CSS] {f}: unbalanced braces")
        base = os.path.dirname(f)
        for u in re.findall(r'url\(["\']?([^"\')]+)["\']?\)', txt):
            if u.startswith(("data:", "http://", "https://", "#")):
                continue
            target = os.path.normpath(os.path.join(base, u.split("#")[0].split("?")[0]))
            if not os.path.exists(target):
                errors.append(f"[CSS ASSET] {f}: missing {u} -> {target}")

    for f in css_files + html_files + js_all:
        if "vendor" in f or not os.path.exists(f):
            continue
        txt = read(f)
        for v in sorted(set(re.findall(r"var\(\s*(--[a-zA-Z0-9_-]+)\s*(?:,[^)]+)?\)", txt))):
            if v not in defined_vars:
                errors.append(f"[CSS VAR] {f}: undefined var({v})")

    print(f"Checked {len(html_files)} HTML, {len(lesson_htmls)} lessons, {len(css_files)} CSS.")
    print(f"Errors: {len(errors)} | Warnings: {len(warnings)}")
    for e in errors:
        print("  ERROR:", e)
    for w in warnings:
        print("  WARN:", w)
    if errors:
        sys.exit(1)
    print("ALL CHECKS PASSED!")


if __name__ == "__main__":
    main()
