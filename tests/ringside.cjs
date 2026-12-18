// Run with Node and Playwright. The server exposes only the app, on loopback.
const {chromium}=require('playwright');
const http=require('node:http');
const fs=require('node:fs');
const path=require('node:path');
const assert=require('node:assert/strict');
const types={js:'text/javascript',css:'text/css',html:'text/html',png:'image/png',json:'application/json'};
const server=http.createServer((req,res)=>{
  const name=req.url.split('?')[0].split('/').pop()||'index.html';
  if(!/^(index\.html|(courses|maps|sw|ringside)\.js|ringside\.css|icon-(192|512)\.png|manifest\.json)$/.test(name)){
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
        for(const [k,r] of Object.entries(CLASSES)){
          go(k);
          test($('brief').innerText.includes(r.name),k);
          test(!/undefined|NaN/.test($('page-rules').innerText),k+' missing data');
          test(document.body.scrollWidth<=innerWidth,k+' page overflow');
          if(!r.type){
            $('example').click();
            test($('map-output').querySelector('svg'),k+' no SVG');
            test(document.body.scrollWidth<=innerWidth,k+' map overflow');
          }
        }
      }
      switchTab('rally');
      for(const [cls,cfg] of Object.entries(RALLY_CLASSES_CFG)){
        for(const equipment of [true,false]){
          const pool=RALLY_SIGNS_DATA.filter(s=>s.pool.includes(POOL_KEY[cls])&&(equipment||!s.equip)&&(!cfg.noHalts||!HALT_SIGN_IDS.has(s.id)));
          for(let i=0;i<50;i++){
            const list=assembleCourse(pool,cls,cfg);
            test(list.length>=cfg.min&&list.length<=cfg.max,cls+' length');
            test(rallyOwnPool(list,cls).length>=cfg.minFromOwn,cls+' quota');
            test(!checkSequence(list,cls).length,cls+' sequence');
            const route=gridRoute(list.length,50,70);
            test(list.every((s,j)=>corner(route,j+1)===s.hdg),cls+' angles');
          }
          rallyState.selectedClass=cls;
          $('rally-opt-equipment').checked=equipment;
          generateRallyCourse();
          test($('rally-svg-map')&&!$('rally-output').querySelector('.rally-valid-err'),cls+' render');
        }
      }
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
    await page.click('button[onclick="generateRallyCourse()"]');
    await page.waitForSelector('#rally-svg-map');
    assert.deepEqual(errors,[]);
    console.log('Passed • both roles, 58 classes, 15 maps, scoring boundaries, 700 Rally drafts, offline reload and navigation');
  }finally{await browser.close()}
}
run().catch(e=>{console.error(e);process.exitCode=1}).finally(()=>server.close());
