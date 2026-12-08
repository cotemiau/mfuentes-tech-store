import {cpSync,existsSync,rmSync} from 'node:fs';
if(!existsSync('dist/index.html'))throw new Error('Ejecuta npm run build primero.');
rmSync('mobile/www',{recursive:true,force:true});cpSync('dist','mobile/www',{recursive:true});console.log('Archivos web copiados a mobile/www');
