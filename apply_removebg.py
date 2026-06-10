import os
import glob

html_files = glob.glob("*.html")

for f in html_files:
    with open(f, 'r', encoding='utf-8') as file:
        content = file.read()
    
    # Change back to the removebg-preview version as the user explicitly asked
    content = content.replace('img/logo/logopra1.png', 'img/logo/logopra1-removebg-preview.png')

    with open(f, 'w', encoding='utf-8') as file:
        file.write(content)
        
print("Reverted back to removebg-preview version")
