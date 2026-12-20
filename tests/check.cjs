const fs=require('node:fs'),vm=require('node:vm')
const src=['explore','bolt','feedback','solutions','learn','app'].map(n=>fs.readFileSync('docs/'+n+'.js','utf8')).join('\n')
const test=`
assert(paths.length>=80)
assert(paths.filter(p=>p[2]==='FCC Technician').length>=2)
assert(matches('Ham Radio Technician','radio ham'))
assert.equal(validate(triviaPack()).questions.length,24)
assert.equal(validate({...example,title:'x'.repeat(67)}).title.length,67)
assert.throws(()=>validate({...example,title:'x'.repeat(121)}),/120/)
assert(libraryEntries().some(e=>e.name.includes('Pneumatic basics')))
for(const item of published)assert.equal(validate(JSON.parse(fs.readFileSync('docs/published/'+item.file,'utf8'))).title,item.name)
skipSetup();assert(getPrefs().skip);usePrefs({likes:[interests[1]],aud:stages[7],level:levels[2],mode:"Guided"});assert.equal(m,1);assert(guided);assert(recommend().includes("Guided · Industrial Automation"));assert(!save);usePrefs({likes:[],skip:true});assert(!guided);assert(save);
for(let i=0;i<2;i++){
switchTo(i);n=i?36:55;begin();if(!i)assert.deepEqual(groups.map(c=>list.filter(x=>x.cat===c).length),mix)
while(live)answer(0);home()
for(let x of modules[i]){
assert.equal(new Set(x.opts).size,3);assert(x.opts.includes(x.a));assert(!/NaN|undefined/.test(work(x).join(' ')));helpPanel(x);learn(x.cat)
}}
checkBackup({version:1,runs:log,old:[],packs:[]})
for(let p of modules.flat())checkBackup({version:1,runs:[{...log[0],items:[{...p,time:3}]}],old:[],packs:[]})
for(const pack of starters)validate(pack);assert(starterLinks("",stages[1],levels[1]).includes("Bolt counts"));assert(!starterLinks("",stages[1],levels[3]));assert(matchTag(0,stages[5],"Mixed"));assert(!matchTag(1,stages[1],"Intermediate"));assert(hero().includes("Modular Open Online Study Environment"))
for(const p of submitted)validate(p)
register(example);switchTo(2);guided=true;begin();answer(1);home()
assert.equal(log.length,3);assert.equal(formulas[9][3](12,4,20,-10,50),20)
assert.equal(projectRepo(),'sample/project');assert(review(list).includes('Rate or report'))
assert.throws(()=>validate({title:'test',questions:[]}))
save=false;begin();finish();home();assert.equal(log.length,3)
console.log('Checks passed')
`
const submitted=fs.readdirSync('modules').filter(n=>n.endsWith('.json')).map(n=>JSON.parse(fs.readFileSync('modules/'+n)))
vm.runInNewContext(src+'\n'+test,{submitted,fs,console,assert:require('node:assert'),document:{getElementById:()=>({})},scrollTo:()=>{},confirm:()=>true,localStorage:{getItem(k){return this[k]},setItem(k,v){this[k]=v}},setInterval:()=>0,clearInterval:()=>{},location:{hostname:'sample.github.io',pathname:'/project/'}})

