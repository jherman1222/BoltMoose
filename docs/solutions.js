// Each line contains a principle or equation and a worked application.
const concepts=`V displaced = mass / density|For 1 kg aboard, the boat displaces 1 L of fresh water. Submerged steel displaces only about 0.13 L per kg. The boat rises enough to more than offset that.
p = ρgh (gauge pressure)|Compare water density, gravity and depth. All three match. Width changes total bottom force, but cancels when dividing by area.
Q = Av, A = πd²/4|Halve d and the area becomes ¼ as large. For the same Q, v must become 1 ÷ ¼ = 4 times as large.
Δd = αd ΔT|Imagine the hole filled with the same metal. Its diameter would grow on heating. Removing that imaginary disk leaves the same expanding boundary.
a = g sin θ / (1 + I/mR²)|For a uniform solid cylinder I/mR² = ½. A uniform hollow one has a larger ratio, increasing the denominator and reducing acceleration.
F = mg, a = F/m = g|Cancel mass. Both bottles start at rest, travel the same height and experience the same acceleration.
F = rate of change of momentum|Treat the fan and sail as one assembly. The air begins and ends with zero forward velocity. Sideways contributions cancel by symmetry.
V per bulb = V supply / 2 initially|The bypass puts both ends of one bulb at the same potential. The remaining bulb now gets the full supply instead of half.
1/R equivalent = 1/R + 1/R|Add conductances to get 2/R. Invert the result to get R/2.
n out = n in × (T₁/T₂) × (T₃/T₄)|1,800 × 12/36 = 600 rpm on the intermediate shaft. Then 600 × 15/45 = 200 rpm.
v belt = ωr|Trace the top run to the right. Both top rims must move right, so both rotate clockwise. Reversing the input reverses both.
n out = n in × T driver / T driven|600 × 20/40 = 300 rpm. Then 300 × 40/80 = 150 rpm. Two mesh reversals cancel.
a = r(2πn/60)²|At fixed radius, 2 = (n₂/1,000)². Take the square root. n₂ = 1,000√2 ≈ 1,414 rpm.
Pull = load / supporting strands|Count only strands pulling up on the moving load. The other end is in your hand. 90 N ÷ 1 = 90 N.
Heat flow ≈ kA ΔT / L|First compare equilibrium temperatures. Both objects have reached room temperature. On contact, higher conductivity draws heat from your hand faster.
One quarter turn = 90°|Viewed from in front, the cube rolls clockwise. Trace the upward normal of the top face as it swings to the right.
30° per hour mark = 360° / 12|90° ÷ 30° = 3 marks. Counterclockwise means count backward from 2 through 1 and 12 to 11.
Corners = 2 × 2 × 2|Three painted faces meet only at a corner. Pick left or right, front or back, and top or bottom.
Critical tilt = arctan(b / h)|For a centered load, b is half the base width and h is center-of-mass height. Lower h increases b/h, so tipping requires a larger angle.
Rigid triangle principle|Hold one side fixed. The other two bars fix the third vertex by their lengths. A hinged quadrilateral can change its angles without stretching a bar.
F = mg sin θ = mgh/L|Hold mass and height fixed. Increasing ramp length L lowers the required parallel force.
W = FL = mgh|Substitute F = mgh/L. Multiplying by L cancels the length, leaving the same work on both ramps.
M = Fd|Measure d from the tip load to each section of the shelf. At the tip d = 0. At the wall d equals the full shelf length.
Compressive stress = F/A|Draw the roof pushing down on the top and the footing pushing up on the bottom. The opposing pushes shorten the post.
2T sin θ = mg|Measure θ above horizontal. T = mg/(2 sin θ). As θ approaches zero, the denominator shrinks and tension rises.
Vertical lift = T sin θ|A cable can only pull toward its other end. Start at the sagging free corner and find the anchor that pulls it upward.
y = ½gt²|Both start with zero vertical speed. Rearrange to t = √(2y/g). Horizontal speed never enters the expression.
Average speed = total distance / total time|(60 + 30) km ÷ (1 + 1) h = 90/2 = 45 km/h.
a = −g with upward positive|At the top v = 0 for an instant. Gravity still acts, so the next change in velocity is downward.
s = ½gt²|Replace t with 2t. The ratio (2t)²/t² = 4.
f = 1 / period|Count cycles in one second. More cycles per second correspond to a higher perceived pitch for a pure tone.
θ reflected = θ incident|Measure from the perpendicular line. 90° − 30° = 60°. Reflect at 60° on the opposite side of that line.
f heard = f source × c/(c − v)|For a subsonic approaching source, subtract source speed v from sound speed c. The multiplier exceeds one.
Convex mirror geometry|Trace rays from the edges of the mirror. Outward curvature tilts the edge normals so rays arrive from a wider range of directions.
Torque = weight × signed horizontal offset|Use the downhill edge as the pivot. Directly over that edge the restoring moment is zero. Crossing it reverses the torque.
h center = Σ(mh) / Σm|Swapping the boxes leaves total mass unchanged. Pairing the heavier box with the smaller height reduces the weighted sum.
Gravitational energy = mgh|Compare positions above and below the pivot. Both can have zero torque, but the lower position minimizes energy and is stable.
Convection heat rate = hA ΔT|Trace the moving material. Air warms near the radiator, becomes less dense and carries energy up to the hand.
Absorbed power = absorptivity × irradiance × area|Both plates receive equal incident power. Multiply by the absorbed fraction, which is greater for the specified black coating.
V = πd²h / 4|Replace d by 2d while keeping h fixed. The ratio is (2d)²/d² = 4.
V = side³|Write the three new dimensions as 2s × 2s × 2s. The product is 8s³.
T = 2π√(L/g)|A larger length makes the period T longer. Since frequency is 1/T, there are fewer swings per second.
Travel = turns × lead|For a single-start thread, lead equals pitch. One turn advances one pitch, greater on the coarser screw.
ΣF = 0|Isolate a length of rope. Its own weight is negligible. The two end tensions must balance in the stationary system.
Angle per mark = 360°/12 = 30°|90°/30° = 3 marks. Clockwise advances from 8 through 9 and 10 to 11.
v relative = v cargo − v bus|Initially both speeds match. When braking reduces bus speed first, the difference becomes positive toward the front.
P = V²/R|Each parallel branch spans the source independently. Opening one does not change V across the remaining lamp, so its power stays the same.`.split('\n')
const industrial=`Identify the target first. A steel target interacts with an inductive field. Eliminate optical paths that can be obscured by mist.
Separate the container from its contents. A nonmetal wall lets the sensing field reach the liquid, whose dielectric properties differ from air.
Compare reflected light with beam interruption. A curved surface changes the return angle. An opaque object can block a direct beam regardless of that angle.
Hold the gap constant and change only the metal. Compare rated distance × material correction factor against the actual gap for that model.
Read the mounting designation first. Non-flush sensors require a free zone. Check adjacent metal before changing controller settings.
Start with chemical compatibility. Then verify range, pressure, temperature and process connection before matching the electrical interface.
Trace conventional current from positive supply through the PNP switch to the input, then through the input common to 0 V.
Start at the positive side of the input circuit. Follow the path through the load to the NPN output, which completes the path to 0 V.
Use the no-target state as the reference. Normally open means no conduction there. Target detection reverses that state.
Separate detection from transmission. The sensor indicator confirms detection, but the input LED never follows. Narrow the search to the signal path between them.
Pulse width / sample interval = 2 ms / 10 ms = 0.2. A pulse from 3 to 5 ms falls entirely between samples at 0 and 10 ms.
Hysteresis width = switch point − reset point for a rising switch. At 10 and 9 bar, a drop to 9.8 after switching cannot reset it.
Fraction = (I − 4)/16. At 0 mA this is −25%, below the normal range. Check for a missing loop signal before interpreting a pressure.
R = V/I. Convert 20 mA to 0.020 A. Then 5/0.020 = 250 Ω. At 4 mA, 0.004 × 250 = 1 V.
Check each candidate at the lower endpoint. 4/20 = 20% but (4 − 4)/16 = 0%. The first result matches the reported error.
Separate the device description from network configuration. An IP lease assigns an address. A device description defines fields and parameters.
Trace the data path. Sensor → dedicated IO-Link port → master → fieldbus → PLC. Identify the active device between the two protocols.
Distinguish a binary switching channel from a communication channel. A working switch output alone does not demonstrate digital exchange.
Engineering value = raw × scale. Divide 23.5 by 235 to get 0.1 °C per count. Confirm that factor against the device definition.
Identify the source of the saved parameters, verify the replacement identity and then check whether the port permits restoration.
Separate time-varying process data from configuration. A changing measurement needs regular updates. An identity value rarely changes.
Work backward from the installation. Establish the original function, mounting space and electrical interface before selecting any substitute.
Align timestamps and locate the first divergence. Compare the physical input, controller response and alarm in that order.
Separate startup from steady operation. Compare several healthy starts against the suspect trend before proposing a threshold change.
Find the last point where the signal is live. Since the master updates, compare gateway timestamps and the mapped dashboard tag next.
Separate suitability from availability. Confirm the exact configuration and accessories, then check stock and delivery for the full quantity.
Recreate the original conditions while changing one parameter. Compare before and after, record the settings and document the acceptance check.`.split('\n')
function work(x){if(x.custom)return ['Apply the lesson',x.why]
const q=x.q,nums=s=>(s.match(/\d+(?:\.\d+)?/g)||[]).map(Number),[a,b,c,,d]=nums(q),[f,g,h,j]=nums(x.why)
let v
if(q.startsWith('A ')&&q.includes('-tooth gear at'))v=['n out = n in × T driver / T driven',b+' rpm × '+a+' / '+c+' = '+x.a+' rpm. The larger driven gear completes fewer turns.']
else if(q.startsWith('A hydraulic press'))v=['F₂ = F₁ × (d₂/d₁)²','A = πd²/4, so area increases by '+a+'² = '+a*a+'. Multiply '+b+' N × '+a*a+' = '+x.a+'.']
else if(q.startsWith('The output piston'))v=['A₁s₁ = A₂s₂','Area ratio = '+a+'² = '+a*a+'. The input and output volumes match, so stroke = '+b+' mm ÷ '+a*a+' = '+x.a+'.']
else if(q.startsWith('How far must'))v=['Pull distance = strand count × lift','Shorten each of the '+b+' supporting strands by '+a+' m. Pull '+b+' × '+a+' m = '+x.a+'.']
else if(q.startsWith('A moving block'))v=['Tension = weight / supporting strands','Balance upward and downward forces. '+a+'T = '+b+' N. Divide both sides by '+a+' to get '+x.a+'.']
else if(q.startsWith('What downward'))v=['F left × d left = F right × d right','Take moments about the pivot. The left side gives '+f+' N × 1 m. Divide by the '+j+' m right arm to get '+x.a+'.']
else if(q.startsWith('A weightless')){let w=Number(x.img.match(/>(\d+) N ↓/)[1]);v=['R left = load × distance to right / span','Use the right support as the pivot. The load gives '+w+' N × '+f+' m = '+w*f+' N·m. Divide by 12 m to get '+x.a+'.']}
else if(q.startsWith('At fixed radius'))v=['F = mv²/r','Cancel the fixed mass and radius in the ratio. F₂/F₁ = ('+a+'v/v)² = '+a*a+'.']
else if(q.includes('Ω resistor'))v=['V = IR → I = V/R','Divide voltage by resistance. '+b+' V ÷ '+a+' Ω = '+x.a+'.']
else if(q.startsWith('These touching'))v=['Reversals = gear count − 1',(f+1)+' gears give ' +f+(f===1?' contact':' contacts')+'. Trace each turn from the left. '+Array.from({length:f+1},(_,i)=>i%2?'↺':'↻').join('  ')+'  '+(f%2?'Odd reversals flip':'Even reversals preserve')+' the starting direction.']
else if(q.includes('kg cart'))v=['F net = ma',a+' kg × '+b+' m/s² = '+a*b+' kg·m/s² = '+x.a+'.']
else if(q.includes('transmitter spans'))v=['P = P min + (signal − min)/(max − min) × span','('+d+' − '+a+') / ('+b+' − '+a+') = '+(d-a)/(b-a)+'. Range = 90 − 10 = 80 bar. Add the offset: 10 + '+(d-a)/(b-a)+' × 80 = '+x.a+'.']
else v=solutionMap.get(q)
return v||['Reasoning',x.why]
}
const solutionMap=new Map()
function bindWork(){
concepts.forEach((s,i)=>solutionMap.set(mechanical[i+55].q,s.split('|')))
industrial.forEach((s,i)=>solutionMap.set(bank[i].q,['Application check',s]))
}
function feedback(x){if(x.custom)return ''
if(x.ok||x.ans==null)return ''
if(x.q.includes('o’clock')||x.q.includes('dial pointer'))return x.ans==='5'?'Your 90° turn had the right size but went the opposite way. Check the direction word before counting.':'That position is six marks away, a half turn instead of a quarter turn.'
if(x.q.startsWith('A hydraulic press')||x.q.startsWith('The output piston'))return 'Check whether you used diameter directly. The piston area changes with diameter squared.'
if(x.q.includes('transmitter spans')&&parseFloat(x.a)-parseFloat(x.ans)===10)return 'That gives pressure above the lower limit. Add the 10 bar offset.'
return ''
}
function filterReview(b,type){
let box=b.closest('.review')
box.dataset.filter=type
box.querySelectorAll('[data-choice]').forEach(t=>{t.classList.toggle('on',t===b);t.setAttribute('aria-pressed',String(t===b))})
}
function jumpCard(b,i){
let box=b.closest('.review'),card=box.querySelectorAll('.card')[i]
filterReview(box.querySelector('[data-choice="all"]'),'all')
card.scrollIntoView({block:'start'})
}
function review(a){
const state=x=>x.ok?'right':x.ans==null?'blank':'wrong'
let first=a.some(x=>!x.ok)?'miss':'all'
let buttons=[['miss','Missed',a.filter(x=>!x.ok).length],['wrong','Wrong',a.filter(x=>state(x)==='wrong').length],['blank','Blank',a.filter(x=>state(x)==='blank').length],['right','Correct',a.filter(x=>x.ok).length],['all','All',a.length]]
return '<div class="review" data-filter="'+first+'"><h2>Answer review</h2>'+rateLink()+'<div class="filters">'+buttons.map(([k,t,n])=>'<button data-choice="'+k+'" aria-pressed="'+(k===first)+'" class="'+(k===first?'on':'')+'" onclick="filterReview(this,this.dataset.choice)" '+(!n?'disabled':'')+'>'+t+' '+n+'</button>').join('')+'</div><div class="jump">'+a.map((x,i)=>'<button class="'+state(x)+'" onclick="jumpCard(this,'+i+')">'+(x.ok?'✓':x.ans==null?'–':'×')+(i+1)+'</button>').join('')+'</div>'+a.map((x,i)=>{
let [eq,calc]=work(x),tip=feedback(x),rpm=x.q.includes('-tooth gear at')?' rpm':''
return '<article class="card '+state(x)+'"><small>#'+(i+1)+' · '+(x.ok?'✓ Correct':x.ans!=null?'× Wrong':x.seen?'Blank':'Unseen')+' · '+esc(x.cat)+' · '+x.time.toFixed(1)+'s</small><h3>'+esc(x.q)+'</h3>'+(x.img||'')+
(x.opts?x.opts.map((o,j)=>'<div class="choice '+(o===x.a?'good':o===x.ans?'err':'')+'">'+('ABC'[j])+'. '+esc(o)+rpm+(o===x.ans?' · You':'')+(o===x.a?' · ✓ Correct':'')+'</div>').join(''):'<p>Your answer · '+esc(x.ans??'Blank')+rpm+'<br><i>Correct · '+esc(x.a)+rpm+'</i></p>')+
(tip?'<p class="bad">'+esc(tip)+'</p>':'')+'<label>How to solve</label><div class="eq">'+esc(eq)+'</div><p>'+esc(calc)+'</p>'+(calc===x.why?'':'<div class="muted">'+esc(x.why)+'</div>')+''+rateLink(x)+'</article>'}).join('')+'</div>'
}
