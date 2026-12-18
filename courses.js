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
    ids:'S33 A5 A21 S23 A22 S32 S6 A14 A18 S30 S1 S32 A23 A24 A17 S24 A1 S33 S21',
    points:[[45,65],[45,55],[37.5,47.5],[30,40],[20,30],[12.5,22.5],[5,15],[5,5],[15,5],[25,5],[35,5],[45,5],[45,15],[37.5,22.5],[30,30],[20,40],[12.5,47.5],[5,55],[15,65],[25,65],[35,65]]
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
