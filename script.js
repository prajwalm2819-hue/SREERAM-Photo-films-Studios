(function(){'use strict';
  var byId=function(id){return document.getElementById(id)};
  var loader=byId('loader');
  function hideLoader(){if(loader)loader.classList.add('hide')}
  if(document.readyState==='complete')hideLoader();else window.addEventListener('load',hideLoader);
  window.setTimeout(hideLoader,1800);
  byId('year').textContent=new Date().getFullYear();
  var toggle=byId('menuToggle'),nav=byId('nav');
  toggle.addEventListener('click',function(){var open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));toggle.setAttribute('aria-label',open?'Close navigation':'Open navigation')});
  Array.prototype.forEach.call(nav.querySelectorAll('a'),function(link){link.addEventListener('click',function(){nav.classList.remove('open');toggle.setAttribute('aria-expanded','false')})});
  var theme=byId('themeToggle');
  try{if(localStorage.getItem('sreeram-theme')==='dark')document.body.classList.add('dark')}catch(ignore){}
  theme.textContent=document.body.classList.contains('dark')?'☾':'☼';
  theme.addEventListener('click',function(){document.body.classList.toggle('dark');theme.textContent=document.body.classList.contains('dark')?'☾':'☼';try{localStorage.setItem('sreeram-theme',document.body.classList.contains('dark')?'dark':'light')}catch(ignore){}});
  Array.prototype.forEach.call(document.querySelectorAll('.filter'),function(button){button.addEventListener('click',function(){var filter=button.getAttribute('data-filter');document.querySelectorAll('.filter').forEach(function(item){item.classList.remove('active')});button.classList.add('active');document.querySelectorAll('.gallery-item').forEach(function(card){card.classList.toggle('hidden',filter!=='all'&&card.getAttribute('data-category')!==filter)})})});
  var box=byId('lightbox'),boxImage=byId('lightboxImage'),close=byId('lightboxClose');
  function closeBox(){box.classList.remove('open');box.setAttribute('aria-hidden','true');boxImage.src='';document.body.style.overflow=''}
  document.querySelectorAll('.gallery-item').forEach(function(item){item.addEventListener('click',function(){boxImage.src=item.getAttribute('data-full');boxImage.alt=item.querySelector('img').alt;box.classList.add('open');box.setAttribute('aria-hidden','false');document.body.style.overflow='hidden';close.focus()})});
  close.addEventListener('click',closeBox);box.addEventListener('click',function(event){if(event.target===box)closeBox()});document.addEventListener('keydown',function(event){if(event.key==='Escape')closeBox()});
  var date=byId('eventDate');var today=new Date();date.min=new Date(today.getTime()-today.getTimezoneOffset()*60000).toISOString().slice(0,10);
  document.querySelectorAll('[data-service]').forEach(function(link){link.addEventListener('click',function(){document.querySelector('select[name="service"]').value=link.getAttribute('data-service')})});
  document.querySelectorAll('[data-package]').forEach(function(link){link.addEventListener('click',function(){document.querySelector('select[name="package"]').value=link.getAttribute('data-package')})});
  var form=byId('bookingForm'),feedback=byId('bookingFeedback');
  form.addEventListener('submit',function(event){event.preventDefault();if(!form.reportValidity())return;var data=new FormData(form);var subject='Photography enquiry — '+data.get('service');var body=['Hello SREERAM Photo Films Studios,','','I would like to enquire about a photoshoot.','','Name: '+data.get('name'),'Mobile: '+data.get('phone'),'Email: '+data.get('email'),'Service: '+data.get('service'),'Preferred date: '+(data.get('date')||'Not specified'),'Package: '+(data.get('package')||'Not selected'),'Location: '+(data.get('location')||'Not specified'),'Additional details: '+(data.get('message')||'None'),'','Please contact me to discuss availability.'].join('\n');feedback.textContent='Your email app should open with the enquiry details. Please press Send there to complete the enquiry.';window.location.href='mailto:shankarnari70@gmail.com?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body)});
})();
