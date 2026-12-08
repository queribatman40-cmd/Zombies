// Monta a pasta www (index.html + Three.js + GLTFLoader) para o app rodar 100% offline.
const fs = require('fs');
fs.mkdirSync('www', { recursive: true });
fs.copyFileSync('index.html', 'www/index.html');
fs.copyFileSync('node_modules/three/build/three.min.js', 'www/three.min.js');
fs.copyFileSync('node_modules/three/examples/js/loaders/GLTFLoader.js', 'www/GLTFLoader.js');
console.log('www/ pronto');
