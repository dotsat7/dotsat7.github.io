const fs = require('fs');
const path = require('path');

const dir = 'c:\\projects\\dotSAT\\dotsat7.github.io';
const indexHtml = fs.readFileSync(path.join(dir, 'index.html'), 'utf8');

// 1. Extract CSS
const styleRegex = /<style>([\s\S]*?)<\/style>/;
const match = indexHtml.match(styleRegex);
if (match) {
    fs.writeFileSync(path.join(dir, 'styles.css'), match[1].trim());
    console.log('Created styles.css');
} else {
    console.log('Could not find style block in index.html. Maybe it was already extracted?');
}

// 2. Head injection block
const headInjection = `<link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&family=Plus+Jakarta+Sans:wght@300;400;500;600;700&display=swap" rel="stylesheet">
    <script src="https://cdn.tailwindcss.com"></script>
    <script>
        tailwind.config = {
            theme: {
                extend: {
                    fontFamily: {
                        sans: ['"Plus Jakarta Sans"', 'sans-serif'],
                        display: ['Outfit', 'sans-serif'],
                    },
                }
            }
        }
    </script>
    <link href="https://unpkg.com/aos@2.3.1/dist/aos.css" rel="stylesheet">
    <link rel="stylesheet" href="styles.css">`;

const files = fs.readdirSync(dir).filter(f => f.endsWith('.html'));

files.forEach(file => {
    let content = fs.readFileSync(path.join(dir, file), 'utf8');
    
    // Remove all <style> blocks
    content = content.replace(/<style>[\s\S]*?<\/style>/g, '');
    
    if (file === 'index.html') {
        content = content.replace(/<link rel="preconnect" href="https:\/\/fonts\.googleapis\.com">[\s\S]*?<link href="https:\/\/unpkg\.com\/aos@2\.3\.1\/dist\/aos\.css" rel="stylesheet">/, headInjection);
    } else {
        const oldHeadPattern = /<script src="https:\/\/cdn\.tailwindcss\.com"><\/script>[\s\S]*?<link href="https:\/\/unpkg\.com\/aos@2\.3\.1\/dist\/aos\.css" rel="stylesheet">/;
        if (oldHeadPattern.test(content)) {
            content = content.replace(oldHeadPattern, headInjection);
        } else {
            // fallback
            content = content.replace(/<script src="https:\/\/cdn\.tailwindcss\.com"><\/script>/, headInjection);
        }
    }
    
    fs.writeFileSync(path.join(dir, file), content);
    console.log(`Updated ${file}`);
});
