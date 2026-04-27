const fs = require('fs'); 
const path = require('path'); 
 
function fixFile(filePath) { 
  try { 
    let content = fs.readFileSync(filePath, 'utf8'); 
    const original = content; 
    content = content.replace(/const (\w+) = \(\) =/g, 'const $1 = () =
    content = content.replace(/const (\w+) = \(\) =, 'const $1 = () =
    content = content.replace(/\);?\s*\}\s*export/g, ';\n};\nexport'); 
    if (content !== original) { 
      fs.writeFileSync(filePath, content, 'utf8'); 
      console.log(`? Fixed: ${filePath}`); 
    } 
  } catch (err) { 
    console.log(`? Error: ${filePath}`); 
  } 
} 
 
function walkDir(dir) { 
  const files = fs.readdirSync(dir); 
  files.forEach(file =
    const filePath = path.join(dir, file); 
    const stat = fs.statSync(filePath); 
    if (stat.isDirectory()) { 
      walkDir(filePath); 
    } else if (file.endsWith('.jsx')) { 
      fixFile(filePath); 
    } 
  }); 
} 
 
console.log('?? Fixing all JSX files...'); 
walkDir('./src'); 
console.log('? All files fixed!'); 
