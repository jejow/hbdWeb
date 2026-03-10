const fs = require('fs');
const path = require('path');

const htmlPath = path.join(__dirname, 'index.html');
let html = fs.readFileSync(htmlPath, 'utf8');

// Fix CSS paths: /_next/static/chunks/*.css -> styles/*.css
html = html.replace(/\/_next\/static\/chunks\/([a-f0-9]+\.css)/g, 'styles/$1');

// Fix JS paths: /_next/static/chunks/*.js -> scripts/*.js
html = html.replace(/\/_next\/static\/chunks\/([a-z0-9\-]+\.js)/g, 'scripts/$1');

// Fix manifest paths: /_next/static/BUILDID/*.js -> scripts/*.js
html = html.replace(/\/_next\/static\/[A-Za-z0-9_]+\/(_[a-zA-Z]+\.js)/g, 'scripts/$1');

// Fix image paths: /images/ -> images/
html = html.replace(/\/images\//g, 'images/');

fs.writeFileSync(htmlPath, html, 'utf8');
console.log('All paths fixed!');
