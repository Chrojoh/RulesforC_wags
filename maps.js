// Coordinates in feet. Distances refer to markers. Measure actual object edges on site.
const MAP_LAYOUTS = {};
function makeExamples() {
  const odors = ['Birch','Cypress','Clove Bud','Anise'];
  function layout(key,w,h,points,hides,distractions=[],extra={}) {
    const items=points.map(([x,y,kind='item'],i)=>{
      const item={x,y,kind};
      if(hides.includes(i)) item.hide=odors[hides.indexOf(i)];
      if(distractions.includes(i)) item.distraction=true;
      return item;
    });
    MAP_LAYOUTS[key]={gridFt:[w,h],cellFt:5,k:Math.min(24,Math.floor(800/w)),items,...extra};
  }
  const row=(n,x,y,gap,kind)=>Array.from({length:n},(_,i)=>[x+i*gap,y,kind]);
  const start={startCones:{x1:2,y1:19,x2:8,y2:19}};
  layout('patrol1',25,21,[...row(5,3,4,4,'box'),...row(4,5,12,4,'box')],[3],[],start);
  layout('detective2',28,26,[...row(9,2,2,3),[6,16,'table'],[4,14,'chair'],[8,14,'chair'],[4,18,'chair'],[8,18,'chair'],[6,20,'chair']],[10,7],[],{startCones:{x1:10,y1:24,x2:16,y2:24}});
  MAP_LAYOUTS.detective2.items[10].height=15;
  const field=Array.from({length:24},(_,i)=>[3+5*(i%6),3+5*Math.floor(i/6)]);
  layout('investigator3',32,24,field.slice(0,18),[0,4,14],[11],start);
  layout('superSleuth4',32,24,field,[0,1,9,21],[17],start);
  layout('privateInvestigator',32,24,field,[0,1,14],[],start);
  layout('detectiveDiversions',32,24,field,[0,15],[1,5,12,23],start);
  for(const [key,height] of Object.entries({investigator3:30,superSleuth4:40,privateInvestigator:40,detectiveDiversions:40})){
    const items=MAP_LAYOUTS[key].items;
    items[0].height=height;
    items[0].kind='shelf';
    if(key==='investigator3') items[4].inaccessible=true;
  }
  layout('ranger1',25,13,row(8,2,2,3,'box'),[3],[],{handlerLine:{y:9.5,label:'7–8 ft • HANDLER LINE'}});
  layout('ranger2',37,17,row(12,2,2,3).map(([x,y],i)=>[x,y,i%3===0?'chair':'item']),[0,7],[],{handlerLine:{y:13,label:'10–12 ft • HANDLER LINE'}});
  layout('ranger3',32,22,[...row(10,6.2,2,2.1),[1,6],[1,10],[31,6],[31,10]],[2,6],[13],{handlerArea:{x:13,y:14,w:6,h:5,label:'30 sq ft'}});
  MAP_LAYOUTS.ranger3.items[2].height=15;
  layout('ranger4',32,24,[...row(9,4,3,3),...row(9,4,8,3)],[2,4],[8],{handlerArea:{x:13,y:18,w:5,h:3,label:'15 sq ft'}});
  MAP_LAYOUTS.ranger4.items[2].height=20;
  layout('ranger5',34,25,[...row(11,2,14,3),...row(11,2,19,3)],[2,4],[10],{handlerChair:{x:17,y:3},handlerStartLine:{xc:17,y:6,halfW:3,label:'6 ft START LINE'}});
  for(let n=3;n<=6;n++){
    const points=[],hides=[],groups=n===3?3:4;
    for(let g=0;g<groups;g++){
      hides.push(g*n+1);
      for(let i=0;i<n;i++){
        let kind='box';
        if(n===4 && g>=2 && i>=2) kind='item';
        if(n===5 && g) kind=g<3 && i<3?'container':'item';
        if(n===6) kind=i%2?'item':'box';
        const step=n===6?1.5:2;
        points.push(n===6?[3+4*g,11-i*step,kind]:[6+g*((n-1)*step+4)+step*i,5,kind]);
      }
    }
    const setup=n===6?{handlerStartLine:{xc:9,y:15,halfW:7,label:'START • 4 ft to first row'}}:{dasherStarts:[{x:2,y1:2,y2:8}]};
    layout('dasher'+n,n===6?18:6+groups*(2*n+2),n===6?18:10,points,hides,n===6?[9,21]:n===5?[19]:[],setup);
  }
}

function inspectMap(key,m=MAP_LAYOUTS[key]){
  const r=CLASSES[key],a=m.items,h=a.filter(i=>i.hide),d=a.filter(i=>i.distraction);
  const [w,l]=m.gridFt,errors=new Set(),dist=(p,q)=>Math.hypot(p.x-q.x,p.y-q.y);
  const check=(ok,msg)=>{if(!ok)errors.add(msg)};
  const between=(v,min,max)=>v>=min-0.001 && v<=max+0.001;
  check(between(a.length,r.itemCount.min,r.itemCount.max??Infinity),'Item count');
  check(r.unknownCount?between(h.length,...r.hideRange):h.length===r.hides,'Hide count');
  check(d.length===r.distractions,'Distractions');
  check(!r.searchArea||between(w*l,r.searchArea.min,r.searchArea.max),'Area');
  check(a.every(i=>between(i.x,0,w)&&between(i.y,0,l)),'Boundary');
  const cap={detective2:18,investigator3:36,superSleuth4:48,privateInvestigator:48,detectiveDiversions:48,ranger2:18,ranger3:18,ranger4:24,ranger5:24};
  for(const i of h){
    check(r.scents.includes(i.hide),'Odor');
    check(between(i.height||0,0,cap[key]||0),'Height');
    for(const j of d)check(dist(i,j)>=parseFloat(r.minDistDistraction||0),'Distraction gap');
    for(const j of h)if(i!==j){
      const same=i.hide===j.hide;
      check(!same||!(r.scentsUnique||key==='dasher3'),'Distinct odors');
      check(dist(i,j)>=parseFloat((same?r.minDistSameScents:r.minDistDiffScents)||0),'Hide gap');
    }
  }
  for(const [i,p] of a.entries()){
    if(r.handlerDistFt){
      const b=m.handlerArea;
      const gap=b?Math.hypot(Math.max(b.x-p.x,0,p.x-b.x-b.w),Math.max(b.y-p.y,0,p.y-b.y-b.h)):
        m.handlerChair?dist(p,m.handlerChair):m.handlerLine.y-p.y;
      check(between(gap,r.handlerDistFt.min,r.handlerDistFt.max),'Handler distance');
    }
    for(const q of a.slice(i+1)){
      if(r.series==='Ranger'||key==='patrol1')check(dist(p,q)>=(key==='ranger5'?1:2),'Item spacing');
      if(key==='detective2'&&p.kind===q.kind)check(dist(p,q)>=(p.kind==='chair'?1:2),'Furniture spacing');
    }
    if(['ranger1','ranger2'].includes(key)&&i)check(dist(p,a[i-1])<=4,'Row gap');
  }
  if(m.handlerArea)check(between(m.handlerArea.w*m.handlerArea.h,r.handlerAreaSqFt.min,r.handlerAreaSqFt.max),'Handler area');
  const chairs=a.filter(i=>i.kind==='chair'),other=a.filter(i=>i.kind==='item');
  if(key==='detective2'){
    check(chairs.length===5&&between(other.length,9,10)&&between(a.filter(i=>i.kind==='table').length,1,2),'Furniture mix');
    check(chairs.every(i=>other.every(j=>dist(i,j)>=10)),'Chair to line');
    check(chairs.some(i=>i.hide)&&other.some(i=>i.hide)&&h.every(i=>!i.inaccessible),'Accessible seat and line hides');
  }
  if(key==='ranger2')check(between(chairs.length,4,5)&&chairs.some(i=>i.hide)&&other.some(i=>i.hide),'Chair and item mix');
  if(['ranger1','patrol1'].includes(key))check(a.every(i=>i.kind==='box'),'Boxes only');
  // Check the particular challenge combination chosen for each example.
  const elevated=(lo,hi)=>h.some(i=>between(i.height||0,lo,hi));
  const paired=(lo,hi)=>h.some(i=>h.some(j=>i.hide!==j.hide&&between(dist(i,j),lo,hi)));
  if(key==='investigator3')check(elevated(24,36)&&h.some(i=>i.inaccessible),'Elevation and inaccessible hide');
  if(['privateInvestigator','superSleuth4'].includes(key))check(elevated(36,48)&&paired(4,5),'Elevation and close odors');
  if(key==='detectiveDiversions')check(elevated(36,48)&&h.some(i=>d.some(j=>between(dist(i,j),4,5))),'Elevation and close distraction');
  if(key==='ranger3')check(elevated(12,18),'Elevated hide');
  if(key==='ranger4')check(elevated(16,24)&&paired(6,8),'Elevation and close odors');
  if(key==='ranger5')check(paired(6,8)&&m.handlerStartLine.halfW===3,'Odor challenge and start width');
  if(r.groups){
    const n=r.itemsPerGroup,vertical=n===6;
    const line=vertical?m.handlerStartLine:m.dasherStarts[0];
    check(vertical?line.y-a[0].y===4&&line.halfW*2>=12:a[0].x-line.x===4&&line.y2-line.y1>=5,'Start line');
    for(let g=0;g<r.groups;g++){
      const group=a.slice(g*n,g*n+n);
      check(group.filter(i=>i.hide).length===1,'One hide per group');
      if(n<6)check(group.filter(i=>i.kind==='box').length===(n===3||!g||n===4&&g===1?n:n===4?2:0),'Box mix');
      if(n===5&&[1,2].includes(g))check(group.filter(i=>i.kind==='container').length===3,'Container mix');
      for(let j=1;j<group.length;j++)check(between(dist(group[j],group[j-1]),n===6?1:1.5,n===6?1.5:2),'Group spacing');
      if(g&&group.length)check(dist(group[0],a[vertical?(g-1)*n:g*n-1])===4,'Between groups');
    }
  }
  return [...errors];
}
