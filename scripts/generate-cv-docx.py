"""Generate ATS-friendly single-column DOCX resumes (EN & ID) from data/cv-full*.json."""
from __future__ import annotations

import json
import re
from pathlib import Path
import xml.etree.ElementTree as ET
from zipfile import ZIP_DEFLATED, ZipFile

W_NS = 'http://schemas.openxmlformats.org/wordprocessingml/2006/main'
XML_NS = 'http://www.w3.org/XML/1998/namespace'

HEADINGS = {
    'en': [
        'PROFESSIONAL SUMMARY',
        'WORK EXPERIENCE',
        'PROJECT EXPERIENCE & AI ENGINEERING R&D',
        'TECHNICAL SKILLS',
        'EDUCATION, ORGANIZATIONS & CERTIFICATIONS',
    ],
    'id': [
        'RINGKASAN PROFESIONAL',
        'PENGALAMAN KERJA',
        'PENGALAMAN PROYEK & R&D AI ENGINEERING',
        'KEAHLIAN TEKNIS',
        'PENDIDIKAN, ORGANISASI & SERTIFIKASI',
    ],
}

ENTRY_DATE_REGEX = re.compile(
    r'(?:January|February|March|April|May|June|July|August|September|October|November|December|'
    r'Januari|Februari|Maret|Mei|Juni|Juli|Agustus|Oktober|Desember|2026)'
)
SEPARATE_DATE_REGEX = re.compile(
    r'(?<=[a-zA-Z)])(?=(?:January|February|March|April|May|June|July|August|September|October|November|December|'
    r'Januari|Februari|Maret|Mei|Juni|Juli|Agustus|Oktober|Desember) \d{4}|2026$)'
)

DOC_PREFIX = (
    '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'
    '<w:document xmlns:wpc="http://schemas.microsoft.com/office/word/2010/wordprocessingCanvas" '
    'xmlns:mo="http://schemas.microsoft.com/office/mac/office/2008/main" '
    'xmlns:mc="http://schemas.openxmlformats.org/markup-compatibility/2006" '
    'xmlns:mv="urn:schemas-microsoft-com:mac:vml" '
    'xmlns:o="urn:schemas-microsoft-com:office:office" '
    'xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" '
    'xmlns:m="http://schemas.openxmlformats.org/officeDocument/2006/math" '
    'xmlns:v="urn:schemas-microsoft-com:vml" '
    'xmlns:wp14="http://schemas.microsoft.com/office/word/2010/wordprocessingDrawing" '
    'xmlns:wp="http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing" '
    'xmlns:w10="urn:schemas-microsoft-com:office:word" '
    f'xmlns:w="{W_NS}" '
    'xmlns:w14="http://schemas.microsoft.com/office/word/2010/wordprocessingWordml" '
    'xmlns:wpg="http://schemas.microsoft.com/office/word/2010/wordprocessingGroup" '
    'xmlns:wpi="http://schemas.microsoft.com/office/word/2010/wordprocessingInk" '
    'xmlns:wne="http://schemas.microsoft.com/office/word/2006/wordml" '
    'xmlns:wps="http://schemas.microsoft.com/office/word/2010/wordprocessingShape" '
    'mc:Ignorable="w14 wp14">'
)


def w_tag(name: str) -> str:
    return f'{{{W_NS}}}{name}'


def make_run(
    text: str,
    *,
    bold: bool = False,
    italic: bool = False,
    color: str | None = None,
    sz: int = 19,
) -> ET.Element:
    run = ET.Element(w_tag('r'))
    r_pr = ET.SubElement(run, w_tag('rPr'))
    if bold:
        ET.SubElement(r_pr, w_tag('b'))
    if italic:
        ET.SubElement(r_pr, w_tag('i'))
    if color:
        ET.SubElement(r_pr, w_tag('color'), {w_tag('val'): color})
    ET.SubElement(r_pr, w_tag('sz'), {w_tag('val'): str(sz)})
    t_el = ET.SubElement(run, w_tag('t'))
    if text.startswith(' ') or text.endswith(' '):
        t_el.set(f'{{{XML_NS}}}space', 'preserve')
    t_el.text = text
    return run


def make_tab_run(*, italic: bool = True, color: str = '475569', sz: int = 19) -> ET.Element:
    run = ET.Element(w_tag('r'))
    r_pr = ET.SubElement(run, w_tag('rPr'))
    if italic:
        ET.SubElement(r_pr, w_tag('i'))
    ET.SubElement(r_pr, w_tag('color'), {w_tag('val'): color})
    ET.SubElement(r_pr, w_tag('sz'), {w_tag('val'): str(sz)})
    ET.SubElement(run, w_tag('tab'))
    return run


def build_document_xml(items: list[dict], lang: str, sect_pr: ET.Element) -> bytes:
    ET.register_namespace('w', W_NS)
    body = ET.Element(w_tag('body'))
    headings = set(HEADINGS[lang])
    skills_heading = HEADINGS[lang][3]
    summary_heading = HEADINGS[lang][0]
    current_heading = ''

    for idx, item in enumerate(items):
        text = item['text']
        bullet = bool(item.get('bullet'))
        p = ET.Element(w_tag('p'))
        p_pr = ET.SubElement(p, w_tag('pPr'))

        if idx == 0:
            ET.SubElement(p_pr, w_tag('spacing'), {w_tag('before'): '0', w_tag('after'): '20'})
            ET.SubElement(p_pr, w_tag('jc'), {w_tag('val'): 'left'})
            p.append(make_run(text, bold=True, color='0F172A', sz=40))
        elif idx == 1:
            ET.SubElement(p_pr, w_tag('spacing'), {w_tag('before'): '0', w_tag('after'): '40'})
            p.append(make_run(text, bold=True, color='1E40AF', sz=22))
        elif idx == 2:
            ET.SubElement(p_pr, w_tag('spacing'), {w_tag('before'): '0', w_tag('after'): '80'})
            bdr = ET.SubElement(p_pr, w_tag('pBdr'))
            ET.SubElement(
                bdr,
                w_tag('bottom'),
                {w_tag('val'): 'single', w_tag('sz'): '4', w_tag('space'): '2', w_tag('color'): 'CBD5E1'},
            )
            p.append(make_run(text, color='475569', sz=19))
        elif not bullet and text in headings:
            current_heading = text
            ET.SubElement(p_pr, w_tag('keepNext'))
            ET.SubElement(p_pr, w_tag('spacing'), {w_tag('before'): '180', w_tag('after'): '80'})
            bdr = ET.SubElement(p_pr, w_tag('pBdr'))
            ET.SubElement(
                bdr,
                w_tag('bottom'),
                {w_tag('val'): 'single', w_tag('sz'): '6', w_tag('space'): '2', w_tag('color'): '1E40AF'},
            )
            p.append(make_run(text, bold=True, color='1E40AF', sz=22))
        elif not bullet and current_heading == summary_heading:
            ET.SubElement(p_pr, w_tag('spacing'), {w_tag('after'): '60'})
            p.append(make_run(text, color='1E293B', sz=19))
        elif not bullet and current_heading == skills_heading:
            ET.SubElement(
                p_pr,
                w_tag('spacing'),
                {w_tag('before'): '20', w_tag('after'): '40', w_tag('line'): '269', w_tag('lineRule'): 'auto'},
            )
            if ': ' in text:
                label, rest = text.split(': ', 1)
                p.append(make_run(f'{label}: ', bold=True, color='0F172A', sz=19))
                p.append(make_run(rest, color='1E293B', sz=19))
            else:
                p.append(make_run(text, color='1E293B', sz=19))
        elif not bullet and ENTRY_DATE_REGEX.search(text):
            ET.SubElement(p_pr, w_tag('keepNext'))
            tabs = ET.SubElement(p_pr, w_tag('tabs'))
            ET.SubElement(tabs, w_tag('tab'), {w_tag('pos'): '10512', w_tag('val'): 'right'})
            ET.SubElement(p_pr, w_tag('spacing'), {w_tag('before'): '100', w_tag('after'): '20'})
            parts = SEPARATE_DATE_REGEX.split(text, maxsplit=1)
            left = parts[0].strip()
            right = parts[1].strip() if len(parts) > 1 else ''
            if ' — ' in left:
                role, org = left.split(' — ', 1)
                p.append(make_run(role, bold=True, color='0F172A', sz=21))
                p.append(make_run(' — ', color='475569', sz=21))
                p.append(make_run(org, bold=True, color='1E40AF', sz=21))
            else:
                p.append(make_run(left, bold=True, color='0F172A', sz=21))
            if right:
                p.append(make_tab_run(italic=True, color='475569', sz=19))
                p.append(make_run(right, italic=True, color='475569', sz=19))
        elif bullet:
            ET.SubElement(p_pr, w_tag('pStyle'), {w_tag('val'): 'ListBullet'})
            ET.SubElement(
                p_pr,
                w_tag('spacing'),
                {w_tag('before'): '10', w_tag('after'): '30', w_tag('line'): '264', w_tag('lineRule'): 'auto'},
            )
            ET.SubElement(p_pr, w_tag('ind'), {w_tag('left'): '605'})
            if ': ' in text and text.index(': ') < 120 and not text.startswith('http'):
                prefix, rest = text.split(': ', 1)
                p.append(make_run(f'{prefix}: ', bold=True, color='0F172A', sz=19))
                p.append(make_run(rest, color='1E293B', sz=19))
            else:
                p.append(make_run(text, color='1E293B', sz=19))
        else:
            ET.SubElement(p_pr, w_tag('keepNext'))
            ET.SubElement(p_pr, w_tag('spacing'), {w_tag('before'): '0', w_tag('after'): '40'})
            p.append(make_run(text, italic=True, color='475569', sz=19))

        body.append(p)

    body.append(sect_pr)
    body_xml = ET.tostring(body, encoding='unicode')
    return (DOC_PREFIX + body_xml + '</w:document>').encode('utf-8')


def main() -> None:
    root = Path(__file__).resolve().parents[1]
    template_path = root / 'public/assets/cv/CV_Farid_Satria_2026.docx'

    with ZipFile(template_path, 'r') as template_zip:
        base_entries = {
            info.filename: template_zip.read(info.filename)
            for info in template_zip.infolist()
            if info.filename != 'word/document.xml'
        }
        orig_doc = ET.fromstring(template_zip.read('word/document.xml'))
        sect_pr = orig_doc.find(f'{{{W_NS}}}body/{{{W_NS}}}sectPr')
        if sect_pr is None:
            raise RuntimeError('Missing sectPr in template DOCX')

    targets = [
        ('en', root / 'data/cv-full.json', root / 'public/assets/cv/CV_Farid_Satria_2026.docx'),
        ('id', root / 'data/cv-full.id.json', root / 'public/assets/cv/CV_Farid_Satria_2026_ID.docx'),
    ]

    for lang, json_path, out_path in targets:
        items = json.loads(json_path.read_text(encoding='utf-8'))
        doc_xml = build_document_xml(items, lang, sect_pr)
        with ZipFile(out_path, 'w', compression=ZIP_DEFLATED) as out_zip:
            for name, content in base_entries.items():
                out_zip.writestr(name, content)
            out_zip.writestr('word/document.xml', doc_xml)
        print(f'Generated {out_path.relative_to(root)} ({len(items)} items)')


if __name__ == '__main__':
    main()
