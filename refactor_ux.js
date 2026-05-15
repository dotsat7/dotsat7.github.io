const fs = require('fs');
const path = require('path');

const dir = 'c:\\projects\\dotSAT\\dotsat7.github.io';
const files = fs.readdirSync(dir).filter(f => f.endsWith('.html') && f !== 'scratch_logo.html');

files.forEach(file => {
    const filePath = path.join(dir, file);
    let content = fs.readFileSync(filePath, 'utf8');

    // 1. Typography Contrast (No text-slate-600 on dark bg)
    content = content.replace(/text-slate-600/g, 'text-slate-400');
    content = content.replace(/text-gray-600/g, 'text-gray-400');

    // 2. Animation Timings
    content = content.replace(/duration-500/g, 'duration-300');

    // 3. Primary Buttons Upgrade
    const oldBtnRegex1 = /bg-purple-600 hover:bg-purple-700 text-white font-medium/g;
    const newBtnRegex1 = 'bg-purple-600 hover:bg-purple-500 text-white font-bold hover:scale-105 hover:shadow-[0_0_20px_rgba(168,85,247,0.5)] transition-all duration-300 min-h-[44px] flex items-center justify-center';
    content = content.replace(oldBtnRegex1, newBtnRegex1);

    const oldBtnRegex2 = /bg-purple-600 hover:bg-purple-700 text-white px-8 py-4 rounded-lg font-medium text-lg/g;
    const newBtnRegex2 = 'bg-purple-600 hover:bg-purple-500 text-white px-8 py-4 rounded-xl font-bold text-lg hover:scale-105 hover:shadow-[0_0_25px_rgba(168,85,247,0.6)] transition-all duration-300 flex items-center justify-center min-h-[44px]';
    content = content.replace(oldBtnRegex2, newBtnRegex2);

    content = content.replace(/px-6 py-3 rounded-lg font-medium/g, 'px-6 py-3 rounded-xl font-medium min-h-[44px] hover:scale-105 transition-all duration-300');
    
    // Fix the card borders
    content = content.replace(/border-slate-700/g, 'border-slate-800/50');

    fs.writeFileSync(filePath, content);
    console.log(`Updated UX in ${file}`);
});
