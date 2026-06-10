const fs = require('fs');
const path = require('path');

const dir = './';
const buttonHTML = `\\n                <li class="nav-item mt-4 text-center d-lg-none"><a class="btn pralekh-btn-orange rounded-pill px-4" href="https://play.google.com/store/apps/details?id=com.msquare.pralekh&pli=1" target="_blank" style="display: block; width: 90%; margin: 0 auto;"><i class="ai-download me-2"></i> Download App</a></li>`;

fs.readdir(dir, (err, files) => {
    if (err) throw err;
    files.forEach(file => {
        if (file.endsWith('.html')) {
            let content = fs.readFileSync(path.join(dir, file), 'utf8');
            let updated = false;

            // Remove all existing download app buttons that we mistakenly added
            const removeRegex = /\\n\\s*<li class="nav-item mt-4 text-center d-lg-none"><a class="btn pralekh-btn-orange rounded-pill px-4" href="https:\/\/play\.google\.com\/store\/apps\/details\?id=com\.msquare\.pralekh&pli=1" target="_blank" style="display: block; width: 90%; margin: 0 auto;"><i class="ai-download me-2"><\/i> Download App<\/a><\/li>/g;
            if (removeRegex.test(content)) {
                content = content.replace(removeRegex, '');
                updated = true;
            }

            // Now safely add the button ONLY to the offcanvas menu
            // We can match the end of the contact us line that is specifically a nav-link (not nav-link-style in footer)
            const contactRegexNav = /(<li class="nav-item[^>]*><a class="nav-link" href="contact\.html"[^>]*>contact us<\/a><\/li>)/gi;
            
            if (contactRegexNav.test(content)) {
                content = content.replace(contactRegexNav, `$1${buttonHTML}`);
                updated = true;
            }

            if (updated) {
                fs.writeFileSync(path.join(dir, file), content, 'utf8');
                console.log(`Cleaned and Updated ${file}`);
            }
        }
    });
});
