import PyPDF2
import sys
sys.stdout.reconfigure(encoding='utf-8')

reader = PyPDF2.PdfReader(r'D:\ATS\PS-2 _ DevFusion 4.O _ The Developers Hackathon.pdf')
with open(r'D:\ATS\pdf_content.txt', 'w', encoding='utf-8') as f:
    for i, page in enumerate(reader.pages):
        text = page.extract_text()
        f.write(f"=== PAGE {i+1} ===\n")
        f.write(text)
        f.write("\n\n")
print(f"Extracted {len(reader.pages)} pages to pdf_content.txt")
