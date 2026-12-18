const ARF_IDS=new Set('R1 R2 PR3 PR4 R5 PR6 PR7 PR8 APR9 R10 R11 R13 R14 R15 R16 R17 R18 PR19 PR20 R21 PR22'.split(' '));
const ZOOM_RIGHT=new Set('S2 S24 A9 A24 R10 R11 PR22'.split(' '));
const switchSigns=new Set(['R13','R14','R15','R16']);
const followsR5=['S15','S16','A19'];
const endsFront=new Set(['S14','S17','A15','A16','P5','P14','P15','R5']);
const leaveNext=new Set(['A9','APR9','P9','R10','A15','A16','A17','A18','P14','P15','P16','P17','P18','R5']);
const paceIds=new Set(['S18','S19','A8','P21']);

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

// Coordinates are drawing units on the archived sheets, never ring measurements.
const rallyFiles=["Starter.Zoom1_example_courses.pdf","Advanced.Zoom1_.5_examples.pdf","ARF.Zoom2_._PRO_examples.pdf","Nested_examples_Starter.Adv_.Zoom1_.Zoom1_.5.pdf","Nested_examples_Zoom2.Pro_.ARF_.pdf"];
const sheetRanges={'Starter':[0,1,6],'Advanced':[1,1,5],'Pro':[2,1,2],'ARF':[2,3,6],'Zoom 1':[0,7,12],'Zoom 1.5':[1,6,10],'Zoom 2':[2,7,10]};
const sheetURL=(book,page)=>'https://c-wags.org/wp-content/uploads/2017/01/'+rallyFiles[book]+'#page='+page;
const positions=s=>s?s.split(' ').map(p=>p.split(',').map(Number)):[];
function sheet(title,book,page,credit,ids,points,path,arrows,ends,note,extra={}){
  return {title,book,page,credit:credit||'No judge credit on sheet',ids,stations:positions(points),path,arrows:positions(arrows),ends,note,cones:[],...extra};
}
const ottmer='Shirley Ottmer · Canine Coaches';
const bonnie='Bonnie Hornfisher · July 5, 2013';
const pairCredit='Bonnie Hornfisher · April 2012';
const clover='M361 220 L433 290 C391 236 477 236 433 290 C498 248 498 332 433 290 C474 352 392 352 433 290 C365 333 365 250 433 290 Q482 311 482 365 V755';
const cloverCones=[[433,255],[468,290],[433,324],[397,290]];
const rallySamples={
 Starter:[
 {"title":"Ann Arbor","credit":"Judge unspecified on source map","book":0,"page":4,"stations":[[92,725],[285,653],[285,707],[510,650],[513,498],[485,145],[200,148],[369,220],[459,209],[457,487],[316,435],[214,435],[89,440],[86,322],[135,147],[182,352],[298,541],[412,766]],"path":"M130 804 V731 C80 704 180 676 153 635 C110 595 92 572 116 548 C145 520 173 585 126 625 Q81 680 157 680 H296 H492 c30 0 0 35 0 0 V162 H190 C153 162 153 185 190 185 H439 V461 H110 c0 30 -32 0 0 0 V184 Q110 135 131 184 M442 754 c-29 -50 31 -52 0 0 L483 818","arrows":[[130,781,-90],[232,680,0],[396,680,0],[492,578,-90],[492,312,-90],[320,162,180],[284,185,0],[439,357,90],[370,461,180],[155,461,180],[110,252,-90],[195,297,60],[357,599,60],[467,793,60]],"cones":[[130,565],[130,612],[130,660],[130,708]],"ends":[130,828,496,840],"dash":"M131 184 L442 754","note":"Four cones. Stations 8 and 9 share a sit. The dashed diagonal from 15 crosses two earlier legs before the finish.","ids":"S26 S14 S16 S3 S13 S2 S8 S11 S6 S1 S18 S20 S4 S10 S7 S19 S20 S24","box":"50 110 495 805"},
 sheet('Ribbon diagonal',0,1,'July 5, 2013 · Judge unspecified',
 'S23 S11 S7 S14 S16 S28 S31 S5 S8 S2 S25 S34 S19 S20 S7 S13 S22',
 '75,550 77,330 109,91 168,259 168,303 145,510 261,289 245,133 517,110 364,147 310,290 538,673 540,527 540,315 493,171 450,273 423,441',
 'M104 670 V142 Q120 96 136 142 L150 464 Q154 516 260 515 T388 486 Q384 449 319 451 H210 Q167 452 176 486 Q195 506 235 490 V294 H213 V108 H465 Q511 118 465 128 H336 V277 C335 330 385 351 385 393 S335 448 335 487 S387 537 387 571 L500 674 Q521 688 514 653 V220 Q494 179 477 221 V461 H442 V485 M442 649 V670',
 '104,448,-90 143,396,87 287,514,0 235,365,-90 213,187,-90 317,108,0 336,209,90 426,607,43 514,425,-90 477,391,90 442,569,90',
 [104,694,434,693],'Six cones. The spiral and weave share the corner cone. Dashed line shows the final descent across the diagonal.',
 {box:'40 60 535 670',cones:positions('191,484 277,484 361,484 361,311 361,397 361,569'),dash:'M442 485 V649'})
 ],
 Advanced:[
 {title:'Crossing serpentines',book:1,box:'50 125 495 800',
    ids: "S32 S25 A5 A4 A21 S33 A20 A1 S33 S25 S35 S34 S18 S20 A3 A6 A8 S20",
    credit: "Map credit · Cynthia Sweet · July 6, 2013",
    page: 3,
    stations: [[141,726],[222,600],[446,332],[514,218],[401,201],[333,216],[246,218],[124,210],[143,294],[202,340],[510,501],[261,612],[325,679],[409,756],[509,834],[326,849],[292,809],[139,607]],
    path: "M115 802 L115 735 Q115 705 138 687 L220 577 C254 574 276 552 264 531 S271 483 296 480 S344 462 329 433 S334 389 360 377 L490 186 Q524 158 502 201 L463 249 l-23 -25 -19 20 -18 -13 -18 16 L365 212 Q350 182 322 182 H100 V278 Q100 306 129 322 L190 373 M389 501 L474 537 C522 570 530 501 474 537 L251 653 C210 673 211 627 251 653 L484 854 Q514 898 464 876 L154 568",
    dash: "M190 373 C208 400 229 405 237 388 S278 390 287 427 S312 482 335 465 S374 469 389 501",
    arrows: [[115,765,-90],[185,624,-53],[407,307,-56],[478,230,128],[299,182,180],[100,248,90],[159,345,36],[430,518,23],[365,596,153],[340,730,41],[434,811,41],[386,799,-135],[219,633,-135]],
    cones: [[247,561],[279,507],[313,453],[342,400],[211,380],[261,417],[363,490]],
    ends: [115,825,126,549],
    note: "Seven cones. Follow the solid line at 2 and the dashed line at 10. Both weaves use the centre cone. Stations 16 and 17 are joined. The return diagonal is approximate."
  },
 sheet('Cloverleaf and recalls',1,1,ottmer,
 'A11 S24 A3 A1 A8 S20 A22 A19 S1 A14 S14 S16 S4 A14 A17 S2 S7 S18',
 '398,256 454,553 447,813 480,610 436,610 220,610 109,608 111,817 135,685 306,742 465,687 465,731 288,686 292,559 292,414 257,156 86,194 205,206',
 clover+' Q464 818 448 754 V637 H111 V660 H81 V769 Q95 812 111 769 V710 H432 M260 710 V179 H110 Q71 166 110 153 H135',
 '482,440,90 448,694,-90 338,637,180 81,717,90 191,710,0 357,720,180 260,498,-90 260,302,-90 170,179,180 248,193,0',
 [329,220,329,190],'Four cloverleaf cones. Follow the dashed return after call front. The source ends at slow pace.',
 {box:'42 125 470 720',cones:cloverCones,dash:'M432 710 Q454 721 422 723 H260 V710 M135 153 L113 153 Q70 191 120 193 H290'})
 ],
 Pro:[
 sheet('Return over the jump',2,2,'C2P2 · Judge unspecified',
 'PR3 A7 S11 P2 PR7 A16 A12 S9 S2 S33 P5 A12 P12 P11 A14 P16 P13 PR4 PR6',
 '158,637 95,475 178,475 129,266 229,332 469,307 428,248 452,172 321,216 314,379 405,397 401,649 438,752 392,752 345,749 352,443 397,443 259,514 203,651',
 'M124 709 V635 C75 586 172 583 124 635 L150 503 V303 H464 V210 H349 V350 L452 410 V677 Q454 725 355 725 V466 L289 515 L241 647 V711',
 '124,568,-90 150,411,-90 296,303,0 464,253,-90 394,210,180 349,281,90 452,536,90 413,719,171 355,554,-90 267,576,111',
 [124,733,241,733],'One jump. Stations 13–15 can be joined. The dashed line shows the dog’s send at 16.',
 {box:'49 130 451 697',jumps:[[304,594]],dash:'M355 725 L304 594 L355 466'}),
 sheet('Central jump',4,3,pairCredit,
 'P11 P1 P9 S21 S2 S18 S20 S3 PR3 A14 P15 A13 A14 P16 A19 S1 S4 PR8 A17 S19',
 '95,552 391,576 354,357 361,185 447,88 360,87 279,87 97,88 121,192 169,350 174,449 174,490 174,531 237,244 278,244 181,139 497,120 507,263 507,361 507,436',
 'M260 589 H119 Q75 574 119 558 H355 V440 L300 355 L395 211 L444 113 H123 L203 339 V516 M204 217 V144 H478 V525',
 '199,589,180 267,558,0 355,475,-90 352,276,-56 212,113,180 169,242,71 203,410,90 312,144,0 478,205,90 478,411,90',
 [300,589,478,547],'One central jump. The dashed second pass links the leave and send. The source finishes at fast pace.',
 {box:'55 60 486 560',jumps:[[300,355]],dash:'M203 516 L300 355 L204 217'})
 ],
 ARF:[
 sheet('Freestyle and tunnel',2,4,bonnie,
 'R2 A22 A8 S20 R17 R17 R17 R17 APR9 R10 APR9 S34 R1 S8 PR7 A17 S1 S5 A14 P16',
 '350,138 193,137 77,260 77,435 83,539 83,597 151,657 212,568 255,472 423,324 243,406 544,611 555,382 513,192 469,377 469,493 530,671 296,647 337,550 320,331',
 'M430 106 H137 V151 H106 V540 L108 634 H194 L300 439 L390 303 Q313 234 228 303 L300 439 L534 607 V229 Q516 195 498 229 V674 H306 V465',
 '278,106,180 106,355,90 150,634,0 248,540,-61 353,357,-56 262,369,62 436,537,36 534,489,-90 498,564,90 415,674,180 306,602,-90',
 [471,106,305,376],'Freestyle occupies 5–8. Use one jump three times and one tunnel. The sheet specifies right-side work at 11–15 and a left-side recall at 16. The dashed final send finishes in front.',
 {box:'37 65 550 645',jumps:[[300,439]],tunnel:'M390 303 Q313 234 228 303',zone:[52,517,189,172],dash:'M306 465 L300 439 L305 394',labels:{20:'Turn, call over jump · finish in front'},review:'The sheet specifies five exercises on the right. Review the four-exercise limit. P16 is the closest reference for the historical final recall, not an ARF sign.'}),
 sheet('Cloverleaf and freestyle',2,6,ottmer,
 'A11 PR3 R13 S2 S19 S20 A22 R15 S1 A20 R16 S4 PR7 A17 A1 A14 S14 A12 R17',
 '398,256 450,544 464,811 480,609 363,608 222,608 118,609 107,817 131,684 226,745 470,710 288,684 293,554 293,412 287,143 239,142 79,147 79,190 79,232',
 clover+' Q460 815 441 757 V638 H133 V660 H80 V755 Q95 807 112 755 V708 H442 M260 708 V166 H107 V288 H212 L305 204',
 '482,454,90 441,690,-90 307,638,180 80,712,90 165,708,0 349,720,180 260,481,-90 260,332,-90 176,166,180 161,288,0',
 [327,220,327,180],'Four cloverleaf cones and a freestyle area. Side switches at 3, 8 and 11. The return from 11 is dashed.',
 {box:'42 115 470 730',cones:cloverCones,zone:[62,241,125,105],dash:'M442 708 Q470 720 433 722 H260 V708',labels:{5:'Fast'},review:'The third printed switch leaves the dog on the right. Confirm where the dog returns to the left before using this sequence.'})
 ],
 'Zoom 1':[
 sheet('Ribbon and weave',0,9,'Zoom 1.0 · Judge unspecified',
 'S18 S20 S1 S4 S19 S20 S3 S2 S23 A3 S26 S34 S31 S33 S24 S8',
 '459,559 459,675 462,787 297,791 244,653 241,391 245,263 108,282 132,531 133,786 207,623 159,744 324,637 343,498 423,348 446,170',
 'M430 525 V779 H270 V265 H96 V766 Q106 808 120 762 L157 476 C157 438 202 438 202 474 S151 525 151 558 S208 596 200 627 L183 718 C159 774 220 750 190 719 L305 604 l-13 -13 22 -22 12 12 L369 533 L390 314 L418 182 Q406 140 394 182 V258',
 '430,727,90 357,779,180 270,531,-90 157,265,180 96,413,90 143,586,-82 190,669,101 245,664,-45 381,410,-84 394,222,90',
 [430,502,443,281],'Four cones. The scan shades the upper left corner. Check the available ring space before placing equipment.',
 {box:'47 124 463 720',cones:positions('180,463 180,505 180,553 180,598'),shade:'M55 134 H315 L55 275Z'}),
 sheet('Canine Coaches',0,10,ottmer,
 'S29 S24 A3 S3 S19 S20 S2 S8 S1 S22 S26 S4 S23 S18 S20 S4',
 '398,268 455,563 454,812 476,621 430,621 197,623 103,618 94,818 143,700 193,753 260,776 244,692 277,561 275,490 275,373 247,151',
 'M363 237 L432 295 C466 235 499 303 432 295 C421 347 367 295 432 295 Q481 328 481 382 V764 Q465 817 449 765 V655 H82 V769 Q101 815 120 769 V726 H195 V743 H262 C284 694 326 789 355 744 S423 705 446 744 Q449 778 418 769 H270 Q251 769 251 729 V184 L308 211',
 '481,472,90 363,655,180 150,655,180 82,698,90 165,726,0 374,769,180 251,420,-90 251,286,-90',
 [325,237,325,201],'Two cones near the start and four on the lower leg. The exercise names include figure eights, as on the source sheet.',
 {box:'47 123 460 725',cones:positions('412,306 450,281 288,744 331,744 377,744 419,744')})
 ],
 'Zoom 1.5':[
 sheet('Crossing jump',1,6,bonnie,
 'PR3 A22 S19 S20 A23 S3 A3 S35 A9 S25 S2 A9 S34 S21 A24 A17',
 '350,142 196,140 76,274 76,442 76,579 76,667 332,653 193,618 266,510 452,257 144,314 271,438 530,653 484,506 497,384 497,286',
 'M423 108 H134 V154 H101 V676 H304 Q345 660 304 646 H161 C111 646 137 686 171 643 L336 472 L447 261 C420 195 383 295 347 272 S302 214 267 250 S214 247 178 308 M491 621 Q531 667 531 606 V189',
 '267,108,180 101,358,90 196,676,0 239,646,180 234,573,-46 390,370,-62 318,252,180 237,370,46 418,551,44 531,440,-90 531,243,-90',
 [464,108,531,163],'Four cones and one jump. The dashed line is the second approach to the jump, from 11 to 13.',
 {box:'39 69 544 641',cones:positions('218,251 282,251 345,251 409,251'),jumps:[[336,472]],dash:'M178 308 L336 472 L491 621'}),
 sheet('Ribbon and upright',1,8,'Judge unspecified',
 'S8 R2 S32 PR3 S35 S26 A3 A23 A21 S4 A9 S3 S2 A24 A17 S7',
 '442,187 404,314 350,535 338,623 184,776 215,596 137,795 124,498 116,342 247,256 252,520 253,752 397,797 451,556 450,459 454,375',
 'M417 218 V180 Q406 142 393 180 L373 508 L184 717 C132 771 238 758 185 716 L153 593 Q139 555 201 531 C220 510 138 490 155 455 Q180 418 199 455 C227 505 138 522 153 560 Q214 620 175 621 Q126 616 122 545 L116 768 Q102 823 86 765 V321 H106 V292 H135 V266 H222 M295 775 H421 V396 Q431 350 442 396 V623',
 '381,402,94 257,641,132 123,660,92 86,452,-90 261,397,74 295,658,90 351,775,0 421,622,-90 442,506,90',
 [425,241,445,652],'Four cones and one upright. The dashed jump leg crosses the opening diagonal. The sheet labels station 13 Left Turn but prints S4. Verify the turn before use.',
 {box:'45 124 466 720',cones:positions('177,465 177,505 177,554 177,597'),jumps:[[295,520]],dash:'M222 266 L295 520 V775',shade:'M54 134 H315 L54 279Z',review:'Station 13 uses S2 by the written exercise name. The source code conflicts.'})
 ],
 'Zoom 2':[
 {"title":"Ann Arbor","credit":"Judge · Ginger Alpine","book":2,"page":8,"stations":[[193,715],[187,466],[184,320],[151,149],[275,214],[506,156],[506,205],[467,812],[462,627],[328,403],[242,311],[94,213],[78,379],[86,610],[194,641],[307,609],[301,312],[346,588]],"path":"M155 798 V174 H474 V758 Q474 823 447 768 L429 622 L384 562 L145 240 C115 200 174 201 145 240 L108 290 V396 C108 352 148 352 148 396 C148 440 108 440 108 396 V551 h23 v24 h23 v24 H275 V371 Q275 317 301 365","dash":"M301 365 L368 574 L413 634 L445 816","arrows":[[155,655,-90],[155,400,-90],[340,174,0],[474,315,90],[474,691,90],[439,695,-97],[402,586,-127],[316,483,-125],[193,308,-125],[108,500,90],[242,599,0],[275,457,-90],[343,478,70],[391,605,53],[427,712,80]],"cones":[],"ends":[155,820,445,841],"note":"One jump and one tunnel. Stations 9 and 18 use the same tunnel in opposite directions. The dashed line shows the second pass.","ids":"P9 PR8 A17 S1 PR7 A18 P2 A3 R10 S18 S20 S3 S23 A21 R2 S2 S7 R10","jumps":[[153,716]],"tunnel":"M376 568 L421 628","box":"50 110 495 805"},
 sheet('Central jump and weave',4,4,pairCredit,
 'S8 A22 A9 S21 S2 S18 S20 S3 PR3 A9 PR7 A18 S7 S19 S20 P2 S4 S25',
 '101,584 385,549 350,349 360,190 449,86 354,85 265,85 99,85 202,174 238,346 236,423 236,474 211,538 116,402 116,241 116,141 503,129 503,262',
 'M340 592 H139 Q94 580 139 565 H330 V544 H358 V445 L299 351 L396 218 L441 110 H149 M206 509 Q178 552 151 507 V140 H475 V303 C433 349 522 369 479 404 S489 451 481 515',
 '226,592,180 281,565,0 358,483,-90 347,286,-55 195,110,180 212,227,62 248,410,129 151,333,-90 320,140,0 475,206,90 482,484,90',
 [380,592,481,540],'One central jump and a four-cone serpentine. The second pass over the jump is dashed. The sheet calls station 13 About Turn without a direction.',
 {box:'55 60 486 560',jumps:[[299,351]],cones:positions('484,355 484,385 484,416 484,444'),dash:'M149 110 L299 351 L206 453 V509',labels:{13:'About turn · direction unspecified'},review:'Confirm station 13 before use. S7 is provisional.'})
 ]
};

// Two layouts on the same sheet, registered to the same drawing area.
const nestedLow={box:'68 61 460 310',review:'Check the diagonal return and joined exercises against the original before setup.'};
const lowCredit='Hops Schmeling · May 3, 2014';
rallySamples.Starter.push(sheet('Nested diagonal',3,2,lowCredit,
 'S3 S19 S20 S34 S10 S18 S20 S7 S24 S5 S22 S8 S17 S16 S34 S11 S21 S2',
 '499,327 497,245 497,175 493,92 413,145 316,212 213,218 155,282 241,291 322,248 382,254 446,280 254,172 238,107 108,96 111,165 105,231 108,302',
 'M458 318 H471 V107 L383 124 L191 299 M140 107 V225 H128 V306 H150 M296 227 L424 300 L250 127',
 '471,213,-90 339,167,137 262,240,137 227,263,-46 191,115,186 140,193,90 354,260,30 351,227,-135',
 [416,321,181,336],'Top panel. No props shown. Follow the dashed return from the lower left toward the pivot. Check the central joins on the original.',
 {...nestedLow,dash:'M191 299 L296 227 M250 127 L140 107',review:'The sheet prints S17 at 13. Check the transition into the steps back.'}));
rallySamples.Advanced.push(sheet('Nested diagonal',3,2,lowCredit,
 'A1 S19 S20 S34 A14 A16 A19 A4 S24 S1 A20 A3 A23 A6 S34 A14 A18 S2',
 '496,323 496,240 496,174 497,91 407,147 312,187 204,208 161,285 242,282 318,232 370,274 444,286 393,188 242,149 109,94 108,172 108,240 108,306',
 'M458 318 H471 V107 L383 124 L191 299 M296 211 L425 299 L248 116 L140 107 V306 H155',
 '471,214,-90 334,168,137 255,244,137 229,267,-40 343,244,34 322,191,-134 176,110,184 140,220,90',
 [416,321,183,337],'Bottom panel. Keep the same corners. The dashed return connects the pivot to the central right turn. Check the recall and stand sequence.',
 {...nestedLow,dash:'M191 299 L296 211'}));
rallySamples['Zoom 2'].push(sheet('Tunnel and recall',2,7,'Zoom 2.0 · Judge unspecified',
 'S8 R2 S32 PR4 S35 PR8 P18 A3 PR6 R10 S4 P9 S3 P1 PR7 R5 S15',
 '446,191 410,324 325,542 343,634 175,748 159,653 165,554 73,747 113,471 73,356 214,242 240,506 242,792 410,804 377,574 364,408 454,458',
 'M419 254 V185 Q407 149 394 185 L376 516 L154 712 C108 772 214 729 154 712 L127 660 V542 Q127 513 142 544 V759 Q111 824 86 759 V337 Q43 269 129 280 H226 M250 749 H411 V412 Q443 380 443 423 V626',
 '384,403,93 247,620,138 127,597,-90 142,709,90 86,563,-90 170,280,0 258,382,76 265,635,98 343,749,0 411,663,-90 443,526,90',
 [419,277,443,650],'One upright and one curved tunnel. The dashed jump approach crosses the opening diagonal. Finish with the forward right after station 16.',
 {box:'45 120 466 722',jumps:[[285,506]],tunnel:'M86 337 Q43 269 129 280',shade:'M54 134 H315 L54 272Z',dash:'M226 280 L285 506 L250 749'}));

rallySamples.Pro.push(sheet('Two serpentines',2,1,'Judge unspecified',
 'S3 S25 A3 S25 A14 P16 A19 A21 S3 PR8 A16 A18 S9 P1 R2 P11 P10 P2 PR4 A21 PR6',
 '470,713 372,742 138,659 184,735 463,616 409,276 470,271 429,227 448,138 396,173 209,133 209,195 141,130 101,193 113,247 118,456 130,368 296,271 297,378 214,441 210,570',
 'M444 768 V708 H392 C368 669 335 750 313 707 S258 687 241 710 S195 697 166 697 H125 Q76 701 124 727 H170 M394 721 L450 596 V266 H470 V219 H449 V198 H471 V155 H82 V458 Q94 489 107 453 L166 323 C190 277 116 277 166 323 S202 374 166 323 L270 270 V449 H246 V726',
 '420,708,180 152,697,180 426,649,-66 450,369,-90 323,155,180 82,364,90 220,295,-27 270,347,90 246,522,90 246,643,90',
 [444,789,246,760],'Use the lower cone row twice. Blue dashes mark the return weave and the dog’s jump line. The sheet uses historical off-set and return exercises.',
 {box:'43 102 460 720',cones:positions('224,708 266,708 312,708 356,708 173,283 149,320 188,326 161,364'),jumps:[[380,424]],dash:'M170 727 Q193 738 228 699 T284 705 T345 711 T394 721 M450 596 L380 424 L450 266',review:'Confirm the return at 12 and the off-set cone arrangement.'}));
const linkedSets=[
 ['Starter and Advanced','Keep the start and finish corners. Change the central signs and brief the different recalls.',['Starter',2],['Advanced',2]],
 ['Pro and Zoom 2','Keep the central jump. Add four cones on the right for Zoom 2. These sheets carry different dates.',['Pro',1],['Zoom 2',1]],
 ['Advanced and ARF','Compare the four-cone cloverleaf. Mark a freestyle area at upper left for ARF. Verify the switch points.',['Advanced',1],['ARF',1]],
 ['Zoom 1.5 and ARF','Compare the crossing approaches. Replace the top weave with a tunnel and mark the lower freestyle area. Recheck jump placement.',['Zoom 1.5',0],['ARF',0]]
];
function archiveChecks(cls,sample,list){
  const cfg=RALLY_CLASSES_CFG[cls];
  // A single freestyle can occupy one printed line or four numbered slots.
  const free=list.filter(s=>s.id==='R17').length;
  const extra=free===1?3:0, count=list.length+extra;
  const own=rallyOwnPool(list,cls).length+extra;
  const warnings=checkSequence(list,cls).filter(w=>!(free===4 && w.includes('R17 • Check repeated sign')));
  if(free)warnings.push('One freestyle counts as four exercises. Verify the four-move list and a 15 × 15 ft area.');
  if(cls.startsWith('Zoom'))list.forEach((s,i)=>{if(s.stat)warnings.push('Check stationary exercise at '+(i+1))});
  if(count<cfg.min||count>cfg.max)warnings.unshift('Exercise count outside '+cfg.min+'–'+cfg.max);
  if(own<cfg.minFromOwn)warnings.unshift('Class-specific exercises below '+cfg.minFromOwn);
  if(sample.review)warnings.push(sample.review);
  return '<details class="course-audit" '+(warnings.length?'open':'')+'><summary>'+ (warnings.length?'Review before use · '+warnings.length+' checks flagged':'Course checks · no automatic flags')+'</summary>'+
    '<p>'+count+' exercises · class range '+cfg.min+'–'+cfg.max+(cfg.minFromOwn?' · '+own+' class-specific, minimum '+cfg.minFromOwn:'')+'</p>'+
    (warnings.length?'<ul>'+warnings.map(w=>'<li>'+w+'</li>').join('')+'</ul>':'')+
    '<p>Checks use the app’s sign lists and sequence rules. Verify joins, distances, equipment and current requirements with the judge. These are historical references.</p></details>';
}
function sheetLinks(book,first,last){
  return Array.from({length:last-first+1},(_,i)=>'<a target="_blank" rel="noopener" href="'+sheetURL(book,i+first)+'">Page '+(i+first)+'</a>').join(' ');
}
function equipment(s){
  const zone=s.zone, tunnel=s.tunnel;
  return (s.shade?'<path d="'+s.shade+'" fill="#d4dedd"/>':'')+
   (zone?'<rect x="'+zone[0]+'" y="'+zone[1]+'" width="'+zone[2]+'" height="'+zone[3]+'" fill="#f9e9c7" stroke="#ad6627" stroke-width="2" stroke-dasharray="7 4"/><text x="'+(zone[0]+zone[2]/2)+'" y="'+(zone[1]+21)+'" font-size="14" fill="#75400a">FREESTYLE</text>':'')+
   (tunnel?'<path d="'+tunnel+'" fill="none" stroke="#e6b064" stroke-width="39"/><path d="'+tunnel+'" fill="none" stroke="#ac692d" stroke-width="39" stroke-dasharray="3 10"/>':'')+
   (s.jumps||[]).map(([x,y])=>'<path transform="translate('+x+' '+y+')" d="M-29 -16V16 M29 -16V16 M-29 0H29" fill="none" stroke="#aa5019" stroke-width="7"/>').join('');
}
function showRallySample(cls,index=0,nested=false){
  const samples=rallySamples[cls],sample=samples[index];
  const list=sample.ids.split(' ').map((id,i)=>{
    const sign=RALLY_SIGNS_DATA.find(s=>s.id===id);
    if(cls==='ARF' && sample.page===4 && (i===9||i===15))return {...sign,modifier:true,name:sign.name+' · side switch'};
    if(id==="R17" && sample.zone && sample.page===4)return {...sign,name:"Freestyle · part "+(i-3)+" of 4"};
    return sample.labels?.[i+1]?{...sign,name:sample.labels[i+1]}:sign;
  });
  const key=Object.keys(CLASSES).find(k=>CLASSES[k].type==='rally'&&CLASSES[k].name===cls);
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

  const {credit,book,page,stations,path,arrows,cones,ends:[sx,sy,fx,fy],note,box}=sample;
  const output=document.getElementById('rally-output');
  const signLabel=(sign,i)=>sample.labels?.[i+1] && (sign.id==='P16'||sign.id==='S7')?'Archive':sign.id;
  output.innerHTML=`
    <div class="sample-picker" aria-label="Interactive courses">
    ${samples.map((s,i)=>`<button class="btn ${index===i?'active-ral':''}" aria-pressed="${index===i}" data-course="${i}">${i+1} · ${s.title}</button>`).join('')}</div>
    <details class="nested-courses" ${nested?'open':''}>
      <summary>Nested courses · Judge setup</summary>
      <p>The first two pairs are from nested collections. The last two compare similar layouts across separate sheets. Confirm placement before moving signs.</p>
      ${linkedSets.map(([title,tip,...pair],i)=>`<div><b>${title}</b><p>${tip}</p>${pair.map(([name,n],j)=>`<button class="btn" data-pair="${i}" data-side="${j+2}" aria-pressed="${cls===name&&index===n}">${name}</button>`).join(' ')}</div>`).join('')}
      <strong>Starter, Advanced, Zoom 1 and Zoom 1.5 · PDF</strong><div>${sheetLinks(3,1,6)}</div>
      <strong>Pro, ARF and Zoom 2 · PDF</strong><div>${sheetLinks(4,1,5)}</div>
    </details>
    <h2>${cls} · ${sample.title}</h2>
    <p>${credit} · ${list.length} numbered stations</p>
    <p>${note}</p>
    <div class="archive-tools"><button class="btn" id="map-size" aria-pressed="false">Enlarge map</button>
      <button class="btn" id="map-print">Print</button></div>
    <p id="station-caption" aria-live="polite">Select a station on the map or in the list.</p>
    <div class="sample-layout archive-layout">
      <div class="archive-ring">
        <svg id="rally-svg-map" viewBox="${box}" aria-label="${cls} · ${sample.title}. ${note}" text-anchor="middle" font-family="system-ui" font-weight="700" style="background:#f5faf9">
          ${equipment(sample)}
          ${sample.dash?`<path d="${sample.dash}" fill="none" stroke="#374596" stroke-width="5" stroke-dasharray="11 7"/>`:''}
          <path d="${path}" fill="none" stroke="#12847c" stroke-width="4" stroke-linejoin="round"/>
          ${arrows.map(([x,y,a])=>`<path transform="translate(${x} ${y}) rotate(${a})" d="M11 0 L-9 -8 -5 0 -9 8Z" fill="#064e4c"/>`).join('')}
          ${cones.map(([x,y])=>`<path transform="translate(${x} ${y})" d="M0 -10 L9 7 H-9Z" stroke="#8b480c" fill="#ffc66c" stroke-width="2"/>`).join('')}
          ${[[sx,sy,'START'],[fx,fy,'FINISH']].map(([x,y,label])=>`<rect x="${x-39}" y="${y-15}" width="78" height="30" rx="6" fill="${label==='START'?'#09685e':'#924213'}"/><text x="${x}" y="${y+6}" font-size="17" fill="white">${label}</text>`).join('')}
          ${stations.map(([x,y],i)=>`<g tabindex="0" role="button" aria-pressed="false" aria-label="${i+1} ${list[i].name}" transform="translate(${x} ${y})"><circle r="17" stroke="white" stroke-width="2" fill="#153449"/><text fill="white" font-size="19" y="7">${i+1}</text></g>`).join('')}
        </svg>
      </div>
      <ol>${list.map((s,i)=>`<li><button aria-pressed="false"><b>${signLabel(s,i)}</b> ${s.name}${sample.title==="Crossing serpentines"?(i===1?" (solid)":i===9?" (dashed)":""):""}</button></li>`).join('')}</ol>
    </div>
    ${archiveChecks(cls,sample,list)}
    <p>Historical redraw · Not to scale. Connecting lines are approximate.
    <a target="_blank" rel="noopener" href="${sheetURL(book,page)}">C-WAGS original · page ${page}</a></p>
    <button id="sample-rules" class="btn">View ${cls} rules</button>
    <details class="source-index"><summary>All ${cls} source sheets · PDF</summary>${sheetLinks(...sheetRanges[cls])}</details>`;
  output.querySelectorAll('[data-course]').forEach(btn=>btn.onclick=()=>showRallySample(cls,Number(btn.dataset.course)));
  output.querySelectorAll('[data-pair]').forEach(btn=>btn.onclick=()=>{
    const pair=linkedSets[Number(btn.dataset.pair)];
    showRallySample(...pair[Number(btn.dataset.side)],true);
    output.querySelector('h2').scrollIntoView({block:'start'});
  });
  const dots=output.querySelectorAll('svg g'),rows=output.querySelectorAll('li button');
  dots.forEach((dot,i)=>{
    dot.onclick=rows[i].onclick=()=>{
      dots.forEach((d,j)=>{
        d.setAttribute('aria-pressed',String(i===j));
        rows[j].setAttribute('aria-pressed',String(i===j));
      });
      output.querySelector('#station-caption').textContent=(i+1)+' · '+signLabel(list[i],i)+' · '+list[i].name;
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
