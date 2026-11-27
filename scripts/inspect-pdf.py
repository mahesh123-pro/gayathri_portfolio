from pathlib import Path
import sys,re
root=Path(__file__).resolve().parents[1]
sys.path.insert(0,str(root/'qa/python-libs'))
import fitz
doc=fitz.open(root/'gayathri_portfolio.pdf')
for i,page in enumerate(doc):
    print('PAGE',i+1)
    print(re.sub(r'(?:\+91[ -]?)?[6-9]\d{9}','[PRIVATE PHONE]',page.get_text()))
    page.get_pixmap(matrix=fitz.Matrix(1.5,1.5)).save(str(root/'qa'/f'original-resume-{i+1}.png'))