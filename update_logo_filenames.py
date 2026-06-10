import os
import glob
import re

html_files = glob.glob("*.html")

for f in html_files:
    with open(f, 'r', encoding='utf-8') as file:
        content = file.read()
    
    # Update to new images
    content = content.replace('img/logo/logopra1.png', 'img/logo/logopra1-removebg-preview.png')
    content = content.replace('img/logo/logopra.png', 'img/logo/logopra-removebg-preview.png')

    with open(f, 'w', encoding='utf-8') as file:
        file.write(content)
        
print("Updated to new transparent background logos")
