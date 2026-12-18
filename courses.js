const ARF_IDS=new Set('R1 R2 PR3 PR4 R5 PR6 PR7 PR8 APR9 R10 R11 R13 R14 R15 R16 R17 R18 PR19 PR20 R21 PR22'.split(' '));
const ZOOM_RIGHT=new Set('S2 S24 A9 A24 R10 R11 PR22'.split(' '));
const switchSigns=new Set(['R13','R14','R15','R16']);
const followsR5=['S15','S16','A19'];
const endsFront=new Set(['S14','S17','A15','A16','P5','P14','P15','R5']);
const leaveNext=new Set(['A9','APR9','P9','R10','A15','A16','A17','A18','P14','P15','P16','P17','P18','R5']);
const paceIds=new Set(['S18','S19','A8','P21']);

// Shuffle whole sequences. A later turn must never split a leave from its recall.
function assembleCourse(pool,cls,cfg,w=50,h=70){
  const byId=new Map(pool.map(s=>[s.id,s]));
  const own=new Set(rallyOwnPool(pool,cls));
  const longer=Math.max(w,h),shorter=Math.min(w,h);
  const cols=Math.max(3,Math.floor((longer-8)/10)+1);
  const rows=Math.max(2,Math.floor((shorter-8)/10)+1);
  const top=Math.max(cfg.min,Math.min(cfg.max,cols*rows-2));
  const links=['S14 S15','S14 S16','S18 S20','S19 S20','A8 S20','A14 A17','A24 A18','PR7 A18','PR8 A17','PR7 P18','P21 S20','P5 P13'];
  const blocks=links.map(t=>t.split(' ').map(id=>byId.get(id))).filter(a=>a.every(Boolean));
  for(const s of pool){
    if(s.hdg||s.front||s.isLeave||s.isRecall||endsFront.has(s.id)||paceIds.has(s.id)||['S20','R1','R21','A19','R17'].includes(s.id))continue;
    blocks.push([s]);
  }
  for(let attempt=0;attempt<80;attempt++){
    const target=cfg.min+Math.floor(Math.random()*(top-cfg.min+1));
    const slots=Array(target).fill(null),used=new Set();
    const route=gridRoute(target,w,h);
    for(let i=1;i<=target;i++){
      const turn=corner(route,i);
      if(!turn)continue;
      const pro=turn>0?'P2':'P1';
      const sign=byId.has(pro)&&!used.has(pro)?byId.get(pro):byId.get(turn>0?'S1':'S2');
      used.add(sign.id);slots[i-1]=sign;
    }
    let quota=cfg.minFromOwn-slots.filter(s=>own.has(s)).length;
    const weight=b=>b.filter(s=>own.has(s)).length;
    const ordered=rShuffle(blocks).sort((a,b)=>weight(b)-weight(a));
    for(const b of ordered){
      if(b.some(s=>used.has(s.id)&&!s.multi))continue;
      if(quota<=0&&weight(b)&&cfg.minFromOwn)continue;
      const candidates=slots.map((_,i)=>i).filter(i=>b.every((s,j)=>slots[i+j]===null));
      if(!candidates.length)continue;
      const pos=rShuffle(candidates)[0];
      b.forEach((s,j)=>{slots[pos+j]=s;used.add(s.id)});
      quota-=weight(b);
    }
    if(quota>0||slots.filter(s=>s?.stat).length>target/3)continue;
    if(slots.includes(null)&&!byId.has('S25'))continue;
    const result=slots.map(s=>({...s||byId.get('S25')}));
    if(!checkSequence(result,cls).length)return result;
  }
  return [];
}
function gridRoute(n,w,h){
  const alongX=n<=18?w<h:w>=h,major=alongX?w:h,minor=alongX?h:w;
  const cols=Math.min(n<=18?4:n+2,Math.max(3,Math.floor((major-8)/10)+1));
  const rows=Math.ceil((n+2)/cols);
  return Array.from({length:n+2},(_,i)=>{
    const row=Math.floor(i/cols),col=row%2?cols-1-i%cols:i%cols;
    const u=4+col*(major-8)/(cols-1),v=rows===1?minor/2:4+row*(minor-8)/(rows-1);
    return alongX?{rx:u,ry:v}:{rx:v,ry:u};
  });
}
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
function setupReview(){
  const box=document.getElementById('review');
  box.innerHTML='<details><summary>Check a sign sequence</summary><p>Use the selected class. Enter IDs in order, e.g. S1 S22 S31. Append +R12 to an ARF switch, e.g. S11+R12. P3 also finds PR3. Omit Start and Finish.</p><textarea id="sequence" aria-label="Sign sequence"></textarea><button>Review signs</button><div role="status"></div></details>';
  const input=box.querySelector('textarea'),out=box.querySelector('[role]');
  input.oninput=()=>out.textContent='';
  box.querySelector('button').onclick=()=>{
    const cls=rallyState.selectedClass,cfg=RALLY_CLASSES_CFG[cls],list=[];
    for(const token of input.value.trim().toUpperCase().split(/[ ,\n]+/)){
      const id=token.replace(/\+R12$/,'').replace(/^P3$/,'PR3');
      const s=RALLY_SIGNS_DATA.find(t=>t.id===id);
      if(!s){out.textContent='Enter valid sign IDs. Check '+token;return}
      list.push({...s,modifier:token.endsWith('+R12')});
    }
    const errors=checkSequence(list,cls);
    const size=a=>a.reduce((n,s)=>n+(s.id==='R17'?4:1),0);
    const own=size(rallyOwnPool(list.filter(s=>s.pool.includes(POOL_KEY[cls])&&!(cls==='Zoom 2'&&s.id==='A19')),cls));
    if(size(list)<cfg.min||size(list)>cfg.max)errors.push('Need '+cfg.min+'–'+cfg.max+' exercises');
    if(own<cfg.minFromOwn)errors.push('Class quota requires '+cfg.minFromOwn);
    out.textContent=[cls+' · '+size(list)+' exercises · '+own+' class exercises',...errors,'Walk the course. Verify equipment, clearances, turn angles and joined signs.'].join('\n');
  };
  document.getElementById('rally-class-btns').addEventListener('click',()=>{out.textContent='';document.getElementById('rally-output').replaceChildren()});
}
