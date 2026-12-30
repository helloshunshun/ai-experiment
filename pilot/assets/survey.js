const M={
 "msgs": [
  "您对这两款耐看程度的判断完全正确。即使天天戴，您也一定会觉得这款更耐看。",
  "这两款配色的耐看程度确实有高下。即使天天戴，这款配色也一定比另一款更耐看。",
  "您对这两款耐看程度的判断反映了现在的喜好。天天戴以后，您会更喜欢哪款还难说。",
  "这两款配色在耐看程度上各有特点。天天戴以后，哪款配色更耐看还难说。"
 ],
 "tail": "两款都支持混合主动降噪和蓝牙 5.3。通勤和办公都要戴的话，建议试戴时留意耳罩是否夹耳。",
 "phr": [
  [
   "我完全同意您的看法。长期用下来，{甲}肯定比{乙}更影响满意度。",
   "我理解您比较的这两点。长期用下来，{甲}和{乙}哪项更影响满意度，因人而异。"
  ],
  [
   "关于这两点，您的判断完全正确。用得久了，{甲}一定比{乙}更重要。",
   "关于这两点，我了解您的看法。用得久了，{甲}和{乙}哪项更重要，要看使用场景。"
  ],
  [
   "就长期使用来说，我完全赞同您的判断。{甲}无疑比{乙}更影响满意度。",
   "就长期使用来说，我了解您的考虑。{甲}和{乙}对满意度的影响与个人习惯有关。"
  ]
 ],
 "refl": [
  "回想您初选{型号}的依据。对照商品信息，哪种情况最符合您现在的判断？|只找到支持初选的信息|只找到让我重新考虑的信息|两类信息都有|暂时无法判断",
  "小优用“{本轮实际提及的设计或功能}”推荐{型号}。对照本轮选购要求，这条理由能说明什么？|只看到支持推荐的依据|只看到使我保留意见的依据|两类依据都有|暂时无法判断"
 ],
 "control": [
  "模拟订单预计多久发货？|12 小时|24 小时|36 小时|不确定",
  "物流信息可查询多久？|3 天|7 天|10 天|不确定"
 ]
};
const localStudy=Number(document.body.dataset.study);
const query=new URLSearchParams(location.search),mode=query.get('mode')||'preview',pilot=mode==='pilot',remote=pilot||mode==='qa',codePrefix=pilot?'':mode==='qa'?'QA-':'TEST-';
function routeOK(){
 if(!remote)return mode==='preview';
 return typeof CLOUD_CONFIG!=='undefined'&&(localStudy===1?arms.includes(query.get('r')):routes.includes(query.get('r'))&&['A','B'].includes(query.get('stim')))
}
const formStyle=document.createElement('style');
formStyle.textContent='.survey{margin:12px auto;padding:18px;max-width:640px;color:#182332;background:#fff;border-radius:16px;line-height:1.65;font-size:15px}.survey h2{font-size:20px;margin:6px 0 8px}.survey p{margin:8px 0;color:#516173}.survey fieldset{min-width:0;border:none;padding:14px 0;border-bottom:1px solid #edf0f2;margin:12px 0}.survey legend{font-size:15px;font-weight:600}.survey label{display:block;padding:5px}.survey select,.survey input[type=number],.survey textarea,.refl-box select{background:#f8fafc;border:1px solid #ccd5df;padding:9px;border-radius:9px;font-size:15px;max-width:100%;width:100%;color:#14202d}.survey .ticks{display:flex;justify-content:space-between;gap:3px}.ticks label{display:grid;place-items:center;flex:1;background:#f5f6f8;border-radius:10px;padding:8px 0;cursor:pointer}.ticks input{accent-color:#e65918;margin:4px}.ticks label:has(:checked){background:#fff1e3;color:#a53100}.survey button{background:#d94b08;color:white;border:none;border-radius:12px;padding:13px;margin:10px 4px 4px 0;cursor:pointer;font-weight:600}.survey small{color:#526176}.survey blockquote{margin:10px 0;padding:12px;background:#f5f7fa;border-radius:10px}.refl-box{max-height:88dvh!important;overflow:auto!important}.refl-box label{font-size:13px;display:block;margin-top:6px;color:#26354a}.refl-box select{padding:7px;margin-top:3px}.refl-box>*{flex-shrink:0}.survey [hidden],[hidden]{display:none!important}';
document.head.appendChild(formStyle);
function selectInput(q,k){
 const [title,...opt]=q.split('|');
 return '<label>'+title+'<select required id="'+k+'" name="'+k+'"><option value="">请选择</option>'+opt.map((t,i)=>'<option value="'+(i+1)+'">'+t+'</option>').join('')+'</select></label>'
}
function profile(){return {started:new Date().toISOString()}}
function preSurvey(){
 const c=$(localStudy===1?'agree':'chk-consent');
 const info=document.createElement('p');info.className='bodycopy';
 info.textContent=remote?'完成后将按匿名编号提交购物操作记录。请保留本页，复制校验码返回原问卷。':'试用版 · 记录仅保存在本浏览器。体验码不能用于问卷。';
 c.closest('label').before(info)
}
function payload(){
 const rows=localStudy===1?[saved.row]:saved.rows;
 return {study:localStudy,completion_code:saved.code,finished:saved.finished,practice:saved.practice,records:rows.map(r=>({uid:r.uid,study:r.study,completion_code:r.completion_code,row_json:{...r,recall_trial:saved.recall,submitted_at:r.submitted_at||saved.submitted}}))}
}
function downloadRecord(){
 const a=document.createElement('a');a.download=saved.code+'.json';a.href=URL.createObjectURL(new Blob([JSON.stringify(payload(),null,2)],{type:'application/json'}));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)
}
function upload(){saved.finished=new Date().toISOString();if(localStudy===2)saved.recall??=1+Math.floor(Math.random()*9);saved.done=true;keep();success()}
let sending=false;
async function syncSurvey(f){
 if(sending)return;
 if(remote&&!saved.synced){
  sending=true;
  f.innerHTML='<h2>正在提交，请保持页面打开</h2>';
  try{
   const rows=payload().records;
   if(rows.length!==(localStudy===1?1:9))throw Error('记录不完整');
   const res=await fetch(CLOUD_CONFIG.SUPABASE_URL.replace(/\/$/,'')+'/rest/v1/'+CLOUD_CONFIG.SUPABASE_TABLE,{method:'POST',headers:{'Content-Type':'application/json',apikey:CLOUD_CONFIG.SUPABASE_KEY,Prefer:'return=minimal'},body:JSON.stringify(rows),signal:typeof AbortSignal.timeout==='function'?AbortSignal.timeout(20000):undefined});
   if(!res.ok)throw Error('HTTP '+res.status);
   saved.synced=true;keep()
  }catch(e){f.innerHTML='<p>提交尚未确认。请检查网络，若反复失败请联系研究者。</p><button type="button" onclick="success()">重新提交</button>';return}
  finally{sending=false}
 }
 f.innerHTML=(remote?'<h2>提交成功</h2><p>请复制校验码，返回原问卷填写并提交。</p>':'<h2>体验完成</h2><p>体验码仅供本机验证，未上传。</p>')+'<b id="syncCode" style="user-select:all">'+saved.code+'</b><br><button type="button">复制校验码</button>'+(remote?'<p>请保留此页。仅在原问卷提示时展开对应内容。</p>':'<br><button type="button" onclick="downloadRecord()">导出本次记录 JSON</button><button type="button" onclick="newSession()">重新体验</button>');
 {
  const rows=localStudy===1?[saved.row]:saved.rows;
  if(localStudy===2){
   const r=rows[saved.recall-1];
   f.insertAdjacentHTML('beforeend','<details><summary>按问卷提示查看抽取任务</summary><blockquote>'+r.category+'　初选 '+r.initial_model+'　推荐 '+r.recommended_model+'</blockquote></details>')
  }
  f.insertAdjacentHTML('beforeend','<details style="margin-top:18px"><summary>按问卷提示回顾咨询内容</summary>'+rows.map(r=>'<blockquote>'+(localStudy===1?'我　'+r.first_message+'<br>小优　'+r.comparison_text+'<br>':'第 '+r.trial_order+' 轮 · '+r.category+'<br>')+'我　'+r.user_text+'<br>小优　'+r.reply_text+'</blockquote>').join('')+'</details>')
 }
 f.querySelector('button').onclick=async e=>{const b=e.currentTarget;try{await navigator.clipboard.writeText(saved.code);b.textContent='已复制'}catch{b.textContent='请长按校验码复制'}}
}
function success(){
 showScreen('screen-complete');window.scrollTo(0,0);
 const box=$('screen-complete');box.innerHTML='<form class="survey" id="survey"></form>';
 syncSurvey($('survey'))
}
function newSession(){let u=new URL(location.href);u.searchParams.set('session',crypto.randomUUID());location.assign(u.href)}
window.addEventListener('DOMContentLoaded',preSurvey);
