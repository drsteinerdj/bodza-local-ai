const names='nulla egy kettő három négy öt hat hét nyolc kilenc tíz tizenegy tizenkettő tizenhárom tizennégy tizenöt tizenhat tizenhét tizennyolc tizenkilenc húsz'.split(' ');
const counts=new Map(names.map((s,i)=>[s,i]));
for(const [i,tens] of ['húsz','harminc','negyven','ötven','hatvan','hetven','nyolcvan','kilencven'].entries()){
 counts.set(tens,20+i*10);
 for(let j=1;j<=9;j++)counts.set((i?tens:'huszon')+names[j],20+i*10+j);
}
counts.set('két',2);
counts.set('száz',100);
counts.set('fél',.5);
const number=s=>/^\d+(?:[,.]\d+)?$/.test(s)?Number(s.replace(',','.')):counts.get(s);
const rounded=value=>Number.isFinite(value)&&Math.abs(value)<1e13?String(Math.round(value*1e8)/1e8):undefined;
export function time(s){
 const times=Array.from(s.matchAll(/(?<!\d)([01]?\d|2[0-3]):([0-5]\d)(?!\d)/g),m=>60*Number(m[1])+Number(m[2]));
 if(!times.length||/időzóna|átszáll|szünet|nyári idő|másodperc|dátum|sebesség|távolság|kilométer|óraátáll/.test(s))return;
 if(times.length===2&&/(?:hány|mennyi) perc/.test(s)&&!/(\d+) perc/.test(s)){
  return String((times[1]-times[0]+1440)%1440);
 }
 if(times.length!==1||!/hány|mikor|mennyi|idő|óó:pp/.test(s))return;
 const spans=[...s.replace(/\d{1,2}:\d\d(?:-kor)?/g,' ').matchAll(/(?<![\p{L}\d])(\d+|\p{L}+)\s*(perc|órá|óra)/gu)].filter(m=>number(m[1])!=null);
 if(!spans.length||spans.length>4)return;
 if(new Set(spans.map(m=>m[2][0])).size!==spans.length&&!/késik|késés|további|ráadásul|azután|utána még/.test(s))return;
 const minutes=spans.reduce((sum,m)=>sum+number(m[1])*(m[2]==='perc'?1:60),0);
 if(!Number.isSafeInteger(minutes))return;
 const minus=/korábban|ezelőtt|előtt|vissza|(?:mikor|hánykor|órakor) (?:indul|kezd|startol)/.test(s)&&!/késik|késés/.test(s);
 const result=((times[0]+(minus?-minutes:minutes))%1440+1440)%1440;
 return [Math.floor(result/60),result%60].map(n=>String(n).padStart(2,'0')).join(':');
}

export function numericList(s){
 if(!/(?:sorrend|rendez|rendezd|legkisebb|legnagyobb|növekv|csökken|medián)/.test(s))return;
 const match=s.match(/(?<![\d:])([+\-−]?\d+(?:\.\d+)?(?:\s*[,;]\s*[+\-−]?\d+(?:\.\d+)?)+)(?![\d:])/u);
 if(!match||/\d/.test(s.replace(match[1],''))||/abszolút|négyzet|páros|páratlan|prím|kivétel/.test(s))return;
 let values=match[1].replaceAll('−','-').split(/[,;]/).map(Number);
 if(values.some(x=>!Number.isFinite(x)||Math.abs(x)>1e13))return;
 if(/egyedi|ismétlődés nélkül/.test(s))values=[...new Set(values)];
 values.sort((a,b)=>a-b);
 if(s.includes('medián'))return rounded((values[Math.floor((values.length-1)/2)]+values[Math.floor(values.length/2)])/2);
 if(/csökken|legnagyobbtól|legkisebbig/.test(s))values.reverse();
 if(!/sorrend|rendez|legnagyobbtól|legkisebbtől|növekv|csökken/.test(s)){
  const m=s.match(/(?:(első|második|harmadik|negyedik|ötödik) )?leg(kisebb|nagyobb)/);
  if(!m)return;
  const rank=Math.max(0,['első','második','harmadik','negyedik','ötödik'].indexOf(m[1]));
  return values.at(m[2]==='kisebb'?rank:-1-rank)?.toString();
 }
 if(!/növekv|csökken|legkisebbtől|legnagyobbtól|legkisebbig|legnagyobbig/.test(s))return;
 return /json/.test(s)?JSON.stringify(values):values.join(s.includes('szóköz')?' ':', ');
}
