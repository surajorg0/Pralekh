const fs = require('fs');
const path = require('path');

const dir = './';
const buttonString = '<li class="nav-item mt-4 text-center d-lg-none"><a class="btn pralekh-btn-orange rounded-pill px-4" href="https://play.google.com/store/apps/details?id=com.msquare.pralekh&pli=1" target="_blank" style="display: block; width: 90%; margin: 0 auto;"><i class="ai-download me-2"></i> Download App</a></li>';

fs.readdir(dir, (err, files) => {
    if (err) throw err;
    files.forEach(file => {
        if (file.endsWith('.html')) {
            let content = fs.readFileSync(path.join(dir, file), 'utf8');
            let originalContent = content;

            // Remove EXACT copies of the button
            content = content.split(buttonString).join('');
            
            // Re-add precisely once under contact us
            const regex = /(<li class="nav-item[^>]*><a class="nav-link" href="contact\.html"[^>]*>contact us<\/a><\/li>)/ig;
            content = content.replace(regex, `$1\n                ${buttonString}`);

            if (originalContent !== content) {
                fs.writeFileSync(path.join(dir, file), content, 'utf8');
                console.log(`Fixed ${file}`);
            }
        }
    });
});
