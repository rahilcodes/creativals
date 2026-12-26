"""Extended Playwright & static HTML QA verification for Creativals.com.

Supports both Milestone 0 builds (flat or <sitemapindex> with unpopulated
collection hubs noindexed) and full Batch 1-6 builds (424-647+ routes across
/tools/*, /solutions/*, /guides/*, /compare/*, /playbooks/*, /glossary/*,
/locations/*, restored legacy URLs, strategic locations, and /au /my /gy /fl).

Usage:
  py scripts/qa_verify_transformed_build.py
  py scripts/qa_verify_transformed_build.py --sample-size 3 --out-dir C:/tmp/qa
"""

import argparse
import csv
import http.server
import json
import os
import re
import socketserver
import sys
import tempfile
import threading
import xml.etree.ElementTree as ET
from urllib.parse import urlparse

from playwright.sync_api import sync_playwright

REPO_ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
DEFAULT_DIST = os.path.join(REPO_ROOT, "dist")
DEFAULT_REGISTER_CSV = (
    r"C:\SEO MAN\clients\client_creativals_com\reports\creativals_growth_transformation"
    r"\04_client_domain_verification_register.csv"
)

ALWAYS_NOINDEX_ROUTES = ["/products", "/experiments", "/resources"]
COLLECTION_HUBS = ["/tools", "/solutions", "/guides", "/compare", "/playbooks", "/glossary", "/locations"]

CORE_COUNTRY_HUBS = ["in", "us", "uk", "ca", "ae"]
NEW_COUNTRY_HUBS = ["au", "my", "gy", "fl"]

LEGACY_RESTORATION_ROUTES = [
    "/franchise-seo-audit",
    "/google-ads-management",
    "/enterprise-seo-audit",
    "/google-page-experience-guide",
    "/request-for-proposal-rfp-templates",
    "/franchise-marketing-guide",
    "/pay-per-click-ppc-marketing",
    "/youtube-ads-management",
    "/review-generation",
    "/haro-link-building",
    "/enterprise-ppc",
    "/what-is-digital-pr-and-how-can-it-impact-my-business",
    "/cro-services",
]

BATCH1_STRATEGIC_LOCATIONS = [
    "/digital-marketing-agency-india",
    "/digital-marketing-agency-bangalore",
    "/digital-marketing-agency-mumbai",
    "/seo-agency-dubai",
    "/web-development-agency-usa",
]

BATCH1_NEW_SERVICES = [
    "/services/website-redesign",
    "/services/website-maintenance",
    "/services/international-seo",
]

BATCH1_NEW_INDUSTRIES = [
    "/industries/travel-tourism",
    "/industries/interior-design",
    "/industries/automotive",
    "/industries/professional-services",
]

PRIORITY_TOOL_SLUGS = [
    "ad-budget-roi-calculator",
    "seo-roi-calculator",
    "roas-breakeven-calculator",
    "website-cost-estimator-india",
    "schema-markup-generator",
    "whatsapp-link-generator",
    "utm-campaign-builder",
]

FORBIDDEN_VERTICAL_SLUGS = ("logistics", "manufacturing", "jewelry-retail", "jewellery-retail")
FORBIDDEN_CLAIM_PATTERNS = [
    re.compile(r"\bguaranteed\s*#\s*1\b", re.I),
    re.compile(r"\bguaranteed\s+rank\s*1\b", re.I),
    re.compile(r"\bfirst[- ]page\s+guarantee\b", re.I),
    re.compile(r"\bcheap\s+seo\b", re.I),
    re.compile(r"\b300\+(?!\d)"),
    re.compile(r"\bmore\s+than\s+300\b", re.I),
    re.compile(r"\+971[\s\-\d]{6,}"),
]

EXEMPT_650_WORD_PREFIXES = ("/clients", "/case-studies")
EXEMPT_650_WORD_EXACT = {
    "/", "/services", "/results", "/industries", "/pricing", "/about-us",
    "/approach", "/join-us", "/blog", "/contact", "/privacy-policy", "/terms-of-service",
    "/digital-marketing-agency-hyderabad", "/seo-company-hyderabad",
    "/website-development-company-hyderabad",
    "/mohammed-rahil-azeez", "/mohammed-rian-azeez", "/syed-ahmed",
    "/mohammed-farhan-azeez", "/syed-ahmed-ali-shadab",
    "/in", "/us", "/uk", "/ca", "/ae",
}


def load_disallowed_domains(csv_path):
    if not csv_path or not os.path.exists(csv_path):
        return set()
    with open(csv_path, encoding="utf-8-sig", newline="") as f:
        dom_rows = list(csv.DictReader(f))
    return {
        r["domain"].strip().lower()
        for r in dom_rows
        if r.get("linkable_as_active_portfolio_url", "").startswith("NO")
        and "creativals.com" not in r.get("domain", "")
        and "learn.creativals.com" not in r.get("domain", "")
    }


def strip_ns(tag):
    return tag.split("}", 1)[-1] if "}" in tag else tag


def parse_sitemaps(dist_dir):
    """Parse dist/sitemap.xml supporting both <sitemapindex> and flat <urlset>."""
    root_sitemap = os.path.join(dist_dir, "sitemap.xml")
    if not os.path.exists(root_sitemap):
        raise FileNotFoundError(f"Missing {root_sitemap}")

    tree = ET.parse(root_sitemap)
    root = tree.getroot()
    root_name = strip_ns(root.tag)

    sitemap_files = []
    sitemap_type = root_name
    url_to_groups = {}
    ordered_urls = []
    xml_errors = []

    def read_urlset(xml_path, group_name):
        if not os.path.exists(xml_path):
            xml_errors.append(f"MISSING CHILD SITEMAP: {xml_path}")
            return
        try:
            utree = ET.parse(xml_path)
            uroot = utree.getroot()
        except ET.ParseError as exc:
            xml_errors.append(f"XML PARSE ERROR in {xml_path}: {exc}")
            return
        if strip_ns(uroot.tag) != "urlset":
            xml_errors.append(f"EXPECTED <urlset> in {xml_path}, got <{strip_ns(uroot.tag)}>")
            return
        count = 0
        for child in uroot:
            if strip_ns(child.tag) == "url":
                for sub in child:
                    if strip_ns(sub.tag) == "loc" and sub.text:
                        loc = sub.text.strip()
                        count += 1
                        if loc not in url_to_groups:
                            ordered_urls.append(loc)
                            url_to_groups[loc] = []
                        url_to_groups[loc].append(group_name)
        if count == 0:
            xml_errors.append(f"EMPTY CHILD SITEMAP (0 URLs): {xml_path}")

    if root_name == "sitemapindex":
        for child in root:
            if strip_ns(child.tag) == "sitemap":
                for sub in child:
                    if strip_ns(sub.tag) == "loc" and sub.text:
                        loc = sub.text.strip()
                        rel = urlparse(loc).path.lstrip("/")
                        sitemap_files.append(rel)
                        read_urlset(os.path.join(dist_dir, rel), rel)
    elif root_name == "urlset":
        sitemap_files.append("sitemap.xml")
        read_urlset(root_sitemap, "sitemap.xml")
    else:
        xml_errors.append(f"UNEXPECTED ROOT TAG <{root_name}> in dist/sitemap.xml")

    return {
        "sitemap_type": sitemap_type,
        "child_sitemaps": sitemap_files,
        "locs": ordered_urls,
        "url_to_groups": url_to_groups,
        "xml_errors": xml_errors,
    }


def extract_main_text(html):
    m = re.search(r"<main\b[^>]*>([\s\S]*?)</main>", html, re.I)
    chunk = m.group(1) if m else html
    chunk = re.sub(r"<(header|footer|nav|script|style|noscript)\b[^>]*>[\s\S]*?</\1>", " ", chunk, flags=re.I)
    chunk = re.sub(r"<[^>]+>", " ", chunk)
    chunk = re.sub(r"&[a-z0-9#]+;", " ", chunk, flags=re.I)
    return re.sub(r"\s+", " ", chunk).strip()


def route_to_dist_path(dist_dir, route):
    if route == "/":
        return os.path.join(dist_dir, "index.html")
    return os.path.join(dist_dir, route.lstrip("/").replace("/", os.sep) + ".html")


def is_programmatic_wordcount_target(route):
    if route in EXEMPT_650_WORD_EXACT:
        return False
    for pref in EXEMPT_650_WORD_PREFIXES:
        if route == pref or route.startswith(pref + "/"):
            return False
    if route.startswith("/services/") or route.startswith("/industries/") or route.startswith("/blog/"):
        return False
    if route.startswith("/tools/"):
        return "tool"
    for prefix in ("/solutions", "/guides", "/compare", "/playbooks", "/glossary", "/locations"):
        if route == prefix or route.startswith(prefix + "/"):
            return "prose"
    if route in LEGACY_RESTORATION_ROUTES or route in BATCH1_STRATEGIC_LOCATIONS:
        return "prose"
    if route in {f"/{c}" for c in NEW_COUNTRY_HUBS}:
        return "prose"
    return False


def make_clean_handler(dist_dir):
    class CleanHandler(http.server.SimpleHTTPRequestHandler):
        def __init__(self, *args, **kwargs):
            super().__init__(*args, directory=dist_dir, **kwargs)

        def log_message(self, format, *args):
            pass

        def do_GET(self):
            path = urlparse(self.path).path
            if path != "/" and path.endswith("/"):
                path = path.rstrip("/")
            clean = os.path.normpath(path.lstrip("/")) if path != "/" else ""
            full = os.path.join(dist_dir, clean) if clean else dist_dir
            if path == "/":
                self.path = "/index.html"
            elif os.path.isfile(full):
                self.path = "/" + clean.replace("\\", "/")
            elif os.path.isfile(full + ".html"):
                self.path = "/" + clean.replace("\\", "/") + ".html"
            else:
                self.send_response(404)
                self.send_header("Content-Type", "text/html; charset=utf-8")
                self.end_headers()
                not_found = os.path.join(dist_dir, "404.html")
                if os.path.exists(not_found):
                    with open(not_found, "rb") as f:
                        self.wfile.write(f.read())
                return
            return super().do_GET()

    return CleanHandler


def pick_samples(routes, prefix, limit, priority_slugs=None):
    matched = [r for r in routes if r.startswith(prefix + "/")]
    if not matched:
        return []
    picked = []
    if priority_slugs:
        for slug in priority_slugs:
            cand = f"{prefix}/{slug}"
            if cand in matched and cand not in picked:
                picked.append(cand)
    for r in matched:
        if len(picked) >= limit:
            break
        if r not in picked:
            picked.append(r)
    return picked[:limit]


def inspect_route_metrics(page):
    return page.evaluate("""() => {
        const ldScripts = [...document.querySelectorAll('script[type="application/ld+json"]')].map(s => s.textContent || '');
        const schemaTypes = [];
        const schemaErrors = [];
        let faqSchemaQuestions = 0;
        for (const txt of ldScripts) {
            try {
                const parsed = JSON.parse(txt);
                const arr = Array.isArray(parsed) ? parsed : [parsed];
                for (const item of arr) {
                    const t = item['@type'];
                    if (Array.isArray(t)) schemaTypes.push(...t);
                    else if (t) schemaTypes.push(t);
                    if (t === 'FAQPage') faqSchemaQuestions += (item.mainEntity || []).length;
                }
            } catch (e) {
                schemaErrors.push(String(e));
            }
        }
        const imgs = [...document.querySelectorAll('img')];
        const brokenImgs = imgs.filter(i => i.complete && i.naturalWidth === 0).map(i => i.src);
        const tables = [...document.querySelectorAll('table')];
        const tableOverflows = tables.filter(t => t.getBoundingClientRect().width > window.innerWidth + 1).length;
        const mainEl = document.querySelector('main');
        let mainWords = 0;
        if (mainEl) {
            const clone = mainEl.cloneNode(true);
            clone.querySelectorAll('header, footer, nav, script, style').forEach(el => el.remove());
            mainWords = (clone.innerText || '').trim().split(/\\s+/).filter(Boolean).length;
        }
        const bodyText = document.body ? document.body.innerText : '';
        const upLinks = [...document.querySelectorAll('main a[href]')].map(a => a.getAttribute('href') || '').filter(
            h => h.startsWith('/services/') || h.startsWith('/solutions/')
        );
        return {
            title: document.title,
            h1Count: document.querySelectorAll('h1').length,
            h1: document.querySelector('h1')?.innerText.replace(/\\s+/g, ' ').trim() || '',
            canonical: document.querySelector('link[rel="canonical"]')?.getAttribute('href') || '',
            hreflangs: [...document.querySelectorAll('link[rel="alternate"][hreflang]')].map(l => l.hreflang),
            faqCountDom: document.querySelectorAll('details.cx-faq, details.qa').length,
            faqSchemaQuestions,
            schemaTypes,
            schemaErrors,
            imgs: imgs.length,
            broken: brokenImgs.length,
            brokenSrcs: brokenImgs,
            ovf: Math.max(0, document.documentElement.scrollWidth - window.innerWidth),
            tableCount: tables.length,
            tableOverflows,
            mainWords,
            upwardServiceOrSolutionLinks: upLinks.length,
            hasKondapurDisclosure: /kondapur|hyderabad/i.test(bodyText),
            hasPortalExtLink: [...document.querySelectorAll('a')].some(a => (a.href || '').includes('c.decentlodge.in')),
        };
    }""")


def test_tool_interactivity(page):
    """Verify interactive controls inside a /tools/* page update visible output."""
    return page.evaluate("""() => {
        const root = document.querySelector('[data-tool-interactive]') || document.querySelector('main');
        if (!root) return { interactiveFound: false, updated: false };
        const inputs = [...root.querySelectorAll('input:not([type="hidden"]):not([disabled]), select:not([disabled]), textarea:not([disabled])')];
        if (!inputs.length) return { interactiveFound: false, updated: false };
        const beforeText = root.innerText;
        let changed = 0;
        for (const el of inputs.slice(0, 3)) {
            if (el.tagName === 'SELECT') {
                const opts = [...el.options];
                const alt = opts.find(o => o.value !== el.value);
                if (alt) {
                    el.value = alt.value;
                    el.dispatchEvent(new Event('change', { bubbles: true }));
                    changed++;
                }
            } else {
                const t = (el.getAttribute('type') || 'text').toLowerCase();
                if (t === 'checkbox' || t === 'radio') {
                    el.click();
                    changed++;
                } else if (t === 'number' || t === 'range') {
                    const cur = parseFloat(el.value || '0') || 100;
                    const max = el.max ? parseFloat(el.max) : Infinity;
                    const next = cur * 2 <= max ? String(Math.round(cur * 2)) : String(Math.max(1, Math.round(cur / 2)));
                    const setter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set;
                    setter.call(el, next);
                    el.dispatchEvent(new Event('input', { bubbles: true }));
                    el.dispatchEvent(new Event('change', { bubbles: true }));
                    changed++;
                } else if (el.tagName === 'TEXTAREA') {
                    const next = (el.value || '') + '\\ncreativals qa check';
                    const setter = Object.getOwnPropertyDescriptor(window.HTMLTextAreaElement.prototype, 'value').set;
                    setter.call(el, next);
                    el.dispatchEvent(new Event('input', { bubbles: true }));
                    el.dispatchEvent(new Event('change', { bubbles: true }));
                    changed++;
                } else {
                    const next = (el.value || '') + ' creativals-qa';
                    const setter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set;
                    setter.call(el, next);
                    el.dispatchEvent(new Event('input', { bubbles: true }));
                    el.dispatchEvent(new Event('change', { bubbles: true }));
                    changed++;
                }
            }
        }
        const afterText = root.innerText;
        const hasNanOrUndefined = /\\b(NaN|undefined)\\b/.test(afterText);
        return {
            interactiveFound: true,
            controlsCount: inputs.length,
            controlsMutated: changed,
            updated: afterText !== beforeText,
            hasNanOrUndefined,
        };
    }""")


def main():
    parser = argparse.ArgumentParser(description="Extended QA verification for Creativals.com dist/")
    parser.add_argument("--dist", default=DEFAULT_DIST, help="Path to dist directory")
    parser.add_argument("--out-dir", default=os.path.join(tempfile.gettempdir(), "creativals_qa_artifacts"))
    parser.add_argument("--register-csv", default=DEFAULT_REGISTER_CSV)
    parser.add_argument("--sample-size", type=int, default=3, help="Sample size per new template family")
    parser.add_argument("--port", type=int, default=4185)
    args = parser.parse_args()

    dist_dir = os.path.abspath(args.dist)
    out_dir = os.path.abspath(args.out_dir)
    os.makedirs(out_dir, exist_ok=True)

    disallowed_domains = load_disallowed_domains(args.register_csv)
    sitemap_info = parse_sitemaps(dist_dir)
    sitemap_locs = sitemap_info["locs"]
    indexable_routes = [(urlparse(u).path or "/", True) for u in sitemap_locs]
    indexable_set = {r for r, _ in indexable_routes}

    # Determine expected noindex routes dynamically: static thin routes + any unpopulated collection hubs
    expected_noindex = list(ALWAYS_NOINDEX_ROUTES)
    for hub in COLLECTION_HUBS:
        has_children = any(r.startswith(hub + "/") for r in indexable_set)
        if not has_children:
            expected_noindex.append(hub)

    routes_to_check = list(indexable_routes)
    for np in expected_noindex:
        if np not in indexable_set:
            routes_to_check.append((np, False))

    static_issues = list(sitemap_info["xml_errors"])
    for np in expected_noindex:
        if np in indexable_set:
            static_issues.append(f"NOINDEX ROUTE PRESENT IN SITEMAP: {np}")

    # Check dist/404.html single robots tag
    not_found_path = os.path.join(dist_dir, "404.html")
    if not os.path.exists(not_found_path):
        static_issues.append("MISSING dist/404.html")
        robots_404_count = 0
    else:
        nf_html = open(not_found_path, encoding="utf-8").read()
        robots_404_count = len(re.findall(r'<meta\b[^>]*\bname=["\']robots["\']', nf_html, re.I))
        if robots_404_count != 1:
            static_issues.append(f"dist/404.html has {robots_404_count} <meta name='robots'> tags (expected 1)")

    # Check .htaccess for conflicting 301s if legacy restorations are built
    htaccess_path = os.path.join(REPO_ROOT, ".htaccess")
    htaccess_raw = open(htaccess_path, encoding="utf-8").read() if os.path.exists(htaccess_path) else ""
    for leg in LEGACY_RESTORATION_ROUTES:
        if leg in indexable_set:
            slug = leg.lstrip("/")
            if re.search(rf"RewriteRule\s+\^{re.escape(slug)}/\?\$\s+", htaccess_raw, re.I):
                static_issues.append(f"CONFLICTING .htaccess 301 FOR RESTORED ROUTE: {leg}")

    zero_img_commercial = []
    bad_href_domains = []
    missing_assets = []
    empty_alt_list = []
    forbidden_hits = []
    wordcount_failures = []
    missing_upward_links = []
    seen_titles = {}
    seen_descs = {}
    inbound_map = {r: 0 for r, _ in routes_to_check}

    for route, expect_index in routes_to_check:
        fpath = route_to_dist_path(dist_dir, route)
        if not os.path.exists(fpath):
            static_issues.append(f"MISSING SNAPSHOT: {route} -> {fpath}")
            continue

        html = open(fpath, encoding="utf-8").read()
        head_8k = html[:8192]

        t_m = re.search(r"<title>([^<]*)</title>", head_8k, re.I)
        d_m = re.search(r'<meta\b[^>]*\bname=["\']description["\'][^>]*\bcontent=["\']([^"\']*)["\']', head_8k, re.I)
        if not d_m:
            d_m = re.search(r'<meta\b[^>]*\bcontent=["\']([^"\']*)["\'][^>]*\bname=["\']description["\']', head_8k, re.I)

        if not t_m or not t_m.group(1).strip():
            static_issues.append(f"TITLE MISSING/OUTSIDE 8KB HEAD: {route}")
        elif expect_index:
            title_val = t_m.group(1).strip()
            if title_val in seen_titles:
                static_issues.append(f"DUPLICATE TITLE ({route} vs {seen_titles[title_val]}): {title_val}")
            else:
                seen_titles[title_val] = route

        if not d_m or not d_m.group(1).strip():
            static_issues.append(f"META DESCRIPTION MISSING/OUTSIDE 8KB HEAD: {route}")
        elif expect_index:
            desc_val = d_m.group(1).strip()
            if desc_val in seen_descs:
                static_issues.append(f"DUPLICATE DESCRIPTION ({route} vs {seen_descs[desc_val]})")
            else:
                seen_descs[desc_val] = route

        if 'rel="canonical"' not in head_8k and "rel='canonical'" not in head_8k:
            static_issues.append(f"CANONICAL OUTSIDE 8KB HEAD: {route}")
        if not expect_index and not re.search(r'name=["\']robots["\'][^>]*content=["\']noindex', head_8k, re.I):
            static_issues.append(f"NOINDEX MISSING FROM EARLY HEAD: {route}")

        for fv in FORBIDDEN_VERTICAL_SLUGS:
            if fv in route.lower():
                forbidden_hits.append((route, f"forbidden-vertical-route:{fv}"))

        main_txt = extract_main_text(html)
        for pat in FORBIDDEN_CLAIM_PATTERNS:
            if pat.search(main_txt):
                forbidden_hits.append((route, f"forbidden-claim:{pat.pattern}"))

        wc_mode = is_programmatic_wordcount_target(route)
        if wc_mode and expect_index:
            wc = len(main_txt.split())
            min_wc = 400 if wc_mode == "tool" else 650
            if wc < min_wc:
                wordcount_failures.append((route, wc, min_wc))

        imgs = re.findall(r"<img\b([^>]+)>", html, re.I)
        if (
            len(imgs) == 0
            and expect_index
            and route not in ("/privacy-policy", "/terms-of-service")
            and not route.startswith("/tools")
        ):
            zero_img_commercial.append(route)
        for attrs in imgs:
            sm = re.search(r'src=["\']([^"\']+)["\']', attrs)
            am = re.search(r'alt=["\']([^"\']*)["\']', attrs)
            if sm:
                src = sm.group(1)
                if src.startswith("/"):
                    asset_fp = os.path.join(dist_dir, src.lstrip("/"))
                    if not os.path.exists(asset_fp):
                        missing_assets.append((route, src))
            if not am or not am.group(1).strip():
                empty_alt_list.append((route, sm.group(1) if sm else "?"))

        seen_in = set()
        upward_found = False
        for href in re.findall(r'<a\b[^>]*\bhref=["\']([^"\']+)["\']', html, re.I):
            if href.startswith("http") and "creativals.com" not in href:
                host = urlparse(href).netloc.lower().replace("www.", "")
                if host in disallowed_domains:
                    bad_href_domains.append((route, href))
            else:
                norm = href.split("#")[0].split("?")[0].replace("https://creativals.com", "")
                if norm and norm.startswith("/"):
                    if norm != "/" and norm.endswith("/"):
                        norm = norm[:-1]
                    if norm.startswith("/services/") or norm.startswith("/solutions/"):
                        upward_found = True
                    if norm in inbound_map and norm != route and norm not in seen_in:
                        inbound_map[norm] += 1
                        seen_in.add(norm)

        if any(route.startswith(p + "/") for p in ("/compare", "/guides", "/playbooks", "/glossary")) and not upward_found:
            missing_upward_links.append(route)

    low_inbound = [(u, c) for u, c in inbound_map.items() if c <= 1 and u not in expected_noindex]

    # 2. Playwright verification
    handler_cls = make_clean_handler(dist_dir)
    socketserver.TCPServer.allow_reuse_address = True
    server = socketserver.TCPServer(("127.0.0.1", args.port), handler_cls)
    th = threading.Thread(target=server.serve_forever, daemon=True)
    th.start()

    base = f"http://127.0.0.1:{args.port}"
    pw_results = {
        "console_errors": [],
        "page_errors": [],
        "hydration_errors": [],
        "routes": {},
        "home_metrics": {},
        "interactive": {},
        "template_samples": {},
    }

    def attach_error_listeners(pg, tag):
        def on_console(msg):
            if msg.type == "error":
                txt = msg.text
                pw_results["console_errors"].append(f"[{tag}] {txt}")
                if re.search(r"(#418|#423|#425|hydration)", txt, re.I):
                    pw_results["hydration_errors"].append(f"[{tag}] {txt}")

        def on_pageerr(err):
            txt = str(err)
            pw_results["page_errors"].append(f"[{tag}] {txt}")
            if re.search(r"(#418|#423|#425|hydration)", txt, re.I):
                pw_results["hydration_errors"].append(f"[{tag}] {txt}")

        pg.on("console", on_console)
        pg.on("pageerror", on_pageerr)

    try:
        with sync_playwright() as p:
            browser = p.chromium.launch(headless=True)
            d_ctx = browser.new_context(viewport={"width": 1440, "height": 900}, device_scale_factor=1)
            page = d_ctx.new_page()
            attach_error_listeners(page, "DESKTOP")

            # A. Homepage inspection
            page.goto(f"{base}/", wait_until="networkidle")
            page.wait_for_timeout(350)
            page.screenshot(path=os.path.join(out_dir, "new_home_desktop_atf.png"), full_page=False)
            for pct in (0.25, 0.5, 0.75, 1.0):
                page.evaluate(f"window.scrollTo(0, document.body.scrollHeight * {pct})")
                page.wait_for_timeout(200)
            page.evaluate("window.scrollTo(0, 0)")
            page.wait_for_timeout(200)
            page.screenshot(path=os.path.join(out_dir, "new_home_desktop_full.png"), full_page=True)
            pw_results["home_metrics"] = page.evaluate("""() => {
                const imgs = [...document.querySelectorAll('img')];
                const brokenImgs = imgs.filter(i => i.complete && i.naturalWidth === 0).map(i => i.src);
                const h1 = document.querySelector('h1');
                const hero = document.querySelector('#top');
                const alts = [...document.querySelectorAll('link[rel="alternate"][hreflang]')].map(l => l.hreflang + ':' + l.href);
                return {
                    docH: document.documentElement.scrollHeight,
                    heroH: hero ? hero.getBoundingClientRect().height : 0,
                    ovf: Math.max(0, document.documentElement.scrollWidth - window.innerWidth),
                    h1Text: h1 ? h1.innerText.replace(/\\s+/g, ' ').trim() : '',
                    imgCount: imgs.length,
                    brokenImgs,
                    hreflangs: alts,
                };
            }""")

            # Hero switcher + SEO & GEO tab
            page.get_by_role("button", name="Lady Fauzia · Shopify").click()
            page.wait_for_timeout(150)
            pw_results["interactive"]["hero_project_switch_lady_fauzia"] = "ladyfauzia.com" in page.locator("#top").inner_text()
            page.get_by_role("tab", name="SEO & GEO").click()
            page.wait_for_timeout(150)
            pw_results["interactive"]["hero_tab_seo"] = "AI VISIBILITY" in page.locator("#top").inner_text().upper()

            # Custom 404 page
            resp_404 = page.goto(f"{base}/non-existent-page-verify-404", wait_until="networkidle")
            pw_results["interactive"]["branded_404_check"] = {
                "status": resp_404.status if resp_404 else None,
                "has_creativals_brand": "CREATIVALS" in page.content().upper(),
                "text_len": len(page.locator("body").inner_text().strip()),
                "robots_meta_count": page.locator('meta[name="robots"]').count(),
            }

            # B. Core 5 Country Hubs + any Batch 5 Country Hubs present
            present_countries = [c for c in CORE_COUNTRY_HUBS + NEW_COUNTRY_HUBS if f"/{c}" in indexable_set]
            for cc in present_countries:
                page.goto(f"{base}/{cc}", wait_until="networkidle")
                page.wait_for_timeout(200)
                metrics = inspect_route_metrics(page)
                if cc == "fl":
                    metrics["hasInvalidEnFLHreflang"] = any(h.lower() == "en-fl" for h in metrics["hreflangs"])
                pw_results["routes"][f"/{cc}"] = metrics

            # /uk -> localStorage -> /pricing GBP persistence
            page.goto(f"{base}/uk", wait_until="networkidle")
            page.wait_for_timeout(150)
            stored_after_uk = page.evaluate("() => localStorage.getItem('cx_market_pref')")
            page.get_by_role("link", name="View Scopes & Pricing →").click()
            active_tab = page.locator('[role="tab"][aria-selected="true"]')
            active_tab.wait_for(state="visible", timeout=5000)
            active_tab_label = active_tab.inner_text()
            pricing_audit = page.evaluate("""() => {
                const headings = [...document.querySelectorAll('h1,h2,h3,h4')].map(h => parseInt(h.tagName.slice(1), 10));
                let skipFound = false;
                for (let i = 1; i < headings.length; i++) {
                    if (headings[i] - headings[i - 1] > 1) skipFound = true;
                }
                const realWorkCount = (document.body.innerText.match(/Real client work/gi) || []).length;
                const shippedScopesCount = (document.body.innerText.match(/Shipped across scopes/gi) || []).length;
                return { headingLevels: headings, headingSkip: skipFound, realWorkCount, shippedScopesCount };
            }""")
            pw_results["interactive"]["uk_pricing_persisted"] = (stored_after_uk == "uk") and ("GBP" in active_tab_label.upper())
            pw_results["interactive"]["pricing_audit"] = pricing_audit

            # Portfolio 7-category filter
            page.goto(f"{base}/case-studies?category=Branding+%26+Graphic+Design", wait_until="networkidle")
            page.wait_for_timeout(200)
            pw_results["interactive"]["portfolio_branding_filter"] = page.evaluate("""() => {
                const tabs = [...document.querySelectorAll('[role="tab"]')];
                const active = tabs.find(t => t.getAttribute('aria-selected') === 'true');
                const broken = [...document.querySelectorAll('img')].filter(i => i.complete && i.naturalWidth === 0).length;
                return {
                    tabCount: tabs.length,
                    activeCategory: active ? active.innerText.trim() : null,
                    brokenImgs: broken,
                    textHasBranding: document.body.innerText.toUpperCase().includes('BRANDING & GRAPHIC DESIGN'),
                };
            }""")

            # C. Key Core Routes + Batch 1 New Services/Industries/Legacy/Strategic (when present)
            key_routes = [
                "/services", "/clients", "/clients/ansera", "/clients/the-hydi-calendar",
                "/digital-marketing-agency-hyderabad", "/seo-company-hyderabad",
                "/website-development-company-hyderabad", "/blog",
                "/blog/shopify-vs-woocommerce-conversion-breakdown",
                "/results", "/industries", "/approach", "/about-us", "/privacy-policy",
                "/contact", "/join-us", "/case-studies/teak-studio",
            ]
            for extra_r in (
                BATCH1_NEW_SERVICES
                + BATCH1_NEW_INDUSTRIES
                + BATCH1_STRATEGIC_LOCATIONS[:3]
                + LEGACY_RESTORATION_ROUTES[:4]
            ):
                if extra_r in indexable_set and extra_r not in key_routes:
                    key_routes.append(extra_r)

            for path in key_routes:
                resp = page.goto(f"{base}{path}", wait_until="networkidle")
                page.wait_for_timeout(150)
                m = inspect_route_metrics(page)
                m["status"] = resp.status if resp else None
                pw_results["routes"][path] = m

            # D. Interactive /clients, /contact, /join-us
            page.goto(f"{base}/clients", wait_until="networkidle")
            page.wait_for_timeout(150)
            initial_cards = page.locator("#root a[href^='/clients/']").count()
            us_btn = page.get_by_role("button", name="USA", exact=True)
            if us_btn.count() > 0:
                us_btn.click()
                page.wait_for_timeout(150)
            us_cards = page.locator("#root a[href^='/clients/']").count()
            pw_results["interactive"]["clients_filter_us"] = {"initial": initial_cards, "after_us": us_cards}

            page.goto(f"{base}/contact", wait_until="networkidle")
            page.wait_for_timeout(150)
            page.locator("form button[type='submit']").first.click()
            page.wait_for_timeout(150)
            pw_results["interactive"]["contact_form"] = page.evaluate("""() => {
                const urlInput = document.querySelector('#ct-business');
                return {
                    forms: document.querySelectorAll('form').length,
                    inputs: document.querySelectorAll('form input, form textarea, form select').length,
                    hasSubmit: [...document.querySelectorAll('form button[type="submit"]')].some(b => !b.disabled),
                    validationAlerts: document.querySelectorAll('[aria-invalid="true"]').length,
                    urlRequired: urlInput ? urlInput.hasAttribute('required') : null,
                    urlAriaInvalidOnEmptySubmit: urlInput ? urlInput.getAttribute('aria-invalid') : null,
                    hasSlaCopy: document.body.innerText.includes('2 business hours'),
                    hasHelloMail: document.body.innerHTML.includes('hello@creativals.com'),
                    hasCareersLeak: document.body.innerText.includes('careers@creativals.com'),
                };
            }""")

            page.goto(f"{base}/join-us", wait_until="networkidle")
            page.wait_for_timeout(150)
            pw_results["interactive"]["join_us_separation"] = page.evaluate("""() => ({
                hasCareersForm: document.querySelectorAll('form[data-qa="careers-apply-form"]').length === 1,
                hasCareersTrack: document.querySelectorAll('[data-track-funnel="careers"]').length >= 1,
                hasCommercialSalesForm: document.querySelectorAll('[data-track-funnel="sales"]').length > 0,
            })""")

            # E. Batch 2-5 Template Family Samples (Desktop)
            sample_families = {
                "tools": pick_samples(sitemap_locs_paths := [r for r, _ in indexable_routes], "/tools", args.sample_size, PRIORITY_TOOL_SLUGS),
                "solutions": pick_samples(sitemap_locs_paths, "/solutions", args.sample_size),
                "guides": pick_samples(sitemap_locs_paths, "/guides", args.sample_size),
                "compare": pick_samples(sitemap_locs_paths, "/compare", args.sample_size),
                "playbooks": pick_samples(sitemap_locs_paths, "/playbooks", args.sample_size),
                "glossary": pick_samples(sitemap_locs_paths, "/glossary", args.sample_size),
                "locations": pick_samples(sitemap_locs_paths, "/locations", args.sample_size),
            }
            for hub in COLLECTION_HUBS:
                if hub in indexable_set:
                    resp = page.goto(f"{base}{hub}", wait_until="networkidle")
                    page.wait_for_timeout(150)
                    m = inspect_route_metrics(page)
                    m["status"] = resp.status if resp else None
                    pw_results["template_samples"][hub] = m

            for fam, routes in sample_families.items():
                for r in routes:
                    resp = page.goto(f"{base}{r}", wait_until="networkidle")
                    page.wait_for_timeout(150)
                    m = inspect_route_metrics(page)
                    m["status"] = resp.status if resp else None
                    if fam == "tools":
                        m["tool_interactivity"] = test_tool_interactivity(page)
                    pw_results["template_samples"][r] = m

            # F. Mobile (390x844) checks
            m_ctx = browser.new_context(viewport={"width": 390, "height": 844}, device_scale_factor=1, is_mobile=True)
            mpage = m_ctx.new_page()
            attach_error_listeners(mpage, "MOBILE")

            mpage.goto(f"{base}/", wait_until="networkidle")
            mpage.wait_for_timeout(250)
            mpage.screenshot(path=os.path.join(out_dir, "new_home_mobile_atf.png"), full_page=False)
            pw_results["mobile_home"] = mpage.evaluate("""() => ({
                docH: document.documentElement.scrollHeight,
                heroH: document.querySelector('#top')?.getBoundingClientRect().height || 0,
                ovf: Math.max(0, document.documentElement.scrollWidth - window.innerWidth),
                brokenImgs: [...document.querySelectorAll('img')].filter(i => i.complete && i.naturalWidth === 0).length,
            })""")

            mpage.locator('button[aria-label="Toggle menu"]').click()
            mpage.wait_for_timeout(150)
            # Redesigned header: the burger opens a full-screen menu (`.hd.is-menu` + `#nav`);
            # the audit CTA lives in the header bar itself (`.hd-cta`), not inside a drawer.
            pw_results["interactive"]["mobile_menu_cta"] = mpage.evaluate("""() => {
                const hd = document.querySelector('header.hd');
                const nav = document.getElementById('nav');
                const vis = (el) => { if (!el) return false; const r = el.getBoundingClientRect(); const cs = getComputedStyle(el); return r.width > 0 && r.height > 0 && cs.visibility !== 'hidden' && cs.display !== 'none'; };
                const links = nav ? [...nav.querySelectorAll('a')].filter(vis) : [];
                const cta = document.querySelector('header.hd a.hd-cta');
                return {
                    found: Boolean(hd && nav),
                    menuOpen: Boolean(hd && hd.classList.contains('is-menu')),
                    visibleNavLinks: links.length,
                    hasPricingLink: links.some(a => a.getAttribute('href') === '/pricing'),
                    ctaVisible: vis(cta),
                    ctaHref: cta ? cta.getAttribute('href') : null,
                    ctaText: cta ? cta.innerText.trim() : null,
                };
            }""")

            mobile_routes = ["/in", "/us", "/uk", "/ca", "/ae", "/clients", "/pricing", "/case-studies", "/contact"]
            for c in NEW_COUNTRY_HUBS:
                if f"/{c}" in indexable_set:
                    mobile_routes.append(f"/{c}")
            for fam, routes in sample_families.items():
                mobile_routes.extend(routes[:2])
            for leg in LEGACY_RESTORATION_ROUTES[:2]:
                if leg in indexable_set:
                    mobile_routes.append(leg)
            for sl in BATCH1_STRATEGIC_LOCATIONS[:2]:
                if sl in indexable_set:
                    mobile_routes.append(sl)

            for mp in mobile_routes:
                mpage.goto(f"{base}{mp}", wait_until="networkidle")
                mpage.wait_for_timeout(120)
                pw_results["routes"][f"MOBILE:{mp}"] = mpage.evaluate("""() => ({
                    ovf: Math.max(0, document.documentElement.scrollWidth - window.innerWidth),
                    brokenImgs: [...document.querySelectorAll('img')].filter(i => i.complete && i.naturalWidth === 0).length,
                    tableOverflows: [...document.querySelectorAll('table')].filter(t => t.getBoundingClientRect().width > window.innerWidth + 1).length,
                })""")

            browser.close()
    finally:
        server.shutdown()

    # Evaluate pass/fail gates
    failures = []
    if static_issues:
        failures.append(f"static_issues ({len(static_issues)}): {static_issues[:5]}")
    if bad_href_domains:
        failures.append(f"disallowed_outbound_domains ({len(bad_href_domains)}): {bad_href_domains[:5]}")
    if missing_assets:
        failures.append(f"missing_local_assets ({len(missing_assets)}): {missing_assets[:5]}")
    if forbidden_hits:
        failures.append(f"forbidden_hits ({len(forbidden_hits)}): {forbidden_hits[:5]}")
    if wordcount_failures:
        failures.append(f"wordcount_failures ({len(wordcount_failures)}): {wordcount_failures[:5]}")
    if missing_upward_links:
        failures.append(f"missing_upward_links ({len(missing_upward_links)}): {missing_upward_links[:5]}")
    if pw_results["console_errors"]:
        failures.append(f"console_errors ({len(pw_results['console_errors'])})")
    if pw_results["page_errors"]:
        failures.append(f"page_errors ({len(pw_results['page_errors'])})")
    if pw_results["hydration_errors"]:
        failures.append(f"hydration_errors ({len(pw_results['hydration_errors'])})")

    hm = pw_results["home_metrics"]
    if hm.get("ovf", 0) > 0 or hm.get("brokenImgs"):
        failures.append(f"home_desktop_fail: ovf={hm.get('ovf')} broken={hm.get('brokenImgs')}")
    if pw_results["mobile_home"].get("ovf", 0) > 0 or pw_results["mobile_home"].get("brokenImgs", 0) > 0:
        failures.append(f"home_mobile_fail: {pw_results['mobile_home']}")

    b404 = pw_results["interactive"].get("branded_404_check", {})
    if b404.get("status") != 404 or b404.get("robots_meta_count") != 1:
        failures.append(f"404_check_fail: {b404}")

    if not pw_results["interactive"].get("uk_pricing_persisted"):
        failures.append("uk_pricing_persisted failed")
    if not pw_results["interactive"].get("hero_project_switch_lady_fauzia"):
        failures.append("hero_project_switch_lady_fauzia failed")
    if not pw_results["interactive"].get("hero_tab_seo"):
        failures.append("hero_tab_seo failed")
    ju = pw_results["interactive"].get("join_us_separation", {})
    if not ju.get("hasCareersForm") or not ju.get("hasCareersTrack") or ju.get("hasCommercialSalesForm"):
        failures.append(f"join_us_separation_fail: {ju}")
    mmc = pw_results["interactive"].get("mobile_menu_cta", {})
    if not (mmc.get("found") and mmc.get("menuOpen") and mmc.get("hasPricingLink") and mmc.get("ctaVisible") and mmc.get("ctaHref") == "/contact#audit-form"):
        failures.append(f"mobile_menu_cta_fail: {mmc}")
    cf = pw_results["interactive"].get("contact_form", {})
    if cf.get("urlRequired") is not False or cf.get("hasCareersLeak"):
        failures.append(f"contact_form_fail: {cf}")

    for r, m in list(pw_results["routes"].items()) + list(pw_results["template_samples"].items()):
        if r.startswith("MOBILE:"):
            if m.get("ovf", 0) > 0 or m.get("brokenImgs", 0) > 0 or m.get("tableOverflows", 0) > 0:
                failures.append(f"{r} layout/img failure: {m}")
            continue
        if m.get("status") not in (None, 200):
            failures.append(f"{r} HTTP {m.get('status')}")
        if m.get("ovf", 0) > 0 or m.get("broken", 0) > 0 or m.get("h1Count", 1) != 1 or m.get("schemaErrors"):
            failures.append(f"{r} audit failure: ovf={m.get('ovf')} broken={m.get('broken')} h1={m.get('h1Count')} schemaErr={m.get('schemaErrors')}")
        if r.startswith("/tools/") and m.get("tool_interactivity"):
            ti = m["tool_interactivity"]
            if not ti.get("interactiveFound") or not ti.get("updated") or ti.get("hasNanOrUndefined"):
                failures.append(f"{r} tool interactivity failure: {ti}")
        if r.startswith("/solutions/") and not ({"Service", "FAQPage", "BreadcrumbList"} <= set(m.get("schemaTypes", []))):
            failures.append(f"{r} missing Service/FAQPage/BreadcrumbList JSON-LD: {m.get('schemaTypes')}")
        if r.startswith("/glossary/") and "DefinedTerm" not in m.get("schemaTypes", []):
            failures.append(f"{r} missing DefinedTerm JSON-LD: {m.get('schemaTypes')}")
        if r.startswith("/tools/") and "WebApplication" not in m.get("schemaTypes", []):
            failures.append(f"{r} missing WebApplication JSON-LD: {m.get('schemaTypes')}")
        if (r.startswith("/locations/") or r in BATCH1_STRATEGIC_LOCATIONS or r in {f"/{c}" for c in CORE_COUNTRY_HUBS + NEW_COUNTRY_HUBS}) and not (
            {"ProfessionalService", "FAQPage", "BreadcrumbList"} <= set(m.get("schemaTypes", []))
        ):
            failures.append(f"{r} missing ProfessionalService/FAQPage/BreadcrumbList JSON-LD: {m.get('schemaTypes')}")
        if (r.startswith("/locations/") or r in BATCH1_STRATEGIC_LOCATIONS or r in {f"/{c}" for c in NEW_COUNTRY_HUBS}) and not m.get("hasKondapurDisclosure"):
            failures.append(f"{r} missing Kondapur HQ disclosure")
        if r == "/fl" and m.get("hasInvalidEnFLHreflang"):
            failures.append("/fl unexpectedly emitted en-FL hreflang")

    report_path = os.path.join(out_dir, "transformed_build_qa_report.json")
    with open(report_path, "w", encoding="utf-8") as f:
        json.dump(
            {
                "sitemap_type": sitemap_info["sitemap_type"],
                "child_sitemaps": sitemap_info["child_sitemaps"],
                "sitemap_url_count": len(sitemap_locs),
                "robots_404_count": robots_404_count,
                "static_issues": static_issues,
                "zero_img_commercial": zero_img_commercial,
                "bad_href_domains": bad_href_domains,
                "missing_assets": missing_assets,
                "empty_alt_count": len(empty_alt_list),
                "forbidden_hits": forbidden_hits,
                "wordcount_failures": wordcount_failures,
                "missing_upward_links": missing_upward_links,
                "low_inbound": low_inbound,
                "failures": failures,
                "playwright": pw_results,
            },
            f,
            indent=2,
        )

    print(f"Sitemap type: {sitemap_info['sitemap_type']} | Child sitemaps: {len(sitemap_info['child_sitemaps'])} | URLs: {len(sitemap_locs)}")
    print(f"Static issues: {len(static_issues)} | Forbidden hits: {len(forbidden_hits)} | Wordcount failures: {len(wordcount_failures)}")
    print(f"Console errors: {len(pw_results['console_errors'])} | Page errors: {len(pw_results['page_errors'])} | Hydration errors: {len(pw_results['hydration_errors'])}")
    print(f"Report written to: {report_path}")
    if failures:
        print("FAILURES:")
        for fail in failures:
            print("  -", fail)
        sys.exit(1)
    print("ALL QA CHECKS PASSED")


if __name__ == "__main__":
    main()
