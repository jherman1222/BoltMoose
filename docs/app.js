const $=id=>document.getElementById(id),show=s=>{$('app').innerHTML=s;scrollTo(0,0)},pick=a=>a[Math.floor(Math.random()*a.length)],shuffle=a=>{a=[...a];for(let i=a.length-1;i;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
const svg=s=>'<svg viewBox="0 0 320 126"><g fill="#223841" stroke="#91c4ce" stroke-width="3" stroke-linecap="round">'+s+'</g></svg>',line=(x,y,a,b)=>'<path stroke="#cbfa73" d="M'+x+' '+y+'L'+a+' '+b+'"/>',wheel=(x,r,y=65)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'"/><circle cx="'+x+'" cy="'+y+'" r="5" fill="#cbfa73"/>',txt=(x,y,s)=>'<text x="'+x+'" y="'+y+'" fill="white" stroke="none" font-size="14" text-anchor="middle">'+s+'</text>'
let bank=[],list=[],n=5,pace=0,topic='Mixed',idx,start,last,limit,tick,live,log=[]
function add(cat,q,a,b,c,why,img=''){bank.push({cat,q,a,opts:[a,b,c],why,img})}
for(let i=0;i<5;i++){
let r=i+2,u=pick([10,15,20]),v=pick([60,90,120]),w=pick([2,3,4,5]),h=pick([2,3,4])
add('Drives','A '+u+'-tooth gear at '+v*r+' rpm drives a '+u*r+'-tooth gear. Output rpm?',v,v*r,v*r*r,'Multiply input rpm by driver teeth ÷ driven teeth.',svg(wheel(120,8)+wheel(128+8*r,8*r)+txt(82,70,u+'T')+txt(272,70,u*r+'T')))
add('Hydraulics','A hydraulic press multiplies piston diameter by '+r+'. With '+u+' N input, what force comes out?',u*r*r+' N',u*r+' N',u+' N','Pressure is shared. Area and force grow by '+r+'².')
add('Hydraulics','The output piston has '+r+'× the input diameter. Input stroke is '+r*r*w+' mm. Output stroke?',w+' mm',r*w+' mm',r*r*w+' mm','Equal fluid volumes mean dividing stroke by the area ratio, '+r*r+'.')
add('Lifting','How far must you pull to lift a load '+h+' m with '+r+' vertical supporting strands?',h*r+' m',h+' m',h*r*2+' m','Each supporting strand shortens by '+h+' m.')
add('Lifting','A moving block has '+r+' supporting rope segments. What pull balances '+v*r+' N?',v+' N',v*r+' N',v*r*2+' N','Each segment shares the load equally.')
add('Levers','What downward force at B balances this lever?',u+' N',u*r+' N',u*r*r+' N','Balance moments. '+u*r+' × 1 = '+u+' × '+r+'.',svg('<path d="M100 69l-15 30h30Z"/>'+line(100-162/r,66,262,66)+txt(100-162/r,48,u*r+' N ↓')+txt(262,48,'B ↓')+txt(100-81/r,115,'1 m')+txt(186,94,r+' m')))
let d=i+1
add('Levers','A weightless beam spans 12 m. What reaction force acts at the LEFT support?',(12-d)*u+' N',d*u+' N',6*u+' N','Left support carries the fraction of span to the right of the load, '+(12-d)+'/12.',svg(line(40,72,280,72)+'<path d="M40 72l-12 20h24Z M280 72l-12 20h24Z"/>'+txt(40+d*20,30,12*u+' N ↓')+line(40+d*20,38,40+d*20,70)+txt(40+d*10,110,d+' m')+txt(205,110,12-d+' m')))
add('Motion','At fixed radius, speed increases by a factor of '+r+'. How does centripetal force change for the same mass?',r*r+'×',r+'×','Unchanged','F = mv²/r. Square the speed multiplier.')
add('Electrical','A '+r+' Ω resistor is across '+r*h+' V. Current?',h+' A',r*h+' A',r*r*h+' A','Use I = V/R.')
let count=i+2
add('Drives','These touching circles represent meshed gears. The left gear turns clockwise. What does the last gear do?',count%2?'Clockwise':'Counterclockwise',count%2?'Counterclockwise':'Clockwise','Stays still','Each mesh reverses direction. Count '+(count-1)+' reversals.',svg(Array.from({length:count},(_,j)=>wheel(160+(j-(count-1)/2)*44,22)).join('')+txt(160-(count-1)*22,30,'CW')))
add('Motion','A '+u+' kg cart accelerates at '+r+' m/s². Net force?',u*r+' N',u+r+' N',u*r*2+' N','Net force equals mass × acceleration.')
}
const extra=[
['Fluids','A steel anchor rests on the deck of a floating boat. It is dropped to the pool floor with the rope slack. Water level?','Falls','Rises','Same','Afloat it displaced its weight in water. Sunk it displaces only its smaller volume.'],
['Fluids','Two open tanks have the same water depth. One is wider. Bottom pressure?','Equal','Higher in wider tank','Higher in narrower tank','Pressure depends on depth and density.'],
['Fluids','Water flows steadily through a full pipe. Its diameter halves. Average speed?','4×','2×','Half','Cross section falls to one quarter. Flow rate stays constant.'],
['Heat','A metal plate with a hole heats uniformly and expands freely. Hole diameter?','Increases','Decreases','Unchanged','The entire geometry scales up, including the hole.'],
['Motion','A solid cylinder and a hollow one with equal outer radius roll from rest without slipping down a ramp. Which arrives first?','Solid','Hollow','Tie','More mass near the rim increases rotational inertia relative to mass.'],
['Motion','Sealed bottles of water and air are dropped from rest in a vacuum. Which arrives first?','Tie','Water','Air','All objects share the same gravitational acceleration.'],
['Motion','A fan on a sailboat blows into its own sail. Air exits symmetrically sideways with no forward momentum. Net thrust?','Zero','Forward','Backward','The sail cancels the reaction on the fan.'],
['Electrical','Two identical bulbs are in series on an ideal battery. One is bypassed with a wire. The other gets…','Brighter','Dimmer','No change','The remaining bulb gets full battery voltage.'],
['Electrical','Two equal resistors are connected in parallel. Compared to one, total resistance is…','Half','Double','Same','Conductances add in parallel.'],
['Drives','A 12T gear drives a 36T gear. A 15T gear on that shaft drives a 45T gear. Input 1800 rpm. Output?','200 rpm','600 rpm','300 rpm','Two 3 to 1 reductions give 1800 ÷ 9.'],
['Drives','An open belt connects two pulleys. How do they rotate?','Same direction','Opposite directions','One stays still','Both contact the same side of the belt.',svg(wheel(80,38)+wheel(240,38)+line(80,27,240,27)+line(80,103,240,103))],
['Drives','A 20T gear at 600 rpm drives a 40T idler driving an 80T gear. Output?','150 rpm, same direction','150 rpm, opposite','300 rpm, same direction','The idler cancels from the ratio. Two reversals restore direction.'],
['Motion','To double radial acceleration at 1,000 rpm without changing radius, what speed is needed?','1,414 rpm','2,000 rpm','4,000 rpm','Multiply rpm by the square root of two.'],
['Lifting','A single fixed pulley lifts 90 N. Ideal pull?','90 N','45 N','180 N','Only one strand supports the load.',svg(wheel(160,30,42)+line(130,42,130,99)+line(190,42,190,99)+txt(130,117,'90 N')+txt(190,117,'↓'))],
['Heat','A steel wrench and wood block have been in a cool room overnight. Which is colder?','Same temperature','Steel','Wood','Steel feels cooler because it transfers heat faster.'],
['Spatial','A cube rolls one quarter turn to your right. Where does its original top face end up?','Right','Left','Bottom','The top rotates toward the direction of travel.'],
['Spatial','A dial points to 2 o’clock. Rotate the pointer 90° counterclockwise. Where is it?','11','5','8','Move back three hour marks.'],
['Spatial','A painted 3 × 3 × 3 cube is cut into 27 unit cubes. How many have three painted faces?','8','6','12','Only corner cubes have three exposed faces.'],
['Spatial','With the same base and weight, which crate is harder to tip on a slowly tilting platform?','Lower center of gravity','Higher center of gravity','No difference','The lower center stays above the base longer.'],
['Spatial','Which frame resists distortion with freely pivoting joints and rigid bars?','Triangle','Square','Pentagon','A triangle cannot change angles without changing a side length.']
]
extra.forEach(x=>add(...x))
const groups=['Lifting & levers','Hydraulics','Forces & inertia','Structures & slopes','Drives','Miscellaneous','Gravity & velocity','Sound & light','Center of gravity','Electrical','Heat','Shape & volume']
const mix=[7,6,6,6,5,6,4,3,3,3,3,3]
for(let [i,x] of bank.entries()){
let k=i<55?[4,1,1,0,0,0,0,2,9,4,2][i%11]:[1,1,1,10,2,6,2,9,9,4,4,4,2,0,10,5,5,11,8,3][i-55]
x.cat=groups[k]
}
function rows(data){
for(let s of data.trim().split('\n')){
let [cat,...p]=s.split('|');add(groups[cat]||cat,...p)
}}
rows(`
3|Two frictionless ramps reach the same height. Which takes less steady pushing force?|Longer|Shorter|Equal|The same lifting work is spread over more distance.
3|Same crate, same height, no friction. Which ramp takes more work?|Neither|Steeper|Shallower|Work is weight times vertical height. The longer path cancels the lower force.
3|A loaded shelf projects from a wall. Where is the bending moment greatest for a load at the free end?|At the wall|At the tip|Halfway along|The wall is farthest from the load, giving the greatest lever arm.
3|A vertical post supports a roof directly above. Its main axial load?|Compression|Tension|Torsion|The roof pushes down while the footing pushes up.
3|Two symmetric cables hold a lamp. When does each cable carry more tension?|Nearly horizontal|Nearly vertical|Same|Shallow cables provide less upward force per unit of tension.
3|A rectangular gate sags at its free end. Where should a tension-only diagonal go?|Top hinge to bottom free corner|Bottom hinge to top free corner|Along the bottom|The cable must pull the free end upward toward the upper hinge.
6|A ball rolls horizontally off a table as another drops from rest at equal height. Ignore air. Which lands first?|Tie|Rolling ball|Dropped ball|Both start with zero vertical velocity. Horizontal motion does not change fall time.
6|A car covers 60 km in one hour and 30 km in the next. Average speed?|45 km/h|60 km/h|30 km/h|Divide total distance by total time, 90 divided by 2.
6|At the top of a vertical throw, what is the acceleration without drag?|Downward|Zero|Upward|Velocity pauses, but gravity continues.
6|A rock falls from rest for twice as long in uniform gravity. Distance multiplier?|4×|2×|1×|Distance varies as time squared.
7|Which gives a higher pitch in air?|Higher frequency|Larger amplitude|Lower frequency|Frequency sets pitch. Amplitude mainly changes loudness.
7|A ray hits a flat mirror at 30° to the surface. Reflection angle from the normal?|60°|30°|90°|Subtract from 90 to measure from the normal, then reflect at the same angle.
7|A siren approaches a stationary listener at steady speed. Heard pitch compared with the source?|Higher|Lower|Same|Approaching wavefronts arrive closer together.
7|Which mirror gives a wider field of view than a flat mirror of equal size?|Convex|Concave at its focus|Another flat mirror|The outward curve redirects rays from a wider range of directions.
8|When does a stationary crate on a tilting platform begin to tip if it cannot slide?|Weight line passes the downhill edge|At any tilt|Only at 90°|Project gravity straight down. Once outside the base, its torque topples the crate.
8|A truck carries two equal-size boxes of different weights, stacked. Which gives more stability?|Heavy box below|Heavy box above|Either|Move the larger mass down to lower the combined center of gravity.
8|A hanging tool settles freely from a pivot. Its center of mass ends up where?|Below pivot|Above pivot|Directly sideways|Gravity rotates the tool to the lowest potential energy.
10|Why does a hand above a hot radiator warm in the rising air?|Convection|Condensation|Conduction through metal|Moving air carries heat upward.
10|Two otherwise identical plates face sunlight. Which absorbs more with a solar-absorbing black coating versus reflective silver?|Black|Silver|Equal|The reflective surface sends more incident energy away.
11|Double the diameter of a cylindrical tank at fixed height. Capacity becomes…|4×|2×|8×|Only the circular area changes. Square the diameter ratio.
11|Double all sides of a cube. Volume becomes…|8×|4×|2×|Multiply the three scale factors, 2 × 2 × 2.
5|A longer simple pendulum at small angles swings…|More slowly|Faster|At the same rate|Period grows as the square root of length.
5|Which arrangement turns a screw farther per revolution?|Coarser single-start thread|Finer single-start thread|Equal|Pitch is the travel per turn on a single-start screw.
5|A freely hanging weight rests on a single vertical rope. Where is tension largest if rope mass is negligible?|Equal throughout|Top|Bottom|Any massless segment must have equal pulls at its ends.
5|A dial pointer at 8 rotates 90° clockwise. Where does it land?|11|5|2|Clockwise advances three marks. Five would be counterclockwise.
2|A bus suddenly brakes. Loose cargo initially moves which way relative to the bus?|Forward|Backward|Straight up|Inertia keeps it moving as the floor slows.
9|Two lamps are on independent parallel branches across an ideal battery. One opens. The other…|Stays equally bright|Goes out|Gets brighter|Its voltage and branch remain unchanged.
`)
const mechanical=bank;bank=[]
rows(`
Selection|Count steel targets through oil mist at short range. Which principle is least dependent on a clean optical path?|Inductive|Diffuse optical|Color contrast|Inductive sensing detects metal without looking through an optical window. Check rated distance for the alloy.
Selection|Detect water through a thin nonmetal bottle wall. Which sensor should you evaluate first?|Capacitive|Inductive|Magnetic cylinder switch|The liquid changes capacitance. Test empty and full bottles with residue present.
Selection|A shiny curved part causes erratic diffuse reflections. Both sides are accessible. Best way to ignore surface finish on opaque parts?|Through-beam pair|Increase diffuse sensitivity only|Aim closer to specular glare|Detect interruption of a dedicated beam. Check alignment and minimum object size.
Selection|An inductive sensor sees steel but misses aluminum at the same gap. Check what first?|Material reduction factor|IO-Link cycle time only|Cable jacket color|Compare the alloy-specific working distance to the worst-case gap.
Selection|A non-flush inductive sensor is buried in metal. What should you check?|Required clearance around the face|Display units|PLC tag spelling only|Surrounding metal can influence the field. Compare the installation to the mounting diagram.
Selection|A customer needs a flow sensor for a chemical line. First selection question?|Medium, wetted materials, range and conditions|Preferred display color|Only pipe thread size|Check compatibility and operating limits before narrowing down mounting and signal options.
Discrete I/O|A PNP output switches on. What does it supply to a compatible input?|Positive supply through the output|A path to 0 V|A network address|PNP sources conventional current into a sinking input.
Discrete I/O|An NPN sensor is active. Which PLC input pairs with it?|Sourcing input|Sinking-only input|Thermocouple input|Trace current from the positive supply through the input and NPN switch to 0 V.
Discrete I/O|A normally open proximity switch detects a target in range. Expected output state?|Conducting|Open|Always analog|Normally describes the no-target state. Detection closes the switching path.
Discrete I/O|A sensor LED follows the part, but the PLC input LED never changes. First diagnostic boundary?|Output type, common and pin mapping|HMI color|Process historian|The sensor detects the target. Check signal compatibility and the physical input before software.
Discrete I/O|A 2 ms pulse appears between samples taken every 10 ms. Why might counts be low?|Sampling misses short pulses|Sensor is necessarily defective|Counts must be exact|An entire pulse can fit between samples. Check input filters and hardware capture.
Discrete I/O|A pressure switch chatters around one setpoint. What separates switch-on and reset thresholds?|Hysteresis|Span|Baud rate|Different transition thresholds keep small fluctuations from toggling the output.
Analog signals|A 4–20 mA input reads 0 mA. What should you suspect before assuming zero pressure?|Loop interruption or loss of supply|Normal zero pressure|Normal midscale|Normal minimum is 4 mA. Check loop status and device diagnostics before drawing conclusions.
Analog signals|What resistor converts 4–20 mA into 1–5 V ideally?|250 Ω|100 Ω|500 Ω|Divide 5 V by 0.020 A. Verify 0.004 × 250 = 1 V and check loop compliance.
Analog signals|A 4–20 mA transmitter reads 4 mA, but software reports 20% instead of zero. Likely scaling?|Input configured 0–20 mA|Correct 4–20 mA scaling|Reversed pressure units|Four divided by twenty is 20%. Subtract the live zero and divide by 16.
IO-Link|What describes a sensor’s parameters, diagnostics and data structure in an engineering tool?|IODD|DHCP lease|PLC scan time|Match the device description to the vendor, device and revision.
IO-Link|Which device connects IO-Link sensors to a PLC fieldbus?|IO-Link master|Passive splitter alone|Analog isolator|Each sensor uses a point-to-point port. The master maps those ports to the controller network.
IO-Link|A port only gives on/off status from a smart sensor. What setting is worth checking?|SIO versus IO-Link mode|Dashboard theme|Pressure units only|Standard I/O mode can provide a switch state without full digital communication.
IO-Link|The master shows 23.5 °C and the PLC sees 235. Check first?|Process data scaling|Replace the temperature probe|Increase supply voltage|Inspect the unit multiplier in the device description. Tenths of a degree would explain the factor of ten.
IO-Link|A replacement sensor should inherit settings automatically. What needs verification?|Compatible device and enabled parameter storage/restore|Identical cable color|Same mounting thread only|Check identity, supported data storage and the master port restore configuration.
IO-Link|Which data would normally be read cyclically?|Live pressure measurement|Serial number|Device manual|Use cyclic data for fast changing values. Read configuration and identity as needed.
Support|A customer asks for a drop-in substitute for a discontinued part. What do you request first?|Part number and application constraints|Just the price target|Only the connector size|Match sensing, mounting, pinout, output, environment and timing before quoting.
Support|A machine stops intermittently. What evidence is most useful for a remote call?|Time-aligned sensor, PLC and alarm trends|Only a photo of the cabinet door|Only the newest firmware number|Find which signal changes first. Correlation narrows the next check.
Support|A pump alert spikes only during startup. What should you do before revising alarms?|Compare startup profiles and agreed operating limits|Disable alarms permanently|Average away every spike|Separate normal transitions from abnormal behavior and validate any change against known events.
Support|A dashboard shows stale data but live master readings change. Where do you look next?|Gateway, timestamps and tag mapping|Replace the sensing element|Reposition the target|Trace the value downstream from the last location where it was correct.
Support|Customer needs 20 units by Friday. What makes a responsible quote?|Verify configuration, stock, lead time and accessories|Promise the date before checking|Quote the sensor without required parts|Confirm technical fit and delivery assumptions together.
Support|A fault disappears after a parameter change. What makes the fix repeatable?|Record old and new values and verify under original conditions|Close after one good scan|Change several other settings|Test the original failure case and leave a reproducible record.
`)
for(let [low,high,unit] of [[4,20,'mA'],[0,5,'V'],[0,10,'V']]){
for(let f of [.25,.5,.75]){
let val=low+(high-low)*f
add('Analog signals','A '+low+'–'+high+' '+unit+' transmitter spans 10–90 bar. At '+val+' '+unit+', what pressure is indicated?',(10+80*f)+' bar',80*f+' bar',(10+100*f)+' bar','Normalize ('+val+' − '+low+') ÷ '+(high-low)+' = '+f+'. Multiply by the 80 bar span and add the 10 bar offset.')
}}
const modules=[mechanical,bank],names=['Bennett practice','Industrial Automation'],key='benchRuns2'
let m=0,save=true,legacy=[],record,source,mode,priorTime=0
function esc(s){return String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')}
function read(k){try{let a=JSON.parse(localStorage.getItem(k)||'[]');return Array.isArray(a)?a:[]}catch{return []}}
function loadRuns(){log=read(key);legacy=read('bench')}
function write(k,a){try{localStorage.setItem(k,JSON.stringify(a));return true}catch{return false}}
function switchTo(i){m=i;topic='Mixed';n=5;pace=m?2:0;home()}
function fmt(t){return Math.floor(t/60)+':'+String(t%60).padStart(2,'0')}
function seconds(k){return Math.round(k*(pace===0?1500/55:pace===1?45:15))}
function available(){return modules[m].filter(x=>topic==='Mixed'||x.cat===topic)}
const timers=['Exam pace · 27.3s each','Relaxed · 45s each','Untimed · track time','Sprint · 15s each']
function options(a,t){return a.map(v=>'<option '+(v===t?'selected':'')+'>'+v+'</option>').join('')}
function score(a){return a.filter(x=>x.ok).length+' / '+a.length}
function stats(items){
let cats=[...new Set(items.map(x=>x.cat))]
return cats.map(c=>{let a=items.filter(x=>x.cat===c),seen=a.filter(x=>x.seen)
return '<p class="row">'+esc(c)+'<b>'+score(a)+' · '+(seen.length?(a.reduce((s,x)=>s+x.time,0)/seen.length).toFixed(1)+'s':'—')+'</b></p>'}).join('')}
function home(){feedbackTargets=[];
loadRuns();let history=log.filter(x=>x.m===m),items=history.flatMap(x=>x.items),max=available().length
n=Math.min(n,max)
show(hero()+'<button class="go" onclick="explore()">Explore subjects &amp; trivia →</button>'+recommend()+'<p><a href="community.html">Study board · See what people are learning →</a></p>'+'<button class="workshop" onclick="builder()">Search modules or build your own →</button><label>My modules<select onchange="switchTo(this.selectedIndex)">'+options(names,names[m])+'</select></label><h1>'+(m>1?names[m]:m?'Applications engineering':'Mechanical reasoning')+'</h1><p>'+(m>1?'Local module · check facts before relying on imported material.':m?'Work through sensor choices, controls and customer calls. These are independent interview drills.':'Try a short drill or a 55-question simulation using the published Bennett topic mix.')+'</p>'+panel()+'<section><label for="subject">Focus</label><select id="subject" onchange="topic=this.value;home()">'+options(['Mixed',...new Set(modules[m].map(x=>x.cat))],topic)+'</select><label for="count">Questions · '+max+' available</label><div class="tabs">'+[...new Set([5,11,m?max:55].filter(v=>v<=max).concat(max<11?[max]:[]))].map(v=>'<button class="'+(v===n?'on':'')+'" onclick="n='+v+';home()">'+v+'</button>').join('')+'<select id="count" onchange="n=+this.value;home()">'+options(Array.from({length:max},(_,i)=>i+1),n)+'</select></div><label for="speed">Timer</label><select id="speed" onchange="pace=this.selectedIndex;home()">'+options(timers,timers[pace])+'</select><label>Results</label><div class="tabs"><button class="'+(save?'on':'')+'" onclick="save=true;home()">Record</button><button class="'+(!save?'on':'')+'" onclick="save=false;home()">Sandbox</button></div><div class="muted">'+(save?'Include this run in local stats.':'See feedback without saving a score.')+'</div><button class="go" onclick="begin()">Start '+n+' · '+(pace===2?'Untimed':fmt(seconds(n)))+' →</button><footer>Tap to answer. The clock is shared. Assume ideal conditions.</footer></section><div class="row"><small>Saved · '+names[m]+'</small><i>'+history.length+' runs</i></div>'+
(items.length?'<details><summary>'+score(items)+' correct · by topic</summary>'+stats(items)+'</details>':'<p>No recorded rounds yet.</p>')+
history.map(x=>'<details><summary>'+esc(new Date(x.date).toLocaleString())+' · '+score(x.items)+'</summary><p>'+esc(x.focus)+(x.guided?' · Guided':' · Test')+' · '+timers[x.pace]+' · '+fmt(Math.floor(x.elapsed))+'</p>'+stats(x.items)+review(x.items)+'<button class="danger" onclick="removeRun('+log.indexOf(x)+')">Delete this run</button></details>').join('')+
(!m&&legacy.length?'<details><summary>Earlier results · undated ('+legacy.length+')</summary>'+legacy.map(x=>'<p>'+esc(x.topic)+' · '+esc(x.score)+' · '+esc(x.avg)+'s</p>').join('')+'</details>':'')+
support()+'<details><summary>Transfer progress</summary><button onclick="backup()">Export progress</button><label>Restore a BoltMoose backup<input type="file" accept=".json" onchange="restore(this.files[0])"></label></details><footer>Stored in this browser only. Clearing site data removes history. Earlier summaries are excluded from new totals. Independent practice, unaffiliated with employers or test publishers.</footer><button onclick="resetRuns(false)">Reset this module</button><button class="danger" onclick="resetRuns(true)">Reset all history</button>')
}
function removeRun(i){if(confirm('Delete this saved round?')){if(!write(key,log.filter((x,j)=>i!==j)))alert('Unable to save changes.');home()}}
function resetRuns(all){
if(!confirm('Permanently delete '+(all?'all modules’ history':names[m]+' history')+((all||!m)?', including earlier summaries':'')+' on this browser?'))return
loadRuns();if(!write(key,all?[]:log.filter(x=>x.m!==m)))alert('Unable to clear history.')
if(all||!m)try{localStorage.removeItem('bench')}catch{alert('Earlier results could not be cleared.')}
home()}
function sample(){
if(m||topic!=='Mixed'||n>55)return shuffle(available()).slice(0,n)
return shuffle(groups.flatMap((c,i)=>shuffle(mechanical.filter(x=>x.cat===c)).slice(0,mix[i]))).slice(0,n)}
function begin(pool){
list=shuffle(pool||sample()).map(x=>({...x,opts:shuffle(x.opts),ans:null,time:0,seen:false,ok:false}))
record=save;idx=0;start=last=Date.now();limit=pace===2?Infinity:seconds(list.length);live=true;tick=setInterval(update,150);render()}
function render(){
let x=list[idx];x.seen=true
show('<div class="row"><div><small>'+x.cat+'</small><br>'+(idx+1)+' / '+list.length+' · <i>'+(record?'Recorded mode':'Sandbox')+'</i></div><div><small>'+(pace===2?'Elapsed':'Remaining')+'</small><div class="clock" id="clock"></div></div></div><progress value="'+idx+'" max="'+list.length+'"></progress><h2>'+x.q+'</h2>'+x.img+(guided?helpPanel(x):'')+x.opts.map((o,i)=>'<button class="opt" onclick="answer('+i+')"><b>'+('ABC'[i])+'</b>'+o+'</button>').join('')+'<div class="row"><small id="lap"></small><button style="width:auto" onclick="answer(-1)">Skip →</button></div><footer>Skipped and unanswered items count as missed.</footer><button onclick="record=!record;render()">'+(record?'Switch to sandbox':'Record this round')+'</button><button onclick="if(confirm(\'Finish now? Unanswered items will count as missed.\'))finish()">End round</button>');update()}
function update(){if(!live)return;let now=Date.now(),e=(now-start)/1000,t=(now-last)/1000;if(e>=limit)return finish()
$('clock').textContent=fmt(pace==2?Math.floor(e):Math.ceil(limit-e));$('lap').textContent=Math.floor(t)+'s on this item';$('lap').className=t>27?'bad':''}
function answer(j){if(!live)return;let now=Date.now();if(now-start>=limit*1000)return finish()
let x=list[idx];x.ans=x.opts[j]??null;x.time=(now-last)/1000;last=now;if(++idx==list.length)finish();else render()}
function finish(){feedbackTargets=[];
if(!live)return
clearInterval(tick);live=false;let elapsed=Math.min(limit,(Date.now()-start)/1000)
if(list[idx])list[idx].time=Math.max(0,elapsed-(last-start)/1000)
list.forEach(x=>x.ok=x.ans===x.a)
let miss=list.filter(x=>!x.ok),status='Sandbox · no history saved'
if(record){
loadRuns();let run={m,guided,date:new Date().toISOString(),focus:topic,pace,elapsed,items:list}
status=write(key,[run,...log])?'Saved locally · '+new Date(run.date).toLocaleString():'Storage unavailable or full. This result was not saved.'}
let weakest=[...new Set(miss.map(x=>x.cat))].sort((a,b)=>miss.filter(x=>x.cat===b).length-miss.filter(x=>x.cat===a).length)[0]
nextTopic=weakest
show('<small>'+(elapsed>=limit?'Time’s up':'Round complete')+'</small><h1>'+score(list)+' correct</h1><p>'+fmt(Math.floor(elapsed))+' elapsed · '+list.filter(x=>x.ans===null).length+' blank</p><i>'+status+'</i><button class="go" onclick="save=record;home()">New practice round</button>'+(names[m]==='BoltMoose trivia · Volume 1'?'<button onclick="triviaMenu()">Pick trivia categories</button>':'')+(miss.length?'<button onclick="save=false;begin(list.filter(x=>!x.ok))">Retry missed · sandbox</button><button onclick="topic=nextTopic;n=5;save=false;home()">Practice most missed · '+esc(weakest)+'</button>':'')+'<button onclick="save=false;begin(list)">Replay · sandbox</button><details><summary>Accuracy & time by topic</summary>'+stats(list)+'</details>'+support()+review(list))}
let nextTopic
bindWork();initPacks();boot()

