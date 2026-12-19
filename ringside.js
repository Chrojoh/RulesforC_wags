// In-app reference, reviewed 2026-12-18. Publication pages are one-based PDF pages.
const books={
  "11-30": [
    "Scent · 2024",
    "https://c-wags.org/wp-content/uploads/2024/06/2024_Scent_Rules_v4-2_web.pdf"
  ],
  "6-31": [
    "Obedience · 2020",
    "https://c-wags.org/wp-content/uploads/2020/07/2020_Obedience_Final_7-1-2020.pdf"
  ],
  "8-30": [
    "Rally · 2021",
    "https://c-wags.org/wp-content/uploads/2021/04/Rally-Rules-and-Guidelines-2021.pdf"
  ],
  "8-35": [
    "Starter · 2021",
    "https://c-wags.org/wp-content/uploads/2021/04/Starter.2021-web.pdf"
  ],
  "8-40": [
    "Advanced · 2021",
    "https://c-wags.org/wp-content/uploads/2021/04/Advanced_2021-web.pdf"
  ],
  "8-45": [
    "Pro · 2021",
    "https://c-wags.org/wp-content/uploads/2021/04/Pro_2021-web.pdf"
  ],
  "8-51": [
    "ARF · 2021",
    "https://c-wags.org/wp-content/uploads/2021/04/ARF_2021-web.pdf"
  ],
  "8-55": [
    "Zoom · 2021",
    "https://c-wags.org/wp-content/uploads/2021/04/Zoom-Rally-2021.pdf"
  ],
  "9-30": [
    "Games · 2019",
    "https://c-wags.org/wp-content/uploads/2019/10/Games-2019.pdf"
  ],
  "9-33": [
    "Grab Bag · 2013",
    "https://c-wags.org/wp-content/uploads/2017/01/Grab_Bag_Games_2013.pdf"
  ],
  "22-33": [
    "Host guide · 2019",
    "https://c-wags.org/wp-content/uploads/2020/07/Host-Guide-2019.pdf"
  ],
  "7-38": [
    "Video Obedience 1–2",
    "https://c-wags.org/wp-content/uploads/2020/11/VideoObedienceL1-L2-7-1-2020v6.pdf"
  ],
  "7-40": [
    "Video Obedience 3–5",
    "https://c-wags.org/wp-content/uploads/2023/11/Video_Ob_Level_3-4-5_2023.pdf"
  ],
  "10-30": [
    "Video Rally & Games",
    "https://c-wags.org/wp-content/uploads/2021/04/Rally-and-Games-Personal-Trial-Program.pdf"
  ],
  "8-32": [
    "Rally changes",
    "https://c-wags.org/wp-content/uploads/2021/04/2021-Summary-Rally-Modifications.pdf"
  ],
  "6-30": [
    "Obedience changes",
    "https://c-wags.org/wp-content/uploads/2020/07/Summary-of-2020-Obedience-changes.pdf"
  ],
  "9-31": [
    "Games changes",
    "https://c-wags.org/wp-content/uploads/2019/10/Dec-2019-summary-games-changes.pdf"
  ],
  "11-31": [
    "Scent changes",
    "https://c-wags.org/wp-content/uploads/2024/04/2024_Summary_of_changesweb.pdf"
  ],
  "9-35": [
    "Games signs",
    "https://c-wags.org/wp-content/uploads/2017/01/game_signs_pdf.pdf"
  ],
  "9-37": [
    "Games clinic · historical examples",
    "https://c-wags.org/wp-content/uploads/2017/01/3.13_clinic_notes.compressed.pdf"
  ]
};
const scoring=[{"major":["Wrong turn (5 points)"],"minor":["Extra cue (3 points)","No sit at halt (3 points)"],"page":10,"path":"Team|80–120 ft total|Release"},
{"major":["Failure to front (5 points)"],"minor":["Extra cue (3 points)","No sit or sits on forward (3 points)"],"page":10,"path":"Sit|~4 ft|Front|~8 ft|Halt"},
{"nonQualifying":["Changes position","Turns 90° or more during walk-around"],"minor":["Extra cue (3 points)"],"page":11,"path":"Sit or down|Circle dog|Heel"},
{"minor":["Extra cue (3 points)"],"page":11,"path":"Dog|Position cue|Hold"},
{"major":["Failure to heel (5 points)"],"minor":["Extra cue (3 points)","No sit (3 points)"],"nonQualifying":["Anticipates call"],"page":11,"path":"Dog|~4 ft|Handler facing away"},
{"nonQualifying":["Changes position"],"minor":["Extra cue (3 points)"],"page":11,"path":"Sit or down|4–6 ft|Judge"},
{"major":["Wrong turn (5 points)"],"minor":["Extra cue (3 points)","No sit at halt (3 points)"],"page":12,"path":"Team|Heel|Figure 8"},
{"minor":["Extra cue (3 points)","No sit (3 points)"],"page":12,"path":"Post|~8 ft|Post"},
{"nonQualifying":["Fails to come on first cue","Fails to jump"],"major":["Failure to front (5 points)"],"minor":["Extra cue for front or finish (3 points)","No sit (3 points)","No finish (3 points)"],"page":13,"path":"Dog|≥8 ft|Jump|≥8 ft|Handler"},
{"major":["Failure to heel (5 points)"],"minor":["Extra cue (3 points)","No sit (3 points)"],"page":13,"path":"Dog|~8 ft|Handler"},
{"nonQualifying":["Turns 90° or more while handler returns to heel"],"minor":["Extra cue (3 points)"],"page":13,"path":"Dog|~4 ft|Handler"},
{"nonQualifying":["Changes position","Moves away during exam"],"major":["Sits on stand cue"],"minor":["Extra cue (3 points)"],"page":13,"path":"Stand|~8 ft|Return for exam"},
{"nonQualifying":["Changes position before cue, moves forward or turns 90° or more"],"page":14,"path":"Dog|Retrieve leash|Return"},
{"nonQualifying":["Changes position","Turns 90° or more"],"page":14,"path":"Leashed stay|Next team heels|Release"},
{"major":["Wrong turn (5 points)"],"minor":["Extra cue (3 points)","No sit at halt (3 points)"],"page":15,"path":"Team|≤200 ft total|Release"},
{"nonQualifying":["Fails come-down-come on first cue"],"major":["Failure to front (5 points)"],"minor":["Extra cue for front (3 points)","No sit (3 points)"],"page":16,"path":"Stay|Come • drop|Come to front"},
{"nonQualifying":["Jump not taken"],"major":["Failure to front (5 points)"],"minor":["Extra cue (3 points)","No sit (3 points)"],"page":16,"path":"Dog|Offset|Jump|Offset|Handler"},
{"major":["Sit outside target by up to and including 2 ft"],"minor":["Extra cue (3 points)","No sit (3 points)"],"nonQualifying":["Sit more than 2 ft beyond target"],"page":16,"path":"Send|~20 ft|5 × 5 ft target"},
{"nonQualifying":["Fails to move on first cue, heels without front sit or sits at least 90° off front"],"minor":["Extra cue for front (3 points)","No sit (3 points)"],"page":17,"path":"Dog|Handler turns 90°|Front"},
{"nonQualifying":["Fails to jump","Fails to retrieve within reach"],"major":["Failure to front (5 points)"],"minor":["Extra cue (3 points)","No sit (3 points)"],"page":17,"path":"Dog|≥8 ft|Broad jump|≥6 ft|Article"},
{"nonQualifying":["Fails down-sit-come on first cue"],"major":["Failure to front (5 points)"],"minor":["Extra cue for stand/stay/front (3 points)","No sit (3 points)"],"page":17,"path":"Stand|~8 ft|Signals"},
{"nonQualifying":["Fails down-sit-come on first cue","Verbal cues after judge says stand"],"major":["Failure to front (5 points)"],"minor":["Extra cue (3 points)","No sit (3 points)"],"slight":["Moves one step during stand/down/sit"],"page":18,"path":"Stand|15–20 ft|Signals"},
{"nonQualifying":["Fails to down on first cue","Anticipates call"],"minor":["Extra come cue"],"page":19,"path":"Down|~6 steps|Call and move"},
{"nonQualifying":["Sits, downs, or moves away during exam","Fails to return to handler"],"major":["Fails to come to heel (5 points)"],"minor":["Extra cue (3 points)","No sit (3 points)"],"page":19,"path":"Stand|Exam|Call to heel"},
{"nonQualifying":["Fails come-down-come on first cue"],"major":["Failure to front (5 points)","Position change"],"minor":["Extra cue for front/sit (3 points)","No sit (3 points)","Failure to finish (3 points)"],"page":19,"path":"Recall|Heel|Second recall"},
{"nonQualifying":["Fails to retrieve within reach"],"minor":["Extra cue (3 points)","No sit (3 points)","Non-pivot"],"page":20,"path":"Heel|Pivot|Glove|Front"},
{"nonQualifying":["Wrong jump/tunnel","No jump or tunnel","Go-out not at least 10 feet past obstacle","Anticipates send or obstacle"],"major":["No sit on go-out","Takes jump/tunnel on way out"],"minor":["Extra cue (3 points)","No sit (3 points)","Sits more than 4 feet from center"],"page":20,"path":"Start|~20 ft|Jump / tunnel|~20 ft|Sit"},
{"minor":["Extra cue (3 points)","No sit (3 points)"],"page":22,"path":"Heeling|Figure 8|Release"},
{"nonQualifying":["Fails to move on first cue, heels without front sit or sits at least 90° off front"],"minor":["Extra cue for sit/front (3 points)","No sit (3 points)"],"page":22,"path":"Dog|~6 ft|Back to dog"},
{"nonQualifying":["Fails to jump","Fails to retrieve within reach"],"major":["Failure to front (5 points)"],"minor":["Extra cue (3 points)","No sit (3 points)","Failure to finish (3 points)"],"page":17,"path":"Dog|≥8 ft|Broad jump|≥6 ft|Article"},
{"nonQualifying":["Fails to retrieve within reach","Refuses to release item","Anticipates retrieve"],"major":["Failure to front (5 points)"],"minor":["Extra cue (3 points)","No sit (3 points)"],"slight":["Plays with or tugs item"],"page":22,"path":"Item|≥25 ft|About turn • halt"},
{"nonQualifying":["Fails down-sit-come on first cue","Verbal cue after stand"],"major":["Failure to front (5 points)"],"minor":["Extra cue (3 points)","No sit (3 points)"],"slight":["Moves one step during stand/down/sit"],"page":22,"path":"Stand|20–25 ft|Signals"},
{"nonQualifying":["Fails to down on first cue","Anticipates call"],"page":19,"path":"Down|~6 steps|Call and move"},
{"nonQualifying":["Sits, downs, or moves away during exam","Fails to return to handler"],"major":["Fails to come to heel (5 points)"],"minor":["Extra cue (3 points)","No sit (3 points)"],"page":19,"path":"Stand|Exam|Heel"},
{"nonQualifying":["Fails come-down-come on first cue"],"major":["Failure to front (5 points)","Position change"],"minor":["Extra cue for front/sit (3 points)","No sit (3 points)","Failure to finish (3 points)"],"page":19,"path":"Recall|Heel|Second recall"},
{"nonQualifying":["Wrong/no jump or tunnel","Go-out not at least 10 feet past obstacle","Anticipates send or obstacle"],"major":["No sit on go-out","Takes jump/tunnel on way out"],"minor":["Extra cue (3 points)","No sit (3 points)","Sits more than 4 feet from center"],"page":20,"path":"Start|~20 ft|Jump / tunnel|~20 ft|Sit"},
{"nonQualifying":["Repeats seek cue at pile or fails to bring correct article within reach"],"major":["Failure to front (5 points)"],"minor":["Extra cue (3 points)","Pivot/send/sit error","No sit (3 points)"],"slight":["Drops or tugs article"],"page":22,"path":"Team|~20 ft|5 articles • ~6 in gaps"}];
const signPages={"S1":[35,1],"S2":[35,1],"S3":[35,2],"S4":[35,2],"S5":[35,2],"S6":[35,2],"S7":[35,2],"S8":[35,2],"S9":[35,3],"S10":[35,3],"S11":[35,3],"S12":[35,3],"S13":[35,3],"S14":[35,3],"S15":[35,4],"S16":[35,4],"S17":[35,4],"S18":[35,4],"S19":[35,4],"S20":[35,4],"S21":[35,4],"S22":[35,5],"S23":[35,5],"S24":[35,5],"S25":[35,5],"S26":[35,5],"S27":[35,5],"S28":[35,6],"S29":[35,6],"S30":[35,6],"S31":[35,6],"S32":[35,6],"S33":[35,6],"S34":[35,7],"S35":[35,7],"A1":[40,1],"A2":[40,1],"A3":[40,1],"A4":[40,1],"A5":[40,2],"A6":[40,2],"A7":[40,2],"A8":[40,2],"A9":[40,2],"A10":[40,2],"A11":[40,3],"A12":[40,3],"A13":[40,3],"A14":[40,3],"A15":[40,3],"A16":[40,3],"A17":[40,4],"A18":[40,4],"A19":[40,4],"A20":[40,4],"A21":[40,4],"A22":[40,4],"A23":[40,5],"A24":[40,5],"P1":[45,1],"P2":[45,1],"PR3":[45,1],"PR4":[45,1],"P5":[45,2],"PR6":[45,2],"PR7":[45,2],"PR8":[45,2],"P9":[45,2],"P10":[45,2],"P11":[45,3],"P12":[45,3],"P13":[45,3],"P14":[45,3],"P15":[45,3],"P16":[45,3],"P17":[45,4],"P18":[45,4],"PR19":[45,4],"PR20":[45,4],"P21":[45,4],"PR22":[45,4],"R1":[51,1],"R2":[51,1],"R5":[51,2],"APR9":[51,2],"R10":[51,3],"R11":[51,3],"R12":[51,3],"R13":[51,3],"R14":[51,4],"R15":[51,4],"R16":[51,4],"R17":[51,4],"R18":[51,4],"R21":[51,5]};
function signReference(id){
  const [doc,page]=signPages[id];
  return source('8-'+doc,page);
}
const challengePages={'1A':2,'1B':2,'1C':3,'1D':5,'1E':5,'1F':6,'2A':8,'2B':9,'2C':10,'2D':10,'2E':11,'2F':12,'3A':13,'3B':14,'3C':15,'3D':16,'3E':17,'3F':18,'3G':19};
const rulings=[
['6-31',1,'Obedience • entry and FEO','Minimum age six months. Register before competing. A registered handler or immediate family member may handle. Hosts can allow exhibition-only entries without scores or placements.'],
['6-31',2,'Obedience • equipment and move-ups','Use a fitted buckle, snap or martingale collar or a body harness. Tags are allowed. Electronic training collars are prohibited on site. Verify the host offers move-ups.'],
['6-31',9,'Obedience • jumps','Allow 4–5 ft between wingless uprights. Select 4, 8, 12 or 16 inches. Broad jump distance is twice the selected height. A knocked bar, missed required jump or stepping on or between boards is NQ.'],
['6-31',12,'Level 2 heeling distance','Allow 100–160 feet plus the Figure 8. Score heeling out of 25 and the Figure 8 out of 15.'],
['6-31',20,'Directed obstacle • finish','Send between the obstacles. On the jump return, front then finish. The tunnel return ends in front. Reset for the other obstacle. See page 21 for deductions.'],
['8-30',7,'Rally NQ • missed sign','Once the next exercise starts, a missed exercise is off course. Tipping a food bowl, knocking down a jump bar or continuous barking also means NQ.'],
['8-30',7,'Rally Leave Dog / Walk Around','Once the handler leaves heel, a position change, forward travel over half a body length or turning at least 90 degrees is NQ.'],
['11-30',8,'Scent • food and toy rewards','Reward during the search. Food or toys can be carried in hand, pocket or bag. Keep hold of toys, avoid ground contact and do not throw them. No squeakers.'],
['11-30',10,'Scent • leash and boundaries','Outside, use a leash unless a secure enclosure at least 42 inches high allows off-leash work. Ranger 4 and 5 require off-leash work. Leaving the search while following odor and returning promptly within sequestering is permitted.'],
['11-30',11,'Scent • exact time call','Start when the dog breaks the start line. A correct last alert exactly at Time counts even if confirmed later. Private Investigator requires Finish before time runs out.'],
['11-30',28,'Level 1 boxes','Use enclosed boxes 3–8 inches tall. Provide three small top vents about a quarter inch each. Secure folded flaps. Check airflow at the vessel.'],
['11-30',29,'Materials and cloth aging','Age the vessel in the cloth item for at least an hour. Avoid glass, sharp edges, complete dog sport equipment and boundary markers. Secure small objects and camouflage.'],
['11-30',30,'Distraction briefing','Identify known distractions in the briefing. Keep unknown ones undisclosed. Enclose food securely with ventilation. Sound is limited to Super Sleuth and Diversions. Check distance from both dog and odor.'],
['11-30',3,'Scent • female in season','Check the premium for host permission. Contact the host at least three days ahead. Dogs run last in the final class for the search area and must wear panties.'],
['11-30',4,'Scent ACE','Earn ten more qualifying scores in that class after the title. Use the published ACE table for the exact suffix.'],
['11-30',7,'Inaccessible hide','Consider the individual dog’s reach. Look for a change of behaviour, an alert or continued effort at the odor source that the handler recognizes and calls.'],
['8-30',10,'Retry • Rally','Before beginning the next exercise, re-approach. A allows one retry on each of two exercises, B on one, Junior three retries total. Successful retry costs three plus new errors. Seven points per excess retry.'],
['9-30',14,'Retry • Games','One retry per exercise on up to two exercises. Successful retry costs four plus new errors. Exceeding the limit is NQ. A listed NQ cannot be retried.'],
['9-30',3,'Games ACE','Ten additional qualifying scores in at least two different Games at the same level. Zoom and standard versions count together.'],
['9-33',17,'Grab Bag • 3E and 3F','The overview reverses these labels. The detailed exercises describe 3E as Distracted Stays and 3F as Freestyle. Confirm the challenge by name at briefing.'],
['8-35',1,'Start and Finish','Wait for permission. Begin in heel, with a sit optional. Judging and timing begin crossing Start. Cross Finish to end judging.'],
['8-35',5,'Zig S22 and Zag S31','Zig turns right, then left after two or three steps. Zag reverses that order. Each is a complete exercise. See also page 6.'],
['8-40',2,'A9 upright jump','In Advanced, use up to twice. Keep moving jumps apart and allow three feet for the handler. Zoom has separate limits.'],
['8-45',2,'P9 Pro jump','Maintain six feet of handler distance. Two consecutive jumps are permitted.'],
['8-51',2,'APR9 jumps','At most three uses. Set jumps at least fifteen feet apart. Indicate path and handler distance on the course map.'],
['8-51',6,'R17 Freestyle','Provide at least 15 × 15 feet. Check the submitted sequence before the run.'],
['11-30',3,'Eligibility and registration','Dogs must be at least six months old on trial day. Arrange registration before competing. Open wounds or stitches prevent entry. Junior handlers are under 17.'],
['11-30',5,'Collars and leads','Use a buckle, snap or martingale collar or body harness. Tags are allowed. Remove head halters for the search. No pinch or electronic training collars on site.'],
['11-30',7,'Damaged search item','Keep spare objects. Match the damaged object as closely as possible and maintain consistent hide and distraction locations.'],
['11-30',8,'Repeated alert • same wrong hide','Assess one fault for the first wrong call. Direct the team onward. Repeating that call adds no fault. A repeated correct find also adds none.'],
['11-30',8,'Guiding a dog','Pulling off a distraction is a fault. Check the exceptions for reconnecting the leash or moving a step or two after a correct find.'],
['11-30',10,'Briefing and first dog','Explain the class and any exclusions from the search. Viewing the search is optional. Allow the first team at least five minutes to reach the gate.'],
['11-30',11,'Timing and warnings','Ranger starts when the dog breaks the handler line. Aim for a 30-second warning except in Dasher. Missing a warning does not void a run. Self-timing is allowed.'],
['11-30',11,'Private Investigator • NQ','Call Finish after finding every hide and before time expires. Calling early or missing the call is non-qualifying.'],
['11-30',12,'Scent titles and league play','Four passes in the class under at least two judges earn a title. No placements. League results date to the final day. Move-ups within a league can precede outside move-ups.'],
['11-30',27,'Crossing the Ranger line','After a correct alert you can reward at source. You may cross to answer Where or untangle a leash. Return directly. A dog crossing the line is allowed.'],
['11-30',28,'Dasher layout','Use only a published arrangement. Measure four feet to the nearest item edge. The line must span the group and be at least five feet wide.'],
['11-30',35,'Scent steward • odor placement','Use the search plan, avoid previously scented locations and confirm the odor has been in place at least ten minutes before starting. See preparation on pp. 36–38.'],
['6-31',2,'Modification request','Ask the judge for approval before class. Bring the modification form. Approval is discretionary.'],
['6-31',3,'Multiple entries and FEO','For a second entry in the same Obedience class, check For Exhibition Only eligibility. A separate handler is a separate registered team.'],
['6-31',7,'Obedience food and leash','Reward setup before declaring readiness. Otherwise wait for Exercise Finished. Give food while stationary where the exercise ended, from a pocket. Dropped food costs four. Early food is NQ. Either hand or both may hold the leash.'],
['6-31',13,'Position Change • 90 degrees','At Level 2 a turn of 90° or more as the handler returns to heel is NQ. Smaller sideways movement can incur a deduction.'],
['6-31',15,'Honor • 90 degrees','Level 2 requires passing Honor even with 70 points. Changing position or turning 90° or more during the judged stay fails Honor.'],
['6-31',16,'Go Out • target boundary','Level 3 uses a roughly five-foot square. A sit outside but within two feet of the target earns a major deduction. Farther out is NQ.'],
['6-31',22,'Seek Dropped Item','Continue at least 25 feet after the drop. Wait for the turn and halt, Seek, Take and release orders. Anticipation, refusal to release or failure to return within reach is NQ.'],
['8-30',3,'Rally ACE','After the title, earn ten further qualifying scores in that class.'],
['8-30',5,'Rally barking and cues','More than three or four barks costs three points. Continuous barking is NQ. Praise is allowed. Check each exercise for cue limits.'],
['8-30',8,'Rally divisions','Consider comparable titles in any venue. A is for dogs without that level of title, B for dogs titled there or higher. Junior is under 17. TO means Trial Officials.'],
['8-30',8,'Ring entry, exit and excusal','Enter and leave on leash, even if carrying the dog. Reattach inside. Elimination or illness requires excusal. Check the gate-area exception for an unleashed exit.'],
['8-30',8,'Rally rewards','Reward the starting position before ready or after stationary exercises. Keep food in a pocket. Early food is NQ and a drop costs four points. Zoom has its own pause rule.'],
['8-30',9,'Jump height','Handler selects 4, 8, 12 or 16 inches. Use wingless uprights 4–5 ft apart. Broad jump width 4–5 ft, distance twice the chosen height.'],
['8-30',10,'Overtime','Regular Rally starts deductions at 3:01, one point per ten-second interval. Over four minutes is NQ. Zoom starts at 2:01 and reaches NQ at 3:00.'],
['8-30',12,'Walkthrough and sign placement','Allow at least ten minutes without dogs. Place direction changes ahead and ordinary signs on the right. Mark joins. Allow ten feet between exercises except joins or prescribed distances.'],
['8-51',3,'R11 Table and R12 Side Switch','Use an 8-inch table. Set the sign six feet away. Stay at least six feet away until the indicated sit or down. R12 accompanies an ss exercise without its own number.'],
['8-51',5,'ARF right side','Up to four exercises may be worked on the right. Switching exercises are excluded. R17 needs a submitted four-move list.'],
['8-55',1,'Zoom treats','Pause to reward with the dog in heel position. Do not let the dog sit. Changes of position can cost points.'],
['8-55',3,'Zoom 2 • right side','After switching, use only one listed right exercise before switching back or finishing. S2, S24, A9, A24, R10, R11 and PR22 are conditional. Confirm Table use before building a course. R5 leads to S15, S16 or A19.'],
['9-30',4,'Games title','Earn four qualifying scores at the same level under at least two judges in at least two distinct Games. Zoom and standard versions count as the same Game.'],
['9-30',10,'Zoom Team time and Honor','Standard Team allows three minutes and goes NQ over four. Zoom Team allows two and goes NQ over three. Keep Honor stations at least 15 ft apart and 15 ft from the other dog’s path.'],
['9-30',13,'Games food','Reward stationary completions. Zoom allows pauses but position changes cost points. Use pockets. Dropping food costs four. Food out too early is NQ.'],
['9-30',15,'Games overtime','Drop fractional seconds. One second over costs one point and eleven seconds over costs two. Junior teams receive 25% extra time.'],
['9-33',1,'Grab Bag foul','Restart the challenge on a foul. The 40-second clock keeps running. Pass all three. Rewards and repeated cues are permitted. No placements.'],
['7-38',3,'Personal Trial • Obedience 1–2','Allow at least one full second for required pauses replacing judge instructions. Use sufficient space for performance. Ordinary minimum ring areas do not apply.'],
['7-40',2,'Video Obedience • higher levels','Check the video-specific sequence for pauses before calls, jumps and returns to heel.'],
['10-30',3,'Personal Trial • Rally and Games','Keep the complete performance in view and follow the video course and submission instructions.']
];
const $=id=>document.getElementById(id);
function source(id,page){
  const [name,url]=books[id];
  return '<a target="_blank" rel="noopener" href="'+url+(page?'#page='+page:'')+'">'+name+(page?' · p. '+page:'')+' ↗</a>';
}
function citation(k){
  const r=CLASSES[k];
  if(!r)return source('11-30',8);
  if(!r.type)return source('11-30',Math.max(13,12+Object.keys(MAP_LAYOUTS).indexOf(k)));
  if(r.type==='obedience')return source('6-31',[10,12,15,18,21][k.slice(-1)-1]);
  if(r.type==='rally')return source('8-30',5)+' '+source('8-'+({Starter:35,Advanced:40,Pro:45,ARF:51}[r.name]||55),r.series==='Zoom'?SERIES.Zoom.classes.indexOf(k)+1:1);
  return r.challenges?source('9-33',1):source('9-30',{blackjack:5,colors:7,pairs:8,team:9}[r.game])+' '+(r.zoom?source('9-30',{blackjack:6,colors:7,pairs:8,team:10}[r.game]):'');
}
for(const [key,r] of Object.entries(CLASSES)){
  if(r.type!=='games'||r.challenges||key.endsWith('4'))continue;
  // Keep existing variation keys for saved pins and recent classes.
  CLASSES['z'+key]={...r,zoom:true,baseClass:key,name:r.name+' · Zoom variation',timeLimit:120,overtimeNQ:180,rallyEquiv:['Zoom 1','Zoom 1.5','Zoom 2'][key.slice(-1)-1]};

}
let n=0;
for(const r of Object.values(CLASSES))if(r.type==='obedience')for(const ex of r.exercises)ex.score=scoring[n++];
const prefs={mode:'Competitor',pins:[],recent:[],large:false};
try{Object.assign(prefs,JSON.parse(localStorage.getItem('cw.rules.desk.v1')))}catch{}
const save=()=>{try{localStorage.setItem('cw.rules.desk.v1',JSON.stringify(prefs))}catch{}};
const label=k=>CLASSES[k].series+' · '+CLASSES[k].name;
const pins=arr=>arr.filter(k=>Object.hasOwn(CLASSES,k)).map(k=>'<button data-open="'+k+'">'+label(k)+'</button>').join('');
function go(k){
  const r=CLASSES[k];
  switchTab('rules');
  Object.assign(rulesState,{discipline:SERIES[r.series].discipline,series:r.series,classKey:k});
  initRulesPage();
  $('results').replaceChildren();
  $('lookup').value='';
  $('brief').scrollIntoView({block:'start'});
}
function details(title,body){return '<details><summary>'+title+'</summary>'+body+'</details>'}
const ruling=([id,p,title,msg])=>'<article><b>'+title+'</b><p>'+msg+'</p>'+source(id,p)+'</article>';
function dimensions(r){
  const lo=r.ringMin||r.courseMin||r.searchArea?.min,hi=r.ringMax||(!r.challenges&&r.courseMax)||r.searchArea?.max;
  return lo?[lo,hi||Infinity]:null;
}
function quick(r){
  const a=dimensions(r);
  const ring=a?a[0]+(isFinite(a[1])?'–'+a[1]:'+')+' sq ft':r.handlerDistFt?r.handlerDistFt.min+'–'+r.handlerDistFt.max+' ft from handler':r.groups+' groups × '+r.itemsPerGroup;
  const time=r.timeRange||(r.timeSeconds?fmtTime(r.timeSeconds):r.challenges?'40 seconds each':r.game?fmtTime(r.timeLimit)+' · NQ over '+fmtTime(r.overtimeNQ):r.timeLimit);
  const leash=r.leash||(r.offLeash?'Off leash required':'Check search boundaries and leash options at briefing');
  const goal=r.passCriteria||(r.challenges?'Pass all three challenges':r.qualScore+' / '+(r.totalPts||r.maxScore)+(r.totalPts?' · ≥50% per exercise'+(r.code==='CW-Ob2'?' · pass Honor':''):''));
  return {ring,time,leash,goal};
}
function tasks(r,q){
  const space=r.groups?q.ring+' items per group':
    r.handlerDistFt?'Search layout — '+q.ring:(r.type?'Ring area — ':'Search area — ')+q.ring;
  const list=[space,'Leash — '+q.leash,q.time&&'Time limit — '+q.time,'Verify footing, boundaries and gate','Confirm approvals and score sheets'];
  if(!r.type){
    const {min,max}=r.itemCount;
    list.push(min+(max===min?'':max?'–'+max:'+')+' items or locations',
      (r.hides||'1–4 unknown')+(r.hides===1?' hide · ':' hides · ')+r.scents.join(' / '),
      r.heightMax&&'Hide height — '+r.heightMax,
      r.minDistItems==='None required'?'Search items — No minimum spacing required':
        r.minDistItems&&'Item spacing — '+r.minDistItems,
      r.minDistDiffScents&&'Different odors ≥ '+r.minDistDiffScents,r.minDistSameScents&&'Same odor ≥ '+r.minDistSameScents,
      r.distractions+(r.distractions===1?' distraction':' distractions'),
      r.minDistDistraction&&'Distraction to hide — '+r.minDistDistraction,
      r.handlerArea&&'Handler position — '+r.handlerArea,
      r.groups&&'Measure start line and each group gap at 4 ft',r.offLeash&&'Secure enclosure • 42 in minimum outdoors',
      ...r.specialRules.filter(t=>/Must include|group[s]? ×|perimeter line|under.*chair|chairs\/stools/i.test(t)),
      'Check class challenges and accessibility','Fresh locations, spare items and separate odor tools',
      'Allow ≥10 minutes after placement','Brief exclusions, line, timer and alert procedure',r.groups?'No time warning':'Plan courtesy 30-second warning');
  }
  else if(r.minEx)list.push(r.minEx+'–'+r.maxEx+' exercises',r.minFromOwn&&'At least '+r.minFromOwn+' exercises from this class','Verify permitted signs and repetitions','Mark joins, turns, distances and clear approach paths','Measure jumps, cones and equipment','Brief sign exceptions and allow 10-minute walkthrough','Assign timer and table steward');
  else if(r.totalPts)list.push(...r.exercises.map(e=>e.name+' · '+e.score.path.replaceAll('|',' → ')),'Brief order, transitions and steward assignments');
  else if(r.challenges)list.push('Plan 30 × 30 ft per Grab Bag sheet','Choose three and stage props in order','Demonstrate each variation','Reset between teams. A foul does not reset time');
  else list.push('Corresponding Rally class — '+r.rallyEquiv,'Exercises — '+r.exercises,(r.game==='blackjack'?7:4)+' exercises from the corresponding class per course',({team:'Honor spots ≥15 ft apart and clear of travel. Provide leash holders.',pairs:'Remove jumps. Allow two dogs abreast.',colors:'Balance both courses. Confirm color before start.',blackjack:'Mark point values and the 11-point exercise.'})[r.game],'Brief start, finish, overtime and scoring');
  return list.filter(Boolean);
}
function exerciseGuide(ex){
  const d=ex.score;
  return details(ex.num+' · '+ex.name+' · '+ex.pts,
    '<div class="route">'+d.path.split('|').map(p=>'<span>'+p+'</span>').join(' → ')+'</div><p>'+ex.key+'</p>'+
    ['minor','major','nonQualifying'].filter(k=>d[k]?.length).map(k=>'<p class="'+k+'"><b>'+({minor:'Deduction examples',major:'Major',nonQualifying:'NQ'})[k]+'</b> · '+d[k].join(' · ')+'</p>').join('')+source('6-31',d.page));
}
const checks=new Set();
function setupChecklist(key,items){
  const checkbox=(id,text)=>'<label><input type="checkbox" data-check="'+id+'" '+(checks.has(id)?'checked':'')+'> '+text+'</label>';
  return items.map((text,i)=>{
    const id=key+':'+i;
    const challenge=text.match(/^Must include (at least )?([12])(?: challenges?)?: (.+)$/);
    if(!challenge)return checkbox(id,text);
    const [,minimum,count,choices]=challenge;
    const heading='Must include '+(minimum||'')+count+(count==='1'?' challenge':' challenges');
    const options=choices.replace(/\.$/,'').split(/, (?:or )?/).map((choice,j)=>{
      const item=choice.replace(/ elevated$/,' elevated hide').replace('two diff scents','two different scents');
      return checkbox(id+':'+j,item.charAt(0).toUpperCase()+item.slice(1));
    });
    return '<fieldset class="setup-options"><legend>'+heading+'</legend>'+options.join('')+'</fieldset>';
  }).join('');
}
function showBrief(k){
  const b=$('brief'),r=CLASSES[k];
  if(!r){b.innerHTML='<button id="backclass">Back to class</button>'+citation(k)+' '+source('11-30',10);$('backclass').onclick=()=>go(prefs.recent.find(id=>MAP_LAYOUTS[id])||'patrol1');return}
  const q=quick(r),judge=prefs.mode==='Judge';
  prefs.recent=[k,...prefs.recent.filter(t=>t!==k)].slice(0,5);save();
  $('pinned').innerHTML=pins(prefs.pins)||'Pin a class below to keep it here.';
  $('recent').innerHTML=pins(prefs.recent);
  const notes=!r.type?(r.callFinish?'Call Finish before time expires.':r.groups?'No time warning. Work each group.':r.series==='Ranger'?'Return directly after rewarding a correct alert.':'Call each find clearly. Avoid guiding by the leash.'):
    r.totalPts?'Wait for release before rewarding. Review the exercise order and first-cue requirements.':
    r.minEx?(r.noHalts?'Stay in heel during reward pauses. No sit.':'Walk without your dog. Identify joined signs and reward only at permitted stops.'):
    r.challenges?'On a foul start that challenge again. Time continues.':'Standard and Zoom versions count as one Game for titles. First time deduction at one second over.';
  b.innerHTML='<div class="deskline"><small>'+prefs.mode.toUpperCase()+' / '+r.series+'</small><button id="pin">'+(prefs.pins.includes(k)?'★ Unpin':'☆ Pin')+'</button></div><h2>'+r.name+'</h2>'+
    '<div class="facts">'+[q.ring,q.time,q.leash].filter(Boolean).map(t=>'<span>'+t+'</span>').join('')+'</div><p><b>Qualify</b> · '+q.goal+'</p><p>'+notes+'</p>'+
    (r.prerequisites?'<p>Entry · '+r.prerequisites+' Check FEO exceptions.</p>':'')+
    (r.zoom||CLASSES['z'+k]?'<button id="game-variation">'+(r.zoom?'View standard rules':'View Zoom variation')+'</button>':'')+
    (r.zoom?'<p>Use '+r.rallyEquiv+' exercises. Confirm the Zoom variation at briefing.</p>':'')+
    (r.name==='Zoom 2'?details('Conditional signs and side changes',ruling(rulings.find(a=>a[2].startsWith('Zoom 2')))):'')+
    (r.series==='Grab Bag'?'<p>Check challenge names at briefing. The overview reverses 3E and 3F compared with the detailed descriptions.</p>':'')+
    (judge?'<details open><summary>Ring setup & briefing</summary><div class="checkgrid">'+setupChecklist(k,tasks(r,q))+'</div><button id="resetchecks">Clear Setup Checklist</button></details>':details('Before you enter',entryTips(r)))+
    (r.totalPts?details('Exercise diagrams & scoring · '+r.exercises.length,'<p>Sequence diagrams are schematic. Check the cited exercise and general deductions before scoring.</p>'+r.exercises.map(exerciseGuide).join('')):'')+
    (r.minEx?'<button id="build">View sample course</button>':'')+
    (!r.type?'<button id="example">View measured example</button><button id="faults">Faults & NQs</button>':'')+
    '<button id="sheet">Print quick sheet</button><div class="sources">'+citation(k)+'</div>';
  $('sheet').onclick=()=>{
    const sections=[...b.querySelectorAll(':scope > details')].filter(d=>!d.textContent.includes('Exercise diagrams')&&!d.open);
    sections.forEach(d=>d.open=true);
    document.body.classList.add('quickprint');
    window.addEventListener('afterprint',()=>{document.body.classList.remove('quickprint');sections.forEach(d=>d.open=false)},{once:true});
    window.print();
  };
  if($('game-variation'))$('game-variation').onclick=()=>go(r.baseClass||'z'+k);
  $('pin').onclick=()=>{prefs.pins=prefs.pins.includes(k)?prefs.pins.filter(x=>x!==k):[k,...prefs.pins];showBrief(k)};
  b.onchange=e=>{const x=e.target;if(x.dataset.check)checks[x.checked?'add':'delete'](x.dataset.check)};
  if(judge)$('resetchecks').onclick=()=>{b.querySelectorAll('[data-check]').forEach(x=>checks.delete(x.dataset.check));showBrief(k)};
  if(!r.type){
    $('example').onclick=()=>{Object.assign(mapsState,{series:r.series,classKey:k});initMapsPage();switchTab('maps');$('map-output').scrollIntoView()};
    $('faults').onclick=()=>{showScentFaults();b.scrollIntoView()};
  }
  if(r.minEx)$('build').onclick=()=>{switchTab('rally');$('page-rally').scrollIntoView()};
}
window.showBrief=showBrief;
function entryTips(r){
  const title=r.titleReq||'Four passes in this class under at least two judges';
  const topics=!r.type?['Collars and leads','Scent • food','Scent • exact',r.series==='Ranger'?'Crossing the Ranger':'Repeated alert']:
    r.totalPts?['Obedience • equipment','Obedience food','Honor •'].slice(0,r.code==='CW-Ob2'?3:2):
    r.minEx?['Ring entry',r.noHalts?'Zoom treats':'Rally rewards','Retry • Rally','Rally NQ']:
    r.challenges?['Grab Bag foul']:['Games food','Retry • Games','Games overtime'];
  return '<p><b>Title</b> · '+title+'</p>'+topics.map(t=>ruling(rulings.find(a=>a[2].startsWith(t)))).join('');
}

$('desk').innerHTML=`
<div class="deskline"><button id="Competitor">Competitor</button><button id="Judge">Judge</button>
<input type="search" id="lookup" placeholder="Search signs, classes, rulings…" aria-label="Search reference">
<button id="large">Aa</button><button id="print">Print</button></div>
<div id="results" aria-live="polite"></div>
<div class="tools">
<details><summary>My classes</summary><b>Pinned</b><div id="pinned"></div><b>Recent</b><div id="recent"></div></details>
<details><summary>Quick rulings</summary>`+rulings.map(ruling).join('')+`</details>
<details><summary>Compare classes</summary><label>Discipline <select id="compareDisc">`+Object.keys(DISCIPLINES).map(d=>'<option>'+d+'</option>').join('')+`</select></label>
<button id="printCompare">Print comparison</button><div id="comparison"></div></details>
<details><summary>Measure a ring</summary>
<label>Length <input id="len" type="number" min="0" value="50"></label>
<label>Width <input id="wid" type="number" min="0" value="60"></label>
<select id="units" aria-label="Units"><option>ft</option><option>in</option><option>m</option><option>cm</option></select><div id="fits"></div></details>
<details><summary>Stewards & trial day</summary>
<p><b>Setup reminders</b> · Gate steward checks absences, conflicts, run order and next team. Table steward checks scores, times and signatures with the judge. Timer confirms signals, maximums and backup timing. Ring steward resets equipment. Honor steward watches position through release. Scent steward tracks placement times and separates clean and scented equipment.</p>
<p>Confirm the briefing, rerun authority and equipment-failure procedure with the judge before starting. Record interruptions and wait for the judge’s decision.</p>`+source('22-33',11)+source('11-30',37)+`
<a href="https://c-wags.org/host-judge-info/forms/" target="_blank" rel="noopener">Score sheets and forms ↗</a></details>
<details><summary>Handbooks</summary><p>Reviewed 18 Dec 2026 • Offline summaries and examples. Original documents open online. Full class rules take precedence over clinic examples and change summaries.</p>`+
Object.keys(books).map(k=>source(k)).join('')+`<a href="https://c-wags.org/programs/league-play/" target="_blank" rel="noopener">League Play ↗</a></details>
<details><summary>Display</summary><button id="awake">Keep screen awake</button><p id="sleepstatus"></p></details></div>`;
function refresh(){
  for(const m of ['Competitor','Judge'])$(m).setAttribute('aria-pressed',prefs.mode===m);
  document.body.classList.toggle('large-type',!!prefs.large);
  $('large').setAttribute('aria-pressed',!!prefs.large);
  save();
}
function compareClasses(){
  const disc=$('compareDisc').value;
  const rows=Object.entries(CLASSES).filter(([,r])=>SERIES[r.series].discipline===disc).map(([k,r])=>{
    const q=quick(r);
    const amount=!r.type?(r.hides||'1–4')+' hides · '+r.itemCount.min+(r.itemCount.max===r.itemCount.min?'':r.itemCount.max?'–'+r.itemCount.max:'+')+' items':
      r.minEx?r.minEx+'–'+r.maxEx+' · '+r.minFromOwn+' required from class':r.totalPts?r.qualScore+' / '+r.totalPts+' · 50% each':q.goal;
    return '<tr><td><button data-open="'+k+'">'+label(k)+'</button></td><td>'+q.ring+'</td><td>'+amount+'</td><td>'+(q.time||q.leash)+'</td></tr>';
  });
  $('comparison').innerHTML='<h3>'+disc+' · ringside comparison</h3><table><thead><tr><th>Class</th><th>Space</th><th>Requirements</th><th>'+(disc==='Obedience'?'Leash':'Time')+'</th></tr></thead><tbody>'+rows.join('')+'</tbody></table><p>Check individual cards for additional criteria and exceptions.</p>';
}
$('compareDisc').onchange=compareClasses;
$('printCompare').onclick=()=>{
  document.body.classList.add('compareprint');
  window.addEventListener('afterprint',()=>document.body.classList.remove('compareprint'),{once:true});
  window.print();
};
compareClasses();
for(const m of ['Competitor','Judge'])$(m).onclick=()=>{prefs.mode=m;refresh();switchTab('rules');showBrief(rulesState.classKey)};
$('large').onclick=()=>{prefs.large=!prefs.large;refresh()};
$('print').onclick=()=>window.print();
let wake;
$('awake').onclick=async()=>{
  try{
    if(wake){await wake.release();return}
    wake=await navigator.wakeLock.request('screen');
    $('awake').textContent='Allow screen sleep';
    wake.onrelease=()=>{wake=null;$('awake').textContent='Keep screen awake'};
  }catch{$('sleepstatus').textContent='Screen wake lock unavailable. Check browser and battery settings.'}
};
function measure(){
  const factor={ft:1,in:1/12,m:1/0.3048,cm:1/30.48}[$('units').value];
  const l=$('len').valueAsNumber*factor,w=$('wid').valueAsNumber*factor,area=l*w;
  if(!Number.isFinite(area)||l<=0||w<=0){$('fits').textContent='Enter two positive distances.';return}
  const groups=[[],[],[]];
  for(const [k,r] of Object.entries(CLASSES)){
    const range=dimensions(r);
    groups[!range?2:area+1e-7>=range[0]&&area<=range[1]+1e-7&&(!r.challenges||Math.min(l,w)>=30-1e-7)?0:1].push(k);
  }
  $('fits').innerHTML='<p>'+area.toFixed(2)+' sq ft · '+(area*0.09290304).toFixed(2)+' m²</p>'+
    [l,w].map(x=>x.toFixed(2)+' ft / '+(12*x).toFixed(2)+' in / '+(x*0.3048).toFixed(3)+' m').join('<br>')+
    '<p>Check actual working space and obstacles. Grab Bag uses the 30 × 30 ft handbook minimum.</p>'+
    groups.map((g,i)=>details(['Within published range','Outside range','Check layout distances'][i]+' · '+g.length,pins(g))).join('');
}
for(const id of ['len','wid','units'])$(id).oninput=measure;
measure();
$('desk').addEventListener('click',e=>{
  if(e.target.dataset.open){$('desk').querySelectorAll('details').forEach(d=>d.open=false);go(e.target.dataset.open)}
  if(e.target.id==='findfault'){switchTab('rules');showScentFaults();$('results').replaceChildren();$('rules-panel').scrollIntoView()}
});
const normalize=t=>t.toLowerCase().replaceAll('°',' degrees ').replace(/[^a-z0-9]+/g,' ').trim();
const index=Object.entries(CLASSES).map(([k,r])=>[k,normalize(label(k)+' '+JSON.stringify(r))]);
const signs=RALLY_SIGNS_DATA.map(s=>[s,normalize(s.id+' '+s.name+(s.id==='PR3'?' P3':''))]);
$('lookup').oninput=()=>{
  const q=normalize($('lookup').value);
  if(!q){$('results').replaceChildren();return}
  const match=t=>q.split(' ').every(word=>t.includes(word));
  const cards=rulings.filter(x=>match(normalize(x.join(' ')))).map(ruling);
  const hits=signs.filter(([s,t])=>match(t)).map(([s])=>details(s.id+' · '+s.name,signReference(s.id)+pins(Object.keys(CLASSES).filter(k=>s.pool.includes(POOL_KEY[CLASSES[k].name])))));
  const keys=index.filter(([,t])=>match(t)).map(([k])=>k);
  $('results').innerHTML=hits.join('')+cards.join('')+pins(keys)+
    (match(normalize($('scentIndex').textContent))?'<button id="findfault">Scent faults & NQs</button>':'');
  if(!$('results').textContent)$('results').textContent='No match. Try a sign ID or a shorter phrase.';
};
const faultIndex=document.createElement('div');
faultIndex.id='scentIndex';faultIndex.hidden=true;document.body.append(faultIndex);
renderFaultsPanel();faultIndex.textContent=$('rules-panel').textContent;
refresh();
const first=prefs.recent.find(k=>Object.hasOwn(CLASSES,k))||'patrol1';
Object.assign(rulesState,{discipline:SERIES[CLASSES[first].series].discipline,series:CLASSES[first].series,classKey:first});
initRulesPage();
