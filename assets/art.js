(function(){
 'use strict';
 // Each object is drawn locally, with a separate paint namespace per instance.
 let seq=0;
 const palettes=[
 ['#5ecaff','#245cff','#1131bc','#9dcfff'],['#ffb482','#ff603b','#c82c13','#ffd6ba'],
 ['#5af2d3','#0ab997','#007361','#baffdf'],['#cdadff','#9060f4','#4b1fba','#e4d5ff'],
 ['#ffb3d3','#ff5688','#c12c72','#ffcee3'],['#ffdf7c','#ffa620','#c85a04','#ffebbd'],
 ['#8ed8ff','#358bfe','#1450ca','#c4eeff'],['#ffafa1','#f7454b','#bd1e3d','#ffe0d7']
 ];
 function illustration(n){
  const [light,main,deep,pale]=palettes[n-1],id='craft'+(++seq)+'-',url=k=>'url(#'+id+k+')';
  const grad=(k,stops,x='0.68',y='1')=>`<linearGradient id="${id+k}" x1=".1" y1="0" x2="${x}" y2="${y}">${stops.map((c,i)=>`<stop offset="${i/(stops.length-1)}" stop-color="${c}"/>`).join('')}</linearGradient>`;
  let defs=grad('a',[light,main,deep],'0.35')+grad('b',[main,deep],'0.9')+grad('c',['#fff',pale,light])+grad('d',['white','#fffeff',pale],'0.95')+grad('e',[light,pale,'white',light,main],'1','.32')+grad('f',['#fff',light,main],'0.81')+grad('g',['#fef5b7','#ffcc52','#fa8527'],'1')+grad('h',['#9eb5ff','#4160eb','#1625a8'])+grad('i',['#ffffff','#ecf2ff','#c1cff2'],'1','.52')+grad('j',[pale,light,main],'1','.42')
   +`<filter id="${id}sh" x="-60%" y="-65%" width="260%" height="260%"><feDropShadow dx="0" dy="8" stdDeviation="6" flood-color="${deep}" flood-opacity=".25"/></filter>`;
  const fill=c=>c.length===1?url(c):c,sh=`filter="${url('sh')}"`,
  R=(x,y,w,h,r,c,more='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill(c)}" ${more}/>`,
  E=(x,y,w,h,c,more='')=>`<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${h}" fill="${fill(c)}" ${more}/>`,
  P=(d,c,more='')=>`<path d="${d}" fill="${fill(c)}" ${more}/>`,
  L=(d,c,w,more='')=>`<path d="${d}" fill="none" stroke="${fill(c)}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${more}/>`,
  G=(tr,s,attr='')=>`<g transform="${tr}" ${attr}>${s}</g>`,shine='stroke="#fff" stroke-opacity=".76" stroke-width="1.8"';
  let s='',p='';
  switch(n){
   case 1:
    p=E(112,99,74,70,'b')+E(114,93,74,70,'e',shine)+E(114,93,65,61,'a')+E(114,93,61,57,'d',shine);
    for(let i=0;i<16;i++)p+=G(`rotate(${22.5*i} 114 93)`,R(112,41,4,i%4===0?11:6,2,i%4===0?deep:light));
    p+=G('rotate(29 114 93)',P('M114 26 135 93 114 160 94 93Z','b',sh)+P('M114 26 135 93 114 86 94 93Z','#ff6848')+P('M114 26 114 86 94 93Z','#ffab79')+P('M94 93 114 86 114 160Z','a')+P('M114 86 135 93 114 160Z','b'))+E(114,93,12,12,'i',sh)+E(114,92,6,6,'a');
    s=G('translate(6 -6) skewX(-6)',p,sh);break;
   case 2:
    p=R(50,32,154,107,16,'b')+R(50,27,154,106,16,'e',shine)+R(32,39,160,110,16,'b')+R(32,34,160,110,16,'d',shine)+R(20,47,159,108,14,'b',sh)+R(20,40,159,109,14,'a',shine)+R(24,43,151,100,12,'j')+R(25,44,149,99,11,'a');
    p+=P('M83 70Q83 64 90 67L127 88Q134 92 127 97L90 119Q83 122 83 115Z','d',sh)+L('M38 134H156',pale,3,'opacity=".62"')+L('M38 134H87','white',4)+E(87,134,5,5,'white');
    s=G('translate(13 1) rotate(-8 107 94) skewX(-4)',p,sh);break;
   case 3:
    p=P('M22 136L122 111 198 140 101 172Q96 174 90 172L22 144Z','c')+P('M22 136L122 106 198 133 95 164Z','d',shine);
    for(let i=0;i<3;i++){
     const x=41+i*48,y=[102,78,35][i],b=137+i*3;
     p+=P(`M${x} ${y}l25 8v${b-y}l-25 -9Z`,i===0?'c':'j')+P(`M${x+25} ${y+8}l19 -8v${b-y}l-19 8Z`,i===0?'a':'b')+P(`M${x} ${y}l19 -8 25 8 -19 8Z`,i===2?'c':'d',shine);
    }
    p+=L('M31 84 70 51 91 56 121 22M102 23 121 22 122 42','a',10,sh)+L('M32 81 70 48 91 53 121 19M103 20 121 19 122 39','c',3);
    s=G('rotate(-5 110 90)',p,sh);break;
   case 4:
    p=R(38,28,125,135,15,'b')+R(38,22,125,135,15,'a',shine)+R(51,14,121,134,14,'c')+R(51,9,121,134,14,'d',shine)+R(67,33,59,13,5,'a')+L('M68 66H146M68 82H136M68 98H116M68 114H100','j',6);
    p+=G('rotate(40 154 100)',R(142,19,26,109,10,'g')+R(142,42,26,86,2,'a')+R(142,40,26,9,2,'e')+P('M142 128L155 153 168 128Z','g')+P('M150 144 155 154 160 144Z',deep),sh);
    s=G('rotate(-8 105 80)',p,sh);break;
   case 5:
    p=G('rotate(12 115 93)',R(47,27,146,115,12,'a')+R(49,22,146,115,12,'c',shine))+R(28,32,150,122,13,'b')+R(28,26,150,122,13,'d',shine)+R(38,36,130,94,9,'a')+E(132,61,14,14,'g')+P('M38 107 74 65Q78 60 84 65L146 130H46Q38 130 38 122Z','d')+P('M76 130 124 85Q130 79 136 85L168 110V122Q168 130 161 130Z','c')+E(153,140,4,4,'j');
    s=G('rotate(-10 105 90)',p,sh);break;
   case 6:
    p=R(41,108,129,46,9,'b')+R(42,104,128,43,7,'h')+R(50,112,122,26,3,'d')+P('M52 122H170V126H52Z',pale)+P('M58 64V100Q105 136 154 100V64Z','a')+P('M16 60 105 17 200 60 105 104Z','b')+P('M16 54 105 12 200 54 105 97Z','g',shine)+L('M106 51 183 62V115','h',5)+E(106,51,11,5,'h')+E(183,118,7,9,'h')+P('M177 121L173 141Q184 149 194 141L189 121Z','h');
    s=G('rotate(-8 105 90)',p,sh);break;
   case 7:
    p=P('M110 24V82 M54 127V97H163V130','none')+L('M110 57V97 M54 127V97H163V130','a',8);
    for(const [i,x,y]of [[0,76,12],[1,20,106],[2,129,106]])p+=R(x,y+6,67,50,13,'b')+R(x,y,67,50,13,i===1?'d':i===2?'h':'a',shine)+[L('M95 31H122M95 42H115','white',5),L('M39 130L50 140 69 120','a',6),E(149,131,4,4,'white')+E(162,131,4,4,'white')+E(175,131,4,4,'white')][i];
    s=G('rotate(-8 105 90)',p,sh);break;
   case 8:
    p=R(73,13,68,52,12,'b')+R(73,9,68,52,12,'a')+R(84,21,46,26,5,'d')+R(25,43,166,118,23,'b')+R(25,36,166,117,22,'a',shine)+R(35,43,146,103,19,'j')+R(35,44,146,102,19,'a')+R(55,38,19,24,4,'i')+R(144,38,19,24,4,'i')+P('M97 67H119V86H140V108H119V129H97V108H76V86H97Z','d',sh);
    s=G('translate(9 0) rotate(-8 105 90) skewX(-5)',p,sh);break;
  }
  return `<svg class="object" viewBox="0 -5 220 196" fill="none" aria-hidden="true"><defs>${defs}</defs>${s}</svg>`;
 }
 window.drawArt=illustration;
})();

