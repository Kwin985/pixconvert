import fs from 'fs';
import { execFileSync } from 'child_process';

const PY = 'C:/Users/34492/.workbuddy/binaries/python/versions/3.13.12/python.exe';
const SRC = 'D:/Web/WebP/docs/PixConvert 产品知识库.md';
const OUT = 'D:/Web/WebP/docs/PixConvert 产品知识库.docx';

const md = fs.readFileSync(SRC, 'utf8');

// 把内联 **加粗** 转成占位 token，交给 python 处理
const lines = md.split(/\r?\n/);

const payload = lines.map(l => {
  if (l.startsWith('# ')) return { t: 'title', v: l.slice(2) };
  if (l.startsWith('## ')) return { t: 'h1', v: l.slice(3) };
  if (l.startsWith('### ')) return { t: 'h2', v: l.slice(4) };
  if (l.startsWith('- ')) return { t: 'li', v: l.slice(2) };
  if (l.trim() === '') return { t: 'blank' };
  return { t: 'p', v: l };
}).filter(x => x.t !== 'blank');

const py = `
import sys, json
from docx import Document
from docx.shared import Pt, RGBColor
from docx.oxml.ns import qn

data = json.loads(sys.stdin.read())
doc = Document()

# 基础中文字体
style = doc.styles['Normal']
style.font.name = 'Microsoft YaHei'
style.font.size = Pt(11)
style.element.rPr.rFonts.set(qn('w:eastAsia'), 'Microsoft YaHei')

def add_runs(p, text):
    # 处理 **加粗**
    parts = text.split('**')
    for i, part in enumerate(parts):
        if part == '':
            continue
        r = p.add_run(part)
        if i % 2 == 1:
            r.bold = True

for item in data:
    t = item['t']; v = item['v']
    if t == 'title':
        p = doc.add_heading(level=0)
        add_runs(p, v)
    elif t == 'h1':
        p = doc.add_heading(level=1)
        add_runs(p, v)
    elif t == 'h2':
        p = doc.add_heading(level=2)
        add_runs(p, v)
    elif t == 'li':
        p = doc.add_paragraph(style='List Bullet')
        add_runs(p, v)
    else:
        p = doc.add_paragraph()
        add_runs(p, v)

out = ${JSON.stringify(OUT)}
doc.save(out)
print('SAVED', out)
`;

const tmpPy = 'D:/Web/WebP/scripts/_md2docx_tmp.py';
fs.writeFileSync(tmpPy, py);
const res = execFileSync(PY, [tmpPy], { input: JSON.stringify(payload), encoding: 'utf8' });
fs.unlinkSync(tmpPy);
console.log(res);
