from pathlib import Path
import sys,re
root=Path(__file__).resolve().parents[1]
sys.path.insert(0,str(root/'qa/python-libs'))
import pymupdf
doc=pymupdf.open(root/'gayathri_portfolio.pdf')
for page in doc:
    for link in page.get_links():
        uri=link.get('uri','')
        if uri.startswith('tel:'): page.delete_link(link)
        elif uri: print('RESUME_LINK:',uri)
    contact_boxes=[]
    for block in page.get_text('dict')['blocks']:
        for line in block.get('lines',[]):
            text=''.join(span['text'] for span in line['spans'])
            if 'Telephone number:' in text:
                rect=pymupdf.Rect(line['bbox'])
                contact_boxes.append(rect)
                page.add_redact_annot(rect+(-2,-2,2,2),fill=(1,1,1))
    page.apply_redactions()
    for box in contact_boxes:
        rect=pymupdf.Rect(54,box.y0, page.rect.width-54,box.y1+8)
        page.insert_textbox(rect,'E-mail: gayathriadivi30@gmail.com',fontname='tiro',fontsize=10.5,align=1,color=(0.08,0.13,0.24))
        page.insert_link({'kind':pymupdf.LINK_URI,'from':rect,'uri':'mailto:gayathriadivi30@gmail.com'})
doc.set_metadata({'title':'Adivi Gayathri - Public Resume','author':'Adivi Gayathri','subject':'Experience, projects, skills, education and AWS certification'})
out=root/'public/resume/gayathri-resume.pdf'
out.parent.mkdir(parents=True,exist_ok=True)
doc.save(out,garbage=4,deflate=True,clean=True)
doc.close()
public=pymupdf.open(out)
text=''.join(page.get_text() for page in public)
assert not re.search(r'[6-9][0-9]{9}',text)
assert 'Telephone number:' not in text
assert 'gayathriadivi30@gmail.com' in text
for i,page in enumerate(public):
    page.get_pixmap(matrix=pymupdf.Matrix(1.5,1.5)).save(str(root/'qa'/f'public-resume-{i+1}.png'))
print('Public resume saved and rendered. Private phone line removed from PDF content.')
