// Read GitHub CLI output. Never evaluate issue text.
let input=''
for await (const part of process.stdin) input+=part
const groups=new Map()
for(const row of JSON.parse(input)){
try{
 const r=JSON.parse(row.body)
 if(!/^[a-f0-9]{8}$/.test(r.id)||!Number.isInteger(r.rating)||r.rating<1||r.rating>5||!Number.isInteger(row.number))continue
 const a=groups.get(r.id)||{id:r.id,ratings:[],issues:[],topics:new Set()}
 a.ratings.push(r.rating);a.issues.push(row.number);a.topics.add(String(r.category).replace(/[^A-Za-z ]/g,'').slice(0,30));groups.set(r.id,a)
}catch{}
}
console.table([...groups.values()].map(g=>({id:g.id,count:g.issues.length,average:(g.ratings.reduce((a,b)=>a+b,0)/g.ratings.length).toFixed(2),reasons:[...g.topics].join(', '),issues:g.issues.join(', ')})).sort((a,b)=>b.count-a.count||a.average-b.average))
