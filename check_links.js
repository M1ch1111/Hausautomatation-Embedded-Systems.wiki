const fs = require('fs');
const path = require('path');
const files = fs.readdirSync('.').filter(f => f.endsWith('.md'));
const issues = [];
files.forEach(file => {
    const content = fs.readFileSync(file, 'utf8');
    const regex = /\[.*?\]\((.*?)\)/g;
    let match;
    while ((match = regex.exec(content)) !== null) {
        let target = match[1];
        if (target.startsWith('http')) {
            if (target.includes('raw.githubusercontent')) issues.push(`${file}: Raw link -> ${target}`);
            continue;
        }
        target = target.split('#')[0];
        if (!target) continue;
        if (!target.endsWith('.md')) target += '.md';
        if (!fs.existsSync(target)) {
            issues.push(`${file}: Broken link -> ${match[1]} (resolved to ${target})`);
        }
    }
});
console.log('Issues found:\n' + (issues.length > 0 ? issues.join('\n') : 'None'));
