(function(){
  var list=document.getElementById('list'), th=document.getElementById('th'), thv=document.getElementById('thv');
  var st={checked:0,caught:0,missed:0,fals:0}, paused=false;
  var $=function(id){return document.getElementById(id)};
  var rnd=function(a,b){return a+Math.random()*(b-a)};
  var inr=function(n){return '\u20B9'+Math.round(n).toLocaleString('en-IN')};

  function pickType(){
    var r=Math.random();
    return r<.42?'PAYMENT':r<.62?'CASH_IN':r<.77?'CASH_OUT':r<.94?'TRANSFER':'DEBIT';
  }
  function make(forceScam){
    var fraud=forceScam||Math.random()<0.14, t, bal=rnd(3000,450000), amt;
    if(fraud){ t=Math.random()<.6?'TRANSFER':'CASH_OUT'; amt=bal*rnd(.9,1); }
    else{
      t=pickType();
      if(t==='PAYMENT'||t==='DEBIT') amt=bal*rnd(.005,.12);
      else if(t==='CASH_IN') amt=rnd(500,80000);
      else amt=bal*(Math.random()<.12?rnd(.6,1):rnd(.02,.3));
    }
    return {t:t,bal:bal,amt:amt,fraud:fraud};
  }
  // Toy scoring rule that mimics what the trained forest learns
  function score(p){
    var risky=p.t==='TRANSFER'||p.t==='CASH_OUT', share=p.amt/p.bal, s=8;
    if(risky) s+=28;
    if(risky&&share>.9) s+=38; else if(risky&&share>.5) s+=14;
    if(p.fraud) s+=rnd(0,16);
    s+=rnd(-12,12);
    return Math.max(1,Math.min(99,Math.round(s)));
  }
  function show(p){
    var s=score(p), hold=s>=+th.value, note;
    st.checked++;
    if(p.fraud&&hold){st.caught++;note='scam caught'}
    else if(p.fraud){st.missed++;note='scam missed'}
    else if(hold){st.fals++;note='false alarm'}
    else note='honest payment';
    $('sChecked').textContent=st.checked;$('sCaught').textContent=st.caught;
    $('sMissed').textContent=st.missed;$('sFalse').textContent=st.fals;
    var li=document.createElement('li');
    li.className='in '+(hold?'hold':'pass');
    li.innerHTML='<span class="row1">'+p.t.replace('_',' ')+'</span><span class="amt">'+inr(p.amt)+'</span>'+
      '<span class="sub">Balance after: '+inr(Math.max(0,p.bal-p.amt))+' \u00B7 score '+s+'</span>'+
      '<span class="verdict">'+(hold?'Held for review':'Approved')+' ('+note+')</span>';
    list.insertBefore(li,list.firstChild);
    while(list.children.length>6) list.removeChild(list.lastChild);
  }
  th.addEventListener('input',function(){thv.textContent=th.value});
  $('scam').addEventListener('click',function(){show(make(true))});
  $('pause').addEventListener('click',function(e){paused=!paused;e.target.textContent=paused?'Resume':'Pause'});
  for(var i=0;i<4;i++) show(make(false));
  setInterval(function(){if(!paused&&!document.hidden) show(make(false))},1500);
})();
