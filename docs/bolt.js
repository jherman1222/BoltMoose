const stages=['All audiences','Toddler · 2–3 with an adult','Preschool · 4–5 with an adult','Elementary · 6–10','Middle school · 11–13','High school · 14–18','College & trade school','Early career','Mid-career','Late career','All ages']
const levels=['Any difficulty','Beginner','Intermediate','Advanced','Mixed']
const tags=[{audience:stages.slice(5,10),difficulty:'Mixed'},{audience:stages.slice(6,10),difficulty:'Intermediate'}]
function filters(){return '<div class="filters2"><label>Intended audience<select id="aud" onchange="suggestions()">'+options(stages,stages[0])+'</select></label><label>Difficulty<select id="difficulty" onchange="suggestions()">'+options(levels,levels[0])+'</select></label></div><p class="muted">These describe the material. We never ask for a date of birth.</p>'}
function matchTag(i,a,l){let t=tags[i];return (a===stages[0]||t.audience.includes(a)||t.audience.includes('All ages'))&&(l===levels[0]||l===t.difficulty)}
function hero(){return '<div class="badge"><div><strong>BOLT</strong><p>Build. Observe. Learn. Test.</p><strong>MOOSE</strong><p>Modular Open Online Study Environment</p></div><img src="bolt.png" alt="Bolt the electric moose wearing a hard hat and safety glasses"></div>'}
function support(){
let repo=projectRepo()
return '<details class="feed"><summary>⚡ Feed the Moose</summary><p>Did this help you learn something or land a job? If you feel like kicking in a few bucks, I appreciate it. A better question or a bug report helps too. Everything here stays free.</p><p><a href="https://www.paypal.me/Metaldetected" target="_blank" rel="noopener noreferrer">Leave a tip on PayPal ↗</a></p>'+(repo?'<a href="https://github.com/'+repo+'/issues/new/choose" target="_blank" rel="noopener">Contribute on GitHub ↗</a>':'<button onclick="builder()">Build a module</button>')+'</details>'}
const starters=[
['Bolt counts wheels',[1,2],'Counting','Read aloud together. Touch each wheel once and say the numbers in order. Pause after each question and let the child point or answer.',['One wheel and one more. How many?','Two','One','Three','Hold up one finger on each hand.','Count one, two. Two fingers means two wheels.'],['Two wheels roll away. How many of the two are left?','None','One','Two','Hide both fingers.','Both wheels have gone. None are left.'],['Bolt has one red wheel. How many wheels does he have?','One','Two','Three','Show just one finger.','There is only one wheel to count.']],
['Playground physics',[3],'Pushes and pulls','A push moves something away from you. A pull brings it toward you. Gravity pulls things toward Earth.',['Bolt slides a toy away from him. What did he do?','Pushed','Pulled','Lifted','Think of which way the toy went.','The toy moved away, so Bolt pushed it.'],['Bolt draws a wagon toward him by its handle. What is he doing?','Pulling','Pushing','Dropping','Which way is the wagon going?','The wagon moves toward him. That is a pull.'],['A ball slips out of Bolt’s hand. What makes it fall?','Gravity','Its color','Sound','Think about what pulls us toward Earth.','Gravity pulls the ball toward Earth.']],
['Simple machines',[4,5],'Mechanical advantage','Simple machines trade force for distance. In an ideal machine the work in equals the work out. Work is force times distance along the force.',['An ideal pulley cuts your pull force in half. What happens to pulling distance for the same lift?','It doubles','It halves','It stays the same','Keep force times distance constant.','Half the force needs twice the distance to do the same work.'],['A 10 N push moves a cart 3 m along the push. How much work does the push do?','30 J','13 J','3 J','Multiply the force by distance.','10 N × 3 m = 30 J.'],['Which makes the same stuck nut easier to turn with a perpendicular push?','Longer wrench','Shorter wrench','Same length wrench','Think about the distance from the nut.','Torque equals force times lever arm. A longer arm gives more torque for the same push.']]
].map(([title,st,topic,lesson,...qa])=>({title,audience:st.map(i=>stages[i]),difficulty:'Beginner',questions:qa.map(([question,answer,b,c,hint,solution])=>({topic,lesson,question,answer,distractors:[b,c],hint,solution}))}))
function starterLinks(q,a,l){
return starters.map((p,i)=>!names.includes(p.title)&&(a===stages[0]||p.audience.includes(a))&&(l===levels[0]||l===p.difficulty)&&(p.title+' '+p.questions[0].topic).toLowerCase().includes(q)?'<button onclick="installStarter('+i+')">Add starter · '+p.title+'</button>':'').join('')}
function installStarter(i){
let p=starters[i];validate(p)
if(!write(storage,[...read(storage),p]))return alert('Browser storage unavailable.')
register(p);save=false;guided=true;switchTo(names.length-1);learn()}

// Anonymous, device-local defaults. Keep preferences independent of quiz history.
const prefsKey='BoltMoose.preferences.v1'
const interests=['Mechanics','Sensors & automation','Math & science','Early learning','Make my own modules',...Object.keys(shelves.Subjects).filter(k=>k!=='Early learning'),'Ham radio','Trivia']
function getPrefs(){
 let [p]=read(prefsKey)
 if(!p||!Array.isArray(p.likes))return null
 return {aud:stages.includes(p.aud)?p.aud:stages[0],level:levels.includes(p.level)?p.level:levels[0],likes:interests.filter(k=>p.likes.includes(k)),mode:['Learn','Guided','Test'].includes(p.mode)?p.mode:'Guided',skip:!!p.skip}
}
let prefs
function configure(){
 let p=prefs||{likes:[]}
 show(hero()+'<div class="row"><h1>What do you want to learn?</h1><button class="compact" onclick="skipSetup()">'+(prefs?'Cancel':'Skip')+'</button></div><p class="muted">Optional · No account. Choose a study level for yourself or someone you teach. Preferences stay in this browser.</p><button onclick="explore()">Browse without setting preferences →</button><div class="choices">'+interests.map((s,i)=>'<label><input type="checkbox" id="like'+i+'" '+(p.likes.includes(s)?'checked':'')+'>'+s+'</label>').join('')+'</div><div class="filters2"><label>Audience<select id="stagePref">'+options(stages,p.aud)+'</select></label><label>Difficulty<select id="levelPref">'+options(levels,p.level)+'</select></label></div><label>Preferred mode<select id="modePref">'+options(['Learn','Guided','Test'],p.mode||'Guided')+'</select></label><button class="go" onclick="saveSetup()">Show my starting points →</button>'+(prefs&&!prefs.skip?'<button onclick="usePrefs({likes:[],skip:true})">Clear preferences · keep scores</button>':''))
}
function saveSetup(){usePrefs({aud:$('stagePref').value,level:$('levelPref').value,mode:$('modePref').value,likes:interests.filter((_,i)=>$('like'+i).checked)})}
function skipSetup(){if(prefs)home();else usePrefs({likes:[],skip:true})}
function usePrefs(p){
 if(!write(prefsKey,[p]))alert('Storage unavailable. Preferences will last for this visit only.')
 prefs=p;startHome()
}
function startHome(){
 if(!prefs||prefs.skip){m=0;guided=false;pace=0;save=true}
 else{
 m=prefs.likes.includes(interests[1])&&!prefs.likes.includes(interests[0])?1:0
 guided=prefs.mode!=='Test';pace=guided||m?2:0;save=!guided
 }
 n=5;topic='Mixed';home()
}
function recommend(){
 let bar='<button class="pref" onclick="configure()">Study preferences ⚙</button>'
 if(!prefs||prefs.skip)return bar
 let p=prefs,links=[],level=p.level,age=p.aud
 for(let i=0;i<names.length;i++){
 let relevant=!p.likes.length||i===0&&p.likes.some(k=>[interests[0],interests[2]].includes(k))||i===1&&p.likes.includes(interests[1])||i>1&&p.likes.some(k=>matches(names[i]+' '+modules[i].map(x=>x.cat).join(' '),k))
 if(relevant&&matchTag(i,age,level))links.push('<button onclick="startPick('+i+')">'+p.mode+' · '+names[i]+' →</button>')
 }
 let starter=starterLinks('',age,level)
 if(!p.likes.includes(interests[3])&&!p.likes.includes(interests[2])&&stages.indexOf(age)===0&&p.likes.length)starter=''
 const picks=p.likes.filter(k=>interests.indexOf(k)>=5).map(k=>k==='Trivia'?'<button onclick="triviaMenu()">Play trivia →</button>':'<button onclick="explore(undefined,undefined,interests['+interests.indexOf(k)+'])">Explore '+k+' →</button>').join('')
 return bar+picks+'<details '+(picks?'':'open')+'><summary>Your starting points</summary><p class="muted">'+age+' · '+level+'</p>'+links.slice(0,3).join('')+starter+(!links.length&&!starter?'<p>No exact match yet. Build a module or try a different difficulty.</p>':'')+(p.likes.includes(interests[4])?'<button onclick="builder()">Open the module workshop →</button>':'')+'</details>'
}
function startPick(i){
 guided=prefs.mode!=='Test';save=!guided;switchTo(i);if(guided)pace=2
 if(prefs.mode==='Learn')learn();else home()
}
function boot(){prefs=getPrefs();if(!prefs&&!read(key).length&&!read('bench').length&&!read(storage).length)configure();else startHome()}

