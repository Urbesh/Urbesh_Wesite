import {defineConfig} from 'vite';
import react from '@vitejs/plugin-react';
import tailwind from '@tailwindcss/vite';
import {viteSingleFile} from 'vite-plugin-singlefile';
import fs from 'node:fs';
const local= /(['"])(\/(?:src\/assets\/images|images|assets\/resume)\/[\w.-]+\.(avif|webp|svg|pdf))\1/g;
const embed=(match,q,path,ext)=>{
 const content=fs.readFileSync(path.startsWith('/src/')?'.'+path:'public'+path);
 const mime=ext==='svg'?'image/svg+xml':ext==='pdf'?'application/pdf':'image/'+ext;
 return q+'data:'+mime+';base64,'+content.toString('base64')+q;
}
export default defineConfig({resolve:{preserveSymlinks:true},base:'./',plugins:[{name:'embed-portfolio-art',enforce:'pre',transform(src,id){
 if(!id.includes('node_modules')&&/\.jsx?$/.test(id))return src.replace(local,embed);
},transformIndexHtml:{order:'pre',handler:html=>html.replace(local,embed)}},react(),tailwind(),viteSingleFile()],build:{copyPublicDir:false,cssCodeSplit:false}})

