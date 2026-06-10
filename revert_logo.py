import os
import glob

html_files = glob.glob("*.html")

for f in html_files:
    with open(f, 'r', encoding='utf-8') as file:
        content = file.read()
    
    # Revert to logopra1.png
    content = content.replace('img/logo/logopra1-removebg-preview.png', 'img/logo/logopra1.png')

    with open(f, 'w', encoding='utf-8') as file:
        file.write(content)
        
print("Reverted to logopra1.png")
