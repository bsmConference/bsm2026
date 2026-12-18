#!/usr/bin/env python3
"""Rebuild abstracts.js from the BSM abstract book PDF.

Usage:  python3 tools/build_abstracts.py BSM_Abstract_Book.pdf abstracts.js
Needs:  pdftotext (poppler-utils).

How it works: pdftotext -bbox-layout gives every text line with its position. Lines are read
left column first, then right column (top to bottom), which avoids the column mix-ups of plain
pdftotext. The text is then split at each "CODE | Title" heading into title, authors,
affiliations and labelled sections (Introduction/Methods/Results/Conclusion...).
"""
import html, json, re, subprocess, sys, tempfile, os

pdf, out_js = sys.argv[1], sys.argv[2]
with tempfile.TemporaryDirectory() as td:
    bbox = os.path.join(td, "bbox.html")
    subprocess.run(["pdftotext", "-bbox-layout", pdf, bbox], check=True)
    src = open(bbox, encoding="utf-8").read()

pages_txt = []
for pg in re.split(r"<page ", src)[1:]:
    mid = float(re.search(r'width="([\d.]+)"', pg).group(1)) / 2
    L, R, F = [], [], []
    for lm in re.finditer(r'<line xMin="([\d.]+)" yMin="([\d.]+)" xMax="([\d.]+)" yMax="([\d.]+)">(.*?)</line>', pg, re.S):
        x0, y0, x1, y1 = map(float, lm.groups()[:4])
        txt, px = "", None
        for wx0, wx1, w in re.findall(r'<word xMin="([\d.]+)" yMin="[\d.]+" xMax="([\d.]+)" yMax="[\d.]+">(.*?)</word>', lm.group(5)):
            w = html.unescape(w); wx0, wx1 = float(wx0), float(wx1)
            txt = w if px is None else (txt + ("" if wx0 - px < 0.8 else " ") + w)
            px = wx1
        (L if x1 <= mid + 8 else R if x0 >= mid - 8 else F).append((y0, x0, txt))
    col = lambda a: [t for _, _, t in sorted(a)]
    pages_txt.append("\n".join(col(F) + col(L) + col(R)))
pages = pages_txt

HDR = re.compile(r"^([A-Z]{2,4}-[A-Z]{1,3}\d{2,3})\s*\|\s*(.*)$")
NOISE = [
    re.compile(r"^BANGLADESH SOCIETY OF MICROBIOLOGISTS$", re.I),
    re.compile(r"^40TH ANNUAL INTERNATIONAL CONFERENCE \| 2026$"),
    re.compile(r"^BSM 40TH ANNUAL INTERNATIONAL CONFERENCE • DHAKA, BANGLADESH"),
    re.compile(r"^\|$"),
    re.compile(r"^(ORAL PRESENTATION|SHORT ORAL PRESENTATION|FLASH TALKS?|POSTER PRESENTATIONS?|PHARMA FLASH TALKS?|SCIENTIFIC ABSTRACTS|"
               r"MICROBIOLOGY FOR SUSTAINABLE GREEN ECONOMY AND GLOBAL HEALTH)$", re.I),
    re.compile(r"^\d{1,2} DECEMBER 2026 • "),                      # page numbers / stray superscripts
    re.compile(r"^[A-Z][^|:]{5,90}\((AMS|CBL|IVP|MES|MFA|MGS|MOC|OHM|PIB)\)$"),  # theme headings
]
STOP = re.compile(r"Life Member List")
LABEL = re.compile(r"^(Introduction|Background|Objectives?|Aims?|Purpose|Methods?|Methodology|Materials and [Mm]ethods|"
                   r"Results?|Findings|Discussion|Conclusions?|Keywords?|Key words|Significance)\s*:\s*", re.I)
AUTHOR = re.compile(r"[a-z\.]\d{1,2}(,\d)*\*?(,|\s|$)|\*")

recs, cur, stop = [], None, False
for pno, page in enumerate(pages, start=1):
    for line in page.split("\n"):
        s = line.strip()
        if STOP.search(s):
            stop = True; break
        if not s or any(n.search(s) for n in NOISE) or (s.isdigit() and int(s) >= 20):   # page numbers
            continue
        m = HDR.match(s)
        if m:
            cur = {"code": m.group(1), "page": pno, "lines": [m.group(2)]}
            recs.append(cur)
        elif cur:
            cur["lines"].append(s)
    if stop:
        break

def join(lines):
    out = ""
    for l in lines:
        if not out: out = l
        elif out.endswith("-") and not out.endswith(" -"): out += l
        else: out += " " + l
    return re.sub(r"\s+", " ", out).strip()

# abstracts written as one paragraph (no Introduction/Methods labels): first words of the text
UNSTRUCT = {"AMS-P37": "Multidrug-resistant Acinetobacter", "IVP-P04": "Healthcare-associated infections",
            "MFA-P11": "Microplastics in aquaculture"}
result, warn = {}, []
for r in recs:
    L = r["lines"]
    bi = next((i for i, l in enumerate(L) if LABEL.match(l)), None)
    if bi is None and r["code"] in UNSTRUCT:
        bi = next(i for i, l in enumerate(L) if l.startswith(UNSTRUCT[r["code"]]))
    front, body = (L[:bi], L[bi:]) if bi is not None else (L, [])
    ai = next((i for i, l in enumerate(front) if i > 0 and AUTHOR.search(l)), None)
    if ai is None:
        ai = min(len(front), 2) if len(front) > 2 else 1
        warn.append(r["code"] + " (no author marker)")
    title = join(front[:ai])
    # authors run until the first affiliation line: "1Department ...", a lone superscript "1", or "*Corresponding"
    AFF = re.compile(r"^(\d{1,2}(,\d{1,2})*\s*\*?)(?=[A-Z(]|$)|^[*#]\s*[A-Z]")
    rest = front[ai:]
    fi = next((i for i, l in enumerate(rest) if i > 0 and AFF.match(l)), None)
    if fi is None:   # single affiliation without number: guess at first institution-looking line
        fi = next((i for i, l in enumerate(rest) if i > 0 and re.match(r"^(Department|Dept|Institute|Centre|Center|Faculty|School|Division|Laboratory|International|National|University|College|Bangladesh|[A-Z][a-z]+ (University|Institute|College))", l)), len(rest))
    authors = join(rest[:fi])
    affs, curaff = [], None
    for l in rest[fi:]:
        m = re.match(r"^(\d{1,2}(?:,\d{1,2})*|[*#])\s*(.*)$", l)
        if m and (m.group(2) == "" or m.group(2)[:1].isupper() or m.group(2)[:1] == "("):
            curaff = [m.group(1), [m.group(2)] if m.group(2) else []]; affs.append(curaff)
        elif curaff is None:
            curaff = ["", [l]]; affs.append(curaff)
        else:
            curaff[1].append(l)
    affs = [[n, join(ls)] for n, ls in affs if ls]
    people = authors
    # sections: split body at labels
    secs, curlab, buf = [], "", []
    for l in body:
        m = LABEL.match(l)
        if m:
            if buf or curlab: secs.append([curlab, join(buf)])
            curlab, buf = m.group(1).capitalize(), [l[m.end():]]
        else:
            buf.append(l)
    if buf or curlab: secs.append([curlab, join(buf)])
    if not secs: warn.append(r["code"] + " (no sections)")
    if r["code"] in result: warn.append(r["code"] + " (duplicate)")
    result[r["code"]] = {"t": title, "a": people, "f": affs, "s": secs, "p": r["page"]}


THEMES = {"AMS": "Antimicrobial Resistance and Stewardship", "IVP": "Infectious Diseases, Vaccines and Infection Prevention",
          "MES": "Microbes for Environmental Sustainability", "MFA": "Microbes in Food and Agriculture",
          "PIB": "Pharmaceutical and Industrial Biotechnology", "MGS": "Microbial Genomics, Metagenomics and Systems Biology",
          "OHM": "One Health and Microbiome", "CBL": "Cancer Biology",
          "MOC": "Microbial Genomics, Metagenomics and Systems Biology; One Health and Microbiomes; Cancer Biology"}
KINDS = {"O": "Oral presentation", "F": "Flash talk", "PF": "Short oral presentation", "P": "Poster"}
with open(out_js, "w", encoding="utf-8") as f:
    f.write("/* Generated from the BSM 2026 abstract book (tools/build_abstracts.py). p = PDF page in abstract-book.pdf */\n")
    f.write("window.ABSTRACT_META=" + json.dumps({"themes": THEMES, "kinds": KINDS}, ensure_ascii=False) + ";\n")
    f.write("window.ABSTRACTS=" + json.dumps(result, ensure_ascii=False, separators=(",", ":")) + ";\n")
print(len(result), "abstracts written to", out_js, "|", len(warn), "warnings")
for w in warn: print("  ", w)
