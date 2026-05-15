const fs = require('fs');
const path = require('path');

const dir = 'c:\\projects\\dotSAT\\dotsat7.github.io';
const files = fs.readdirSync(dir).filter(f => f.endsWith('.html') && f !== 'scratch_logo.html');

const oldLogoHTML1 = `<a href="/" class="flex items-center">
                            <img src="images/dotsat_logo.png" alt="dotsat7 Logo" class="h-16 w-auto mr-3 rounded-full">
                        </a>`;

const oldLogoHTML2 = `<a href="index.html" class="flex items-center">
                            <img src="images/dotsat_logo.png" alt="dotsat7 Logo" class="h-16 w-auto mr-3 rounded-full">
                        </a>`;

const newLogoHTML1 = `<a href="/" class="flex items-center group relative">
                            <!-- AI Energy Glow Effect -->
                            <div class="absolute inset-0 bg-cyan-500 rounded-full blur-xl opacity-0 group-hover:opacity-40 transition-opacity duration-700"></div>
                            <div class="absolute inset-0 bg-purple-500 rounded-full blur-xl opacity-20 group-hover:opacity-60 transition-opacity duration-700 mix-blend-screen animate-pulse"></div>
                            
                            <!-- Original Logo -->
                            <img src="images/dotsat_logo.png" alt="dotsat7 Logo" class="h-16 w-auto mr-3 rounded-full relative z-10 border border-transparent group-hover:border-purple-500/30 transition-all duration-500 group-hover:scale-105">
                        </a>`;

const newLogoHTML2 = `<a href="index.html" class="flex items-center group relative">
                            <!-- AI Energy Glow Effect -->
                            <div class="absolute inset-0 bg-cyan-500 rounded-full blur-xl opacity-0 group-hover:opacity-40 transition-opacity duration-700"></div>
                            <div class="absolute inset-0 bg-purple-500 rounded-full blur-xl opacity-20 group-hover:opacity-60 transition-opacity duration-700 mix-blend-screen animate-pulse"></div>
                            
                            <!-- Original Logo -->
                            <img src="images/dotsat_logo.png" alt="dotsat7 Logo" class="h-16 w-auto mr-3 rounded-full relative z-10 border border-transparent group-hover:border-purple-500/30 transition-all duration-500 group-hover:scale-105">
                        </a>`;

files.forEach(file => {
    let content = fs.readFileSync(path.join(dir, file), 'utf8');
    
    if (content.includes(oldLogoHTML1)) {
        content = content.replace(oldLogoHTML1, newLogoHTML1);
        fs.writeFileSync(path.join(dir, file), content);
        console.log(`Updated logo in ${file}`);
    } else if (content.includes(oldLogoHTML2)) {
        content = content.replace(oldLogoHTML2, newLogoHTML2);
        fs.writeFileSync(path.join(dir, file), content);
        console.log(`Updated logo in ${file}`);
    } else {
        // Fallback for slightly different formatting
        // Try regex
        const regex1 = /<a href="\/" class="flex items-center">\s*<img src="images\/dotsat_logo\.png" alt="dotsat7 Logo" class="h-16 w-auto mr-3 rounded-full">\s*<\/a>/;
        const regex2 = /<a href="index\.html" class="flex items-center">\s*<img src="images\/dotsat_logo\.png" alt="dotsat7 Logo" class="h-16 w-auto mr-3 rounded-full">\s*<\/a>/;
        
        if (regex1.test(content)) {
            content = content.replace(regex1, newLogoHTML1);
            fs.writeFileSync(path.join(dir, file), content);
            console.log(`Updated logo via regex in ${file}`);
        } else if (regex2.test(content)) {
            content = content.replace(regex2, newLogoHTML2);
            fs.writeFileSync(path.join(dir, file), content);
            console.log(`Updated logo via regex in ${file}`);
        } else {
            console.log(`Logo pattern not found in ${file}. Checking manually.`);
        }
    }
});
