// GitHub Pages project sites use their owner and repository from the URL.
function projectRepo(){
const match=location.hostname.match(/^([a-z0-9-]+)\.github\.io$/i),repo=location.pathname.split('/')[1]
return match&&/^[\w.-]+$/.test(repo)?match[1]+'/'+repo:''
}
function hashText(s){let h=2166136261;for(let c of s)h=Math.imul(h^c.charCodeAt(0),16777619);return (h>>>0).toString(16).padStart(8,'0')}
let feedbackTargets=[]
function rateLink(x=null){
const id=feedbackTargets.push(x)-1
return '<button onclick="rate('+id+')">'+(x?'Rate or report this question':'Rate this test')+'</button>'}
function rate(idx){
let x=feedbackTargets[idx],mod=names[m],cat=x?.cat||'Whole test'
const topicID=hashText(JSON.stringify([mod,cat,x?.q.replace(/\d+(\.\d+)?/g,'#')||'test']))
let dialog=document.createElement('dialog');document.body.append(dialog)
dialog.innerHTML='<div class="row"><b>'+esc(mod)+'</b><button style="width:auto" onclick="this.closest(\'dialog\').close()">Close</button></div><p>'+esc(x?.q||'Overall test quality')+'</p><label>Usefulness<select id="stars">'+options(['5 · Excellent','4 · Good','3 · OK','2 · Needs work','1 · Poor'],'3 · OK')+'</select></label><label>Reason<select id="reason">'+options(['General','Ambiguous wording','Answer key','Diagram','Solution','Timing','Difficulty','Accessibility','Missing coverage'],'General')+'</select></label><textarea id="note" maxlength="500" placeholder="What should change? Omit private information."></textarea><label>Report preview</label><textarea readonly id="preview"></textarea><p class="muted">No automatic submission. A GitHub issue is public under your GitHub account. Remove confidential material before sharing. Downloads stay on your device.</p><button id="localReport">Download report</button><button id="gh" class="go" hidden>Open GitHub draft ↗</button>'
let repo=projectRepo()
function draft(){let report={version:1,id:topicID,module:mod,topic:cat,rating:parseInt($('stars').value),category:$('reason').value,question:x?.q||'',comment:$('note').value}
$('preview').value=JSON.stringify(report,null,2)
return report}
dialog.oninput=draft;draft()
$('localReport').onclick=()=>download(draft(),'feedback-'+topicID)
if(repo){$('gh').hidden=false;$('gh').onclick=()=>{let r=draft(),params=new URLSearchParams({title:'[Feedback '+topicID+'] '+r.category,body:JSON.stringify(r)});window.open('https://github.com/'+repo+'/issues/new?'+params,'_blank','noopener,noreferrer')}}
dialog.onclose=()=>dialog.remove();dialog.showModal()
}
