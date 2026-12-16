"""Extract full CV paragraphs verbatim; never summarize or modify the DOCX."""
import json
from pathlib import Path
from zipfile import ZipFile
import xml.etree.ElementTree as ET

root = Path(__file__).resolve().parents[1]
source = root / 'public/assets/cv/CV_Farid_Satria_2026.docx'
ns = {'w': 'http://schemas.openxmlformats.org/wordprocessingml/2006/main'}
with ZipFile(source) as archive:
    document = ET.fromstring(archive.read('word/document.xml'))
    paragraphs = []
    for paragraph in document.findall('.//w:body/w:p', ns):
        text = ''.join(node.text or '' for node in paragraph.findall('.//w:t', ns))
        if not text:
            continue
        style = paragraph.find('w:pPr/w:pStyle', ns)
        paragraphs.append({
            'text': text,
            'bullet': style is not None and style.get(f'{{{ns["w"]}}}val') == 'ListBullet',
        })

(root / 'data/cv-full.json').write_text(json.dumps(paragraphs, ensure_ascii=False, indent=2) + '\n')
print(f'Extracted {len(paragraphs)} complete paragraphs from DOCX, without summarization.')
