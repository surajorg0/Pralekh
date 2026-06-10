const fs = require('fs');
const path = require('path');

const dir = './';

fs.readdir(dir, (err, files) => {
    if (err) throw err;
    files.forEach(file => {
        if (file.endsWith('.html')) {
            let content = fs.readFileSync(path.join(dir, file), 'utf8');
            let originalContent = content;

            // Remove literal \n and spaces
            content = content.replace(/\\n\\s*\\n\\s*<li class="nav-item mt-4 text-center d-lg-none">/g, '<li class="nav-item mt-4 text-center d-lg-none">');
            content = content.replace(/Download App<\\/a><\\/li>\\\\n\\s*/g, 'Download App</a></li>\n');
            
            // Just general cleanup of literal \n
            content = content.replace(/\\\\n/g, '');

            if (originalContent !== content) {
                fs.writeFileSync(path.join(dir, file), content, 'utf8');
                console.log(`Cleaned literal newline in ${file}`);
            }
        }
    });
});
