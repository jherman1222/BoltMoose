let guided=false
const lessons={
'Lifting & levers':['Trace the load path','For a pulley, circle the moving block and count the rope strands pulling upward on it. A pulley bolted to the ceiling can change direction without multiplying force. For a lever, pick the pivot and mark perpendicular distances to each line of force.','Four strands share 240 N, so each carries 60 N. Lifting 1 m takes 4 m of rope. Check that both sides do 240 J of work.'],
Hydraulics:['Pressure travels, volume balances','Label the input and output pistons. Equal fluid pressure means force scales with area. Diameter enters twice because a circle has area πd²/4. The same volume flows out as flows in, so travel scales inversely.','A 2 cm piston pushes a 6 cm piston. The diameter ratio is 3 and the area ratio is 9. An input of 40 N delivers 360 N ideally, while 9 mm of input stroke moves the output 1 mm.'],
'Forces & inertia':['Find the acceleration','Draw an arrow for each force. Add forces along one axis before applying F = ma. For turning motion the acceleration points inward even at constant speed. For rolling bodies, consider where the mass sits relative to the axis.','A 5 kg cart pulled by 30 N against 10 N friction sees 20 N net. Divide by 5 to get 4 m/s². On a curve doubling speed requires four times as much inward force.'],
'Structures & slopes':['Follow forces to their supports','A cable pulls along its length. A post under a roof is compressed. Consider the vertical component of each support force. A shallow ramp spreads a fixed change in energy over more travel.','A 100 N load rises 1 m on a 5 m frictionless ramp. Work is 100 J, so the steady push is 100/5 = 20 N.'],
Drives:['Separate direction from speed','Mark the input rotation, then reverse it once for each external gear contact. An open belt preserves direction. For speed use input teeth divided by driven teeth. Rigidly connected gears on the same shaft share speed.','A 10-tooth driver at 600 rpm drives 30 teeth, then 60 teeth. Speeds are 600 → 200 → 100 rpm. Two reversals restore the original direction.'],
Miscellaneous:['Choose a reference','For rotations fix your viewpoint, mark the start, then read the direction word before measuring the angle. For motion questions isolate the object and the constraint that limits it.','A clock has 12 marks in 360°, so each step is 30°. Starting at 3, a 60° counterclockwise turn takes two backward steps to 1.'],
'Gravity & velocity':['Split motion into axes','Gravity changes vertical velocity by about 9.81 m/s each second. Horizontal motion has no effect on fall time without drag. Check whether a question asks about speed, acceleration or distance.','From rest a ball falls about 4.9 m in one second and 19.6 m in two. Twice the time gives four times the distance.'],
'Sound & light':['Identify the reference line','Measure reflection angles from the normal, perpendicular to the mirror. For sound, pitch follows cycles per second while loudness depends on amplitude. Approaching sources compress the spacing of wavefronts.','A ray 20° above the mirror surface is 70° from the normal. Its reflected angle is 70° from that same normal.'],
'Center of gravity':['Locate the tipping edge','Find the weighted average position of the mass. Draw a vertical line down to the base. Once that line passes outside the supporting edge, gravity tips the object.','A 3 kg load at 1 m and a 1 kg load at 3 m balance at (3×1 + 1×3)/4 = 1.5 m. The heavier load pulls the center toward it.'],
Electrical:['Trace a closed circuit','Voltage is the potential difference across a component. Current flows along complete paths. Series components share current, parallel branches share voltage. Decide what stays constant before comparing brightness or power.','Two 6 Ω resistors in series across 12 V total 12 Ω and draw 1 A. In parallel each draws 2 A and total current is 4 A.'],
Heat:['Track energy transfer','Contact transfers heat by conduction. Moving fluid carries heat by convection. Radiation crosses empty space. Temperature and heat transfer rate are distinct.','A metal and a wooden handle at room temperature can feel different. Metal conducts heat away from your hand faster even when both start at 20 °C.'],
'Shape & volume':['Count the dimensions that change','Write the shape formula first. Scaling one length scales a product once, a circular area twice, and similar solid volume three times.','Double a tank diameter without changing height. The area grows by 2² = 4. Double the height too and volume grows by 8.'],
Selection:['Define the sensing problem','Start with target material, size, range and environment. Determine contact restrictions and mounting clearances. Then verify output, connector and response time against the controller.','For an oily metal target, try an inductive sensor. Check the alloy correction factor and worst-case gap before specifying it.'],
'Discrete I/O':['Trace conventional current','PNP outputs source current to a sinking input. NPN outputs sink current from a sourcing input. Check the common connection, output state and minimum pulse width separately.','If a proximity LED changes but the PLC LED never follows, check the output circuit and input common before changing the PLC logic.'],
'Analog signals':['Normalize, then scale','Subtract the signal minimum and divide by its span. Multiply this fraction by the engineering span and add the engineering minimum. Treat out-of-range signals as a diagnostic clue.','At 12 mA on a 4–20 mA loop, the fraction is (12 − 4)/16 = 0.5. A −10 to 50 °C range therefore reads −10 + 0.5×60 = 20 °C.'],
'IO-Link':['Trace the data path','The sensor exchanges digital data with a master port. The master maps that data to a controller. Use the matching device description to check process layout, units and scaling.','If the sensor reports 215 counts with a scale of 0.1 °C per count, display 21.5 °C. A plausible raw value can still be misinterpreted downstream.'],
Support:['Find the last known good signal','Get the part number, symptom, operating conditions and recent changes. Follow the signal from target to controller to dashboard. Compare timestamps before replacing hardware.','If the master updates and the dashboard freezes, compare the gateway value with the live master. Check the tag mapping and last update time before replacing the probe.']
}
const formulas=[
['Gear speed','rpm × driver teeth ÷ driven teeth',['Input rpm','Driver teeth','Driven teeth'],(n,a,b)=>n*a/b,'rpm'],
['Piston force','F₁ × (d₂ / d₁)²',['Input force (N)','Input diameter','Output diameter'],(f,a,b)=>f*(b/a)**2,'N'],
['Piston travel','s₁ × (d₁ / d₂)²',['Input travel (mm)','Input diameter','Output diameter'],(s,a,b)=>s*(a/b)**2,'mm'],
['Pulley pull','Weight ÷ strands',['Weight (N)','Supporting strands'],(w,n)=>w/n,'N'],
['Rope travel','Lift × strands',['Lift (m)','Supporting strands'],(h,n)=>h*n,'m'],
['Lever or support','Force × load arm ÷ reaction arm',['Load (N)','Load arm','Reaction arm'],(f,a,b)=>f*a/b,'N'],
['Net force','m × a',['Mass (kg)','Acceleration (m/s²)'],(m,a)=>m*a,'N'],
['Turning force','m × v² ÷ r',['Mass (kg)','Speed (m/s)','Radius (m)'],(m,v,r)=>m*v*v/r,'N'],
['Current','V ÷ R',['Voltage (V)','Resistance (Ω)'],(v,r)=>v/r,'A'],
['Analog scaling','Low + (reading − min) × (high − low) ÷ (max − min)',['Reading','Signal min','Signal max','Output low','Output high'],(x,a,b,c,d)=>c+(x-a)*(d-c)/(b-a),''],
['Resistance','1,000 × V ÷ mA',['Voltage (V)','Current (mA)'],(v,i)=>1000*v/i,'Ω'],
['Free fall from rest','½ × 9.81 × time²',['Time (s)'],t=>4.905*t*t,'m'],
['Clock steps','Angle ÷ 30°',['Angle (°)'],a=>a/30,'marks'],
['Ramp force','Weight × rise ÷ length',['Weight (N)','Rise (m)','Ramp length (m)'],(w,h,l)=>w*h/l,'N'],
['Circular piston area','π × (diameter ÷ 2)²',['Diameter (mm)'],d=>Math.PI*(d/2)**2,'mm²'],
['Power','Voltage × current',['Voltage (V)','Current (A)'],(v,i)=>v*i,'W']]
function calcBox(i=0){return '<details><summary>Formula calculator</summary><select aria-label="Formula" onchange="fields(this.selectedIndex)">'+options(formulas.map(f=>f[0]),formulas[i][0])+'</select><div id="fields">'+inputs(i)+'</div></details>'}
function inputs(i){let f=formulas[i];return '<div class="eq">'+f[1]+'</div><p class="muted">Use matching units for lengths. For a diameter ratio use 1 for the input diameter.</p>'+f[2].map((k,j)=>'<label>'+k+'<input type="number" step="any" id="val'+j+'"></label>').join('')+'<button onclick="calculate('+i+')">Calculate</button><output id="result"></output>'}
function fields(i){$('fields').innerHTML=inputs(i)}
function calculate(i){let f=formulas[i],v=f[2].map((_,j)=>$('val'+j).value.trim()),num=v.map(Number),r=f[3](...num);$('result').textContent=v.includes('')||!Number.isFinite(r)||i===9&&num[2]<=num[1]?'Check the fields and range.':'Result · '+Number(r.toPrecision(8))+' '+f[4]}
function lesson(c){return lessons[c]||['Study notes',modules[m].find(x=>x.cat===c)?.lesson||'', '']}
function learn(c=topic==='Mixed'?modules[m][0].cat:topic){
let topics=[...new Set(modules[m].map(x=>x.cat))],s=lesson(c),x=modules[m].find(x=>x.cat===c)
show('<button onclick="home()">← Practice settings</button><label>Lesson</label><select id="chapter" onchange="learn(this.value)">'+options(topics,c)+'</select><h1>'+s[0]+'</h1><p>'+s[1]+'</p>'+(s[2]?'<section><small>Example</small><p>'+s[2]+'</p></section>':'')+'<details><summary>Walk through a question</summary><p>'+x.q+'</p>'+x.img+'<div class="eq">'+esc(work(x)[0])+'</div><p>'+esc(work(x)[1])+'</p><i>'+x.a+'</i></details>'+calcBox(suggest(x))+'<button class="go" onclick="topic=$(\'chapter\').value;guided=true;pace=2;save=false;n=5;home()">Practice this topic with hints →</button>')
}
function suggest(x){let q=x.q;return /stroke/.test(q)?2:/strands/.test(q)?4:/transmitter spans/.test(q)?9:/resistor converts/.test(q)?10:({'Hydraulics':1,'Lifting & levers':/beam|lever/.test(q)?5:3,'Forces & inertia':/cart/.test(q)?6:7,'Analog signals':9,'Electrical':8,'Gravity & velocity':11,'Miscellaneous':12,'Structures & slopes':13})[x.cat]??0}
function helpPanel(x){return '<details><summary>Hint</summary><p>'+esc(x.hint||lesson(x.cat)[1])+'</p></details>'+calcBox(suggest(x))}
function panel(){
return '<div class="tabs"><button onclick="learn()">Learn</button><button class="'+(guided?'on':'')+'" onclick="guided=true;pace=2;save=false;home()">Guided</button><button class="'+(!guided?'on':'')+'" onclick="guided=false;pace=m?2:0;home()">Test</button></div><p class="muted">'+(guided?'Hints and calculators available. Select untimed for unlimited help.':'Independent practice. Solutions appear after the round.')+'</p>'
}
const storage='learnmachine.modules',builtins=['Mechanical reasoning · Bennett style','Industrial Automation','PLC troubleshooting','Pneumatics and valves','Electrical fundamentals','Industrial maintenance','Instrumentation calibration','Quality and metrology','Motor controls','Technical math']
function ensure(ok,msg='Check the file format.'){if(!ok)throw Error(msg)}
function plain(s){return typeof s==='string'&&s.trim()&&s.length<=2500&&!/[<>]/.test(s)}
function validate(p){
ensure(typeof p?.title!=='string'||p.title.length<=120,'Title has '+(p?.title?.length||0)+' characters. Shorten it to 120 or fewer.')
ensure(p&&plain(p.title)&&p.title.length<=120&&Array.isArray(p.questions)&&p.questions.length>0&&p.questions.length<=150,'Use a plain title and 1–150 questions.')
ensure((p.audience==null||Array.isArray(p.audience)&&p.audience.length&&p.audience.every(a=>stages.slice(1).includes(a)))&&(p.difficulty==null||levels.slice(1).includes(p.difficulty)),'Select a valid audience and difficulty.');let seen=new Set()
for(const [i,x] of p.questions.entries()){
ensure(x&&typeof x==='object','Missing question '+(i+1))
for(const field of ['topic','lesson','question','answer','hint','solution'])ensure(plain(x[field]),'Question '+(i+1)+' · check '+field+' (required, 2500 characters maximum, no angle brackets).')
ensure(!seen.has(x.question),'Repeated question at position '+(i+1)+'.')
ensure([x.topic,x.lesson,x.question,x.answer,x.hint,x.solution,...(Array.isArray(x.distractors)?x.distractors:[])].every(plain)&&Array.isArray(x.distractors)&&x.distractors.length===2&&new Set([x.answer,...x.distractors]).size===3&&!seen.has(x.question)&&x.topic!=='Mixed','Check question '+(i+1)+'. Use unique choices, full text fields and no angle brackets.')
seen.add(x.question)}
return p}
function register(p){validate(p);ensure(!names.includes(p.title),'A module with that name already exists.');tags.push({audience:p.audience||[],difficulty:p.difficulty||null});names.push(p.title);modules.push(p.questions.map(x=>({custom:true,cat:x.topic,lesson:x.lesson,q:x.question,a:x.answer,opts:[x.answer,...x.distractors],hint:x.hint,why:x.solution,img:''})))}
function initPacks(){for(let p of read(storage))try{register(p)}catch{}}
function download(o,name){let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(o,null,2)],{type:'application/json'}));a.download=name+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)}
const example={audience:['College & trade school','Early career'],difficulty:'Beginner',title:'Pneumatic basics',questions:[{topic:'Cylinder sizing',lesson:'Pressure is force per unit area. Use gauge pressure for an ideal extending piston vented on the opposite side. Convert square centimeters to square meters first.',question:'At 200 kPa gauge, what ideal force acts on 0.002 square meters?',answer:'400 N',distractors:['40 N','100 N'],hint:'Convert kPa to Pa. Multiply by area.',solution:'F = pA. Convert 200 kPa to 200000 Pa. Multiply by 0.002 m² to get 400 N.'}]}
function builder(){
show('<button onclick="home()">← Modules</button><h1>Module workshop</h1><p>Search existing subjects or describe a new course. Use the prompt with your preferred AI, then paste its JSON below. No keys or automatic uploads.</p><input id="query" placeholder="Try PLC troubleshooting" oninput="suggestions()">'+filters()+'<div id="matches"></div><label>Goals, standard, level or special format</label><textarea id="goal" placeholder="Ten beginner questions with worked examples"></textarea><button onclick="promptPack()">Build AI prompt</button><textarea hidden id="prompt" readonly onclick="this.select()"></textarea><button hidden id="copy" onclick="copyText()">Copy prompt</button><section><small>Import or author a module</small><p>Check the facts before sharing. Imports stay on this browser. For public review, download the validated file and follow the <a href="https://github.com/jherman1222/BoltMoose/blob/main/CONTRIBUTING.md" target="_blank" rel="noopener">contribution guide</a>. Never include personal data.</p><button onclick="$(\'json\').value=JSON.stringify(example,null,2)">Load editable example</button><input type="file" accept=".json" onchange="this.files[0]?.text().then(s=>$(\'json\').value=s)"><textarea id="json" placeholder="Paste JSON"></textarea><button onclick="addPack(false)">Validate & download JSON</button><button class="go" onclick="addPack(true)">Add to my modules</button><p id="notice" role="status"></p></section>')
if(prefs&&!prefs.skip){$('aud').value=prefs.aud;$('difficulty').value=prefs.level}suggestions()}
function suggestions(){
let q=$('query').value.toLowerCase().trim()
let a=$('aud').value,l=$('difficulty').value
let results=names.map((s,i)=>matchTag(i,a,l)&&[s,...modules[i].map(x=>x.cat)].join(' ').toLowerCase().includes(q)?'<button onclick="switchTo('+i+')">Open · '+s+'</button>':'').join('')
let ideas=(stages.indexOf(a)>0&&stages.indexOf(a)<4?['Colors and shapes','Counting wheels','Push and pull']:a===stages[4]?['Simple machines','Sound waves','Electric circuits']:builtins.slice(2))
$('matches').innerHTML=((results+starterLinks(q,a,l))||'<p>No installed match. Try creating a module below.</p>')+'<small>Prompt ideas</small>'+ideas.filter(s=>s.toLowerCase().includes(q)).map(s=>'<button onclick="document.getElementById(&quot;query&quot;).value=this.textContent;suggestions()">'+s+'</button>').join('')}
function promptPack(){
$('prompt').hidden=$('copy').hidden=false
$('prompt').value='Write an original BoltMoose module on '+($('query').value||'mechanical reasoning')+'. '+$('goal').value+' Use public learning objectives only. Do not copy actual assessment questions or claim official alignment. If the scope or standard is ambiguous ask me first. Use 10 questions unless specified, max 150. Provide a self-contained introductory lesson for each topic repeated consistently, a small hint without the answer, and worked solutions with units, steps and common errors. Check every answer. Return only JSON in this format with exactly two unique plausible distractors per question. Keep the title within 120 characters and each other field within 2500 characters. Use plain strings without angle brackets. '+JSON.stringify({...example,audience:[$('aud').selectedIndex?$('aud').value:'All ages'],difficulty:$('difficulty').selectedIndex?$('difficulty').value:'Mixed'})+' Keep the example audience and difficulty tags. Match vocabulary, assumed knowledge and arithmetic to this audience and difficulty. For young children create an adult-led, spoken, untimed activity with short choices, familiar objects, no identifying information and no links.'
$('prompt').select()}
async function copyText(){try{await navigator.clipboard.writeText($('prompt').value);$('copy').textContent='Copied'}catch{$('prompt').select();$('copy').textContent='Select Copy on your device'}}
function addPack(saveIt){try{let p=validate(JSON.parse($('json').value.trim().replace(/^```(?:json)?\s*|\s*```$/gi,'')));if(!saveIt){download(p,'module');return}
ensure(!names.includes(p.title),'Choose another module title.');ensure(write(storage,[...read(storage),p]),'Storage is full. Export your module.');register(p);switchTo(names.length-1)}catch(e){$('notice').textContent=e.message}}
function backup(){download({version:1,runs:read(key),old:read('bench'),packs:read(storage)},'BoltMoose-progress')}
function checkBackup(b){
ensure(b.version===1&&[b.runs,b.old,b.packs].every(Array.isArray))
let titles=names.slice(0,2)
for(let p of b.packs){validate(p);ensure(!titles.includes(p.title));titles.push(p.title)}
for(let r of b.runs){
ensure(Number.isInteger(r.m)&&titles[r.m]&&Number.isInteger(r.pace)&&timers[r.pace]&&Number.isFinite(r.elapsed)&&Array.isArray(r.items))
for(let x of r.items){
ensure(Number.isFinite(x.time)&&[x.cat,x.q,x.why].every(s=>typeof s==='string')&&typeof x.img==='string')
if(x.img)ensure(!x.img.replace(/<\/?(?:svg|circle|path|text|g)(?: (?:viewBox|cx|cy|r|x|y|fill|stroke|stroke-width|stroke-linecap|font-size|text-anchor|d)="[a-zA-Z0-9 .#,-]+")*\/?\s*>/g,'').match(/[<>]/),'Unrecognized diagram in backup.')
}}
for(let x of b.old)ensure(x&&typeof x==='object')
return b}
async function restore(file){
if(!file)return
try{let b=checkBackup(JSON.parse(await file.text()))
if(!confirm('Replace local history and custom modules with this backup of '+b.runs.length+' runs? Export first if you want to keep the current data.'))return
let entries=[[storage,b.packs],['bench',b.old],[key,b.runs]],prev=entries.map(([k])=>read(k))
if(!entries.every(([k,a])=>write(k,a))){entries.forEach(([k],i)=>write(k,prev[i]));throw Error('Insufficient storage.')}
location.reload()}catch(e){alert(e.message)}}

