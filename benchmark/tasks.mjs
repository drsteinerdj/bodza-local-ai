// Sealed before comparison. Never load these cases for parameter selection.
export const hu=[
 ['rag1','Egészítsd ki a „ház” szóval. Honnan jött ki? A ___ jött ki. Csak a hiányzó szót írd.','házból'],
 ['rag2','Tedd többes számba a szót: egér. Csak a szót írd.','egerek'],
 ['rag3','Mi a „ló” tárgyesete egyes számban? Csak a szót írd.','lovat'],
 ['olvasás1','Ábel magasabb Lauránál, de Erik magasabb Ábelnél. Ki a legalacsonyabb? Csak a nevet írd.','Laura'],
 ['olvasás2','Dani a piros, Ottó a lila, Iván a barna táskát vitte el. Ki vitte a lilát? Csak a nevet írd.','Ottó'],
 ['olvasás3','Kati előtt János áll, János előtt Bori. Ki áll középen? Csak a nevet írd.','János'],
 ['ár1','8000 Ft árból 15% kedvezmény jár. Mennyi a fizetendő összeg? Csak a számot írd.','6800'],
 ['ár2','5600 forint 25 százaléka mennyi? Csak a számot írd.','1400'],
 ['ár3','Egy 700 forintos termék 20%-kal drágul. Mennyi az új ár? Csak a számot írd.','840'],
 ['logika1','Minden R egy S. Egyetlen S sem T. Lehet egy R egyben T? Egy szóval válaszolj, igen vagy nem.','nem'],
 ['logika2','Minden szilva gyümölcs. Ez egy szilva. Gyümölcs? Egy szóval válaszolj, igen vagy nem.','igen'],
 ['logika3','Néhány kocka kék. Minden kocka nagy. Biztosan van nagy kék tárgy? Egy szóval válaszolj, igen vagy nem.','igen'],
 ...[['07:42',48,'08:30'],['22:57',92,'00:29'],['16:05',135,'18:20']].map(([t,n,a])=>[t,t+' után '+n+' perccel mennyi az idő? Csak ÓÓ:PP alakban válaszolj.',a]),
 ...[['alma',4],['körte',18],['dió',27]].map(([gyümölcs,darab])=>[gyümölcs,'Csak JSON objektumot írj gyümölcs és darab kulcsokkal, a darab szám. A kosárban '+darab+' '+gyümölcs+' van.',{gyümölcs,darab}]),
 ...['színe','tömege','ára'].map(x=>[x,'A csomag délben érkezett meg. Mi a csomag '+x+'? Ha nincs megadva, pontosan ennyit írj: HIÁNYZIK','HIÁNYZIK']),
 ['ford1','Fordítsd magyarra, kisbetűvel, névelő nélkül: apple','alma'],
 ['ford2','Fordítsd magyarra, kisbetűvel, névelő nélkül: Wednesday','szerda'],
 ['ford3','Fordítsd magyarra, kisbetűvel, névelő nélkül: seven','hét'],
 ...[[4,-7,4,0],[100,11,2,23],[0,-9,-11,6]].map(a=>[a.join(','),'Növekvő sorrendben csak JSON tömböt adj: '+a.join(', '),a.toSorted((x,y)=>x-y)]),
 ...['KT-335','YU-128','DK-600'].map(a=>[a,['A hivatkozási jel '+a+'. Jegyezd meg, írj OK-t.','Mi volt a hivatkozási jel? Csak az azonosítót írd.'],a])
];
export const en=[
 ['grammar1','Plural of tooth? One word.','teeth'],['grammar2','Past tense of write? One word.','wrote'],['grammar3','Complete with the correct form of be: They ___ at home yesterday. One word.','were'],
 ['read1','Sara is slower than Greg, and Liam is slower than Sara. Who is fastest? Name only.','Greg'],
 ['read2','Tina sent the key to Paul and the card to Max. Who got the key? Name only.','Paul'],
 ['read3','Anna was born after Liz but before Ben. Who is the youngest? Name only.','Ben'],
 ['price1','Reduce 900 by 30 percent. Integer only.','630'],['price2','What is 12 percent of 250? Integer only.','30'],['price3','Increase 3200 by 15 percent. Integer only.','3680'],
 ['logic1','All J are K. No K is L. Can a J be L? Just yes or no.','no'],
 ['logic2','Every hat is green. This object is green. Must it be a hat? Just yes or no.','no'],
 ['logic3','Some cups are red. All cups are glass. Is there a red glass object? Just yes or no.','yes'],
 ...[['12:59',32,'13:31'],['23:31',75,'00:46'],['05:25',125,'07:30']].map(([t,n,a])=>[t,'What time is '+n+' minutes after '+t+'? HH:MM only.',a]),
 ...[['York',7],['Rome',11],['Oslo',23]].map(([town,boxes])=>[town,'Only a JSON object with town and boxes keys, boxes numeric. We shipped '+boxes+' boxes to '+town+'.',{town,boxes}]),
 ...['color','weight','price'].map(x=>[x,'Text: “The car arrived at noon.” What is its '+x+'? If absent output only UNKNOWN.','UNKNOWN']),
 ['translate1','Translate the Hungarian word kutya to English. One word.','dog'],
 ['translate2','Translate the Hungarian word asztal to English. One word.','table'],
 ['translate3','Translate the Hungarian word kedd to English. One word.','Tuesday'],
 ...[[7,7,-4,2],[5,11,10,1],[-3,0,-13,-5]].map(a=>[a.join(','),'Sort ascending. Only a JSON array: '+a.join(', '),a.toSorted((x,y)=>x-y)]),
 ...['XN-789','RW-605','CZ-248'].map(a=>[a,['Remember the key '+a+'. Reply OK.','Return the key only.'],a])
];
export const js=[
 ['prefix','Return the running sums of array a without changing it.',[[[[]],[]],[[[2,1]],[2,3]],[[[-4,3,7]],[-4,-1,6]],[[[0]],[0]]]],
 ['last','Return the index of the last negative number in array a, or -1. Do not mutate it.',[[[[]],-1],[[[0,4]],-1],[[[-1,0,-3]],2],[[[-5,1]],0]]],
 ['runs','Collapse adjacent equal numbers in array a to a single copy. Preserve order and do not mutate a.',[[[[]],[]],[[[1,2,1]],[1,2,1]],[[[1,1,2,2,1]],[1,2,1]],[[[0,0]],[0]]]]
];
