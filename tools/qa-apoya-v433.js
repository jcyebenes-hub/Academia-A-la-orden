const fs=require('fs');let ok=true;
for(const f of ['js/app.js','js/landing-2.js','index.html','app.html']){const s=fs.readFileSync(f,'utf8');if(/Enviar justificante|justificante por Telegram/.test(s)){console.error('resto',f);ok=false}}
for(const f of ['js/app.js','js/landing-2.js']){const s=fs.readFileSync(f,'utf8');if(!s.includes('Con enviar el Bizum basta')){console.error('sin gracias',f);ok=false}}
console.log(ok?'qa-apoya-v433 OK':'FALLO');process.exit(ok?0:1);
