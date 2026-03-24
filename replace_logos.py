import os
import glob
import shutil

src_img = r"C:\Users\My\.gemini\antigravity\brain\c44c4e35-b936-4f02-bfd3-ca569d0f0b35\skaarvi_logo_1774356222565.png"
dst_img = r"C:\Users\My\.gemini\antigravity\scratch\skaarvi-web\skaarvi_logo.png"

shutil.copy2(src_img, dst_img)

html_files = glob.glob(r"C:\Users\My\.gemini\antigravity\scratch\skaarvi-web\*.html")

wa_svg = '''<svg class="wa-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512" width="30" height="30" fill="currentColor"><path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zM223.9 413.5c-33.1 0-65.5-8.9-94-25.7l-6.7-4-69.8 18.3L72 334.1l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.5-186.6 184.5zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-2.1-3.6 2.1-3.2 7.6-14.2 2.7-5.1 1.4-9.7-.5-12.5-1.9-2.8-12.5-30.1-17.4-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z"/></svg>'''

new_logo_main = '<a href="index.html" class="logo" style="display:flex; align-items:center;"><img src="skaarvi_logo.png" alt="Skaarvi" style="height: 35px;"></a>'
new_logo_auth = '<div class="auth-logo" style="margin-bottom: 20px;"><img src="skaarvi_logo.png" alt="Skaarvi" style="height: 50px;"></div>'

for filepath in html_files:
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()
    
    content = content.replace('<span class="wa-icon">💬</span>', wa_svg)
    content = content.replace('<a href="index.html" class="logo">Skaarvi<span class="dot">.</span></a>', new_logo_main)
    content = content.replace('<a href="#" class="logo">Skaarvi<span class="dot">.</span></a>', new_logo_main)
    content = content.replace('<div class="auth-logo">Skaarvi<span class="dot">.</span></div>', new_logo_auth)
    
    with open(filepath, 'w', encoding='utf-8') as f:
        f.write(content)

print(f"Replacement complete for {len(html_files)} files.")
