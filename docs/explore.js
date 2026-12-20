// One subject can appear on several shelves. Each row contains study ideas.
const shelves = {
  'Subjects': {
    'Music':['Music theory','Instruments','Rock and metal','Jazz history'],
    'Art':['Painting','Sculpture','Art history','Photography'],
    'Entertainment':['Film','Television','Video games','Theater'],
    'History':['Ancient civilizations','World history','US history','History of technology'],
    'Languages':['Spanish','French','Japanese','German','ASL'],
    'Geography':['World capitals','Physical geography','Maps'],
    'Science':['Astronomy','Chemistry','Physics','Biology'],
    'Math':['Algebra','Statistics','Geometry','Calculus'],
    'Engineering':['Mechanical reasoning','Industrial automation','Pneumatics','Electronics','Materials'],
    'Early learning':['Counting','Pushes and pulls','Simple machines'],
    'Life skills':['Cooking','Gardening','Home maintenance']
  },
  'College majors':{
    'Mechanical engineering':['Mechanical reasoning','Thermodynamics','Fluid mechanics','Machine design'],
    'Electrical engineering':['Electronics','Industrial automation','Circuit analysis','Radio waves'],
    'Chemistry':['Organic chemistry','Analytical chemistry','Spectroscopy'],
    'Computer science':['Programming','Data structures','Algorithms'],
    'Fine arts':['Painting','Sculpture','Art history'],
    'Music studies':['Music theory','Instruments','Jazz history'],
    'History studies':['World history','Ancient civilizations','US history'],
    'Nursing':['Anatomy','Physiology','Medical terminology']
  },
  'Professions':{
    'Equipment engineer':['Mechanical reasoning','Industrial automation','Pneumatics','Preventive maintenance'],
    'Electrician':['Circuit analysis','Motor controls','Electrical measurements'],
    'Machinist':['GD&T','Metrology','CNC machining'],
    'Automation technician':['Industrial automation','PLC programming','Sensors'],
    'Quality engineer':['Statistics','Process capability','Root cause analysis'],
    'Teacher':['Counting','Pushes and pulls','Simple machines']
  },
  'Certifications':{
    'Ham radio':['FCC Technician','FCC General','FCC Amateur Extra'],
    'IT certifications':['CompTIA A+','Network+','Linux+'],
    'Skilled trades':['EPA 608','Welding fundamentals'],
    'Project management':['PMP','CAPM']
  },
  'Hobbies':{
    'Amateur radio':['FCC Technician','Radio waves','Antenna design','Repeaters'],
    'Maker projects':['Electronics','3D printing','Microcontrollers'],
    'Music fans':['Rock and metal','Instruments','Music theory'],
    'Outdoors':['Gardening','Astronomy','Maps'],
    'Game night':['Grab bag','Sports','Film','World capitals']
  }
}
const paths = Object.entries(shelves).flatMap(([s,groups]) =>
  Object.entries(groups).flatMap(([group,ideas]) => ideas.map(idea=>[s,group,idea])))
const normalize = s => s.toLowerCase().replace(/[^a-z0-9+#]+/g,' ').trim()
const matches = (str,q) => normalize(q).split(' ').every(word=>normalize(str).includes(word))
function libraryEntries(){
  return names.map((name,i)=>({
    name, open:'switchTo('+i+')',
    terms:[name,i===0?'Mechanical reasoning':i===1?'Industrial automation':'',
      ...new Set(modules[i].map(x=>x.cat))].join(' ')
  })).concat(starters.flatMap((p,i)=>names.includes(p.title)?[]:[{
    name:p.title+' · Add starter',open:'installStarter('+i+')',terms:p.title+' '+p.questions[0].topic
  }]),published.flatMap((item,i)=>names.includes(item.name)?[]:[{
    name:item.name+' · Add from library', open:'installPublished('+i+',this)',terms:item.name+' '+item.terms
  }]))
}
function shelfLinks(entries){
  return entries.map(e=>'<button onclick="'+e.open+'">'+esc(e.name)+' →</button>').join('')
}
let shelf='', groupName='', currentSearch=''
function explore(s='',g='',q=''){
  shelf=s; groupName=g; currentSearch=q
  show(`<button onclick="home()">← Study home</button>
    <h1>Explore BoltMoose</h1>
    <input type="search" id="findTopic" aria-label="Search all subjects and modules" placeholder="Try ham radio, music or PLC" oninput="searchShelf(this.value)">
    <div id="catalog"></div>
    <button onclick="builder()">Import JSON or build a module</button>`)
  $('findTopic').value=q
  searchShelf(q)
}
function searchShelf(q){
  currentSearch=q
  const entries=libraryEntries()
  const button=(label,action)=>'<button onclick="'+action+'">'+esc(label)+' →</button>'
  const ideaLink=path=>button(path[2],'openIdea('+paths.indexOf(path)+')')
  let html=''
  if(q.trim()){
    const hits=paths.filter(path=>matches(path.join(' '),q))
    const ideas=[...new Set(hits.map(path=>path[2]))]
    const found=entries.filter(e=>matches(e.terms,q)||ideas.some(idea=>matches(e.terms,idea)))
    html='<p>Available now</p>'+ (shelfLinks(found)||'<p>No matching modules yet.</p>')+
      (ideas.length?'<small>Study ideas</small>'+ideas.map(idea=>ideaLink(hits.find(p=>p[2]===idea))).join(''):'')+
      button('Create a module for “'+q+'”','prepareIdea(currentSearch)')
  }else if(!shelf){
    html='<button class="go" onclick="triviaMenu()">Play a trivia grab bag</button><h2>Browse by</h2><div class="catalogGrid">'+
      Object.keys(shelves).map((name,i)=>button(name,'explore(Object.keys(shelves)['+i+'])')).join('')+
      '</div><h2>Ready to study</h2>'+shelfLinks(entries)
  }else{
    html=button('All topics','explore()')+'<h2>'+shelf+'</h2>'
    if(groupName){
      html+=button('Back to '+shelf,'explore(shelf)')+'<h2>'+groupName+'</h2>'+
        paths.filter(p=>p[0]===shelf&&p[1]===groupName).map(ideaLink).join('')
    }else html+='<div class="catalogGrid">'+Object.keys(shelves[shelf]).map((g,i)=>
      button(g,'explore(shelf,Object.keys(shelves[shelf])['+i+'])')).join('')+'</div>'
  }
  $('catalog').innerHTML=html
}
function openIdea(i){
  const [s,g,idea]=paths[i]
  const entries=libraryEntries().filter(e=>matches(e.terms,idea))
  const category=Object.keys(trivia).find(k=>k===g||k===idea)
  show(`<button onclick="explore(shelf,groupName,currentSearch)">← Back to browsing</button>
    <p>${s} / ${g}</p><h1>${idea}</h1>
    ${shelfLinks(entries)}
    ${idea==='Grab bag'||category?'<button onclick="triviaMenu()">Try a trivia round</button>':''}
    ${entries.length?'':'<p>No dedicated module yet. Want to create one?</p>'}
    <button class="go" onclick="prepareIdea(paths[${i}][2])">Create a module</button>
    <p>Prepare a prompt for your preferred AI or import a JSON file. Modules stay on this device.</p>`)
}
function prepareIdea(idea){
  builder()
  $('query').value=idea
  $('goal').value=idea==='FCC Technician'?'US amateur radio Technician practice. Group questions by study topic.':'Group questions by subtopic.'
  suggestions()
  $('goal').focus()
}

// Install through the ordinary local pack path so existing run indices stay stable.
const trivia = {
  Music:[
    ['Which instrument sets the groove on the opening riff of Queen’s Another One Bites the Dust?','Bass guitar','Piano','Trumpet','John Deacon plays the repeating bass line that opens the track.'],
    ['Which Rush member played drums on Moving Pictures?','Neil Peart','Geddy Lee','Alex Lifeson','Peart played drums, Lee played bass and Lifeson played guitar.'],
    ['How many semitones span a standard piano octave?','12','7','8','The seven white and five black keys before the next matching note give 12 steps.'],
    ['Which instrument uses a slide to change the length of its tubing during ordinary play?','Slide trombone','French horn','Cornet','The slide lengthens the air column, lowering its resonant frequencies.']
  ],
  Art:[
    ['Which artist painted The Starry Night in 1889?','Vincent van Gogh','Claude Monet','Paul Cézanne','Van Gogh painted the swirling night sky while living in Saint-Rémy.'],
    ['What do artists call a painting made on wet plaster?','Buon fresco','Etching','Mosaic','In buon fresco, pigment becomes bound into the plaster as it sets.'],
    ['Which museum in Paris houses the Mona Lisa?','The Louvre','Musée d’Orsay','Centre Pompidou','Leonardo’s portrait is in the Louvre collection.'],
    ['What material forms the Great Wave off Kanagawa printing blocks?','Wood','Copper','Limestone','Hokusai’s image is a woodblock print. Separate blocks apply different colors.']
  ],
  History:[
    ['Which came first?','Printing with movable type in Europe','The American Revolution','The first powered airplane flight','European movable type printing dates to the 1400s, before the 1700s and 1900s events.'],
    ['Which ancient civilization built Machu Picchu?','Inca','Maya','Aztec','The Inca built this site in the Andes of present-day Peru.'],
    ['In which decade did the Berlin Wall open?','1980s','1970s','1990s','The border crossings opened in November 1989. German reunification followed in 1990.'],
    ['Which material gave the Bronze Age its name?','A copper alloy','Pure iron','Fired clay','Bronze is an alloy based on copper, commonly mixed with tin.']
  ],
  Languages:[
    ['Which Spanish word means window?','Ventana','Puerta','Mesa','Ventana means window. Puerta is door and mesa is table.'],
    ['Which language uses hiragana alongside kanji?','Japanese','Korean','Vietnamese','Hiragana is a Japanese syllabary used alongside katakana and kanji.'],
    ['Which French word would you look for to find an exit?','Sortie','Entrée','Ouvert','Sortie means exit. Entrée means entrance and ouvert means open.'],
    ['Which language is the official language of Brazil?','Portuguese','Spanish','French','Portuguese is Brazil’s official language, reflecting its colonial history.']
  ],
  Entertainment:[
    ['Which film features a time machine built from a DeLorean?','Back to the Future','The Matrix','Blade Runner','Doc Brown builds his time machine into a DeLorean in Back to the Future.'],
    ['What does a Foley artist typically create?','Sound effects','Costume sketches','Lighting plans','Foley artists recreate sounds such as footsteps in sync with screen action.'],
    ['Which game uses seven distinct shapes made of four squares each?','Tetris','Pong','Minesweeper','The seven falling shapes are called tetrominoes.'],
    ['At 24 frames per second, how many frames make five seconds of film?','120','96','144','Multiply 24 frames per second by 5 seconds to get 120 frames.']
  ],
  Science:[
    ['Which planet takes the least time to orbit the Sun?','Mercury','Venus','Mars','Mercury completes an orbit in about 88 Earth days.'],
    ['Which element has the symbol Fe?','Iron','Fluorine','Francium','Fe comes from ferrum, the Latin name for iron.'],
    ['Which unit measures electrical resistance?','Ohm','Ampere','Watt','Ohms measure resistance. Amperes measure current and watts measure power.'],
    ['Which part of a plant cell captures light for photosynthesis?','Chloroplast','Nucleus','Cell wall','Chloroplasts contain chlorophyll that absorbs light.']
  ]
}
function triviaMenu(){
  show('<button onclick="explore()">← Explore</button><h1>Trivia grab bag</h1><p>Pick your categories. Each has four questions. The first round adds the pack to your local library.</p>'+
    Object.keys(trivia).map(k=>'<label class="pickCat"><input type="checkbox" checked value="'+k+'"> '+k+'</label>').join('')+
    '<label>Round size<select id="roundSize"><option>5</option><option selected>10</option><option>24</option></select></label><button class="go" onclick="playTrivia()">Play untimed</button><p id="triviaStatus" role="status"></p>')
  for(const el of document.querySelectorAll('.pickCat input,#roundSize'))el.onchange=triviaCount
  triviaCount()
}
function chosenCats(){
  return [...document.querySelectorAll('.pickCat input:checked')].map(el=>el.value)
}
function triviaCount(){
  const count=chosenCats().flatMap(k=>trivia[k]).length
  $('triviaStatus').textContent=count?Math.min(count,+$('roundSize').value)+' questions · scores saved in this browser':'Choose a category to play.'
}
function triviaPack(){
  return {title:'BoltMoose trivia · Volume 1',audience:['All ages'],difficulty:'Mixed',
    questions:Object.entries(trivia).flatMap(([topic,rows])=>rows.map(([question,answer,b,c,solution])=>({
      topic,question,answer,distractors:[b,c],solution,lesson:rows.map(r=>r[4]).join(' '),
      hint:'Eliminate one choice using what you know about '+topic.toLowerCase()+'.'
    })))}
}
function playTrivia(){
  const cats=chosenCats()
  if(!cats.length)return
  const pack=triviaPack()
  let index=names.indexOf(pack.title)
  if(index<0){
    validate(pack)
    if(!write(storage,[...read(storage),pack]))return alert('Storage unavailable. Export your progress and free space first.')
    register(pack)
    index=names.length-1
  }else if(JSON.stringify(read(storage)[index-2]?.questions)!==JSON.stringify(pack.questions)){
    return alert('A different local module already uses this trivia title. Export your progress before changing modules.')
  }
  m=index; topic=cats.length===1?cats[0]:'Mixed'; guided=false; save=true; pace=2
  const buckets=shuffle(cats).map(k=>shuffle(modules[m].filter(x=>x.cat===k)))
  const pool=[]
  while(buckets.some(b=>b.length))for(const b of buckets)if(b.length)pool.push(b.pop())
  n=Math.min(pool.length,+$('roundSize').value)
  begin(pool.slice(0,n))
}

// Only a maintainer commit can add a public entry. Never read approval from a pack.
const published = [
  {name:'Pneumatic basics', file:'pneumatics.json', terms:'Pneumatics Cylinder sizing'}
]
async function installPublished(i,button){
  const entry=published[i]
  button.disabled=true
  try{
    const url='published/'+entry.file
    let pack
    if(location.protocol==='file:'&&entry.file==='pneumatics.json')pack=example
    else{
      const response=await fetch(url)
      ensure(response.ok,'Module unavailable. Try again later.')
      pack=validate(await response.json())
    }
    ensure(pack.title===entry.name,'Module title does not match the catalog.')
    ensure(!names.includes(pack.title),'That title is already in your library.')
    ensure(write(storage,[...read(storage),pack]),'Storage unavailable. Export progress and free space.')
    register(pack)
    save=false;guided=true;switchTo(names.length-1);learn()
  }catch(e){alert(e.message)}
  finally{button.disabled=false}
}
