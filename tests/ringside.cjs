// Run with Node and Playwright. The server exposes only the app, on loopback.
const {chromium}=require('playwright');
const http=require('node:http');
const fs=require('node:fs');
const path=require('node:path');
const assert=require('node:assert/strict');
const types={js:'text/javascript',css:'text/css',html:'text/html',png:'image/png',json:'application/json'};
const server=http.createServer((req,res)=>{
  const name=req.url.split('?')[0].split('/').pop()||'index.html';
  if(!/^(index\.html|(courses|maps|sw|ringside)\.js|ringside\.css|rules-(180|192|512)\.png|manifest\.json)$/.test(name)){
    res.writeHead(404);res.end();return;
  }
  res.setHeader('Content-Type',types[name.split('.').pop()]);
  res.end(fs.readFileSync(path.resolve(__dirname,'..',name)));
});
async function run(){
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
  const browser=await chromium.launch({channel:process.env.CHANNEL||'chrome'});
  try{
    const page=await browser.newPage({viewport:{width:390,height:844}});
    const errors=[];
    page.on('pageerror',e=>errors.push(e.message));
    await page.goto('http://127.0.0.1:'+server.address().port+'/RulesforC_wags/');
    await page.waitForFunction(()=>navigator.serviceWorker.controller);
    await page.evaluate(()=>{
      const test=(ok,msg)=>{if(!ok)throw Error(msg)};
      test(document.querySelector('link[rel=apple-touch-icon]').href.endsWith('/rules-180.png'),'Rules Apple icon');
      test(document.querySelector('meta[name=apple-mobile-web-app-title]').content==='C-WAGS Rules','Apple label');
      test(Object.keys(CLASSES).length===58,'58 cards');
      test(scoring.length===37,'37 exercises');
      test(Object.keys(signPages).length===95,'95 signs / modifier');
      for(const key of Object.keys(MAP_LAYOUTS)){
        const problems=inspectMap(key);
        test(!problems.length,key+' '+problems);
        const bad=structuredClone(MAP_LAYOUTS[key]);
        bad.items.find(i=>i.hide).hide=null;
        if(key!=='privateInvestigator')test(inspectMap(key,bad).includes('Hide count'),key);
      }
      const wrong=structuredClone(MAP_LAYOUTS.ranger2);
      wrong.items[7].x=7.4;
      test(inspectMap('ranger2',wrong).includes('Hide gap'),'Ranger separation');
      test(CLASSES.team1.timeLimit===180&&CLASSES.zteam1.timeLimit===120,'Team times');
      test(CLASSES.ob3.exercises[3].key.includes('More than 2 ft'),'Go Out limit');
      test(scoring[13].nonQualifying.join().includes('90° or more'),'Honor limit');
      const seq=t=>t.split(' ').map(id=>RALLY_SIGNS_DATA.find(s=>s.id===id));
      test(!checkSequence(seq('R16 S2 R16'),'Zoom 2').length,'Zoom return');
      test(checkSequence(seq('R16 S2 S24 R16'),'Zoom 2').length,'Zoom right cap');
      test(!checkSequence(seq('S22 S1'),'Starter').length,'independent Zig');
      test(rallyOwnPool(seq('PR3 PR4 PR6 PR7 PR8 PR19 PR20 PR22'),'ARF').length===8,'ARF');
      for(const mode of ['Judge','Competitor']){
        $(mode).click();
        go('team1');
        const seriesNames=()=>Array.from(document.querySelectorAll('#series-btns-rules button'),b=>b.textContent.trim());
        test(seriesNames().join('|')==='Black Jack|Colors|Pairs|Team|Grab Bag','Games series '+seriesNames());
        $('game-variation').click();
        test(rulesState.classKey==='zteam1' && rulesState.series==='Team' && !seriesNames().some(n=>n.includes('Zoom')),'Team variation');
        $('game-variation').click();
        test(rulesState.classKey==='team1','return to Team');
        go('zoomOne');
        test(rulesState.discipline==='Rally' && seriesNames().includes('Zoom') && SERIES.Zoom.classes.length===3,'Rally Zoom');

        for(const [k,r] of Object.entries(CLASSES)){
          go(k);
          test($('brief').innerText.includes(r.name),k);
          if(mode==='Judge'){
            const items=Array.from(document.querySelectorAll('#brief .checkgrid label'),el=>el.textContent.trim());
            test(items.length && !items.some(t=>/^(none required|\d+[–\d]* *(ft|in|sq ft|min)?)$/i.test(t)),k+' unlabeled checklist value');
            if(r.minDistItems==='None required')test(items.includes('Search items — No minimum spacing required'),k+' item spacing');
            if(k==='superSleuth4')test(items.some(t=>t.startsWith('Distraction to hide — 4 ft')) && items.includes('Hide height — 48 in maximum'),'Super Sleuth measurements');
          }
          test(!/undefined|NaN/.test($('page-rules').innerText),k+' missing data');
          test(document.body.scrollWidth<=innerWidth,k+' page overflow');
          if(!r.type){
            $('example').click();
            test($('map-output').querySelector('svg'),k+' no SVG');
            test(document.body.scrollWidth<=innerWidth,k+' map overflow');
          }
        }
      }
      go('rallyAdvanced');
      $('Judge').click();
      go('superSleuth4');
      const choices=()=>document.querySelectorAll('.setup-options input');
      test(document.querySelector('.setup-options legend').textContent==='Must include at least 2 challenges' && choices().length===8,'Super Sleuth choices');
      choices()[0].click();choices()[7].click();
      go('ranger5');
      test(choices().length===4 && document.querySelector('.setup-options legend').textContent==='Must include 1 challenge','Ranger choices');
      go('superSleuth4');
      test(choices()[0].checked && choices()[7].checked && !choices()[1].checked,'independent choices');
      $('resetchecks').click();
      test(!document.querySelector('.setup-options :checked'),'clear challenges');
      go('rallyAdvanced');
      document.querySelector('#brief [data-check]').click();
      go('ranger5');
      document.querySelector('#brief [data-check]').click();
      test($('resetchecks').textContent==='Clear Setup Checklist','checklist label');
      $('resetchecks').click();
      test(!document.querySelector('#brief [data-check]:checked'),'current checklist cleared');
      go('rallyAdvanced');
      test(document.querySelector('#brief [data-check]').checked,'other checklist retained');
      showRallySample('Starter');
      document.querySelectorAll('.tab')[2].click();
      test($('rally-output').innerText.includes('Cynthia Sweet'),'Advanced tab from judge rules');
      switchTab('rules');
      $('build').click();
      test($('rally-output').innerText.includes('Cynthia Sweet'),'Advanced sample button');
      for(const cls of Object.keys(RALLY_CLASSES_CFG)){
        showRallySample(cls);
        test(rallySamples[cls].length>=2,cls+' choices');
        rallySamples[cls].forEach((sample,i)=>{
          document.querySelectorAll('[data-course]')[i].click();
          const list=seq(sample.ids),name=cls+' '+i;
          const [left,top,width,height]=sample.box.split(' ').map(Number);
          sample.stations.forEach(([x,y],j)=>{
            test(x-17>=left && y-17>=top && x+17<=left+width && y+17<=top+height,name+' station outside ring '+(j+1));
            test(sample.stations.slice(j+1).every(([u,v])=>Math.hypot(x-u,y-v)>=34),name+' overlapping station '+(j+1));
          });
          test(list.every(Boolean),name+' sign IDs');
          const dots=document.querySelectorAll('#rally-svg-map g');
          test(list.length===dots.length && document.querySelectorAll('.archive-layout li').length===dots.length,name+' stations');
          test($('rally-output').innerText.includes(sample.title),name+' title');
          test(document.querySelector('.course-audit').innerText.length>0,name+' checks');
          if(sample.dash)test(document.querySelector('#rally-svg-map path[stroke-dasharray="11 7"]').getAttribute('d')===sample.dash,name+' crossing');
          document.querySelectorAll('.archive-layout li button')[1].click();
          test(dots[1].getAttribute('aria-pressed')==='true',name+' selection');
          $('map-size').click();
          test(document.body.scrollWidth<=innerWidth,name+' overflow');
          $('map-size').click();
        });
      }
      for(const [i,pair] of linkedSets.entries())for(const side of [2,3]){
        document.querySelector('[data-pair="'+i+'"][data-side="'+side+'"]').click();
        const [cls,n]=pair[side];
        test(document.querySelector('#rally-output h2').textContent===cls+' · '+rallySamples[cls][n].title,'nested '+cls);
      }
      document.querySelector('[data-pair="0"][data-side="2"]').click();
      test(document.querySelector('.nested-courses').open && $('rally-output').innerText.includes('Starter · Nested diagonal'),'nested sample');
      go('ranger5');$('Judge').click();$('pin').click();
    });
    await page.fill('#lookup','90 degrees');
    assert.match(await page.innerText('#results'),/Honor/);
    await page.fill('#lookup','');
    await page.setViewportSize({width:1280,height:820});
    await page.context().setOffline(true);
    await page.reload({waitUntil:'domcontentloaded'});
    await page.waitForSelector('#brief h2');
    assert.match(await page.innerText('#brief'),/Ranger 5/);
    assert.match(await page.innerText('#brief'),/JUDGE/);
    assert.match(await page.innerText('#pin'),/Unpin/);
    await page.click('#example');
    await page.waitForSelector('#map-output svg');
    await page.locator('.tab').last().click();
    await page.getByRole('button',{name:'Zoom 2',exact:true}).click();
    assert.match(await page.innerText('#rally-output'),/Zoom 2/);
    assert.equal(await page.getByText('Generate Course').count(),0);
    await page.waitForSelector('#rally-svg-map');
    await page.emulateMedia({media:'print'});
    await page.evaluate(()=>{
      for(const [cls,courses] of Object.entries(rallySamples))courses.forEach((s,i)=>{
        showRallySample(cls,i);
        if(!document.getElementById('rally-svg-map').getBoundingClientRect().width || document.querySelector('.sample-picker').offsetWidth)throw Error('Print layout '+cls);
      });
    });
    assert.deepEqual(errors,[]);
    console.log('Passed • both roles, 58 classes, 15 maps, scoring boundaries, 7 Rally libraries, offline reload and navigation');
  }finally{await browser.close()}
}
run().catch(e=>{console.error(e);process.exitCode=1}).finally(()=>server.close());
