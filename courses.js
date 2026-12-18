const ARF_IDS=new Set('R1 R2 PR3 PR4 R5 PR6 PR7 PR8 APR9 R10 R11 R13 R14 R15 R16 R17 R18 PR19 PR20 R21 PR22'.split(' '));
const ZOOM_RIGHT=new Set('S2 S24 A9 A24 R10 R11 PR22'.split(' '));
const switchSigns=new Set(['R13','R14','R15','R16']);
const followsR5=['S15','S16','A19'];
const endsFront=new Set(['S14','S17','A15','A16','P5','P14','P15','R5']);
const leaveNext=new Set(['A9','APR9','P9','R10','A15','A16','A17','A18','P14','P15','P16','P17','P18','R5']);
const paceIds=new Set(['S18','S19','A8','P21']);

function corner(route,i){
  const [a,b,c]=route.slice(i-1,i+2);
  const x=b.rx-a.rx,y=b.ry-a.ry,u=c.rx-b.rx,v=c.ry-b.ry;
  return Math.round(Math.atan2(x*v-y*u,x*u+y*v)*180/Math.PI);
}
function checkSequence(list,cls){
  const zoom=cls==='Zoom 2', problems=[],seen=new Map();
  let right=false,count=0,jumps=0;
  list.forEach((s,i)=>{
    const id=s.id, next=list[i+1], prior=list[i-1];
    const warn=t=>problems.push('#'+(i+1)+' '+id+' • '+t);
    const conditional=zoom&&(id==='R11'&&right||followsR5.includes(id)&&prior?.id==='R5');
    if(!s.pool.includes(POOL_KEY[cls])&&!conditional)warn('Outside this class');
    if(zoom&&followsR5.includes(id)&&!conditional)warn('Use only following R5');
    if(id==='R1'&&!right)warn('Requires right-side heeling');
    if(zoom&&id==='R5'&&!followsR5.includes(next?.id))warn('Follow with S15, S16 or A19');
    if(s.isLeave&&!leaveNext.has(next?.id))warn('Check required return or recall');
    if(s.isRecall&&!prior?.isLeave&&!(id==='R5'&&endsFront.has(prior?.id)))warn('Check preceding leave');
    if(endsFront.has(id)&&!next?.front&&!['R5','A19'].includes(next?.id))warn('Check transition from front');
    if(s.front&&!endsFront.has(prior?.id)&&prior?.id!=='R21')warn('Check preceding front position');
    if(id==='R21'&&!next?.front&&!['S14','A19'].includes(next?.id))warn('Check Send Out Around follow-up');
    if(paceIds.has(id)&&next&&next.id!=='S20'&&(['Starter','Zoom 1'].includes(cls)||next.id!==(id==='S18'?'S19':'S18')))warn('Check return to normal pace');
    if(id==='S20'&&!paceIds.has(prior?.id))warn('Normal requires a preceding pace change');
    if(seen.has(id)&&!s.multi&&!(zoom&&id==='R16'&&seen.get(id)===1))warn('Check repeated sign');
    seen.set(id,(seen.get(id)||0)+1);
    if(['APR9','P9','A9'].includes(id)){
      jumps++;
      if(cls==='Advanced'&&jumps>2||['Zoom 1.5','ARF'].includes(cls)&&jumps>3||zoom&&jumps>4)warn('Jump limit');
      if(cls==='Advanced'&&prior?.id==='A9')warn('Separate moving jumps');
      if(i>=2&&list.slice(i-2,i).every(t=>['APR9','P9','A9'].includes(t.id)))warn('Three consecutive jumps');
    }
    if(s.modifier&&(cls!=='ARF'||!s.ss||switchSigns.has(id)))warn('R12 needs a designated ss exercise');
    if(s.modifier||switchSigns.has(id)){
      right=!right;
      if(zoom)count=0;
    }else if(right){
      if(zoom?!ZOOM_RIGHT.has(id):!s.rs)warn('Not listed on right');
      if(++count>(zoom?1:4))warn(zoom?'Return left or finish after one right exercise':'More than four right exercises');
    }
    if(zoom&&id==='R11')warn('Conditional right-side Table. Confirm interpretation with C-WAGS before use');
  });
  return problems;
}

// Ordered locations in feet, including Start and Finish. Each centre crossing
// is travel between stations, never an extra exercise.
const rallySamples = {
  'Starter': {
    ids:'S32 S18 S20 S23 S11 S2 S33 S30 S33 S2 S19 S20 S24 S10 S1 S32 S21',
    points:[[5,65],[5,55],[12.5,47.5],[20,40],[30,30],[37.5,22.5],[45,15],[35,5],[25,5],[15,5],[5,15],[12.5,22.5],[20,30],[30,40],[37.5,47.5],[45,55],[35,65],[25,65],[15,65]]
  },
  'Advanced': {
    ids: "S32 S25 A5 A4 A21 S33 A20 A1 S33 S25 S35 S34 S18 S20 A3 A6 A8 S20",
    credit: "Map credit · Cynthia Sweet · July 6, 2013",
    file: "Advanced.Zoom1_.5_examples.pdf",
    page: 3,
    stations: [[141,726],[222,600],[446,332],[514,218],[401,201],[333,216],[246,218],[124,210],[143,294],[202,340],[510,501],[261,612],[325,679],[409,756],[509,834],[326,849],[292,809],[139,607]],
    path: "M115 802 L115 735 Q115 705 138 687 L220 577 C254 574 276 552 264 531 S271 483 296 480 S344 462 329 433 S334 389 360 377 L490 186 Q524 158 502 201 L463 249 l-23 -25 -19 20 -18 -13 -18 16 L365 212 Q350 182 322 182 H100 V278 Q100 306 129 322 L190 373 M389 501 L474 537 C522 570 530 501 474 537 L251 653 C210 673 211 627 251 653 L484 854 Q514 898 464 876 L154 568",
    secondWeave: "M190 373 C208 400 229 405 237 388 S278 390 287 427 S312 482 335 465 S374 469 389 501",
    arrows: [[115,765,-90],[185,624,-53],[407,307,-56],[478,230,128],[299,182,180],[100,248,90],[159,345,36],[430,518,23],[365,596,153],[340,730,41],[434,811,41],[386,799,-135],[219,633,-135]],
    cones: [[247,561],[279,507],[313,453],[342,400],[211,380],[261,417],[363,490]],
    ends: [115,825,126,549],
    note: "Seven cones. Follow the solid line at 2 and the dashed line at 10. Both weaves use the centre cone. Stations 16 and 17 are joined. The return diagonal is approximate."
  },
  'Pro': {
    ids:'S32 PR4 PR19 S23 PR20 S33 P1 S18 S20 PR6 S2 S33 PR7 P18 S24 P12 S32 P2 S19 S20',
    points:[[5,65],[5,55],[12.5,47.5],[20,40],[30,30],[37.5,22.5],[45,15],[45,5],[35,5],[25,5],[15,5],[5,5],[5,15],[12.5,22.5],[20,30],[30,40],[37.5,47.5],[45,55],[45,65],[35,65],[25,65],[15,65]]
  },
  'ARF': {
    ids:'S33 PR4 PR19 S23 PR20 S32 S1 PR7 A18 R2 S1 S32 PR8 A17 S24 PR6 S33 S2 PR3 S30',
    points:[[45,65],[45,55],[37.5,47.5],[30,40],[20,30],[12.5,22.5],[5,15],[5,5],[15,5],[25,5],[35,5],[45,5],[45,15],[37.5,22.5],[30,30],[20,40],[12.5,47.5],[5,55],[5,65],[15,65],[25,65],[35,65]]
  },
  'Zoom 1': {
    ids:'S32 S18 S20 S23 S21 S2 S33 S24 S33 S2 S19 S20 S22 S31 S1',
    points:[[45,5],[45,15],[37.5,22.5],[30,30],[20,40],[12.5,47.5],[5,55],[15,65],[25,65],[35,65],[45,55],[37.5,47.5],[30,40],[20,30],[12.5,22.5],[5,15],[15,5]]
  },
  'Zoom 1.5': {
    ids:'S33 A21 R2 A22 S23 S1 S32 PR3 S32 S1 A24 A17 S24 A23 S2 S33',
    points:[[45,65],[45,55],[37.5,47.5],[30,40],[20,30],[12.5,22.5],[5,15],[15,5],[25,5],[35,5],[45,15],[37.5,22.5],[30,30],[20,40],[12.5,47.5],[5,55],[15,65],[25,65]]
  },
  'Zoom 2': {
    ids:'S32 PR19 S18 S20 PR20 S33 P1 PR7 P18 PR4 S2 S33 PR6 S23 S19 S20 S32 P2 R2 S24',
    points:[[45,5],[45,15],[37.5,22.5],[30,30],[20,40],[12.5,47.5],[5,55],[5,65],[15,65],[25,65],[35,65],[45,65],[45,55],[37.5,47.5],[30,40],[20,30],[12.5,22.5],[5,15],[5,5],[15,5],[25,5],[35,5]]
  }
};

function showRallySample(cls){
  const sample=rallySamples[cls];
  const list=sample.ids.split(' ').map(id=>RALLY_SIGNS_DATA.find(s=>s.id===id));
  const key=Object.keys(CLASSES).find(k=>CLASSES[k].type==='rally'&&CLASSES[k].name===cls);
  const rule=CLASSES[key];
  const buttons=document.getElementById('rally-class-btns');
  buttons.replaceChildren();
  for(const name of Object.keys(rallySamples)){
    const b=document.createElement('button');
    b.className='btn'+(name===cls?' active-ral':'');
    b.textContent=name;
    b.setAttribute('aria-pressed',String(name===cls));
    b.onclick=()=>showRallySample(name);
    buttons.append(b);
  }
  if(sample.stations)return showArchiveCourse(sample,list,key);
  const pts=sample.points.map(([x,y])=>[10*x,10*y]);
  const segments=pts.slice(1).map(([x,y],i)=>{
    const [u,v]=pts[i],angle=Math.atan2(y-v,x-u)*180/Math.PI;
    const segment='M'+u+' '+v+' L'+x+' '+y;
    return '<path d="'+segment+'" stroke="#fffdf8" stroke-width="15"/>'+
      '<path d="'+segment+'" stroke="#176554" stroke-width="5"/>'+
      '<path transform="translate('+(u+.65*(x-u))+' '+(v+.65*(y-v))+') rotate('+angle+')" d="M-10 -9 L10 0 L-10 9 Z" fill="#176554"/>';
  }).join('');
  const markers=pts.map(([x,y],i)=>{
    const end=i===pts.length-1,ex=list[i-1];
    const color=!i?'#176554':end?'#993d22':'#213749';
    return '<g transform="translate('+x+' '+y+')"><circle r="21" fill="'+color+'" stroke="white" stroke-width="3"/>'+
      '<text y="7" fill="white" font-size="21">'+(!i?'S':end?'F':i)+'</text>'+
      '<text y="40" font-size="17" fill="'+color+'" stroke="#fffdf8" paint-order="stroke" stroke-width="5">'+(ex?ex.id:end?'Finish':'Start')+'</text></g>';
  }).join('');
  document.getElementById('rally-output').innerHTML=`
    <h2>${cls} · Sample course</h2>
    <p>50 × 70 ft · ${list.length} exercises · ${rule.timeLimit}</p>
    <p>Follow the arrows from S to F. Go straight across the centre both times. Turn only at the numbered exercises.</p>
    <div class="sample-layout">
      <svg id="rally-svg-map" role="img" aria-label="${cls} practice course. Follow the numbered list from Start to Finish." viewBox="0 0 500 700" font-family="system-ui" font-weight="700" text-anchor="middle">
        <rect width="500" height="700" fill="#fffdf8"/>${segments}${markers}
      </svg>
      <ol>${list.map(s=>'<li><b>'+s.id+'</b> '+s.name+'</li>').join('')}</ol>
    </div>
    <p>Practice example · Check clearances and the actual trial briefing before walking a course.</p>
    <button id="sample-rules" class="btn">View ${cls} rules</button>`;
  document.getElementById('sample-rules').onclick=()=>go(key);
}

function showArchiveCourse(sample,list,key){
  const {credit,file,page,stations,path,arrows,cones,ends:[sx,sy,fx,fy],note}=sample;
  const output=document.getElementById('rally-output');
  output.innerHTML=`
    <h2>Advanced · Historical sample</h2>
    <p>${credit} · ${list.length} exercises</p>
    <p>${note}</p>
    <div class="archive-tools"><button class="btn" id="map-size" aria-pressed="false">Enlarge map</button>
      <button class="btn" id="map-print">Print</button></div>
    <p id="station-caption" aria-live="polite">Select a station on the map or in the list.</p>
    <div class="sample-layout archive-layout">
      <div class="archive-ring">
        <svg id="rally-svg-map" viewBox="50 125 495 800" aria-label="Advanced course with station 2 solid and station 10 dashed" text-anchor="middle" font-family="system-ui" font-weight="700">
          <rect width="100%" height="100%" x="50" y="125" fill="#f5faf9"/>
          <path d="${sample.secondWeave}" fill="none" stroke="#374596" stroke-width="5" stroke-dasharray="11 7"/>
          <path d="${path}" fill="none" stroke="#12847c" stroke-width="4" stroke-linejoin="round"/>
          ${arrows.map(([x,y,a])=>`<path transform="translate(${x} ${y}) rotate(${a})" d="M11 0 L-9 -8 -5 0 -9 8Z" fill="#064e4c"/>`).join('')}
          ${cones.map(([x,y])=>`<path transform="translate(${x} ${y})" d="M0 -10 L9 7 H-9Z" stroke="#8b480c" fill="#ffc66c" stroke-width="2"/>`).join('')}
          ${[[sx,sy,'START'],[fx,fy,'FINISH']].map(([x,y,label])=>`<rect x="${x-39}" y="${y-15}" width="78" height="30" rx="6" fill="${label==='START'?'#09685e':'#924213'}"/><text x="${x}" y="${y+6}" font-size="17" fill="white">${label}</text>`).join('')}
          ${stations.map(([x,y],i)=>`<g tabindex="0" role="button" aria-pressed="false" aria-label="${i+1} ${list[i].name}" transform="translate(${x} ${y})"><circle r="18" stroke="white" stroke-width="2" fill="#153449"/><text fill="white" font-size="19" y="7">${i+1}</text></g>`).join('')}
        </svg>
      </div>
      <ol>${list.map((s,i)=>`<li><button aria-pressed="false"><b>${s.id}</b> ${s.name}${i===1?" (solid)":i===9?" (dashed)":""}</button></li>`).join('')}</ol>
    </div>
    <p>Historical example · Connecting lines are approximate. No ring scale supplied. Check current rules before setup.
    <a target="_blank" rel="noopener" href="https://c-wags.org/wp-content/uploads/2017/01/${file}#page=${page}">Original C-WAGS map, page ${page}</a></p>
    <button id="sample-rules" class="btn">View Advanced rules</button>`;
  const dots=output.querySelectorAll('svg g'),rows=output.querySelectorAll('li button');
  dots.forEach((dot,i)=>{
    dot.onclick=rows[i].onclick=()=>{
      dots.forEach((d,j)=>{
        d.setAttribute('aria-pressed',String(i===j));
        rows[j].setAttribute('aria-pressed',String(i===j));
      });
      output.querySelector('#station-caption').textContent=(i+1)+' · '+list[i].id+' · '+list[i].name;
    };
    dot.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();dot.onclick()}};
  });
  const size=output.querySelector('#map-size');
  size.onclick=()=>{
    const large=output.querySelector('.archive-ring').classList.toggle('large');
    size.setAttribute('aria-pressed',String(large));
    size.textContent=large?'Fit map':'Enlarge map';
  };
  output.querySelector('#map-print').onclick=()=>window.print();
  output.querySelector('#sample-rules').onclick=()=>go(key);
}
