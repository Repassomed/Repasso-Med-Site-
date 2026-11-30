'use strict';
// Anestesiología · complemento das tabelas da cátedra (slides 21–23 da evaluación preanestésica), 30/11/2026
const fs=require('fs'),cp=require('child_process'),path=require('path');
const REPO=path.resolve(__dirname,'../../..');
const F='Repasso-Med-Site--main/Atual - Copia/netlify/functions/materias-privadas/anestesiologia.html';
const arg=(k,d)=>{const i=process.argv.indexOf(k);return i>0?process.argv[i+1]:d;};
const base=arg('--main','origin/main');
const head=fs.readFileSync(path.join(REPO,F),'utf8');
const main=cp.execSync(`git show ${base}:"${F}"`,{cwd:REPO,maxBuffer:1<<28}).toString('utf8');
let ok=0,bad=0;const t=(n,c)=>{if(c){ok++;}else{bad++;console.log('  ✗',n);}};
let sem=head;const comps=[];
for(const n of ['resumen','resumen16','resumen18']){
  const B=`<!-- ane-slides14-1130:begin ${n} -->`,E=`<!-- ane-slides14-1130:end ${n} -->`;
  t('um par de marcadores '+n,sem.split(B).length===2&&sem.split(E).length===2);
  const i=sem.indexOf(B),j=sem.indexOf(E)+E.length;comps.push(sem.slice(i,j).toLowerCase());
  sem=sem.slice(0,i).replace(n==='resumen'?/\n$/:/(?:)/,'')+sem.slice(j).replace(/^\n/,'');
}
const OLD='Lo que sigue es el criterio actual, señalado como tal; ninguna cifra se atribuye a la cátedra';
const NEW='Lo que sigue en la tabla es el criterio actual, señalado como tal; las cifras que sí figuran en la cátedra y se leen con claridad están en el complemento de abajo';
t('fora do complemento só muda a frase da nota de fontes',sem.replace(NEW,OLD)===main);
const comp=comps[0];
for(const k of ['7–10 días','2 días','5 días','24 h','2–3 días','48 h','3 semanas','2 semanas','7 días','litio','dipiridamol','ticlopidina','meperidina','no un protocolo universal'])t('termo: '+k,comp.includes(k));
const cnt=(s,r)=>(s.match(r)||[]).length;
t('mesmas perguntas',cnt(head,/class="quiz-item"/g)===cnt(main,/class="quiz-item"/g));
t('mesmos flashcards',cnt(head,/class="fc-front|class="flashcard|class="fc /g)===cnt(main,/class="fc-front|class="flashcard|class="fc /g));
t('mesmas imagens',cnt(head,/<img /g)===cnt(main,/<img /g));
t('mesmos ids de seção',JSON.stringify(head.match(/id="aneb\d+"/g))===JSON.stringify(main.match(/id="aneb\d+"/g)));
for(const k of ['área postrema','núcleo del tracto solitario','ryr1','cacna1s','t6–t10','3–5 cm','dosis de prueba','pcea'])t('termo fig: '+k,(comps[1]+comps[2]).includes(k));
t('div equilibrado',cnt(head,/<div/g)-cnt(head,/<\/div>/g)===cnt(main,/<div/g)-cnt(main,/<\/div>/g));
t('tabelas equilibradas',cnt(head,/<table/g)===cnt(head,/<\/table>/g));
console.log(`ane-slides14: ${ok}/${ok+bad}`);process.exit(bad?1:0);
