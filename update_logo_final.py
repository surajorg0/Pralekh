import os
import glob
import re

html_files = glob.glob("*.html")

for f in html_files:
    with open(f, 'r', encoding='utf-8') as file:
        content = file.read()
    
    # 1. Increase size of top logos
    # Default logo (logopra1.png) from width="90" to width="140"
    content = content.replace(
        'src="img/logo/logopra1.png" alt="Pralekh" width="90"', 
        'src="img/logo/logopra1.png" alt="Pralekh" width="140"'
    )
    
    # Scrolled logo (logopra.png) from width="250" to width="350"
    content = content.replace(
        'src="img/logo/logopra.png" alt="Pralekh" width="250"', 
        'src="img/logo/logopra.png" alt="Pralekh" width="350"'
    )
    
    # 2. Update footer logo
    # Regex to match the footer logo and text
    footer_pattern = r'<img src="img/logo/pralekhlogo-2\.png" alt="Pralekh Icon" width="55" class="me-2">\s*<h2 class="mb-0 text-white fw-bold"[^>]*>Pra<span[^>]*>lekh</span></h2>'
    footer_replacement = r'<img src="img/logo/logopra1.png" alt="Pralekh" width="140" class="me-2">'
    
    content = re.sub(footer_pattern, footer_replacement, content, flags=re.DOTALL)

    with open(f, 'w', encoding='utf-8') as file:
        file.write(content)
        
print("Updated logo sizes and footer logo")
