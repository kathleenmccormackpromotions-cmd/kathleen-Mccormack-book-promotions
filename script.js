(function(){
  document.documentElement.classList.add('js');

  // Mobile menu
  var btn=document.querySelector('.menu-btn'),nav=document.querySelector('.nav');
  if(btn&&nav){
    btn.addEventListener('click',function(){
      var open=nav.classList.toggle('open');
      btn.setAttribute('aria-expanded',open);
      document.body.style.overflow=open?'hidden':'';
    });
    nav.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){
      nav.classList.remove('open');btn.setAttribute('aria-expanded','false');document.body.style.overflow='';
    });});
  }

  // Scroll reveal
  var items=document.querySelectorAll('.reveal');
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});},{threshold:.12});
    items.forEach(function(i){io.observe(i);});
  }else{items.forEach(function(i){i.classList.add('in');});}

  // Count-up numbers
  var counters=document.querySelectorAll('[data-count]');
  function run(el){
    var end=parseInt(el.getAttribute('data-count'),10),suf=el.getAttribute('data-suffix')||'',t0=null,dur=1600;
    function tick(t){if(!t0)t0=t;var p=Math.min((t-t0)/dur,1),e=1-Math.pow(1-p,3);el.textContent=Math.floor(end*e)+suf;if(p<1)requestAnimationFrame(tick);}
    requestAnimationFrame(tick);
  }
  if('IntersectionObserver' in window){
    var co=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){run(e.target);co.unobserve(e.target);}});},{threshold:.6});
    counters.forEach(function(c){co.observe(c);});
  }else{counters.forEach(function(c){c.textContent=c.getAttribute('data-count')+(c.getAttribute('data-suffix')||'');});}

  // Forms (Formspree) with optional multi-step
  document.querySelectorAll('form[data-formspree]').forEach(function(form){
    var steps=form.querySelectorAll('.fstep'),bars=form.querySelectorAll('.progress i'),cur=0;
    var msg=document.getElementById(form.getAttribute('data-msg')),err=form.querySelector('.form-error');
    function show(n){
      steps.forEach(function(s,i){s.classList.toggle('active',i===n);});
      bars.forEach(function(b,i){b.classList.toggle('on',i<=n);});
      cur=n;
    }
    if(steps.length){
      show(0);
      form.querySelectorAll('[data-next]').forEach(function(b){b.addEventListener('click',function(){
        var ok=true;
        steps[cur].querySelectorAll('input,select,textarea').forEach(function(f){if(!f.checkValidity()){f.reportValidity();ok=false;}});
        if(ok){show(cur+1);form.scrollIntoView({behavior:'smooth',block:'start'});}
      });});
      form.querySelectorAll('[data-prev]').forEach(function(b){b.addEventListener('click',function(){show(cur-1);form.scrollIntoView({behavior:'smooth',block:'start'});});});
    }
    form.addEventListener('submit',function(e){
      e.preventDefault();
      if(err)err.classList.remove('show');
      var sub=form.querySelector('[type=submit]'),label=sub.textContent;sub.disabled=true;sub.textContent='Sending...';
      fetch(form.action,{method:'POST',body:new FormData(form),headers:{'Accept':'application/json'}})
        .then(function(r){
          if(r.ok){form.style.display='none';if(msg){msg.classList.add('show');msg.scrollIntoView({behavior:'smooth',block:'center'});}}
          else{throw new Error('fail');}
        })
        .catch(function(){sub.disabled=false;sub.textContent=label;if(err)err.classList.add('show');});
    });
  });
})();
