"""Build static guide PDFs from exported editorial JSON and share-sized photographs.

Usage: python3 scripts/generate-guide-pdfs.py /tmp/guide-articles.json /tmp/guide-media /tmp/guide-pdfs
"""
import json
import sys
import subprocess
from pathlib import Path
from html import escape

from reportlab.lib import colors
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, PageBreak, Image, KeepTogether
from reportlab.platypus.tableofcontents import TableOfContents

BLUE = colors.HexColor('#0066CC')
INK = colors.HexColor('#333333')
ORANGE = colors.HexColor('#FF7A00')
GREY = colors.HexColor('#60656C')
SITE = 'https://konfortechbenin.online'

for name, query in [('Guide', 'DejaVu Sans'), ('GuideBold', 'DejaVu Sans:bold')]:
    font = subprocess.check_output(['fc-match', '-f', '%{file}', query], text=True).strip()
    pdfmetrics.registerFont(TTFont(name, font))

styles = {
    'label': ParagraphStyle('label', fontName='GuideBold', fontSize=9, leading=14, textColor=BLUE, spaceAfter=14),
    'title': ParagraphStyle('title', fontName='GuideBold', fontSize=25, leading=32, textColor=INK, spaceAfter=20),
    'intro': ParagraphStyle('intro', fontName='Guide', fontSize=11, leading=18, textColor=GREY, spaceAfter=14),
    'body': ParagraphStyle('body', fontName='Guide', fontSize=10, leading=16, textColor=INK, spaceAfter=10),
    'heading': ParagraphStyle('heading', fontName='GuideBold', fontSize=16, leading=23, textColor=BLUE, spaceBefore=20, spaceAfter=12, keepWithNext=True),
    'bullet': ParagraphStyle('bullet', fontName='Guide', fontSize=10, leading=16, leftIndent=14, firstLineIndent=-10, textColor=INK, spaceAfter=7),
    'toc': ParagraphStyle('toc', fontName='Guide', fontSize=10, leading=15, textColor=INK, spaceBefore=7, leftIndent=0, rightIndent=25),
}

class GuideDoc(SimpleDocTemplate):
    def afterFlowable(self, flowable):
        if isinstance(flowable, Paragraph) and flowable.style.name == 'heading':
            label = flowable.getPlainText()
            key = getattr(flowable, 'guide_key', '')
            if key:
                self.canv.bookmarkPage(key)
                self.canv.addOutlineEntry(label, key, 0)
                self.notify('TOCEntry', (0, label, self.page, key))

def frame(canvas, doc):
    canvas.saveState()
    width, height = A4
    canvas.setFillColor(BLUE)
    canvas.rect(0, height - 7, width, 7, fill=1, stroke=0)
    canvas.setFont('GuideBold', 8)
    canvas.setFillColor(INK)
    canvas.drawString(48, height - 35, 'KONFORTECH BÉNIN')
    canvas.setFont('Guide', 8)
    canvas.setFillColor(GREY)
    canvas.drawRightString(width - 48, height - 35, 'RESSOURCES / GUIDE PRATIQUE')
    canvas.setStrokeColor(ORANGE)
    canvas.line(48, 41, width - 48, 41)
    canvas.setFont('Guide', 8)
    canvas.drawString(48, 26, 'konfortechbenin@gmail.com')
    canvas.drawRightString(width - 48, 26, f'{doc.page:02d}')
    canvas.restoreState()

def text(value, style='body'):
    return Paragraph(escape(value), styles[style])

def heading(value, key):
    p = text(value, 'heading')
    p.guide_key = key
    return p

def main():
    source, photographs, output = map(Path, sys.argv[1:4])
    articles = json.loads(source.read_text())
    output.mkdir(parents=True, exist_ok=True)
    for article in articles:
        slug = article['slug']
        doc = GuideDoc(str(output / f'{slug}.pdf'), pagesize=A4, rightMargin=48, leftMargin=48,
                       topMargin=60, bottomMargin=59, title=article['title'], author=article['author'],
                       subject=article['seoDescription'])
        content = [Spacer(1, 18), text(article['category'].upper(), 'label'), text(article['title'], 'title'),
                   text(f"{article['author']} · {article['readingMinutes']} min de lecture · {article['datePublished']}", 'label'),
                   Image(str(photographs / f'{slug}.jpg'), width=499, height=262), Spacer(1, 8),
                   text('Photographie illustrative — ne représente pas une intervention client.', 'label'),
                   text(article['excerpt'], 'intro'),
                   Paragraph(f'<link href="{SITE}/blog/{slug}" color="#0066CC">Consulter le guide en ligne</link>', styles['body']),
                   PageBreak(), text('Sommaire', 'title')]
        toc = TableOfContents()
        toc.levelStyles = [styles['toc']]
        content += [toc, PageBreak()]
        for i, block in enumerate(article['content']):
            if block['type'] == 'h2':
                content.append(heading(block['text'], f'section-{i}'))
            elif block['type'] == 'ul':
                content.extend(Paragraph('• ' + escape(item), styles['bullet']) for item in block['items'])
            else:
                content.append(text(block['text']))
        content.append(heading('Ressources connexes', 'related'))
        related = sorted((a for a in articles if a['slug'] != slug),
                         key=lambda a: (a['category'] == article['category'], len(set(a['relatedServices']) & set(article['relatedServices']))),
                         reverse=True)[:3]
        for other in related:
            content.append(Paragraph(f'<link href="{SITE}/blog/{other["slug"]}" color="#0066CC">{escape(other["title"])}</link>', styles['body']))
        content += [Spacer(1, 15), text('Un projet technique ou digital ?', 'heading'),
                    text('KONFORTECH BÉNIN — Abomey, Zou — Bénin'),
                    text('Téléphone principal : +229 01 54 16 30 67'), text('Téléphone secondaire : +229 01 95 49 83 59'),
                    Paragraph(f'<link href="{SITE}/contact" color="#0066CC">Contacter KONFORTECH BÉNIN</link>', styles['body'])]
        doc.multiBuild(content, onFirstPage=frame, onLaterPages=frame)
        print(slug, (output / f'{slug}.pdf').stat().st_size)

if __name__ == '__main__':
    main()